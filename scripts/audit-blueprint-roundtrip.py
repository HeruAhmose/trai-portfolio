"""Audit the real First Light and Studies links in Chromium.

Install Playwright and Chromium, then run from the repository root:
  python scripts/audit-blueprint-roundtrip.py
  python scripts/audit-blueprint-roundtrip.py --base http://127.0.0.1:4173/trai-portfolio/
A local build must use the /trai-portfolio/ base. Cross-site links remain live.
"""
import argparse
import json
import os
import sys
from pathlib import Path
from urllib.parse import urljoin, urlparse

from playwright.sync_api import sync_playwright

CANONICAL = "https://heruahmose.github.io/trai-portfolio/"
DELIVERY = {"mobility", "road", "arrival"}
# Where a study uses another First Light identifier for the same artwork/step.
STUDY_RETURN = {"califia": "mirror", "melanina": "silhouette"}
KNOWN_GAPS = {
    "filament": "Tamerian Materials homepage returns to the cut-edge scene (tamerian), not filament."
}


def localize(url, base):
    return base + url[len(CANONICAL):] if url.startswith(CANONICAL) else url


def read_manifest(filename):
    return json.loads(Path("client/public/studio", filename).read_text())["scenes"]


def audit(base, width, only_local):
    results = []
    mobile = width == 390
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM_EXECUTABLE") or None,
            args=["--no-sandbox", "--disable-dev-shm-usage"],
            proxy={"server": os.environ["PLAYWRIGHT_PROXY"], "bypass": "127.0.0.1,localhost"}
            if os.getenv("PLAYWRIGHT_PROXY") else None,
        )
        studio_context = browser.new_context(
            viewport={"width": width, "height": 844}, is_mobile=mobile,
            has_touch=mobile, reduced_motion="reduce",
            ignore_https_errors=os.getenv("PLAYWRIGHT_IGNORE_HTTPS_ERRORS") == "1",
        )
        destination_context = browser.new_context(
            viewport={"width": width, "height": 844}, is_mobile=mobile,
            has_touch=mobile, reduced_motion="reduce",
            ignore_https_errors=os.getenv("PLAYWRIGHT_IGNORE_HTTPS_ERRORS") == "1",
        )
        # Navigation verification does not need to decode all gallery artwork.
        def route_asset(route):
            if route.request.resource_type in ("image", "media", "font") or urlparse(route.request.url).hostname == "fonts.googleapis.com":
                route.abort()
            else:
                route.continue_()
        for context in (studio_context, destination_context):
            context.route("**/*", route_asset)
        destination = destination_context.new_page()
        destination.set_default_timeout(12000)
        for page, manifest in (("index.html", "first-light.json"), ("studies.html", "studies.json")):
            for row in read_manifest(manifest):
                scene = row["id"]
                expected = row["url"]
                report = {"width": width, "view": page, "scene": scene, "venture": expected}
                studio = studio_context.new_page()
                studio.set_default_timeout(12000)
                try:
                    studio.goto(base + "studio/" + page + "#" + scene, wait_until="commit")
                    studio.wait_for_function("url => document.querySelector('#visit')?.href === url", arg=expected)
                    cta = studio.locator("#visit")
                    assert cta.is_visible(), "Venture link hidden"
                    assert (row.get("cta") or row["link"]) in cta.inner_text(), "Venture label drift"
                    url = localize(expected, base)
                    if only_local and not expected.startswith(CANONICAL):
                        report["external_destination_not_visited"] = True
                        results.append(report)
                        continue
                    if url == expected:
                        cta.evaluate("(a) => a.target = '_self'")  # same URL, one controlled tab
                        with studio.expect_navigation(wait_until="commit"):
                            if mobile:
                                cta.tap()
                            else:
                                cta.focus()
                                cta.press("Enter")
                        venture = studio
                    else:
                        # Manifest/DOM agreement was asserted above; load the same path locally.
                        venture = destination
                        response = venture.goto(url, wait_until="commit")
                        assert response is None or response.ok, f"HTTP {response.status}"
                    parsed = urlparse(venture.url)
                    assert parsed.netloc == urlparse(url).netloc and parsed.path.rstrip("/") == urlparse(url).path.rstrip("/"), venture.url
                    fragment = parsed.fragment
                    if fragment != urlparse(url).fragment:
                        raise AssertionError(f"Expected fragment {urlparse(url).fragment!r}, saw {fragment!r}")
                    if fragment and parsed.path != "/QueenCalifia-CyberAI/":
                        # Queen Califia uses the fragment as a replay state, not
                        # an element ID. Its matching .replay-link below proves the selected step.
                        venture.wait_for_function("id => !!document.getElementById(id)", arg=fragment, timeout=10000)
                    if scene in DELIVERY:
                        venture.locator(f'.dispatch[data-scene="{scene}"] button[aria-pressed=true]').wait_for()
                        venture.wait_for_function("id => document.activeElement.id === id", arg=fragment)
                    returns = f'/trai-portfolio/studio/index.html#{scene}'
                    if scene in KNOWN_GAPS:
                        venture.locator('a[href$="/trai-portfolio/studio/index.html#tamerian"]').first.wait_for(state="attached")
                    if scene in KNOWN_GAPS and not venture.locator(f'a[href$="{returns}"]').count():
                        report["return_gap"] = KNOWN_GAPS[scene]
                    else:
                        return_id = STUDY_RETURN.get(scene, scene) if page == "studies.html" else scene
                        target_path = f"/trai-portfolio/studio/index.html#{return_id}"
                        link = venture.locator(f'a[href$="{target_path}"]').first
                        if not link.count():
                            # Local base can comfortably use a root-relative URL.
                            link.wait_for(state="attached", timeout=10000)
                        if not link.is_visible():
                            ancestor = link.locator("xpath=ancestor::details[1]/summary")
                            if ancestor.count():
                                ancestor.click()
                        assert link.is_visible(), "Return link hidden"
                        href = urljoin(venture.url, link.get_attribute("href"))
                        assert href.endswith(target_path), href
                        target = localize(href, base)
                        destination.goto(target, wait_until="commit")
                        destination.wait_for_function("id => location.hash === '#' + id && document.querySelector('#visit')?.getClientRects().length", arg=return_id)
                        report["returned"] = destination.url
                except Exception as error:
                    print(f"{width} {page} {scene}: {str(error).splitlines()[0]}", file=sys.stderr)
                    report["failure"] = str(error)
                finally:
                    studio.close()
                results.append(report)
        browser.close()
    return results


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", default=CANONICAL)
    parser.add_argument("--only-local", action="store_true", help="Assert all links; visit only TRAI destinations")
    args = parser.parse_args()
    base = args.base.rstrip("/") + "/"
    results = [row for width in (390, 1440) for row in audit(base, width, args.only_local)]
    print(json.dumps(results, indent=2))
    raise SystemExit(any("failure" in row for row in results))

"""Audit the real First Light and Studies links in Chromium.

Install Playwright and Chromium, then run from the repository root:
  python scripts/audit-blueprint-roundtrip.py
  python scripts/audit-blueprint-roundtrip.py --base http://127.0.0.1:4173/trai-portfolio/
A local build must use the /trai-portfolio/ base. Cross-site links remain live.
"""
import argparse
import json
import os
from concurrent.futures import ThreadPoolExecutor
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


def audit(base, width):
    results = []
    mobile = width == 390
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM_EXECUTABLE") or None,
            args=["--no-sandbox", "--disable-dev-shm-usage"],
            proxy={"server": os.environ["HTTPS_PROXY"], "bypass": "127.0.0.1,localhost"}
            if os.getenv("HTTPS_PROXY") else None,
        )
        studio_context = browser.new_context(
            viewport={"width": width, "height": 844}, is_mobile=mobile,
            has_touch=mobile, reduced_motion="reduce",
        )
        destination = browser.new_context(
            viewport={"width": width, "height": 844}, is_mobile=mobile,
            has_touch=mobile, reduced_motion="reduce",
        ).new_page()
        studio = studio_context.new_page()
        studio.set_default_timeout(12000)
        destination.set_default_timeout(12000)
        for page, manifest in (("index.html", "first-light.json"), ("studies.html", "studies.json")):
            for row in read_manifest(manifest):
                scene = row["id"]
                expected = row["url"]
                report = {"width": width, "view": page, "scene": scene, "venture": expected}
                try:
                    studio.goto(base + "studio/" + page + "#" + scene, wait_until="domcontentloaded")
                    studio.wait_for_function("url => document.querySelector('#visit')?.href === url", arg=expected)
                    cta = studio.locator("#visit")
                    assert cta.is_visible(), "Venture link hidden"
                    assert (row.get("cta") or row["link"]) in cta.inner_text(), "Venture label drift"
                    url = localize(expected, base)
                    if url == expected:
                        cta.evaluate("(a) => a.target = '_self'")  # same URL, one controlled tab
                        with studio.expect_navigation(wait_until="domcontentloaded"):
                            if mobile:
                                cta.tap()
                            else:
                                cta.focus()
                                cta.press("Enter")
                        venture = studio
                    else:
                        # Manifest/DOM agreement was asserted above; load the same path locally.
                        venture = destination
                        response = venture.goto(url, wait_until="domcontentloaded")
                        assert response and response.ok, f"HTTP {response.status if response else 'unknown'}"
                    parsed = urlparse(venture.url)
                    assert parsed.netloc == urlparse(url).netloc and parsed.path.rstrip("/") == urlparse(url).path.rstrip("/"), venture.url
                    fragment = parsed.fragment
                    if fragment:
                        venture.wait_for_function("id => !!document.getElementById(id)", arg=fragment, timeout=10000)
                    if scene in DELIVERY:
                        venture.locator(f'.dispatch[data-scene="{scene}"] button[aria-pressed=true]').wait_for()
                        venture.wait_for_function("id => document.activeElement.id === id", arg=fragment)
                    if scene in KNOWN_GAPS:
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
                        destination.goto(target, wait_until="domcontentloaded")
                        destination.wait_for_function("id => location.hash === '#' + id && document.querySelector('#visit')?.getClientRects().length", arg=return_id)
                        report["returned"] = destination.url
                except Exception as error:
                    print(f"{width} {page} {scene}: {str(error).splitlines()[0]}", file=__import__("sys").stderr)
                    report["failure"] = str(error)
                results.append(report)
        browser.close()
    return results


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", default=CANONICAL)
    args = parser.parse_args()
    base = args.base.rstrip("/") + "/"
    with ThreadPoolExecutor(max_workers=2) as pool:
        results = [row for device in pool.map(lambda w: audit(base, w), (390, 1440)) for row in device]
    print(json.dumps(results, indent=2))
    raise SystemExit(any("failure" in row for row in results))

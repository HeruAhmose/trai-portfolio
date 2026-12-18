"""Run after a /trai-portfolio/ Pages build: python scripts/audit-nested-arrival.py CHROME."""
import sys
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ORIGIN = "https://heruahmose.github.io"
BASE = "/trai-portfolio/"
PORTAL = '[data-phase="arrival"].trai-v5-transition'
DIST = Path("dist/public")

def artifact(route):
    url = urlsplit(route.request.url)
    if url.netloc == "sender.test":
        return route.fulfill(body=sender, content_type="text/html")
    if not url.path.startswith(BASE) or url.netloc not in ("heruahmose.github.io", "alternate.test"):
        return route.abort()
    path = DIST / url.path[len(BASE):]
    if not path.suffix:
        path = DIST / "index.html"
    if route.request.resource_type in ("image", "media", "font"):
        return route.abort()
    return route.fulfill(path=str(path)) if path.is_file() else route.abort()

def handoff(path="peoples-foundation/", target="foundation", sender_id="tamerian"):
    return (ORIGIN + BASE + path + "?ref=A%20B&trai_v=5.2&trai_from=" + sender_id +
            "&trai_to=" + target + "&trai_tx=mxt42&ref=two#chapter")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=sys.argv[1], args=["--no-sandbox"])
    for width, mobile, reduced, source in [(390,True,False,"tamerian"), (1440,False,False,"bluegold"),
                                           (390,True,True,"tamerian")]:
        context = browser.new_context(viewport={"width":width,"height":844}, is_mobile=mobile,
          has_touch=mobile, reduced_motion="reduce" if reduced else "no-preference")
        context.route("**/*", artifact)
        context.add_init_script("""window.arrivals=[]; new MutationObserver(rows=>rows.forEach(r=>r.addedNodes.forEach(n=>{
            if(n.nodeType===1 && n.matches('.trai-v5-transition[data-phase=arrival]'))
              window.arrivals.push([n.dataset.skin,n.dataset.sourceSkin,n.style.getPropertyValue("--accent")]);
          }))).observe(document,{childList:true,subtree:true});""")
        page = context.new_page()
        page.on("pageerror", lambda error: print(error,flush=True))
        page.set_default_timeout(10000)
        for path, receiver in [("peoples-foundation/","foundation"),
                                ("mela-nation","mela"), ("melanina/","melanina")]:
            url = handoff(path,receiver,source)
            sender = '<!doctype html><a href="' + url.replace("&","&amp;") + '">Enter destination</a>'
            page.goto("https://sender.test/")
            link = page.get_by_role("link")
            if mobile:
                link.tap()
            else:
                link.focus()
                link.press("Enter")
            page.wait_for_function("Boolean(window.TRAIOrganismV5)")
            assert page.url == ORIGIN+BASE+path+"?ref=A%20B&ref=two#chapter", page.url
            assert page.evaluate("window.TRAIOrganismV5.world") == "trai"
            manifest = page.evaluate("window.TRAIOrganismV5.manifest.worlds")
            worlds = {w["id"]: w for w in manifest}
            destination = worlds[receiver]
            page.wait_for_function("!document.documentElement.classList.contains('trai-v5-pending-arrival')")
            page.locator(PORTAL).wait_for(state="hidden")
            assert page.evaluate("window.arrivals")==([] if reduced else [[destination.get("skin","orbit"), worlds[source].get("skin","orbit"), destination["accent"]]])
        for invalid in (handoff(target="trai"), handoff(sender_id="bogus"),
                         handoff().replace("&trai_tx=mxt42","&trai_tx=invalid%20id"),
                         handoff().replace("&trai_to=foundation","&trai_to=foundation&trai_to=mela"),
                         handoff(path="research/"), handoff(path="peoples-foundation//"),
                         handoff().replace(ORIGIN, "https://alternate.test")):
            page.goto(invalid, wait_until="domcontentloaded")
            page.wait_for_function("Boolean(window.TRAIOrganismV5)")
            assert page.url==invalid,page.url
            assert page.evaluate("window.arrivals")==[]
            assert not page.locator("#trai-v5-pending-arrival-style").count()
        print(f"{width}px {'reduced motion' if reduced else 'animated'}: nested routes, native activation, clean URL, spoof rejection PASS")
        context.close()
    browser.close()

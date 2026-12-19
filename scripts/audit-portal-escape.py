"""Full React Pages build browser regression: python scripts/audit-portal-escape.py CHROME."""
import sys
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

base = "/trai-portfolio/"
origin = "https://heruahmose.github.io"
dist = Path("dist/public")

def serve(request):
    url = urlsplit(request.request.url)
    if url.netloc != "heruahmose.github.io" or not url.path.startswith(base):
        return request.abort()
    path = dist / url.path.removeprefix(base)
    if not path.suffix:
        path = dist / "index.html"
    return request.fulfill(path=str(path)) if path.is_file() else request.abort()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=sys.argv[1], args=["--no-sandbox"])
    for width, reduced in [(1440,"reduce"), (390,"no-preference")]:
        mobile = width == 390
        profile = browser.new_context(viewport={"width":width,"height":844}, is_mobile=mobile,
            has_touch=mobile, reduced_motion=reduced)
        profile.route("**/*", serve)
        profile.add_init_script("""window.nativeCancels=0; document.addEventListener('cancel',
          e=>{if(e.target.matches('.trai-v5-dialog')) window.nativeCancels++},true)""")
        page = profile.new_page()
        page.set_default_timeout(12000)
        page.goto(origin + base, wait_until="domcontentloaded")
        intro = page.locator("[data-ceremonial-sound]")
        intro.wait_for()
        launcher = page.locator(".trai-v5-launcher")
        launcher.wait_for()
        # Deterministically exercise the same bootstrap overlap as fast keyboard entry.
        page.evaluate("window.TRAIOrganismV5.open('bluegold', document.querySelector('.trai-v5-launcher'))")
        toggle = page.locator(".trai-v5-sound__toggle")
        preview = page.locator(".trai-v5-sound__preview")
        def act(control):
            if mobile:
                control.tap()
            else:
                control.focus()
                control.press("Enter")
        act(toggle)
        preview.wait_for()
        act(preview)
        act(toggle)
        preview.wait_for(state="hidden")
        page.keyboard.press("Escape")
        page.locator(".trai-v5-dialog").wait_for(state="hidden")
        page.wait_for_function("document.activeElement.classList.contains('trai-v5-launcher')")
        assert page.evaluate("window.nativeCancels") == 1
        assert intro.is_visible()
        assert page.url == origin + base
        page.keyboard.press("Escape")
        intro.wait_for(state="hidden")
        assert page.url == origin + base
        print(f"{width} {reduced}: sound toggle, native Escape, launcher focus, independent intro Escape PASS")
        profile.close()
    browser.close()

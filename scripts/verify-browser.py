"""Browser smoke checks against the actual static portfolio build."""
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path("browser-evidence")
out.mkdir(exist_ok=True)
slugs = ("secureops", "migrationops", "fleetaudit", "mailflow", "vacancyrelay")
with sync_playwright() as p:
    browser = p.chromium.launch()
    for width, height, mode in ((1440, 1000, "desktop"), (390, 844, "mobile")):
        page = browser.new_page(viewport={"width": width, "height": height})
        # Keep the smoke test reproducible without third-party font services.
        page.route("https://fonts.googleapis.com/**", lambda route: route.abort())
        page.route("https://fonts.gstatic.com/**", lambda route: route.abort())
        for prefix, lang in (("/", "en"), ("/es/", "es")):
            paths = [prefix] + [prefix + "projects/" + slug + "/" for slug in slugs]
            for path in paths:
                response = page.goto("http://127.0.0.1:4173" + path, wait_until="load")
                assert response.status == 200, path
                assert page.locator("html").get_attribute("lang") == lang, path
                assert page.locator("h1").count() == 1, path
                assert page.locator("main#main-content").count() == 1, path
                page.locator("body").evaluate("(el) => el.querySelectorAll('img').forEach(i=>i.loading='eager')")
                page.wait_for_function("Array.from(document.images).every(i=>i.complete && i.naturalWidth>0)")
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (path, mode, "horizontal overflow")
                if path == prefix:
                    assert page.locator("#projects .project-card").count() == 5
                    for slug in slugs:
                        assert page.locator(f'#projects a[href="{prefix}projects/{slug}/"]').count() >= 1
                    page.screenshot(path=str(out / f"home-{lang}-{mode}.png"),full_page=True)
                elif path.endswith("/secureops/") or path.endswith("/mailflow/"):
                    page.screenshot(path=str(out / f"{path.split('/')[-2]}-{lang}-{mode}.png"),full_page=True)
        page.close()
    browser.close()
print("24 responsive page checks passed; actual UI screenshots captured.")

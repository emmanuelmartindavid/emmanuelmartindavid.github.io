"""Browser smoke checks against the actual static portfolio build."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path("browser-evidence")
out.mkdir(exist_ok=True)
audit = []
axe_path = os.environ.get("AXE_SCRIPT")
slugs = ("paymenthub", "secureops", "migrationops", "fleetaudit", "mailflow", "vacancyrelay")
with sync_playwright() as p:
    browser = p.chromium.launch()
    for width, height, mode in ((1440, 1000, "desktop"), (768, 1024, "tablet"), (390, 844, "mobile")):
        page = browser.new_page(viewport={"width": width, "height": height})
        external = []
        page.on("request", lambda request: external.append(request.url) if not request.url.startswith(("http://127.0.0.1:4173/", "data:", "blob:")) else None)
        for prefix, lang in (("/", "en"), ("/es/", "es")):
            paths = [prefix] + [prefix + "projects/" + slug + "/" for slug in slugs]
            for path in paths:
                external.clear()
                response = page.goto("http://127.0.0.1:4173" + path, wait_until="load")
                assert response.status == 200, path
                assert page.locator("html").get_attribute("lang") == lang, path
                assert page.locator("h1").count() == 1, path
                assert page.locator("main#main-content").count() == 1, path
                page.locator("body").evaluate("(el) => el.querySelectorAll('img').forEach(i=>i.loading='eager')")
                page.wait_for_function("Array.from(document.images).every(i=>i.complete && i.naturalWidth>0)")
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (path, mode, "horizontal overflow")
                assert not external, (path, mode, "third-party requests", external)
                stats = page.evaluate("""() => {
                  const n = performance.getEntriesByType('navigation')[0];
                  const r = performance.getEntriesByType('resource');
                  return { bytes: n.decodedBodySize + r.reduce((sum, e) => sum + e.decodedBodySize, 0),
                           resources: r.length, load_ms: Math.round(n.loadEventEnd) };
                }""")
                entry = {"path": path, "mode": mode, **stats}
                assert stats["bytes"] <= 500_000, (path, mode, "page weight budget", stats)
                assert stats["resources"] <= 12, (path, mode, "resource budget", stats)
                assert page.locator('link[rel="canonical"]').get_attribute("href") == "https://emmanuelmartindavid.github.io" + path
                if axe_path:
                    page.add_script_tag(path=axe_path)
                    results = page.evaluate("""async () => await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa']}})""")
                    entry["violations"] = [{"id": v["id"], "impact": v["impact"], "nodes": [n["target"] for n in v["nodes"]]} for v in results["violations"]]
                audit.append(entry)
                if path == prefix:
                    assert page.locator("#projects .project-card").count() == 6
                    assert page.locator("#projects img").count() == 0, "Homepage project images must be consistent"
                    assert page.locator("#projects .project-card .project-evidence").count() == 6
                    assert page.locator("#projects .project-card .project-actions a").count() == 12
                    assert page.locator("main > section").evaluate_all("(nodes) => nodes.map(node => node.id)") == ["services", "experience", "projects", "skills", "contact"]
                    for target in ("services", "experience", "projects", "skills", "contact"):
                        assert page.locator(f'.nav-links a[href="#{target}"]').count() == 1
                    assert page.locator("#services .service-item").count() == 3
                    assert page.locator("#services .service-cta[href^=\"mailto:\"]").count() == 3
                    for slug in ("fleetaudit", "mailflow", "paymenthub", "secureops"):
                        assert page.locator(f'#services a[href="{prefix}projects/{slug}/"]').count() >= 1
                    for slug in slugs:
                        assert page.locator(f'#projects a[href="{prefix}projects/{slug}/"]').count() >= 1
                    page.screenshot(path=str(out / f"home-{lang}-{mode}.png"),full_page=True)
                elif path.endswith("/paymenthub/") or path.endswith("/secureops/") or path.endswith("/mailflow/"):
                    page.screenshot(path=str(out / f"{path.split('/')[-2]}-{lang}-{mode}.png"),full_page=True)
        page.close()
    browser.close()
(out / "quality-report.json").write_text(json.dumps(audit, indent=2), encoding="utf-8")
violations = [entry for entry in audit if entry.get("violations")]
assert not violations, json.dumps(violations, ensure_ascii=False)
print("42 responsive page checks passed; actual UI screenshots captured.")
print(f"Maximum decoded page weight: {max(entry['bytes'] for entry in audit):,} bytes")
print(f"Maximum resources per page: {max(entry['resources'] for entry in audit)}")
if axe_path:
    print("No automated WCAG A/AA violations found in the tested rules.")

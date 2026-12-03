"""Verify generated bilingual HTML, project evidence, and SEO without dependencies."""
from html.parser import HTMLParser
from pathlib import Path

ROOT = "https://emmanuelmartindavid.github.io"
REPOS = ["devSecOps_lab", "ansible-windows-migration", "Auditoria-Hardware-Sucursales", "email-task-automation"]

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.links = []
        self.images = []
        self.metas = {}
        self.ids = set()
        self.h1 = 0
        self.lang = None
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.lang = a.get("lang")
        if tag == "h1":
            self.h1 += 1
        if "id" in a:
            assert a["id"] not in self.ids, f"Duplicate ID {a['id']}"
            self.ids.add(a["id"])
        if tag in ("a", "link"):
            self.links.append(a)
        if tag == "img":
            self.images.append(a)
        if tag == "meta":
            self.metas[a.get("name", a.get("property"))] = a.get("content")

for lang, prefix in (("en", ""), ("es", "/es")):
    home = Path("dist" + prefix + "/index.html")
    page = Page(home)
    assert page.lang == lang and page.h1 == 1
    assert {"main-content", "home", "projects", "experience", "skills"} <= page.ids
    hrefs = {a.get("href") for a in page.links}
    for repo in REPOS:
        assert f"https://github.com/emmanuelmartindavid/{repo}/releases/tag/v1.0.0" in hrefs
    for name in ("incident-workspace.png", "mailflow-preview.png"):
        assert any(i.get("src", "").endswith(name) and i.get("alt") for i in page.images), name
    for a in page.links:
        href = a.get("href", "")
        if href.startswith("#"):
            assert href[1:] in page.ids, href
    for route in ("/", "/projects/vacancyrelay/"):
        full = prefix + route
        current = Page(Path("dist" + full + "index.html"))
        assert current.lang == lang and current.h1 == 1
        assert any(a.get("rel") == "canonical" and a.get("href") == ROOT + full for a in current.links)
        assert current.metas["description"]
        assert current.metas["og:url"] == ROOT + full
        assert {a.get("hreflang") for a in current.links if a.get("rel") == "alternate"} >= {"en","es","x-default"}
print("Bilingual pages, project evidence links, anchors, metadata and image alternatives verified.")

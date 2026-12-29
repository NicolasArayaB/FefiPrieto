"""Check search metadata and structured data after pnpm build."""
from html.parser import HTMLParser
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1] / "dist"


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__(convert_charrefs=True)
        self.nodes = []
        self.schemas = []
        self.visible = []
        self.title = ""
        self.capture = None
        self.feed(file.read_text())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.nodes.append((tag, attrs))
        if tag == "title":
            self.capture = "title"
        elif tag == "script":
            self.capture = "schema" if attrs.get("type") == "application/ld+json" else "script"

    def handle_endtag(self, tag):
        if tag in ("title", "script"):
            self.capture = None

    def handle_data(self, data):
        if self.capture == "schema":
            self.schemas.append(json.loads(data))
        elif self.capture == "title":
            self.title += data
        elif self.capture != "script":
            self.visible.append(data)


files = list(ROOT.rglob("*.html"))
assert len(files) == 18
for file in files:
    page = Page(file)
    assert page.title.count("Fernanda Prieto") == 1, file
    canonical = next(a["href"] for t, a in page.nodes if t == "link" and a.get("rel") == "canonical")
    person = next(s for s in page.schemas if s.get("@type") == "Person")
    assert person["@id"] == "https://fernandaprieto.cl/#person", file
    relative = file.relative_to(ROOT).as_posix()
    if relative in ("index.html", "en/index.html"):
        english = relative.startswith("en/")
        assert ("Image consulting" if english else "Asesoría de imagen") in page.title
        assert "Santiago" in page.title and "online" in page.title
        text = " ".join(page.visible)
        assert "Las Condes" in text and "online" in text, file
    if relative.startswith(("servicios/", "en/services/")):
        graph = next(s["@graph"] for s in page.schemas if "@graph" in s)
        service = next(s for s in graph if s["@type"] == "Service")
        breadcrumbs = next(s for s in graph if s["@type"] == "BreadcrumbList")
        assert service["url"] == canonical
        assert service["provider"]["@id"] == person["@id"]
        assert service["name"] in " ".join(page.visible)
        items = breadcrumbs["itemListElement"]
        assert [item["position"] for item in items] == [1, 2]
        assert items[-1]["item"] == canonical
        assert any(t == "a" and a.get("href") == ("/en/" if relative.startswith("en/") else "/") for t, a in page.nodes)
        assert any(t == "span" and a.get("aria-current") == "page" for t, a in page.nodes)

print("Passed SEO checks for 18 pages: titles, local copy, provider identity, services, and breadcrumbs.")

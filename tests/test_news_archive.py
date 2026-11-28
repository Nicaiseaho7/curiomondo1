from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
import xml.etree.ElementTree as ET

from lxml import html
from tools import news_archive as archive


class NewsArchiveTests(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.repo = Path(temp.name)
        (self.repo / "notizie").mkdir()
        self.rows = "".join(
            f'<li><a href="/notizie/articolo-{n}.html"><strong>Titolo {n}</strong><span>Data</span></a></li>'
            for n in range(203)
        )
        archive.path(self.repo, 1).write_text(
            f'<!doctype html><html><head><title>Archivio</title>'
            f'<link rel="stylesheet" href="../assets/a.css"><meta name="description" content="Archivio">'
            f'</head><body><header>CurioMondo</header><main><h1>Archivio</h1><p>Notizie</p>'
            f'<ul>{self.rows}</ul><section>Modulo esistente</section></main></body></html>',
            encoding="utf-8",
        )
        self.sitemap = self.repo / "sitemap.xml"
        self.sitemap.write_text(
            '<s:urlset xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">'
            '<s:url><s:loc>https://curiomondo.it/altra</s:loc><s:lastmod>2026-11-28</s:lastmod></s:url></s:urlset>',
            encoding="utf-8",
        )
        self.expected = {f"/notizie/articolo-{n}.html" for n in range(203)}

    def generate(self):
        locs = archive.build(self.repo, archive.read_rows(self.repo))
        archive.add_sitemap_urls(self.sitemap, locs)
        return {loc.text for loc in ET.parse(self.sitemap).getroot().iter(f"{archive.SM}loc")}

    def test_paginated_build_and_rerun(self):
        locs = self.generate()
        self.assertFalse(archive.audit(self.repo, self.expected, locs))
        pages = [archive.path(self.repo, n).read_text() for n in range(1, 4)]
        self.assertEqual([len(archive._list(html.fromstring(page))) for page in pages], [100, 100, 3])
        self.assertIn("Modulo esistente", pages[0])
        self.assertNotIn("Modulo esistente", pages[1])
        self.assertIn('href="/assets/a.css"', pages[1])
        self.assertEqual(locs, {archive.SITE + "/altra", archive.SITE + archive.url(2), archive.SITE + archive.url(3)})
        self.assertIn("<s:lastmod>2026-11-28</s:lastmod>", self.sitemap.read_text())
        self.assertEqual(locs, self.generate())
        self.assertEqual(pages, [archive.path(self.repo, n).read_text() for n in range(1, 4)])

    def test_gate_blocks_a_duplicate_and_wrong_canonical(self):
        locs = self.generate()
        middle = archive.path(self.repo, 2)
        middle.write_text(
            middle.read_text().replace("/notizie/articolo-100.html", "/notizie/articolo-101.html")
            .replace(f'rel="canonical" href="{archive.SITE + archive.url(2)}"', 'rel="canonical" href="/"')
        )
        warnings = "\n".join(archive.audit(self.repo, self.expected, locs))
        self.assertIn("canonical", warnings)
        self.assertIn("articolo-100", warnings)
        self.assertIn("articolo-101", warnings)

    def test_published_noindex_article_is_kept_out_of_sitemap(self):
        target = "/notizie/articolo-202.html"
        (self.repo / target.lstrip("/")).write_text(
            f'<html><head><meta name="robots" content="noindex,follow">'
            f'<link rel="canonical" href="{archive.SITE + target}"></head><body>Notizia</body></html>',
            encoding="utf-8",
        )
        self.expected.remove(target)
        locs = self.generate()
        self.assertFalse(archive.audit(self.repo, self.expected, locs))
        self.assertIn(target, archive.path(self.repo, 3).read_text())
        self.assertNotIn(archive.SITE + target, locs)

    def test_growth_refreshes_all_archive_pages(self):
        self.generate()
        rows = archive.read_rows(self.repo)
        newest = html.fromstring('<li><a href="/notizie/appena-pubblicato.html">Aggiornamento</a></li>')
        locs = archive.build(self.repo, [newest, *rows])
        self.expected.add("/notizie/appena-pubblicato.html")
        self.assertFalse(archive.audit(self.repo, self.expected, set(locs)))
        self.assertIn('/notizie/appena-pubblicato.html', archive.path(self.repo, 1).read_text())
        self.assertIn('/notizie/articolo-99.html', archive.path(self.repo, 2).read_text())

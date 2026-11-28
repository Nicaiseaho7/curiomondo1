#!/usr/bin/env python3
"""Build the static news archive at editorial build time, without a Netlify build."""
from __future__ import annotations

import argparse
from collections import Counter
from copy import deepcopy
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit
import xml.etree.ElementTree as ET

from lxml import etree, html

SITE = "https://curiomondo.it"
PAGE_SIZE = 100
TARGET = re.compile(r"/notizie/[a-z0-9][a-z0-9-]*\.html")
PAGE_FILE = re.compile(r"pagina-([2-9]|[1-9][0-9]+)\.html")
SM = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
TITLE = "Archivio notizie"
PAGER_CSS = (
    ".cm-archive-pagination{display:block;margin:16px 0 24px}"
    ".cm-archive-pagination ul{display:flex;flex-wrap:wrap;gap:6px;list-style:none;padding:0;margin:0}"
    ".cm-archive-pagination li>*{display:inline-flex;justify-content:center;align-items:center;"
    "box-sizing:border-box;min-width:44px;min-height:44px;padding:5px 9px;line-height:1.25}"
    ".cm-archive-pagination [aria-current]{font-weight:750;border:1px solid currentColor;border-radius:6px}"
)


def url(number: int) -> str:
    return "/notizie/" if number == 1 else f"/notizie/archivio/pagina-{number}.html"


def path(repo: Path, number: int) -> Path:
    return repo / (url(number).lstrip("/") if number > 1 else "notizie/index.html")


def title(number: int) -> str:
    return (TITLE if number == 1 else f"{TITLE} - Pagina {number}") + " | CurioMondo"


def _doc(current: Path):
    return html.document_fromstring(current.read_text(encoding="utf-8"))


def _list(doc):
    lists = doc.xpath("//main/ul")
    if len(lists) != 1:
        raise ValueError("archivio: attesa una sola lista principale")
    return lists[0]


def page_files(repo: Path) -> list[Path]:
    return sorted(
        (p for p in (repo / "notizie/archivio").glob("pagina-*.html") if PAGE_FILE.fullmatch(p.name)),
        key=lambda p: int(PAGE_FILE.fullmatch(p.name)[1]),
    )


def read_rows(repo: Path) -> list:
    files = [path(repo, 1), *page_files(repo)]
    return [li for p in files for li in _list(_doc(p)).xpath("./li")]


def _target(li) -> str:
    links = li.xpath("./a/@href")
    if len(links) != 1 or not TARGET.fullmatch(links[0]):
        raise ValueError(f"archivio: riga senza URL notizia canonico: {links}")
    return links[0]


def _public_noindex(repo: Path, target: str) -> bool:
    candidate = repo / target.lstrip("/")
    if not candidate.is_file():
        return False
    doc = _doc(candidate)
    directives = " ".join(doc.xpath("//head/meta[@name='robots']/@content")).casefold()
    return ("noindex" in re.split(r"[,\s]+", directives)
            and doc.xpath("//head/link[@rel='canonical']/@href") == [SITE + target])


def _pagination(number: int, count: int, position: str):
    nav = etree.Element("nav", {
        "class": "cm-archive-pagination",
        "aria-label": f"Paginazione archivio ({position})",
        "data-cm-archive-nav": position,
    })
    links = etree.SubElement(nav, "ul")
    if number > 1:
        etree.SubElement(etree.SubElement(links, "li"), "a", href=url(number - 1), rel="prev").text = "Precedente"
    # Tens are crawl hubs: even the deepest page is within a few static links.
    numbers = {number} if position == "sopra l’elenco" else {
        1, count, *range(10, count, 10), *range(max(1, number - 2), min(count, number + 2) + 1)
    }
    old = 0
    for candidate in sorted(numbers):
        if old and candidate > old + 1:
            etree.SubElement(etree.SubElement(links, "li"), "span", {"aria-hidden": "true"}).text = "…"
        old = candidate
        li = etree.SubElement(links, "li")
        if candidate == number:
            etree.SubElement(li, "span", {"aria-current": "page", "aria-label": f"Pagina {candidate}"}).text = str(candidate)
        else:
            etree.SubElement(li, "a", {"href": url(candidate), "aria-label": f"Pagina {candidate}"}).text = str(candidate)
    if number < count:
        etree.SubElement(etree.SubElement(links, "li"), "a", href=url(number + 1), rel="next").text = "Successiva"
    return nav


def _render(template, rows, number: int, count: int, total: int) -> str:
    doc = deepcopy(template)
    main = doc.xpath("//main")[0]
    head = doc.xpath("//head")[0]
    ul = _list(doc)
    for child in list(ul):
        ul.remove(child)
    for nav in main.xpath("./nav[@data-cm-archive-nav]"):
        main.remove(nav)
    for child in rows:
        ul.append(deepcopy(child))
    ul.set("data-cm-archive-page", str(number))
    ul.set("data-cm-archive-total-pages", str(count))
    for style in head.xpath("./style[@id='cm-archive-pagination-css']"):
        head.remove(style)
    etree.SubElement(head, "style", id="cm-archive-pagination-css").text = PAGER_CSS
    title_nodes = head.xpath("./title")
    (title_nodes[0] if title_nodes else etree.SubElement(head, "title")).text = title(number)
    for link in head.xpath("./link[@rel='canonical' or @rel='prev' or @rel='next']"):
        head.remove(link)
    etree.SubElement(head, "link", rel="canonical", href=SITE + url(number))
    for offset, rel in ((-1, "prev"), (1, "next")):
        if 1 <= number + offset <= count:
            etree.SubElement(head, "link", rel=rel, href=SITE + url(number + offset))
    lead = main.xpath("./p[1]")
    if lead:
        lead[0].text = f"{total:,} notizie in archivio. Pagina {number} di {count}.".replace(",", ".")
    if number > 1:
        description = head.xpath("./meta[@name='description']")
        if description:
            description[0].set("content", f"Pagina {number} dell’archivio delle notizie di CurioMondo, in ordine di pubblicazione.")
        # Keep the archive's brand and list style, not duplicate editorial modules/slots.
        for child in list(main):
            if child is not ul and child.tag not in {"a", "h1", "p"}:
                main.remove(child)
        for script in doc.xpath("//script[contains(@src,'cm-ad-guard') or contains(@src,'pages-live')]"):
            script.getparent().remove(script)
        for tag in doc.xpath("//*[@href or @src]"):
            for attr in ("href", "src"):
                value = tag.get(attr)
                if value and not value.startswith(("/", "#")) and not urlsplit(value).scheme:
                    tag.set(attr, urlsplit(urljoin(SITE + url(1), value))._replace(scheme="", netloc="").geturl())
    if count > 1:
        ul.addprevious(_pagination(number, count, "sopra l’elenco"))
        ul.addnext(_pagination(number, count, "sotto l’elenco"))
    return "<!doctype html>\n" + html.tostring(doc, encoding="unicode", method="html") + "\n"


def build(repo: Path, rows: list) -> list[str]:
    targets = Counter(map(_target, rows))
    duplicates = [target for target, n in targets.items() if n != 1]
    if not rows or duplicates:
        raise ValueError(f"archivio vuoto o con notizie duplicate: {duplicates[:10]}")
    count = (len(rows) + PAGE_SIZE - 1) // PAGE_SIZE
    template = _doc(path(repo, 1))
    stale = [p for p in page_files(repo) if int(PAGE_FILE.fullmatch(p.name)[1]) > count]
    if stale:
        raise ValueError("archivio: la rigenerazione eliminerebbe URL esistenti: " + ", ".join(p.name for p in stale))
    if count > 1:
        path(repo, 2).parent.mkdir(exist_ok=True)
    for number in range(1, count + 1):
        offset = (number - 1) * PAGE_SIZE
        file = path(repo, number)
        rendered = _render(template, rows[offset:offset + PAGE_SIZE], number, count, len(rows))
        if not file.exists() or file.read_text(encoding="utf-8") != rendered:
            file.write_text(rendered, encoding="utf-8")
    return [SITE + url(number) for number in range(2, count + 1)]


def add_sitemap_urls(sitemap: Path, locs: list[str]) -> None:
    raw = sitemap.read_text(encoding="utf-8")
    root = ET.fromstring(raw)
    existing = {link.text for link in root.iter(f"{SM}loc")}
    new = [loc for loc in locs if loc not in existing]
    if new:
        closing = "</" + re.search(r"<((?:[\w-]+:)?urlset)\b", raw)[1] + ">"
        prefix = closing[2:-1].removesuffix("urlset")
        addition = "".join(f"  <{prefix}url><{prefix}loc>{loc}</{prefix}loc></{prefix}url>\n" for loc in new)
        before, after = raw.rsplit(closing, 1)
        sitemap.write_text(before + addition + closing + after, encoding="utf-8")


def audit(repo: Path, expected: set[str], sitemap_locs: set[str]) -> list[str]:
    first = _doc(path(repo, 1))
    files = page_files(repo)
    # The original single list remains supported for legacy fixtures/checkouts.
    if not files and not _list(first).get("data-cm-archive-page"):
        missing = expected - set(first.xpath("//main//a/@href"))
        return [_missing(missing)] if missing else []
    errors: list[str] = []
    seen: Counter = Counter()
    actual = [path(repo, 1), *files]
    scanned = []
    for current in actual:
        doc = first if current == actual[0] else _doc(current)
        ul = _list(doc)
        entries = [_target(li) for li in ul.xpath("./li")]
        seen.update(entries)
        scanned.append((current, doc, ul, entries))
    # Keep intentional, self-canonical noindex articles already linked to readers.
    allowed = expected | {href for href in seen.keys() - expected if _public_noindex(repo, href)}
    count = (len(allowed) + PAGE_SIZE - 1) // PAGE_SIZE
    ordered_paths = [path(repo, n) for n in range(1, count + 1)]
    if actual != ordered_paths:
        errors.append("notizie/index.html: paginazione non continua o numero di pagine errato")
    for current, doc, ul, entries in scanned:
        number = 1 if current == actual[0] else int(PAGE_FILE.fullmatch(current.name)[1])
        label = current.relative_to(repo).as_posix()
        if len(entries) != min(PAGE_SIZE, len(allowed) - PAGE_SIZE * (number - 1)):
            errors.append(f"{label}: numero di notizie errato")
        if doc.xpath("//head/link[@rel='canonical']/@href") != [SITE + url(number)] or doc.xpath("//head/title/text()") != [title(number)]:
            errors.append(f"{label}: canonical o titolo errato")
        robots = " ".join(doc.xpath("//head/meta[@name='robots']/@content")).casefold()
        if {"noindex", "nofollow"} & set(re.split(r"[,\s]+", robots)):
            errors.append(f"{label}: indicizzazione o scansione bloccata")
        if ul.get("data-cm-archive-page") != str(number) or ul.get("data-cm-archive-total-pages") != str(count):
            errors.append(f"{label}: numerazione mancante o obsoleta")
        for offset, rel in ((-1, "prev"), (1, "next")):
            if 1 <= number + offset <= count:
                target = url(number + offset)
                if target not in doc.xpath(f"//nav[@data-cm-archive-nav]//a[@rel='{rel}']/@href"):
                    errors.append(f"{label}: collegamento HTML {rel} mancante")
        for target in doc.xpath("//nav[@data-cm-archive-nav]//a/@href"):
            if not isinstance(target, str) or not target.startswith("/") or not (repo / (target.strip("/") if not target.endswith("/") else target.strip("/") + "/index.html")).is_file():
                errors.append(f"{label}: collegamento di paginazione non risolvibile {target}")
        if number > 1 and SITE + url(number) not in sitemap_locs:
            errors.append(f"{label}: assente dalla sitemap generale")
    missing = expected - seen.keys()
    if missing:
        errors.append(_missing(missing))
    invalid = {target for target, n in seen.items() if n != 1 or target not in allowed}
    if invalid:
        errors.append(f"notizie/index.html: {len(invalid)} notizie duplicate o non previste: " + ", ".join(sorted(invalid)[:10]))
    return errors


def _missing(missing: set[str]) -> str:
    return f"notizie/index.html: mancano {len(missing)} notizie: " + ", ".join(sorted(missing)[:10])


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Valida senza modificare file")
    args = parser.parse_args()
    repo = Path(__file__).resolve().parents[1]
    from sitemap_urls import published_news
    expected = set(published_news(repo))
    sitemap = repo / "sitemap.xml"
    if not args.check:
        rows = read_rows(repo)
        listed = set(map(_target, rows))
        if expected - listed or any(not _public_noindex(repo, href) for href in listed - expected):
            raise ValueError("I dati dell’archivio differiscono dal censimento delle notizie; rigenerare con sync_surfaces.")
        add_sitemap_urls(sitemap, build(repo, rows))
    locs = {loc.text for loc in ET.parse(sitemap).getroot().iter(f"{SM}loc")}
    errors = audit(repo, expected, locs)
    if errors:
        print("\n".join(errors))
        return 1
    print(f"Archivio: {len(read_rows(repo))} notizie, {1 + len(page_files(repo))} pagine")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

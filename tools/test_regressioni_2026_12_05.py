#!/usr/bin/env python3
"""Regressioni del 5 dicembre 2026: percorsi home, Da leggere, eBook."""
from pathlib import Path
import sys
root = Path(__file__).resolve().parents[1]
home = (root / "index.html").read_text(encoding="utf-8")
errors = []
if "../assets/" in home:
    errors.append("index.html contiene percorsi ../assets/ che dalla home escono dal sito")
if home.count('class="cm-flow-pick"') != 5:
    errors.append("Da leggere non ha 5 notizie")
for slug in (
    "ti-capita-di-pensare-a-come-sarebbe-la-tua-vita-senza-i-social",
    "quale-responsabilita-vorresti-non-avere-per-un-giorno",
):
    page = (root / "domanda-del-giorno" / slug / "index.html").read_text(encoding="utf-8")
    if f"/{slug}/ebook.html" not in page:
        errors.append(f"link eBook non punta a ebook.html: {slug}")
    if f"/{slug}/ebook\"" in page or f"/{slug}/ebook'" in page:
        errors.append(f"link eBook senza estensione: {slug}")
    if not (root / "domanda-del-giorno" / slug / "ebook.html").is_file():
        errors.append(f"ebook.html assente: {slug}")
if errors:
    print("\n".join(errors))
    raise SystemExit(1)
print("regressioni 5 dicembre: ok")

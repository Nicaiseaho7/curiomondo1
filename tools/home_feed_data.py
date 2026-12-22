"""Lossless storage for the chronological homepage feed."""
from __future__ import annotations

import json
from pathlib import Path

MAIN = "home-feed-v210.json"
ARCHIVE = "home-feed-archive-v210.json"
# Headroom for the JSON envelope of the publishing connector.
WIRE_LIMIT = 15_800_000


def compact(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n"


def read_feed(root: Path) -> dict:
    directory = root / "assets/data"
    payload = json.loads((directory / MAIN).read_text(encoding="utf-8"))
    shard = payload.pop("archive", None)
    if shard is not None:
        older = json.loads((directory / ARCHIVE).read_text(encoding="utf-8"))["items"]
        if not older or shard != marker(older):
            raise ValueError("Archivio del feed incoerente")
        payload["items"].extend(older)
    return payload


def marker(items):
    return {"count": len(items), "first": items[0]["url"], "last": items[-1]["url"]}


def store_feed(root: Path, payload: dict):
    directory = root / "assets/data"
    primary, archive = directory / MAIN, directory / ARCHIVE
    count = int((json.loads(primary.read_text(encoding="utf-8")).get("archive") or {}).get("count", 0)) if primary.exists() else 0
    rows = payload["items"]
    if count < 0 or count >= len(rows):
        raise ValueError("Dimensione archivio del feed non valida")
    def split(c):
        return {**payload, "items": rows[:-c], "archive": marker(rows[-c:])} if c else payload
    head = compact(split(count))
    if len(json.dumps(head, ensure_ascii=False).encode("utf-8")) > WIRE_LIMIT:
        count = min(max(count + 2048, len(rows) - 16000), len(rows) - 1)
        head = compact(split(count))
    if len(json.dumps(head, ensure_ascii=False).encode("utf-8")) > WIRE_LIMIT:
        raise ValueError("La parte principale del feed supera il limite di pubblicazione")
    if count:
        tail = compact({"items": rows[-count:]})
        if not archive.exists() or archive.read_text(encoding="utf-8") != tail:
            archive.write_text(tail, encoding="utf-8")
    primary.write_text(head, encoding="utf-8")
    if read_feed(root) != payload:
        raise ValueError("Il feed ricomposto è diverso dall’originale")

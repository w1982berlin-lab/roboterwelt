"""RoboterWelt News-Sammler

Holt aktuelle Roboter-Meldungen aus öffentlichen RSS-Feeds (kein API-Key nötig),
ordnet sie – wenn möglich – einem Roboter/Hersteller aus data/robots.js zu
(damit sie auf der Karte am richtigen Ort erscheinen) und schreibt data/news.js.

Start:  python tools/sammler.py
Nur Python-Standardbibliothek, keine Installation nötig.
"""
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ROBOTS_JS = ROOT / "data" / "robots.js"
NEWS_JS = ROOT / "data" / "news.js"

FEEDS = [
    ("IEEE Spectrum", "https://spectrum.ieee.org/feeds/topic/robotics.rss"),
    ("Google News (DE)", "https://news.google.com/rss/search?q=humanoider+Roboter+OR+Robotik&hl=de&gl=DE&ceid=DE:de"),
    ("Google News (EN)", "https://news.google.com/rss/search?q=humanoid+robot&hl=en-US&gl=US&ceid=US:en"),
]
MAX_ITEMS = 120      # so viele Meldungen behalten
MAX_AGE_DAYS = 180   # ältere Meldungen fliegen raus
UA = "Mozilla/5.0 (RoboterWelt News-Sammler)"


def load_robots():
    """Liest id, name, hersteller, stadt, land, lat, lon aus data/robots.js (ohne JS-Engine)."""
    if not ROBOTS_JS.exists():
        return []
    text = ROBOTS_JS.read_text(encoding="utf-8")
    start = text.find("window.ROBOTS")
    end = text.find("window.ROBOT_EVENTS")
    block = text[start:end if end > start else None]
    chunks = re.split(r'\bid\s*:\s*"', block)[1:]
    robots = []
    for ch in chunks:
        def s(key):
            m = re.search(r'\b' + key + r'\s*:\s*"([^"]*)"', ch)
            return m.group(1) if m else None

        def n(key):
            m = re.search(r'\b' + key + r'\s*:\s*(-?\d+(?:\.\d+)?)', ch)
            return float(m.group(1)) if m else None

        rid = ch.split('"', 1)[0]
        robots.append({"id": rid, "name": s("name"), "hersteller": s("hersteller"),
                       "stadt": s("stadt"), "land": s("land"), "lat": n("lat"), "lon": n("lon")})
    return robots


GENERIC = {"robot", "robotics", "the", "and", "neo", "one", "pro", "max", "mini", "plus", "series", "gen"}


def build_matchers(robots):
    """Pro Roboter: Liste von Suchmustern (Herstellername, markanter Modellname)."""
    out = []
    for r in robots:
        words = set()
        if r.get("hersteller"):
            first = re.split(r"[ (/]", r["hersteller"])[0]
            words.add(r["hersteller"])
            if len(first) >= 4 and first.lower() not in GENERIC:
                words.add(first)
        if r.get("name"):
            first = r["name"].split()[0]
            if len(first) >= 4 and first.lower() not in GENERIC:
                words.add(first)
        pats = [re.compile(r"(?<![\w-])" + re.escape(w) + r"(?![\w-])") for w in words if w]
        out.append((r, pats))
    return out


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read()


def parse_feed(source, raw):
    items = []
    root = ET.fromstring(raw)
    for it in root.iter("item"):
        title = (it.findtext("title") or "").strip()
        link = (it.findtext("link") or "").strip()
        pub = it.findtext("pubDate")
        src = it.find("source")
        quelle = src.text.strip() if src is not None and src.text else source
        # Google News hängt " - Quelle" an den Titel
        if quelle and title.endswith(" - " + quelle):
            title = title[: -len(" - " + quelle)]
        try:
            dt = parsedate_to_datetime(pub) if pub else None
        except (TypeError, ValueError):
            dt = None
        if not title or not link.startswith(("http://", "https://")):
            continue
        items.append({"titel": title, "link": link, "quelle": quelle,
                      "datum": (dt or datetime.now(timezone.utc)).astimezone(timezone.utc).strftime("%Y-%m-%d")})
    return items


def load_existing():
    if not NEWS_JS.exists():
        return []
    text = NEWS_JS.read_text(encoding="utf-8")
    m = re.search(r"window\.ROBOT_NEWS\s*=\s*(\[.*\])\s*;", text, re.S)
    if not m:
        return []
    try:
        return json.loads(m.group(1))
    except json.JSONDecodeError:
        return []


def norm(t):
    return re.sub(r"\W+", " ", t.lower()).strip()


def main():
    robots = load_robots()
    matchers = build_matchers(robots)
    print(f"Roboter in der Datenbank: {len(robots)}")

    fresh = []
    for name, url in FEEDS:
        try:
            items = parse_feed(name, fetch(url))
            print(f"  ✓ {name}: {len(items)} Meldungen")
            fresh.extend(items)
        except Exception as e:  # ein kaputter Feed soll die anderen nicht stoppen
            print(f"  ✗ {name}: {e}")

    # Zuordnung zu Robotern -> Ort auf der Karte
    for it in fresh:
        for r, pats in matchers:
            if any(p.search(it["titel"]) for p in pats):
                it["robotId"] = r["id"]
                if r.get("lat") is not None:
                    it["lat"], it["lon"] = r["lat"], r["lon"]
                    it["ort"] = ", ".join(x for x in (r.get("stadt"), r.get("land")) if x)
                break

    merged, seen = [], set()
    cutoff = (datetime.now(timezone.utc) - timedelta(days=MAX_AGE_DAYS)).strftime("%Y-%m-%d")
    for it in fresh + load_existing():
        key = norm(it.get("titel", ""))[:90]
        if not key or key in seen or it.get("link") in seen or it.get("datum", "") < cutoff:
            continue
        seen.add(key)
        seen.add(it.get("link"))
        merged.append(it)
    merged.sort(key=lambda x: x.get("datum", ""), reverse=True)
    merged = merged[:MAX_ITEMS]

    stamp = datetime.now().strftime("%Y-%m-%d %H:%M")
    NEWS_JS.write_text(
        f"// Automatisch erzeugt von tools/sammler.py am {stamp} – nicht von Hand bearbeiten\n"
        f"window.ROBOT_NEWS = {json.dumps(merged, ensure_ascii=False, indent=1)};\n"
        f"window.ROBOT_NEWS_STAND = \"{stamp}\";\n",
        encoding="utf-8")
    matched = sum(1 for x in merged if x.get("robotId"))
    print(f"Fertig: {len(merged)} Meldungen gespeichert ({matched} einem Roboter zugeordnet) -> {NEWS_JS}")


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    main()

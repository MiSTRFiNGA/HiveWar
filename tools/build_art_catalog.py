"""Build art_review/catalog.json: one entry per game asset, for tools/art_review.py.

Scans index.html for the image paths the game uses. A file counts as used when its path appears in the code,
or when its folder appears in the code as a template prefix (e.g. `assets/env/${key}.png`). Shipped images the
code never names are still listed, under "Unused (shipped, not referenced)". Direction strips
(name_s / name_se / name_sw) are one entry. Re-running keeps every verdict already given: only name,
category, current, others and used are refreshed; new files are added; files that disappeared are kept but
marked missing.
usage: python tools/build_art_catalog.py
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GAME = ROOT / "index.html"
CATALOG = ROOT / "art_review" / "catalog.json"
IMAGE_EXT = (".png", ".jpg", ".jpeg", ".webp")
SHIP_ROOTS = ["assets"]  # folders whose images ship with the game
SKIP = re.compile(r"(^|/)(_bak[^/]*|_[^/]*audit[^/]*|_desktop_import|SFX)(/|$)", re.I)
DIR_SUFFIX = re.compile(r"_(s|se|sw|n|ne|nw|e|w)$")
# (category, keywords) — first match wins; matched against the lower-case path.
CATEGORIES = [
    ("Title and icons", ["icons/", "title", "logo"]),
    ("Weapons and perks", ["weapon", "perk", "bullet", "rocket", "flame"]),
    ("Levels", ["env/", "stages/", "tile", "parallax", "wall_", "_bg", "_path", "_side", "highway",
                "downtown", "outskirts", "sewers", "hivecore"]),
    ("Props", ["obstacle", "props_", "crate", "barrel", "drum", "rock"]),
    ("Bosses", ["queen", "colossus", "praet", "necro_node", "node_spawn", "hero"]),
    ("Player and squad", ["player", "soldier", "tank", "drone", "pod", "turret"]),
    ("Enemies", ["swarm/", "topdown", "zombie", "shambler", "runner", "crawler", "brute", "biomorph",
                 "cyber", "eldritch", "psychoid", "winged", "xeno", "burrower", "slime", "rotter",
                 "armored", "mutant", "subterra"]),
]
UNUSED = "Unused (shipped, not referenced)"


def code_refs(text):
    """-> (literal image paths, template folder prefixes, live art_src folders)."""
    literals = set(re.findall(r"[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp)", text))
    prefixes = set()
    for m in re.finditer(r"([A-Za-z0-9_./-]+/)[^'\"`/\s]*\$\{", text):
        prefixes.add(m.group(1))
    for m in re.finditer(r"['\"`]([A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*/)['\"`]", text):
        prefixes.add(m.group(1))
    live_src = {p.split("/")[1] for p in literals | prefixes if p.startswith("art_src/") and p.count("/") >= 2}
    return literals, prefixes, live_src


def category(path):
    low = path.lower()
    for name, keys in CATEGORIES:
        if any(k in low for k in keys):
            return name
    return "Other"


def nice_name(stem):
    return DIR_SUFFIX.sub("", stem).replace("_", " ").replace("-", " ").strip().title()


def scan():
    text = GAME.read_text(encoding="utf-8", errors="replace")
    literals, prefixes, live_src = code_refs(text)
    roots = SHIP_ROOTS + [f"art_src/{d}" for d in sorted(live_src)]
    groups = {}
    for root in roots:
        base = ROOT / root
        if not base.is_dir():
            continue
        for f in sorted(base.rglob("*")):
            rel = f.relative_to(ROOT).as_posix()
            if f.suffix.lower() not in IMAGE_EXT or SKIP.search(rel):
                continue
            used = rel in literals or any(rel.startswith(p) for p in prefixes) or f.stem in text
            stem_path = rel.rsplit(".", 1)[0]
            base = DIR_SUFFIX.sub("", stem_path)
            # Group only real direction sets: the same base must also have a _s frame.
            has_set = base != stem_path and any((ROOT / (base + "_s" + x)).exists() for x in IMAGE_EXT)
            key = base if has_set else stem_path
            groups.setdefault(key, {"files": [], "used": False})
            groups[key]["files"].append(rel)
            groups[key]["used"] |= used
    return groups


def pick_current(files):
    for suffix in ("_s.", "_se.", "_sw."):
        for f in files:
            if suffix in f:
                return f
    return files[0]


def build():
    old = {}
    if CATALOG.exists():
        old = json.loads(CATALOG.read_text(encoding="utf-8")).get("entries", {})
    entries = {k: dict(v) for k, v in old.items()}
    for key, g in scan().items():
        cur = pick_current(g["files"])
        e = entries.setdefault(key, {})
        e.update({
            "name": nice_name(Path(key).name),
            "category": category(cur) if g["used"] else UNUSED,
            "current": cur,
            "others": [f for f in g["files"] if f != cur],
            "used": g["used"],
        })
        e.pop("missing", None)
    seen = set(scan())
    for key, e in entries.items():
        if key not in seen:
            e["missing"] = True
    CATALOG.parent.mkdir(exist_ok=True)
    out = {"_comment": "Built by tools/build_art_catalog.py; verdicts written by tools/art_review.py.",
           "entries": dict(sorted(entries.items()))}
    CATALOG.write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    counts = {}
    for e in entries.values():
        counts[e["category"]] = counts.get(e["category"], 0) + 1
    print(f"{len(entries)} assets ->", CATALOG)
    for c, n in sorted(counts.items()):
        print(f"  {n:4} {c}")


if __name__ == "__main__":
    build()

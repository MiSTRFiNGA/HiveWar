"""Moves approved proposals into the game. The art they replace goes to art_src/eric_personal/ (never packed into a build)
and stays on the asset page as "Before". Run once per batch, from the repo root:

    python tools/promote_art.py assets/soldier_fire assets/swarm/cyber_mutant_walk
    python tools/promote_art.py new/xeno_mantis=assets/swarm/xeno_mantis_walk_s.png
    python tools/promote_art.py --retire assets/biomorph_a        (no longer used by the game)
"""
import argparse
import json
import pathlib
import shutil

ROOT = pathlib.Path(__file__).resolve().parents[1]
CATALOG = ROOT / "art_review" / "catalog.json"
PREVIOUS = "art_src/eric_personal"
CONCEPT_FIELDS = ("concept", "concept_others", "concept_frames", "approved", "rejected", "reject_reason", "reviewed_at",
                  "art_reject_reason")


def set_aside(rel: str) -> str:
    """Moves one replaced picture out of the game's assets and returns where it went."""
    target = f"{PREVIOUS}/{pathlib.PurePosixPath(rel).relative_to('assets')}"
    (ROOT / target).parent.mkdir(parents=True, exist_ok=True)
    shutil.move(ROOT / rel, ROOT / target)
    return target


def promote(entry: dict, target: str | None) -> dict:
    """The entry with its approved concept as the game's art."""
    if entry.get("approved") is not True:
        raise SystemExit(f"{entry['name']} is not approved")
    current, kept = target or entry["current"], list(entry.get("kept", []))
    old = [p for p in (entry["current"], *entry["others"]) if p]
    moved = [set_aside(p) for p in old]
    if moved:
        kept = [*kept, {"label": "Before", "path": moved[0]}]
    concepts = {pathlib.PurePosixPath(p).stem: p for p in (entry["concept"], *entry.get("concept_others", []))}
    wanted = [current, *entry["others"]]
    for path in wanted:
        source = concepts.get(pathlib.PurePosixPath(path).stem, entry["concept"] if path == current else None)
        if source is None:
            raise SystemExit(f"no approved picture for {path}")
        shutil.copyfile(ROOT / source, ROOT / path)
    return {**{k: v for k, v in entry.items() if k not in CONCEPT_FIELDS}, "current": current, "used": True, "kept": kept,
            "art_approved": True, "art_rejected": False, "art_reviewed_at": entry["reviewed_at"], "note": "In the game now."}


def retire(entry: dict) -> dict:
    """The entry with its pictures out of the game, kept for Eric."""
    return {**entry, "current": set_aside(entry["current"]), "others": [set_aside(p) for p in entry["others"]], "used": False,
            "category": "Unused (shipped, not referenced)", "note": "Out of the game; kept for your own use."}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("keys", nargs="*", help="catalog key, or key=new game path")
    ap.add_argument("--retire", nargs="*", default=[])
    args = ap.parse_args()
    catalog = json.loads(CATALOG.read_text(encoding="utf8"))
    entries = dict(catalog["entries"])
    for item in args.keys:
        key, _, target = item.partition("=")
        entries[key] = promote(entries[key], target or None)
    for key in args.retire:
        entries[key] = retire(entries[key])
    moved = {f"assets/{p.relative_to(ROOT / PREVIOUS).as_posix()}": p.relative_to(ROOT).as_posix()
             for p in (ROOT / PREVIOUS).rglob("*.png")}
    for key, entry in entries.items():                       # other entries that show a replaced picture as "Today"
        if any(k["path"] in moved and not (ROOT / k["path"]).exists() for k in entry.get("kept", [])):
            entries[key] = {**entry, "kept": [{**k, "path": moved.get(k["path"], k["path"])} for k in entry["kept"]]}
    CATALOG.write_text(json.dumps({**catalog, "entries": entries}, indent=1, ensure_ascii=False), encoding="utf8")


if __name__ == "__main__":
    main()

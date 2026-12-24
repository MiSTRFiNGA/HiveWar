"""Build the offline asset review page: one HTML file in the game folder that opens in any browser with no server.

    python tools/build_review_page.py            writes "HiVE WAR Asset Review.html" next to index.html

Every creature the game draws, with what it does (walk, idle, attack, die...) read from the game's own code in
index.html, its pictures (the original, the drawing in the game now, the concept), and the review answers from
art_review/catalog.json. Pictures are linked by relative path, so the page needs nothing but this folder.
Headset screenshots already confirmed correct are left out, as Eric asked (2026-12-19).
"""
from __future__ import annotations

import json
import os
import re
import secrets
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GAME = ROOT / "index.html"
CATALOG = ROOT / "art_review" / "catalog.json"
TEMPLATE = Path(__file__).resolve().parent / "review_page_template.html"
OUT = ROOT / "HiVE WAR Asset Review.html"
INDEX = ROOT / "art_review" / "page_index.json"            # for tools/art_review.py; never in git: it holds the page's key
CONCEPTS = "art_review/concepts"
ORIGINALS = "art_src/original_creatures"
SCREENSHOT = re.compile(r"_in_level\.(jpg|png)$")   # shots of the art in a level: all reviewed correct
DIRECTION = re.compile(r"_(s|se|e|ne|n|nw|w|sw)\.png$")
BOSS_FPS, SOLDIER_FPS = 6, 8                          # the game times these from the clock, not from a number

# Who each animation in the game belongs to. ANIM[n] is the loop the game plays while that creature moves.
ANIM_WHO = {
    "0": ("xenoid", "Xenoid (mantis)", "Walk"), "0.alt": ("xenoid_beetle", "Xenoid (beetle)", "Walk"),
    "1": ("eldritch", "Eldritch Sponge", "Ooze"), "2": ("cyber_mutant", "Cyber-Mutant", "Walk"),
    "3": ("xenoptera", "Xenoptera", "Fly"), "4": ("subterra", "Subterra", "Scan"),
    "5": ("psychoid", "Psychoid", "Walk"), "6": ("shambler", "Shambler", "Walk"), "7": ("runner", "Runner", "Walk"),
    "8": ("crawler", "Crawler", "Walk"), "9": ("brute", "Brute", "Walk"),
    "10": ("armored_dead", "Armored Dead", "Walk"), "11": ("necro_node", "Necro Node", "Walk"),
    "12": ("mutant_enforcer", "Mutant Enforcer", "Walk"), "13": ("zombie_colossus", "Zombie Colossus", "Walk"),
    "14": ("slime", "Slime", "Walk"), "15": ("node_spawn", "Node Spawn", "Walk"), "16": ("rotter", "Rotter", "Walk"),
}
# Pictures that are not in an animation: the still each creature shows in menus and the Beastiary.
STILLS = {"cyber_mutant": ["assets/cyber_a.png", "assets/cyber_b.png"], "eldritch": ["assets/eldritch.png"],
          "xenoptera": ["assets/winged.png"], "subterra": ["assets/burrower.png"], "psychoid": ["assets/psychoid.png"],
          "praetorian": ["assets/praetorian.png", "assets/praetorian_hero.png"], "soldier": ["assets/soldier_front.png"]}
# The original drawings kept from before our own art, by creature.
ORIGINAL = {"xenoid": ["xeno_mantis.png", "xeno_mantis_step.png"], "xenoid_beetle": ["xeno_beetle.png", "xeno_beetle_step.png"],
            "xenoptera": ["winged.png"], "subterra": ["burrower.png"], "maw": ["queen_maw.png"],
            "reaper": ["queen_reaper.png"], "widow": ["queen_widow.png"], "queen_bee": ["queen_bee.png"],
            "queen_moth": ["queen_moth.png"]}
# Concept drawings in art_review/concepts, by creature: file stems that start with these words.
CONCEPT = {"cyber_mutant": ["cyber_mutant_walk"], "mutant_enforcer": ["mutant_enforcer_walk"],
           "zombie_colossus": ["zombie_colossus_walk"], "xenoid": ["xeno_mantis_walk", "xeno_walk"],
           "xenoid_beetle": ["xeno_beetle_walk"], "xenoptera": ["xenoptera_fly_s", "winged"],
           "subterra": ["subterra_scan_s", "burrower"], "maw": ["queen_maw_idle"], "reaper": ["queen_reaper_idle"],
           "widow": ["queen_widow_idle"], "soldier": ["soldier_fire"], "queen_bee": ["queen_bee"],
           "queen_moth": ["queen_moth"]}
ALWAYS = ("Idle", "Walk", "Attack", "Die")   # every creature lists these; ones not drawn yet show as missing


def png_size(path: Path) -> tuple[int, int] | None:
    try:
        head = path.read_bytes()[:24]
    except OSError:
        return None
    return struct.unpack(">II", head[16:24]) if head[:8] == b"\x89PNG\r\n\x1a\n" and len(head) == 24 else None


def frames_in(rel: str) -> int:
    """Square frames side by side make an animation; anything else is one picture."""
    size = png_size(ROOT / rel)
    if not size or not size[1]:
        return 1
    w, h = size
    return w // h if w >= 2 * h and w % h == 0 else 1


def exists(rel: str | None) -> bool:
    return bool(rel) and (ROOT / rel).is_file()


def picture(label: str, kind: str, rel: str, dirs: dict | None = None) -> dict:
    """One picture; a drawing made from several sides keeps them all in dirs and shows the front first."""
    return {"label": label, "kind": kind, "src": rel, "frames": frames_in(rel), "dirs": dirs or {"s": rel}}


def by_sides(files: list[str]) -> list[tuple[str, dict]]:
    """Group a_walk_s.png, a_walk_se.png ... into one drawing: [(stem, {"s": path, "se": path})]."""
    groups: dict[str, dict] = {}
    for rel in files:
        m = DIRECTION.search(rel)
        groups.setdefault(rel[:m.start()] if m else rel, {})[m.group(1) if m else "s"] = rel
    return list(groups.items())


def front(dirs: dict) -> str:
    return next((dirs[d] for d in ("s", "se", "sw", "e", "w", "n") if d in dirs), next(iter(dirs.values())))


def game_animations(code: str) -> dict[str, dict]:
    """{"2": {"dirs": {"s": path, ...}, "frames": 4, "fps": 6}, ...} from the ANIM[...] lines of index.html."""
    out = {}
    for idx, alt, fn, arg, frames, fps in re.findall(
            r"ANIM\[(\d+)\](\.alt)?=(load3?)\('([\w/.]+)',(\d+),(\d+)\)", code):
        if fn == "load3":
            dirs = {d: f"assets/swarm/{arg}_walk_{d}.png" for d in ("sw", "s", "se")}
        else:
            m = DIRECTION.search(arg)
            dirs = {m.group(1) if m else "s": arg}
        out[idx + (".alt" if alt else "")] = {"dirs": {d: p for d, p in dirs.items() if exists(p)},
                                             "frames": int(frames), "fps": int(fps)}
    return out


def praetorian(code: str) -> dict[str, dict]:
    m = re.search(r"window\.PRAET=\{(.*?)\};", code)
    found = re.findall(r"(\w+):load\('([\w/.]+)',(\d+),(\d+)\)", m.group(1) if m else "")
    names = {"idle": "Idle", "attack": "Attack", "death": "Die"}
    return {names.get(k, k.title()): {"dirs": {"s": p}, "frames": int(f), "fps": int(s)} for k, p, f, s in found}


def action(name: str, spec: dict | None, note: str = "") -> dict:
    if not spec or not spec.get("dirs"):
        return {"name": name, "drawn": False, "note": note or "Not drawn yet: the game skips it."}
    return {"name": name, "drawn": True, "dirs": spec["dirs"], "frames": spec["frames"], "fps": spec["fps"],
            "note": note}


def with_always(acts: list[dict]) -> list[dict]:
    have = {a["name"] for a in acts}
    moving = have & {"Walk", "Fly", "Ooze", "Scan"}
    same = {"Walk": moving, "Attack": have & {"Fire"}}     # the soldier's fire is its attack
    missing = [action(n, None) for n in ALWAYS if n not in have and not same.get(n)]
    return acts + missing


def concept_files(stems: list[str]) -> list[str]:
    folder = ROOT / CONCEPTS
    files = sorted(p.name for p in folder.glob("*.png") if any(p.stem.startswith(s) for s in stems)) if folder.is_dir() else []
    return [f"{CONCEPTS}/{f}" for f in files]


def catalog_keys(entries: dict, paths) -> list[dict]:
    """[{"key", "target"}]: the catalog entries an answer about these files is written to."""
    want, out = set(paths), []
    for key, e in entries.items():
        if e.get("current") in want:
            out.append({"key": key, "target": "art", "verdict": said(e, "art_")})
        elif e.get("concept") in want:
            out.append({"key": key, "target": "concept", "verdict": said(e, "")})
    return out


def said(e: dict, prefix: str) -> str | None:
    """'approve' / 'reject' if Eric already gave this drawing a verdict, else None."""
    return "approve" if e.get(prefix + "approved") is True else "reject" if e.get(prefix + "rejected") is True else None


def link_answers(data: dict, entries: dict) -> dict:
    """Give every animation and every picture its own answer: "key" is the answer's id, "catalog" the entries its
    Approve / Disapprove is saved to. "review" marks pictures that wait for a verdict; the others (old originals,
    and copies the catalog does not list) can be answered in the viewer but are not asked about."""
    for c in data["creatures"]:
        shown = {}                                         # {answer id: the files that animation shows}
        for a in c["actions"]:
            if a["drawn"]:
                a["key"] = f"{c['id']}:{a['name']}"
                a["catalog"] = catalog_keys(entries, a["dirs"].values())
                shown[a["key"]] = set(a["dirs"].values())
        for p in c["pictures"]:
            files = set(p["dirs"].values())
            same = next((k for k, played in shown.items() if files <= played), None)
            link_picture(p, same or f"{c['id']}:{p['src']}", entries)
            p["review"] = p["review"] and not same         # its animation already asks
    for st in data["stills"]:
        for i, p in enumerate(st["pictures"]):
            link_picture(p, f"{st['id']}:{p['src']}" if i else st["id"], entries)
    return data


def link_picture(p: dict, key: str, entries: dict) -> None:
    p["key"], p["catalog"] = key, catalog_keys(entries, p["dirs"].values())
    p["review"] = p["kind"] != "original" and bool(p["catalog"])


def answers_on(data: dict) -> dict[str, list[dict]]:
    """{answer id: [{"key", "target"}]} for everything on the page that can be answered."""
    out = {}
    for it in data["creatures"] + data["stills"]:
        for x in [*it["pictures"], *(a for a in it.get("actions", []) if a["drawn"])]:   # an animation wins over its still
            out[x["key"]] = [{"key": c["key"], "target": c["target"]} for c in x["catalog"]]
    return out


def write_index(data: dict, path: Path | None = None) -> str:
    """Tell the review server what each answer is saved to, and give the page the key it must show. The key stays
    the same from build to build, so a page that is already open keeps saving. -> the key."""
    path = path or INDEX
    try:
        key = json.loads(path.read_text(encoding="utf-8"))["key"]
    except (OSError, ValueError, KeyError, TypeError):
        key = secrets.token_urlsafe(32)
    tmp = path.with_suffix(".json.tmp_build")
    tmp.write_text(json.dumps({"key": key, "answers": answers_on(data)}, indent=1, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, path)
    return key


def catalog_for(entries: dict, paths: list[str]) -> list[dict]:
    """Catalog entries whose art is one of these files."""
    want = {p for p in paths if p}                             # an entry with no concept has none to match
    return [e for e in entries.values() if e.get("current") in want or e.get("concept") in want]


def pictures_for(cid: str, current: list[str], entries: dict) -> tuple[list[dict], list[str]]:
    wanted, notes, seen = [], [], set()

    def add(label, kind, rel):
        if exists(rel) and rel not in seen and not SCREENSHOT.search(rel):
            seen.add(rel)
            wanted.append((label, kind, rel))

    for f in ORIGINAL.get(cid, []):
        add("Original", "original", f"{ORIGINALS}/{f}")
    for e in catalog_for(entries, current):
        for k in e.get("kept") or []:
            if isinstance(k, dict) and k.get("label") == "Before":
                add("Before (kept for you)", "original", k.get("path"))
        if e.get("note"):
            notes.append(e["note"])
    for rel in current:
        add("In the game now", "current", rel)
    for rel in concept_files(CONCEPT.get(cid, [])):
        add("Concept", "concept", rel)
    pics = []
    for label, kind in dict.fromkeys((lbl, k) for lbl, k, _ in wanted):
        for _stem, dirs in by_sides([r for lbl, k, r in wanted if (lbl, k) == (label, kind)]):
            sides = f" ({len(dirs)} sides)" if len(dirs) > 1 else ""
            pics.append(picture(label + sides, kind, front(dirs), dirs))
    return pics, sorted(set(notes))


def verdicts(entries: dict, paths: list[str]) -> str:
    got = catalog_for(entries, paths)
    if not got:
        return "not in the catalog"
    if all(e.get("art_approved") or e.get("approved") for e in got):
        return "approved"
    if any(e.get("art_rejected") or e.get("rejected") for e in got):
        return "redo"
    return "waiting for you"


def creature(cid, name, group, acts, entries, extra_current=(), note=""):
    acts = with_always(acts)
    current = [p for a in acts if a["drawn"] for p in a["dirs"].values()] + [p for p in extra_current if exists(p)]
    current += [p for p in STILLS.get(cid, []) if exists(p)]
    pics, notes = pictures_for(cid, current, entries)
    acts += concept_actions(cid)
    looked_up = current + concept_files(CONCEPT.get(cid, []))
    return {"id": cid, "name": name, "group": group, "actions": acts, "pictures": pics,
            "model": None, "verdict": verdicts(entries, looked_up), "notes": ([note] if note else []) + notes}


def concept_actions(cid: str) -> list[dict]:
    """A concept drawn walking from several sides plays in the headset view too, to check it before it goes in."""
    out = []
    for stem, dirs in by_sides(concept_files(CONCEPT.get(cid, []))):
        frames = frames_in(front(dirs))
        if len(dirs) > 1 and frames > 1:
            verb = "walk" if "_walk" in stem else "move"
            out.append(action(f"Concept {verb} ({len(dirs)} sides)", {"dirs": dirs, "frames": frames, "fps": 6},
                              "A concept, not in the game yet."))
    return out


def build(code: str, entries: dict) -> dict:
    anims = game_animations(code)
    chars = []
    for idx, (cid, name, verb) in ANIM_WHO.items():
        spec = anims.get(idx)
        if spec:
            chars.append(creature(cid, name, "Enemies", [action(verb, spec)], entries))
    praet = praetorian(code)
    chars.append(creature("praetorian", "Praetorian", "Bosses",
                          [action(n, praet.get(n)) for n in ("Idle", "Attack", "Die")], entries))
    for cid, name, rel, level in (("widow", "Brood Queen (the Widow)", "assets/queen_widow.png", "level 10"),
                                  ("maw", "The Maw", "assets/queen_maw.png", "level 4"),
                                  ("reaper", "The Reaper", "assets/queen_reaper.png", "level 7")):
        idle = {"dirs": {"s": rel}, "frames": frames_in(rel), "fps": BOSS_FPS} if exists(rel) else None
        chars.append(creature(cid, name, "Bosses", [action("Idle", idle)], entries,
                              note=f"Boss of {level}. Her attack is drawn by the game's code, not a picture."))
    for cid, name in (("queen_bee", "Queen concept A: bee"), ("queen_moth", "Queen concept B: moth")):
        chars.append(creature(cid, name, "Bosses", [], entries, note="A concept only: not in the game."))
    fire = "assets/soldier_fire.png"
    chars.append(creature("soldier", "Soldier (your squad)", "Player and squad",
                          [action("Fire", {"dirs": {"n": fire}, "frames": frames_in(fire), "fps": SOLDIER_FPS}
                                  if exists(fire) else None, "Seen from behind, as you see your squad.")],
                          entries))
    return link_answers({"title": "HiVE WAR", "creatures": chars, "stills": stills(entries)}, entries)


def stills(entries: dict) -> list[dict]:
    """Levels, items and icons: pictures with no animation. Approved screenshots are left out."""
    out = []
    groups = {"Levels": "Levels", "Weapons and perks": "Items and icons", "Title and icons": "Items and icons"}
    for key, e in entries.items():
        group = groups.get(e.get("category"))
        if not group:
            continue
        pics = [picture("In the game now", "current", e["current"])] if exists(e.get("current")) else []
        if exists(e.get("concept")) and not SCREENSHOT.search(e["concept"]):
            pics.append(picture("Concept", "concept", e["concept"]))
        for k in e.get("kept") or []:
            rel = isinstance(k, dict) and k.get("path")
            if rel and exists(rel) and not SCREENSHOT.search(rel):
                pics.append(picture(k.get("label") or "Older", "original", rel))
        if pics:
            out.append({"id": key, "name": e.get("name") or key, "group": group, "pictures": pics,
                        "verdict": verdicts(entries, [e.get("current"), e.get("concept")]),
                        "notes": [e["note"]] if e.get("note") else []})
    tank = "assets/tank_front.png"
    if exists(tank):
        out.append({"id": "assets/tank_front", "name": "Ironclad Tank", "group": "Items and icons",
                    "pictures": [picture("In the game now", "current", tank)],
                    "verdict": verdicts(entries, [tank]), "notes": []})
    return sorted(out, key=lambda s: (s["group"], s["name"]))


def render(data: dict, key: str) -> str:
    blob = json.dumps(data, indent=None, ensure_ascii=False).replace("</", "<\\/")
    return TEMPLATE.read_text(encoding="utf-8").replace("/*DATA*/null", blob).replace("/*KEY*/''", json.dumps(key))


def main() -> None:
    entries = json.loads(CATALOG.read_text(encoding="utf-8")).get("entries", {})
    data = build(GAME.read_text(encoding="utf-8"), entries)
    OUT.write_text(render(data, write_index(data)), encoding="utf-8")
    n = len(data["creatures"])
    print(f"wrote {OUT} ({n} creatures, {len(data['stills'])} stills)")


if __name__ == "__main__":
    main()

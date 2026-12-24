"""Asset review page (stdlib only; same idea as the Zelda II page).

SHARED by Skull Crush, HiVE WAR, HiVE SWARM and Super Metroid Quest, laid out as the Zelda II page: this file and
tools/asset_viewer.js are the same in every game; change them here, never in one game's copy. What
differs per game is art_review/page.json:
  title, port, sections (category order)                 required
  game_files  regex of the game's files /game/ may serve  optional, with:
  links       [[text, url], ...]  buttons at the top right  optional
  models      true: a 3D game, also before its first model  optional
  effect_url + effects {art file name: id}                optional, adds "Watch its blast"
  stills      regex of pictures that are never animations  optional (icon strips)
  turnarounds {"files": regex, "cells": ["e","s","w","n"]} optional: sheets of drawn sides, not frames, in this order
  fps_from    {"file": game source, "rules": [[regex with (name) and (fps), key with {}], ...]}  optional: the game's speeds

One row per game asset: CURRENT (the art the game uses now, or what the Quest draws in its place) | CONCEPT
(the proposed new look) | 3D (a model preview / GLB for the Quest) | notes. Eric clicks Approve or Disapprove
for each concept and each model; Disapprove asks him why. His clicks write approved / rejected / reject_reason
into art_review/catalog.json and append a line to art_review/feedback.jsonl, which the art sessions read to
build approved concepts and redo rejected ones. The catalog is re-read on every request, so an art session can
add a concept or model and it appears within a few seconds.

Like the Zelda pages, every asset gets Approve / Disapprove on the art it has now. Before a concept exists that
is the game art (target "art"): Approve = this look is right, build the 3D model from it; Disapprove (with why)
= the workers draw a new concept from his reason. Concepts and 3D models get the same buttons when they arrive.

catalog.json: {"entries": {key: {name, category, current, concept, preview, glb, work, note,
                                 approved, rejected, reject_reason, reviewed_at,
                                 model_approved, model_rejected, model_reject_reason, model_reviewed_at,
                                 art_approved, art_rejected, art_reject_reason, art_reviewed_at}}}
Paths are relative to the repo root (or absolute). Missing files show as empty slots, never as errors.
usage: pythonw tools/art_review.py

Page order (Eric's rule for every game, 2026-12-16): the title; tabs with what waits for approval first and playtest
marks last; the game's graphics; what waits for approval; totals; playtest marks. A game with no concepts or no 3D
models at all shows neither the empty boxes nor the zero counts. Everything opens large in asset_viewer.js. An animation sheet is a picture of square
frames side by side (found by its shape; "frames", "concept_frames" and "fps" on a catalog entry override that, 1 = a still). The
files in "others" ("concept_others") ending in _s _se _e ... are the same asset seen from other directions, and the viewer turns through them.
"kept": [{path, label}] on an entry adds older versions to compare in the viewer.
"""
import functools
import hmac
import html
import json
import mimetypes
import os
import re
import struct
import threading
import time
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import marks  # Playtest marks, same module as the Cul-de-Sac page

ROOT = Path(__file__).resolve().parent.parent
PAGE_CONFIG = ROOT / "art_review" / "page.json"
CONFIG = json.loads(PAGE_CONFIG.read_text(encoding="utf-8"))
PORT = CONFIG["port"]  # claimed in D:/Drive/AI/_shared/port_registry.json
CATALOG = ROOT / "art_review" / "catalog.json"
FEEDBACK = ROOT / "art_review" / "feedback.jsonl"
ANSWERS = ROOT / "art_review" / "page_answers.json"  # every Approve / Disapprove from the offline review page
PAGE_INDEX = ROOT / "art_review" / "page_index.json"  # the page's key and what each answer is saved to
FILE_PAGE = "null"  # the Origin a browser sends from a page opened straight from disk (HiVE WAR Asset Review.html)
KEY_HEADER = "X-Review-Key"
NO_NOTE = "Disapproved on the review page; no note yet"
SERVE_ROOTS = [ROOT, Path(r"D:\Tests").resolve()]
CATEGORY_ORDER = CONFIG["sections"]
SHOWN_TYPES = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".glb"}  # the only files /f hands out
DIRECTION = re.compile(r"_(s|se|e|ne|n|nw|w|sw)$")
NOT_A_SHEET = re.compile(r"(^|/)env/|icon|title|logo|parallax", re.I)  # wide pictures that are not animations
DEFAULT_FPS = 8
REASON_MAX = 2000
TARGETS = {"art": "art_", "concept": "", "model": "model_"}
_lock = threading.Lock()


def read_catalog(path=CATALOG):
    """-> (entries dict, error or None). A missing file reads as empty."""
    try:
        raw = json.loads(Path(path).read_text(encoding="utf-8"))
    except FileNotFoundError:
        return {}, None
    except (OSError, ValueError) as exc:
        return {}, f"{Path(path).name}: {exc}"
    entries = raw.get("entries") if isinstance(raw, dict) else None
    return ({k: v for k, v in entries.items() if isinstance(v, dict)} if isinstance(entries, dict) else {}), None


def resolve(p):
    if not p:
        return None
    q = Path(p)
    return q if q.is_absolute() else ROOT / q


def exists(p):
    try:
        return bool(p) and resolve(p).is_file()
    except (OSError, TypeError, ValueError):  # one odd catalog entry must not take the page down
        return False


def url_for(p):
    """The picture's address; it changes when the file does, so an open tab never keeps showing the old art."""
    if not exists(p):
        return None
    file = resolve(p)
    try:
        return f"/f?p={urllib.parse.quote(str(file), safe='')}&v={file.stat().st_mtime_ns}"
    except OSError:  # replaced this very moment; the next refresh has it
        return None


def safe_file(raw, roots=None):
    """An existing file inside the allowed roots, else None (no traversal, no other drives, no directories)."""
    if not raw:
        return None
    try:
        p = Path(raw).resolve()
    except (OSError, ValueError):
        return None
    return p if p.is_file() and any(p.is_relative_to(r) for r in (roots or SERVE_ROOTS)) else None


def game_file(rel, root=ROOT, config=CONFIG):
    """A file of the game (page, its scripts, art, sounds) for /game/..., else None."""
    if not config.get("game_files") or not re.fullmatch(config["game_files"], rel):
        return None
    return safe_file(str(root / rel), roots=[root])


@functools.lru_cache(maxsize=4096)
def _png_size(path, _mtime):
    with open(path, "rb") as f:
        head = f.read(24)
    return struct.unpack(">II", head[16:24]) if head[:8] == b"\x89PNG\r\n\x1a\n" and len(head) == 24 else None


def frame_count(e, picture="current", said="frames", config=CONFIG):
    """How many animation frames an asset's picture holds; 1 = a still."""
    if isinstance(e.get(said), int) and e[said] > 0:
        return e[said]
    p = resolve(e.get(picture))
    name = str(e.get(picture)).replace("\\", "/")
    if not p or NOT_A_SHEET.search(name) or (config.get("stills") and re.search(config["stills"], name)):
        return 1
    try:
        size = _png_size(str(p), p.stat().st_mtime)
    except OSError:
        return 1
    return size[0] // size[1] if size and size[1] and size[0] % size[1] == 0 else 1


def directions(files):
    """{"s": url, "se": url, ...} for pictures of one asset from several sides; "" is one that names no direction."""
    found = {}
    for f in files:
        url = url_for(f)
        if url:
            m = DIRECTION.search(Path(f).stem)
            found.setdefault(m.group(1) if m else "", url)
    return found


@functools.lru_cache(maxsize=4)
def _speeds(source, _mtime, rules):
    text = Path(source).read_text(encoding="utf-8", errors="replace")
    return {key.format(name): int(fps) for rule, key in rules for name, fps in re.findall(rule, text)}


def game_speeds(config=CONFIG, root=ROOT):
    """{asset key: frames per second the game plays it at}, read from the game's own code."""
    said = config.get("fps_from")
    if not said:
        return {}
    source = root / said["file"]
    try:
        return _speeds(str(source), source.stat().st_mtime, tuple(map(tuple, said["rules"])))
    except OSError:
        return {}


def versions(key, e, config=CONFIG):
    """What the viewer can show of an asset: the game's art, the concept, and any kept older ones."""
    said = e.get("fps")
    fps = said if isinstance(said, (int, float)) and said > 0 else game_speeds(config).get(key) or DEFAULT_FPS
    kept = [k for k in e.get("kept") or [] if isinstance(k, dict)]
    wanted = [("current", "In the game", [e.get("current"), *(e.get("others") or [])], "frames"),
              ("concept", "New version", [e.get("concept"), *(e.get("concept_others") or [])], "concept_frames")]
    wanted += [(f"kept{i}", k.get("label") or "Older version", [k.get("path")], "") for i, k in enumerate(kept)]
    out = []
    for slot, label, files, said in wanted:
        if not exists(files[0]):
            continue
        sides = config.get("turnarounds")
        cells = sides["cells"] if sides and re.search(sides["files"], str(files[0]).replace("\\", "/")) else None
        frames = 1 if cells else frame_count({**e, "shown": files[0]}, "shown", said, config)
        out.append({"slot": slot, "label": label, "url": url_for(files[0]), "dirs": directions(files),
                    "frames": frames, "fps": fps, "cells": cells})
    return out


def verdict(e, prefix=""):
    """'approved' / 'rejected' / 'pending' for an item that exists, None when there is nothing to review."""
    if e.get(prefix + "approved") is True:
        return "approved"
    if e.get(prefix + "rejected") is True:
        return "rejected"
    return "pending"


def stage(e):
    """Where an asset is in the pipeline, for the pill and the filters."""
    has_concept, has_model = exists(e.get("concept")), exists(e.get("preview")) or exists(e.get("glb"))
    has_art = exists(e.get("current"))
    if has_model and e.get("model_approved") is True:
        return "done"
    if has_model:
        return "model-to-review"
    if has_concept and e.get("approved") is True:
        return "concept-approved"
    if has_concept and e.get("rejected") is True:
        return "redo-concept"
    if has_concept:
        return "concept-to-review"
    if has_art and e.get("art_approved") is True:
        return "art-approved"
    if has_art and e.get("art_rejected") is True:
        return "redo-art"
    if has_art:
        return "art-to-review"
    return "needs-concept"


def row(key, e, effects=CONFIG.get("effects", {})):
    has_concept, has_model = exists(e.get("concept")), exists(e.get("preview")) or exists(e.get("glb"))
    has_art = exists(e.get("current"))
    return {
        "key": key, "effect": effects.get(Path(e.get("current") or "").name),
        "versions": versions(key, e),
        "name": e.get("name") or key, "category": e.get("category") or "Other",
        "current": url_for(e.get("current")), "concept": url_for(e.get("concept")),
        "preview": url_for(e.get("preview")), "glb": url_for(e.get("glb")),
        "work": e.get("work") or "", "note": e.get("note") or "", "stage": stage(e),
        "review": verdict(e) if has_concept else None, "reject_reason": e.get("reject_reason") or "",
        "model_review": verdict(e, "model_") if has_model else None,
        "model_reject_reason": e.get("model_reject_reason") or "",
        "art_review": verdict(e, "art_") if has_art and not has_concept and not has_model else None,
        "art_reject_reason": e.get("art_reject_reason") or "",
        "has_current": has_art, "has_concept": has_concept, "has_model": has_model,
    }


def summarize(rows):
    """What art exists and what is missing, for the top of the page."""
    count = lambda f: sum(1 for r in rows if f(r))  # noqa: E731
    return {
        "total": len(rows),
        "have_current": count(lambda r: r["has_current"]), "missing_current": count(lambda r: not r["has_current"]),
        "have_concept": count(lambda r: r["has_concept"]), "have_model": count(lambda r: r["has_model"]),
        "awaiting": count(lambda r: "pending" in (r["art_review"], r["review"], r["model_review"])),
        "approved": count(lambda r: "approved" in (r["art_review"], r["review"], r["model_review"])),
        "disapproved": count(lambda r: "rejected" in (r["art_review"], r["review"], r["model_review"])),
    }


def build_payload(path=CATALOG):
    entries, err = read_catalog(path)
    rows = [row(k, e) for k, e in entries.items()]
    order = {c: i for i, c in enumerate(CATEGORY_ORDER)}
    rows.sort(key=lambda r: (order.get(r["category"], len(order)), r["name"]))
    stages = {}
    for r in rows:
        stages[r["stage"]] = stages.get(r["stage"], 0) + 1
    cats = []
    for r in rows:
        if r["category"] not in cats:
            cats.append(r["category"])
    return {"timestamp": time.time(), "errors": [err] if err else [], "rows": rows, "categories": cats,
            "stages": stages, "summary": summarize(rows), "waiting": not Path(path).exists()}


def _update_entries(keys, mutate, feedback_line, path=CATALOG, feedback=FEEDBACK, now=None):
    """Re-read the catalog, apply mutate(key, entry) -> error or None to each key, write it atomically and log
    one feedback line per changed key. Concurrent art-session writes between requests are kept. -> (ok, msg)."""
    stamp = time.strftime("%Y-%m-%d %I:%M %p", time.localtime(now or time.time()))
    with _lock:
        try:
            raw = json.loads(Path(path).read_text(encoding="utf-8"))
        except (OSError, ValueError) as exc:
            return False, f"catalog not readable: {exc}"
        entries = raw.get("entries", {}) if isinstance(raw, dict) else {}
        for key in keys:
            e = entries.get(key)
            if not isinstance(e, dict):
                return False, f"unknown asset {key}"
            err = mutate(key, e, stamp)
            if err:
                return False, err
        tmp = Path(path).with_suffix(".json.tmp_review")
        tmp.write_text(json.dumps(raw, indent=1, ensure_ascii=False), encoding="utf-8")
        os.replace(tmp, path)
        _log(feedback, [{"at": stamp, "key": key, "name": entries[key].get("name") or key, **feedback_line(entries[key])}
                        for key in keys])
    return True, "saved"


def _log(feedback, lines):
    with open(feedback, "a", encoding="utf-8") as f:
        f.writelines(json.dumps(line, ensure_ascii=False) + "\n" for line in lines)


def _set_verdict(key, e, decision, reason, target, stamp):
    """Put one approve / reject on a catalog entry. -> why it cannot be, or None."""
    p = TARGETS[target]
    if target == "art" and not exists(e.get("current")):
        return f"{key} has no game art to review"
    if target == "model" and not (exists(e.get("preview")) or exists(e.get("glb"))):
        return f"{key} has no 3D model to review yet"
    if target == "concept" and not exists(e.get("concept")):
        return f"{key} has no concept to review yet"
    if decision == "approve":
        e.update({p + "approved": True, p + "rejected": False, p + "reviewed_at": stamp})
        e.pop(p + "reject_reason", None)
    else:
        e.update({p + "approved": False, p + "rejected": True, p + "reject_reason": reason, p + "reviewed_at": stamp})
    return None


def _verdict_line(e, decision, reason, target):
    return {"target": target, "decision": decision, "reason": reason,
            "file": e.get({"art": "current", "concept": "concept", "model": "preview"}[target])}


def apply_review(key, decision, reason="", target="concept", path=CATALOG, feedback=FEEDBACK, now=None):
    """Eric's own click: approve or disapprove one asset's game art, concept or model. Re-reads the catalog right
    before writing and replaces it atomically, so an art session's concurrent writes are kept. -> (ok, message)."""
    if decision not in ("approve", "reject"):
        return False, "decision must be approve or reject"
    if target not in TARGETS:
        return False, "target must be art, concept or model"
    reason = str(reason or "").strip()
    if decision == "reject" and not reason:
        return False, "say why, so the next version can be better"
    if len(reason) > REASON_MAX:
        return False, f"reason is longer than {REASON_MAX} characters"
    ok, msg = _update_entries([key], lambda k, e, stamp: _set_verdict(k, e, decision, reason, target, stamp),
                              lambda e: _verdict_line(e, decision, reason, target), path, feedback, now)
    if not ok:
        return ok, msg
    return True, "approved" if decision == "approve" else "disapproved"


def read_answers(path=ANSWERS):
    try:
        got = json.loads(Path(path).read_text(encoding="utf-8"))
        return got if isinstance(got, dict) else {}
    except (OSError, ValueError):
        return {}


def read_index(path=PAGE_INDEX):
    """What tools/build_review_page.py wrote with the page: {"key": the page's key, "answers": {answer id: [{key, target}]}}."""
    try:
        got = json.loads(Path(path).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {"key": "", "answers": {}}
    good = isinstance(got, dict) and isinstance(got.get("key"), str) and isinstance(got.get("answers"), dict)
    return got if good else {"key": "", "answers": {}}


def is_page_key(sent, path=PAGE_INDEX):
    """True only for the review page itself. Its Origin, "null", is also what any other file and a frame hidden in a
    web site send, so the page carries a key that only it holds."""
    key = read_index(path)["key"]
    return bool(key) and hmac.compare_digest(key.encode(), str(sent or "").encode())


def apply_answer(body, path=CATALOG, feedback=FEEDBACK, answers=ANSWERS, index=PAGE_INDEX, now=None):
    """One Approve / Disapprove from the offline review page, saved the moment it is pressed. The answer is kept by
    its page id (a creature's action, like "cyber_mutant:Walk", or a picture) in page_answers.json, and written to
    the catalog entries of the drawings it showed, so both pages agree. Which entries those are comes from the page
    index, never from what was sent. All of it is saved or none of it. -> (ok, message)."""
    aid, answer = body.get("id"), body.get("answer")
    note = str(body.get("note") or "").strip()
    if not isinstance(aid, str) or not aid or len(aid) > 200:
        return False, "bad answer id"
    if answer not in ("approve", "reject"):
        return False, "answer must be approve or reject"
    if len(note) > REASON_MAX:
        return False, f"note is longer than {REASON_MAX} characters"
    known = read_index(index)["answers"]
    if aid not in known:
        return False, "this page is out of date: open it again with HiVE WAR Review Page.bat"
    targets = {t["key"]: t["target"] for t in known[aid]}
    reason = note or (NO_NOTE if answer == "reject" else "")
    with _lock:
        stamp = time.strftime("%Y-%m-%d %I:%M %p", time.localtime(now or time.time()))
        try:
            saved = json.loads(Path(answers).read_text(encoding="utf-8")) if Path(answers).exists() else {}
            raw = json.loads(Path(path).read_text(encoding="utf-8")) if targets else None
        except (OSError, ValueError) as exc:
            return False, f"not readable, so nothing was changed: {exc}"
        lines = []
        for key, target in targets.items():
            e = raw["entries"].get(key)
            err = _set_verdict(key, e, answer, reason, target, stamp) if isinstance(e, dict) else f"unknown asset {key}"
            if err:
                return False, err
            lines.append({"at": stamp, "key": key, "name": e.get("name") or key, **_verdict_line(e, answer, reason, target)})
        saved[aid] = {"answer": answer, "note": note, "at": stamp}
        try:
            _write_together({**({path: raw} if targets else {}), answers: saved})
        except OSError as exc:
            return False, f"could not save: {exc}"
        # with nothing in the catalog to carry it, the feedback log is where the answer is read from
        _log(feedback, lines or [{"at": stamp, "key": aid, "target": "page", "decision": answer, "reason": note}])
    return True, "saved"


def _write_together(files):
    """Write {path: data} as JSON, each file replaced whole. If one cannot be, the ones before it are put back."""
    temps = {Path(p): Path(p).with_name(Path(p).name + ".tmp_answer") for p in files}
    before = {p: p.read_bytes() if p.exists() else None for p in temps}
    done = []
    try:
        for path, data in files.items():
            temps[Path(path)].write_text(json.dumps(data, indent=1, ensure_ascii=False), encoding="utf-8")
        for path, tmp in temps.items():
            os.replace(tmp, path)
            done.append(path)
    except OSError:
        for path in done:
            if before[path] is None:
                path.unlink()
            else:
                path.write_bytes(before[path])
        raise
    finally:
        for tmp in temps.values():
            tmp.unlink(missing_ok=True)


PAGE = r"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>__TITLE__ assets</title>
<script type="module" src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"></script>
<style>
body{margin:0;background:#1d1c1a;color:#eee;font:15px/1.4 Segoe UI,sans-serif}
header{position:sticky;top:0;z-index:5;background:#1d1c1a;padding:10px 28px;display:flex;flex-direction:column;gap:8px;border-bottom:1px solid #333}
.hl{display:flex;gap:16px;align-items:center;flex-wrap:wrap}.links{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}
h1{margin:0;font-size:24px} h2{margin:22px 28px 10px;font-size:19px;color:#e0a030} h3{margin:16px 28px 6px;font-size:15px;color:#ccc} .dim{color:#999}
.sum{display:flex;gap:10px;padding:0 28px 8px;flex-wrap:wrap}.sum div{background:#2a2926;border-radius:6px;padding:6px 14px}.sum b{font-size:20px;display:block}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,900px),1fr));gap:8px;padding:0 28px}
.row{display:grid;grid-template-columns:var(--cols);gap:8px;align-items:center;overflow-wrap:anywhere;background:#2a2926;border-radius:6px;padding:6px}
.og{width:128px;height:128px;object-fit:contain;background:#555;border-radius:4px}
.nw{width:128px;height:128px;object-fit:contain;background:#bdbdbd;border-radius:4px}
model-viewer{width:128px;height:128px;background:#bdbdbd}
.none{width:128px;height:96px;display:flex;align-items:center;justify-content:center;background:#3a2222;color:#d88;border-radius:4px;font-size:12px;text-align:center}
.none.blank{background:none;color:#777;border:1px dashed #444;box-sizing:border-box}
.small{font-size:12px;color:#aaa} .pill{display:inline-block;font-size:11px;padding:1px 8px;border-radius:9px;margin-left:6px}
.done{background:#2f6b33;color:#dfd}.art-to-review,.concept-to-review,.model-to-review{background:#b08800;color:#fff7cc;font-weight:bold}
.art-approved,.concept-approved{background:#2f4f6b;color:#def}.redo-art,.redo-concept{background:#6b5a2f;color:#fed}.needs-concept{background:#6b2f2f;color:#fdd}
.rv{margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.rv button{border:0;border-radius:5px;padding:6px 14px;font-weight:600;cursor:pointer;font-size:13px}
.rv .ap{background:#2f6b33;color:#dfd}.rv .ap:hover{background:#3d8a43}.rv .rj{background:#7a2c2c;color:#fdd}.rv .rj:hover{background:#9a3838}
.rv .ok{color:#7fd17f;font-weight:600}.rv .no{color:#f08a8a;font-weight:600}.rv .wait{color:#f0c040;font-weight:600}
.rv textarea{width:100%;min-height:60px;background:#1d1c1a;color:#eee;border:1px solid #666;border-radius:5px;padding:6px;font:13px Segoe UI,sans-serif}
.rv .vt{color:#d8c9a3;margin-right:4px}.why{width:100%;font-size:12px;color:#f0b0b0;font-style:italic}.rv .msg{font-size:12px;color:#f0c040}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,560px),1fr));gap:8px;padding:0 28px}
.card{display:grid;grid-template-columns:130px minmax(0,1fr);overflow-wrap:anywhere;gap:8px;align-items:start;background:#2a2926;border-radius:6px;padding:6px}
.warn{margin:8px 28px;padding:8px 12px;background:#4a3a1a;border-radius:6px}.err{background:#742727}
.row img,.card img,[data-glb]{cursor:zoom-in}
.card.two{grid-template-columns:130px 130px minmax(0,1fr)}
.pic{position:relative;display:block}.tag{position:absolute;left:4px;bottom:4px;background:#141312d9;color:#ffd27a;font-size:11px;padding:1px 7px;border-radius:9px;pointer-events:none}
h2,h3,.card,#playtest-marks{scroll-margin-top:var(--head,110px)}
nav{display:flex;flex-wrap:wrap;gap:6px}header a{background:#2a2926;border:1px solid #444;border-radius:5px;padding:6px 13px;color:#ddd;text-decoration:none}
header a:hover{border-color:#e0a030}header a:focus-visible{outline:2px solid #ffd27a}nav a.todo{background:#e0a030;color:#141312;font-weight:700;border-color:#e0a030}nav a.clear{color:#7fd17f}
.fx{background:#2a3d52;color:#def;border:0;border-radius:5px;padding:6px 14px;margin-top:6px;font-weight:600;cursor:pointer}.fx:hover{background:#38536f}
.rv a{color:#f0c040}
.sheet{width:128px;height:128px;border-radius:4px;background-color:#555;background-repeat:no-repeat;background-size:calc(var(--n)*100%) 100%;animation:sheet var(--t) steps(var(--n),jump-none) infinite;cursor:zoom-in;border:0;padding:0}
@keyframes sheet{from{background-position-x:0}to{background-position-x:100%}}
.ang{font-size:12px;color:#aaa;margin-top:4px}
@media (max-width:920px){header{padding:8px 12px}h1{font-size:18px}.hl{gap:6px 10px}.links{margin-left:0}nav{flex-wrap:nowrap;overflow-x:auto}header a{white-space:nowrap;padding:8px 12px}
h2{margin:18px 12px 8px}.sum,.grid,.cards{padding-left:12px;padding-right:12px}.grid,.cards{grid-template-columns:1fr}.row{grid-template-columns:repeat(3,minmax(0,128px))}.row>div:last-child{grid-column:1/-1}
.og,.nw,.sheet{width:100%;height:auto;aspect-ratio:1}.none{width:100%}.card{grid-template-columns:110px minmax(0,1fr)}.card.two{grid-template-columns:1fr 1fr}.card.two>div:last-child{grid-column:1/-1}.rv button,.fx{padding:10px 16px}}
</style></head><body>
<header><div class="hl"><h1>__TITLE__ assets</h1><span id="fresh" class="dim" role="status">Waiting for data</span><div class="links" id="links"></div></div>
<nav id="nav" aria-label="Sections"></nav></header>
<div id="warn"></div>
<div id="rows"></div><div id="todo"></div>
<h2>Totals</h2><div class="sum" id="sum"></div>
<section id="playtest-marks" aria-label="Playtest marks" style="padding:0 28px"></section>
<div style="height:40px"></div>
<script src="/asset_viewer.js"></script>
<script>
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=__CONFIG__;
let D=null,serverAt=0,failed=false;const OPEN={},TXT={},MSG={};let held=false;
// A game without one 3D model, and without "models": true in page.json, is a 2D game: the page never mentions 3D.
const in3D=()=>C.models||!!D.summary.have_model;
const LABEL=()=>{const next=in3D()?' · 3D next':'';return {'art-to-review':'awaiting approval','art-approved':'look approved'+next,'redo-art':'being redrawn','needs-concept':'no art yet','concept-to-review':in3D()?'concept awaiting approval':'new version awaiting approval','redo-concept':'being redrawn again','concept-approved':in3D()?'concept approved · 3D next':'new version approved','model-to-review':'3D awaiting approval','done':'done'}};
const TLABEL=t=>({art:'Game art',concept:in3D()?'Concept art':'New version',model:'3D model'})[t];
const PH={art:'Why? What would you want instead? (colour, shape, mood, funnier, scarier, more 3D...)',concept:'Why? What would you want instead? (colour, shape, pose, mood...)',model:'What is wrong with the 3D model? (shape, proportions, texture, how it moves...)'};
const SAVED=t=>t==='model'?'Saved: model approved.':in3D()?'Saved: approved. The 3D model will be built from this look.':t==='concept'?'Saved: approved. It goes into the game next.':'Saved: approved.';
setInterval(()=>{const s=serverAt?Math.max(0,Math.floor(Date.now()/1000-serverAt)):999;
 document.getElementById('fresh').textContent=serverAt?'updated '+s+'s ago'+(failed?' · fetch failed':''):'Waiting for data';
 document.querySelector('header').style.background=failed||s>15?'#742727':'#1d1c1a'},1000);
const states=r=>[['art',r.art_review,r.art_reject_reason],['concept',r.review,r.reject_reason],['model',r.model_review,r.model_reject_reason]].filter(x=>x[1]);
const pending=r=>states(r).some(x=>x[1]==='pending');
function verdictHtml(k,t,state,reason){const id=k+'|'+t,ek=esc(k);
 const st=state==='approved'?'<span class="ok">✓ Approved</span>':state==='rejected'?'<span class="no">✗ Disapproved</span>':'<span class="wait">Awaiting your review</span>';
 const why=state==='rejected'&&reason?`<div class="why">Your reason: ${esc(reason)}</div>`:'';
 const box=OPEN[id]?`<textarea data-txt="${esc(id)}" placeholder="${PH[t]}">${esc(TXT[id]||'')}</textarea><button class="rj" data-send="${ek}" data-t="${t}">Send disapproval</button><button data-cancel="${esc(id)}">Cancel</button>`:'';
 const btns=OPEN[id]?'':`${state!=='approved'?`<button class="ap" data-ap="${ek}" data-t="${t}">Approve</button>`:''}<button class="rj" data-rj="${ek}" data-t="${t}">${state==='rejected'?'Change reason':'Disapprove'}</button>`;
 return `<div class="rv"><b class="vt">${TLABEL(t)}:</b> ${st}${btns}${box}${why}${MSG[id]?`<div class="msg">${esc(MSG[id])}</div>`:''}</div>`}
const reviewHtml=r=>states(r).map(([t,s,why])=>verdictHtml(r.key,t,s,why)).join('');
// What still waits is decided in one place, the Awaiting approval section; the asset's own row links there.
const rowReview=r=>pending(r)?`<div class="rv"><a href="#a-${esc(r.key)}">Waiting for your approval: decide</a></div>`:reviewHtml(r);
const fxHtml=r=>r.effect?`<button class="fx" data-fx="${esc(r.effect)}">Watch its blast</button>`:'';
async function sendReview(k,t,decision,reason){const id=k+'|'+t;MSG[id]='Saving…';held=false;draw();
 try{const res=await fetch('/api/review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:k,target:t,decision,reason})});
  const j=await res.json();if(j.ok){delete OPEN[id];delete TXT[id];MSG[id]=decision==='approve'?SAVED(t):'Saved: disapproved. Your reason goes to the art session.';tick.k=null;await tick()}else{MSG[id]=j.message||'Not saved'}}
 catch(e){MSG[id]='Not saved: '+e}draw()}
document.addEventListener('click',e=>{const t=e.target;if(!(t instanceof HTMLElement))return;const tg=t.dataset.t||'art';
 if(t.dataset.ap){sendReview(t.dataset.ap,tg,'approve','')}
 else if(t.dataset.rj){const id=t.dataset.rj+'|'+tg;OPEN[id]=true;draw();const a=document.querySelector(`textarea[data-txt="${CSS.escape(id)}"]`);if(a)a.focus()}
 else if(t.dataset.cancel){delete OPEN[t.dataset.cancel];draw()}
 else if(t.dataset.send){const id=t.dataset.send+'|'+tg;if(!(TXT[id]||'').trim()){MSG[id]='Please type why first.';draw();return}sendReview(t.dataset.send,tg,'reject',TXT[id])}});
document.addEventListener('click',e=>{const t=e.target;if(!(t instanceof HTMLElement)||!t.closest('#rows,#todo'))return;
 const name=t.closest('.row,.card')?.querySelector('b')?.textContent||'';
 if(t.dataset.fx)AssetViewer.open({title:name+': blast',effect:C.effect_url+encodeURIComponent(t.dataset.fx)});
 else if(t.dataset.glb)AssetViewer.open({title:name,glb:t.dataset.glb});
 else if(t.dataset.art){const r=D.rows.find(x=>x.key===t.dataset.art);AssetViewer.open({title:name,versions:r.versions,start:r.versions.findIndex(v=>v.slot===t.dataset.slot)})}
 else if(t instanceof HTMLImageElement)AssetViewer.open({title:name,image:t.src})});
document.addEventListener('input',e=>{const t=e.target;if(t instanceof HTMLTextAreaElement&&t.dataset.txt)TXT[t.dataset.txt]=t.value});
document.addEventListener('focusout',()=>{if(held){held=false;setTimeout(draw,0)}});
const img=(c,u)=>u?`<img class="${c}" src="${u}" loading="lazy" alt="">`:'';
// The game's own art: an animation sheet plays in place; one drawn from several sides says which it has.
const ver=(r,slot)=>r.versions.find(v=>v.slot===slot);
function play(c,r,slot){const v=ver(r,slot),open=`data-art="${esc(r.key)}" data-slot="${slot}"`,n=v.cells?v.cells.length:v.frames;
 if(n<2)return `<img class="${c}" src="${v.url}" loading="lazy" alt="" ${open}>`;
 const still=v.cells?`animation:none;background-position-x:${Math.max(0,v.cells.indexOf('s'))/(n-1)*100}%;`:'';
 return `<button class="sheet" aria-label="Open ${esc(r.name)}" ${open} style="--n:${n};--t:${n/v.fps}s;${still}background-image:url('${v.url}')"></button>`}
const art=(c,r)=>play(c,r,'current'),concept=r=>play('nw',r,'concept');
const angles=r=>{const v=ver(r,'current');if(!v)return '';const d=v.cells||Object.keys(v.dirs).filter(Boolean);
 return d.length||v.frames>1?`<div class="ang">${v.frames>1?`${v.frames} frames at ${v.fps} a second. `:''}${d.length?'Angles: '+AssetViewer.COMPASS.filter(x=>d.includes(x)).join(', '):'One angle only'}</div>`:''};
function model(r){return r.preview?`<img class="nw" src="${r.preview}" ${r.glb?`data-glb="${r.glb}" title="Click to turn it and play its animations"`:''}>`:r.glb?`<div class="nw" data-glb="${r.glb}" style="display:flex;align-items:center;justify-content:center;font-size:12px;cursor:pointer">click: 3D</div>`:'<div class="none">no 3D model</div>'}
const pill=r=>`<span class="pill ${r.stage}">${LABEL()[r.stage]||r.stage}</span>`;
const notes=r=>[r.review==='pending'&&r.art_reject_reason?'<b>You said about the old one:</b> '+esc(r.art_reject_reason):'',r.work?'<b>Work:</b> '+esc(r.work):'',r.note?esc(r.note):''].filter(Boolean).join('<br>');
function rowHtml(r){return `<div class="row">${r.current?art('og',r):'<div class="none">no game art yet</div>'}${D.summary.have_concept?(r.concept?concept(r):`<div class="none${in3D()?'':' blank'}">${in3D()?'no concept':'no new version'}</div>`):''}${in3D()?model(r):''}<div><b>${esc(r.name)}</b>${pill(r)}<div class="small" style="white-space:normal">${notes(r)}</div>${angles(r)}${fxHtml(r)}${rowReview(r)}</div></div>`}
// The newest picture, beside what it replaces.
function cardHtml(r){const two=[r.current&&['In the game',art('og',r)],r.concept&&[in3D()?'Concept':'New version',concept(r)],(r.preview||r.glb)&&['3D',model(r)]].filter(Boolean).filter((x,i,all)=>i===0||i===all.length-1);
 const pics=two.map(([tag,pic])=>`<span class="pic">${pic}${two.length>1?`<span class="tag">${tag}</span>`:''}</span>`).join('')||'<div class="none">no picture</div>';
 return `<div class="card${two.length>1?' two':''}" id="a-${esc(r.key)}">${pics}<div><b>${esc(r.name)}</b>${pill(r)}<div class="small" style="white-space:normal">${notes(r)}</div>${angles(r)}${fxHtml(r)}${reviewHtml(r)}</div></div>`}
function draw(){if(!D)return;
 if(document.activeElement instanceof HTMLTextAreaElement){held=true;return}
 document.getElementById('warn').innerHTML=(D.waiting?'<div class="warn">Waiting for data: art_review/catalog.json not written yet.</div>':'')+D.errors.map(e=>`<div class="warn err">Read error: ${esc(e)}</div>`).join('');
 const s=D.summary,pillOf=(c,n)=>`<span class="pill ${c}" style="margin:0">${n}</span>`;
 document.getElementById('rows').style.setProperty('--cols','140px '+'130px '.repeat(!!s.have_concept+!!in3D())+'minmax(0,1fr)');
 document.getElementById('sum').innerHTML=[[s.total,'assets'],[s.have_current,'have game art'],[s.missing_current,'no game art yet'],[s.have_concept,in3D()?'concepts':'new versions'],[s.have_model,'3D models'],[s.approved,pillOf('done','approved')],[s.disapproved,pillOf('redo-art','disapproved')],[s.awaiting,'awaiting your review']].filter(([n])=>n).map(([n,what])=>`<div><b>${n}</b>${what}</div>`).join('');
 const g={};for(const r of D.rows)(g[r.category]=g[r.category]||[]).push(r);
 const todo=D.rows.filter(pending);
 document.getElementById('nav').innerHTML=`<a href="#s-todo" class="${todo.length?'todo':'clear'}">${todo.length?`Waiting for your approval (${todo.length})`:'Nothing waiting for approval'}</a>`+D.categories.map(k=>`<a href="#c-${esc(k)}">${esc(k)}</a>`).join('')+'<a href="#playtest-marks">Playtest marks</a>';
 document.getElementById('links').innerHTML=C.links.map(([text,url])=>`<a href="${esc(url)}" target="_blank">${esc(text)}</a>`).join('');
 document.getElementById('rows').innerHTML=D.categories.map(k=>`<h2 id="c-${esc(k)}">${esc(k)} (${g[k].length})</h2><div class="grid">${g[k].map(rowHtml).join('')}</div>`).join('')||'<div class="dim" style="padding:0 28px">No assets to show.</div>';
 document.getElementById('todo').innerHTML=todo.length?`<h2 id="s-todo">Waiting for your approval (${todo.length})</h2><div class="cards">${todo.map(cardHtml).join('')}</div>`:'<h2 id="s-todo" style="color:#7fd17f">Nothing waiting for your approval</h2>'}
async function tick(){try{const res=await fetch('/api/data',{signal:AbortSignal.timeout(3500)});if(!res.ok)throw Error(res.status);D=await res.json();serverAt=D.timestamp;failed=false;
 const k=JSON.stringify([D.rows,D.errors]);if(k!==tick.k){tick.k=k;draw()}else if(held&&!(document.activeElement instanceof HTMLTextAreaElement)){held=false;draw()}}catch(e){failed=true}}
new ResizeObserver(([h])=>document.documentElement.style.setProperty('--head',h.target.offsetHeight+8+'px')).observe(document.querySelector('header'));
tick();setInterval(tick,4000);
</script>
<script src="/marks.js"></script>
<script>PlaytestMarks.mount(document.getElementById('playtest-marks'))</script></body></html>"""


def page_html(config=CONFIG):
    shown = {"links": config.get("links", []), "effect_url": config.get("effect_url", ""),
             "models": bool(config.get("models"))}
    return (PAGE.replace("__TITLE__", html.escape(config["title"]))
            .replace("__CONFIG__", json.dumps(shown).replace("<", "\\u003c")))


NO_KEY = b'{"ok":false,"message":"this page is out of date: open it again with HiVE WAR Review Page.bat"}'


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def handle(self):
        try:
            super().handle()
        except ConnectionError:
            pass  # the browser left before the answer was sent; nobody is there to tell

    def from_file_page(self):
        return self.headers.get("Origin") == FILE_PAGE

    def has_page_key(self):
        return is_page_key(self.headers.get(KEY_HEADER), PAGE_INDEX)

    def send(self, code, body, ctype):
        self.send_response(code)
        if self.from_file_page():  # the offline review page, opened from disk, may read the answer
            self.send_header("Access-Control-Allow-Origin", FILE_PAGE)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store" if ctype.startswith(("application/json", "text/html")) else "max-age=60")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        """The browser asks first before the offline page may send its key: only answers, in and out."""
        if urllib.parse.urlparse(self.path).path not in ("/api/answer", "/api/answers") or not self.from_file_page():
            return self.send(403, b"not allowed", "text/plain")
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", FILE_PAGE)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", f"Content-Type, {KEY_HEADER}")
        self.send_header("Access-Control-Max-Age", "600")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_POST(self):
        route = urllib.parse.urlparse(self.path).path
        if self.from_file_page() and route != "/api/answer":
            return self.send(403, b'{"ok":false,"message":"not allowed"}', "application/json")
        if route == "/api/answer" and not self.has_page_key():
            return self.send(403, NO_KEY, "application/json")
        if route not in ("/api/review", "/api/mark", "/api/answer"):
            return self.send(404, b"not found", "text/plain")
        if self.headers.get_content_type() != "application/json":  # another web site cannot send this without asking
            return self.send(415, b'{"ok":false,"message":"send JSON"}', "application/json")
        try:
            n = int(self.headers.get("Content-Length") or 0)
            if n <= 0 or n > 16384:
                return self.send(400, b'{"ok":false,"message":"bad request size"}', "application/json")
            body = json.loads(self.rfile.read(n))
            if not isinstance(body, dict):
                return self.send(400, b'{"ok":false,"message":"bad request"}', "application/json")
            if route == "/api/answer":  # Approve / Disapprove on the offline review page
                ok, msg = apply_answer(body, CATALOG, FEEDBACK, ANSWERS, PAGE_INDEX)
            elif route == "/api/mark":  # Confirm / Correct on a marked headset shot
                ok, msg = marks.BOARD.answer(body.get("id"), body.get("answer"), body.get("text", ""))
            elif not isinstance(body.get("key"), str):
                return self.send(400, b'{"ok":false,"message":"bad request"}', "application/json")
            else:
                ok, msg = apply_review(body["key"], body.get("decision"), body.get("reason", ""), body.get("target") or "concept")
            self.send(200 if ok else 400, json.dumps({"ok": ok, "message": msg}).encode(), "application/json")
        except (ValueError, OSError) as exc:
            self.send(400, json.dumps({"ok": False, "message": str(exc)}).encode(), "application/json")

    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        try:
            if u.path in ("/", "/index.html"):
                return self.send(200, page_html().encode(), "text/html; charset=utf-8")
            if u.path == "/api/answers":
                if not self.has_page_key():
                    return self.send(403, NO_KEY, "application/json")
                return self.send(200, json.dumps(read_answers(ANSWERS)).encode(), "application/json")
            if self.from_file_page():
                return self.send(403, b"not allowed", "text/plain")
            if u.path == "/api/data":
                return self.send(200, json.dumps(build_payload()).encode(), "application/json")
            if u.path in ("/marks.js", "/asset_viewer.js"):
                return self.send(200, (ROOT / "tools" / u.path[1:]).read_bytes(), "text/javascript; charset=utf-8")
            if u.path.startswith("/game/"):
                p = game_file(urllib.parse.unquote(u.path[len("/game/"):]))
                if p is None:
                    return self.send(404, b"not found", "text/plain")
                ctype = "text/javascript" if p.suffix == ".js" else mimetypes.guess_type(p.name)[0] or "application/octet-stream"
                return self.send(200, p.read_bytes(), ctype)
            if u.path == "/api/marks":
                return self.send(200, json.dumps(marks.BOARD.shots()).encode(), "application/json")
            if u.path == "/api/marks/img":
                q = urllib.parse.parse_qs(u.query)
                p = marks.BOARD.image(q.get("id", [""])[0], q.get("kind", [""])[0])
                if p is None:
                    return self.send(404, b"not found", "text/plain")
                return self.send(200, p.read_bytes(), "image/png")
            if u.path == "/f":
                p = safe_file(urllib.parse.parse_qs(u.query).get("p", [""])[0])
                if p is None or p.suffix.lower() not in SHOWN_TYPES:
                    return self.send(404, b"not found", "text/plain")
                ctype = "model/gltf-binary" if p.suffix == ".glb" else (mimetypes.guess_type(p.name)[0] or "application/octet-stream")
                return self.send(200, p.read_bytes(), ctype)
            self.send(404, b"not found", "text/plain")
        except ConnectionError:
            raise
        except Exception as exc:  # a bad file must not stop the page refreshing
            self.send(500, str(exc).encode(), "text/plain")


if __name__ == "__main__":
    print(f"ART_REVIEW http://127.0.0.1:{PORT}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()

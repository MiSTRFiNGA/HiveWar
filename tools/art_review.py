"""HiVE WAR art review page: http://127.0.0.1:3466  (stdlib only; same idea as the Zelda II page)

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
"""
import json
import mimetypes
import os
import threading
import time
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import art_views
import marks  # Playtest marks, same module as the Cul-de-Sac page

PORT = 3466  # claimed in D:/Drive/AI/_shared/port_registry.json
ROOT = Path(__file__).resolve().parent.parent
CATALOG = ROOT / "art_review" / "catalog.json"
FEEDBACK = ROOT / "art_review" / "feedback.jsonl"
SERVE_ROOTS = [ROOT, Path(r"D:\Tests").resolve()]
CATEGORY_ORDER = ["Player and squad", "Enemies", "Bosses", "Weapons and perks", "Levels", "Props",
                  "Title and icons", "Other", "Unused (shipped, not referenced)"]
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
    except OSError:
        return False


def url_for(p):
    return "/f?p=" + urllib.parse.quote(str(resolve(p)), safe="") if exists(p) else None


def safe_file(raw, roots=None):
    """An existing file inside the allowed roots, else None (no traversal, no other drives, no directories)."""
    if not raw:
        return None
    try:
        p = Path(raw).resolve()
    except (OSError, ValueError):
        return None
    return p if p.is_file() and any(p.is_relative_to(r) for r in (roots or SERVE_ROOTS)) else None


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


def versions(key, e):
    """Every picture of an asset the large viewer can switch between: the game's art, a proposal, kept originals, 3D."""
    out = [art_views.spec(key, [e.get("current"), *(e.get("others") or [])], url_for, "In the game"),
           art_views.spec(key, [e.get("concept"), *(e.get("concept_others") or [])], url_for, "New version")]
    out += [art_views.spec(key, [a.get("path")], url_for, a.get("label") or "Kept original") for a in e.get("kept") or []]
    if exists(e.get("glb")):
        preview = art_views.spec(key, [e.get("preview")], url_for) or {}
        out.append({**preview, "label": "3D model", "model": url_for(e["glb"])})
    return [v for v in out if v]


def row(key, e):
    has_concept, has_model = exists(e.get("concept")), exists(e.get("preview")) or exists(e.get("glb"))
    has_art = exists(e.get("current"))
    return {
        "key": key, "name": e.get("name") or key, "category": e.get("category") or "Other",
        "current": url_for(e.get("current")), "concept": url_for(e.get("concept")),
        "preview": url_for(e.get("preview")), "glb": url_for(e.get("glb")),
        "work": e.get("work") or "", "note": e.get("note") or "", "stage": stage(e),
        "review": verdict(e) if has_concept else None, "reject_reason": e.get("reject_reason") or "",
        "model_review": verdict(e, "model_") if has_model else None,
        "model_reject_reason": e.get("model_reject_reason") or "",
        "art_review": verdict(e, "art_") if has_art and not has_concept and not has_model else None,
        "art_reject_reason": e.get("art_reject_reason") or "",
        "has_current": has_art, "has_concept": has_concept, "has_model": has_model,
        "versions": versions(key, e),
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
        with open(feedback, "a", encoding="utf-8") as f:
            for key in keys:
                f.write(json.dumps({"at": stamp, "key": key, "name": entries[key].get("name") or key,
                                    **feedback_line(entries[key])}, ensure_ascii=False) + "\n")
    return True, "saved"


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
    p = TARGETS[target]

    def mutate(key, e, stamp):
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

    ok, msg = _update_entries([key], mutate, lambda e: {"target": target, "decision": decision, "reason": reason,
                                                        "file": e.get({"art": "current", "concept": "concept", "model": "preview"}[target])},
                              path, feedback, now)
    if not ok:
        return ok, msg
    return True, "approved" if decision == "approve" else "disapproved"


PAGE = Path(__file__).with_name("art_review.html")  # read on every request, so a layout change needs no restart
SCRIPTS = ("/marks.js", "/asset_viewer.js")


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send(self, code, body, ctype):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store" if ctype.startswith(("application/json", "text/html", "text/javascript")) else "max-age=60")
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        route = urllib.parse.urlparse(self.path).path
        if route not in ("/api/review", "/api/mark"):
            return self.send(404, b"not found", "text/plain")
        try:
            n = int(self.headers.get("Content-Length") or 0)
            if n <= 0 or n > 16384:
                return self.send(400, b'{"ok":false,"message":"bad request size"}', "application/json")
            body = json.loads(self.rfile.read(n))
            if not isinstance(body, dict):
                return self.send(400, b'{"ok":false,"message":"bad request"}', "application/json")
            if route == "/api/mark":  # Confirm / Correct on a marked headset shot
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
                return self.send(200, PAGE.read_bytes(), "text/html; charset=utf-8")
            if u.path == "/api/data":
                return self.send(200, json.dumps(build_payload()).encode(), "application/json")
            if u.path in SCRIPTS:
                return self.send(200, (ROOT / "tools" / u.path[1:]).read_bytes(), "text/javascript; charset=utf-8")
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
                if p is None:
                    return self.send(404, b"not found", "text/plain")
                ctype = "model/gltf-binary" if p.suffix == ".glb" else (mimetypes.guess_type(p.name)[0] or "application/octet-stream")
                return self.send(200, p.read_bytes(), ctype)
            self.send(404, b"not found", "text/plain")
        except Exception as exc:  # a bad file must not stop the page refreshing
            self.send(500, str(exc).encode(), "text/plain")


if __name__ == "__main__":
    print(f"ART_REVIEW http://127.0.0.1:{PORT}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()

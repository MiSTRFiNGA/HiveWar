"""Copied from the Zelda 1 gallery (D:/Dev/Zelda-Media/Gallery/tools/marks.py); only BOARD and the default
files differ. Playtest marks: Eric's marked-up headset screenshots, the agent's reading of each, and his Confirm / Correct answers.

Built to be copied as is by the Zelda II and Cul-de-Sac pages: make a `Board(...)` with that game's folders.

Files (one writer each):
- The rigging agent pulls each shot into `<team>/<game>_<YYYY-MM-DD>/eric_marks/` as
  "<stem> marked.png" + "<stem> raw.png", and appends its reading to `readings.jsonl` in the same folder:
      {"shot": "<stem>", "reading": "what it thinks he marked", "at": "2026-12-13 03:45 PM"}
      {"shot": "<stem>", "fixed": "what changed + commit", "at": "..."}        (once the fix is in)
  The last line for each field wins. Any other file in the folder is ignored.
- This page writes Eric's answers to `marks.json` (keyed "<folder>/<stem>") and a line per click to
  `marks_log.jsonl`, both beside index.html. Agents read them, or GET /api/marks for everything merged.

Status: new (no answer) -> confirmed / corrected (his answer) -> fixed (agent's fix line). A correction made
after the fix puts the shot back to corrected.
"""
import json
import os
import re
import threading
import time
from pathlib import Path

GALLERY = Path(__file__).resolve().parent.parent / "art_review"   # answers live beside catalog.json
TEXT_MAX = 2000
STAMP = "%Y-%m-%d %I:%M %p"
MARKED, RAW = " marked.png", " raw.png"
NAME_RE = re.compile(r"^[A-Za-z0-9_\-]{1,80}$")           # dated folder names, e.g. z1_2026-12-13
STEM_RE = re.compile(r"^[A-Za-z0-9 _\-]{1,120}$")


def _epoch(stamp):
    try:
        return time.mktime(time.strptime(str(stamp), STAMP))
    except (TypeError, ValueError):
        return None


def _load_json(path):
    try:
        data = json.loads(Path(path).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    return data if isinstance(data, dict) else {}


def read_readings(folder):
    """{stem: {"reading", "reading_at", "fixed", "fixed_at"}} from a folder's readings.jsonl (last line wins)."""
    out = {}
    try:
        lines = (Path(folder) / "readings.jsonl").read_text(encoding="utf-8").splitlines()
    except OSError:
        return out
    for line in lines:
        try:
            r = json.loads(line)
        except ValueError:
            continue                          # a half-written line must not hide the rest
        if not isinstance(r, dict) or not isinstance(r.get("shot"), str):
            continue
        d = out.setdefault(r["shot"], {})
        for field in ("reading", "fixed"):
            if r.get(field):
                d[field], d[field + "_at"] = str(r[field]), str(r.get("at", ""))
    return out


def status(answer, reading):
    """'new', 'confirmed', 'corrected' or 'fixed' for one shot."""
    answer, reading = answer or {}, reading or {}
    if reading.get("fixed"):
        fixed_t, ans_t = _epoch(reading.get("fixed_at")), _epoch(answer.get("at"))
        reopened = answer.get("answer") == "correct" and fixed_t and ans_t and ans_t > fixed_t
        if not reopened:
            return "fixed"
    return {"confirm": "confirmed", "correct": "corrected"}.get(answer.get("answer"), "new")


class Board:
    """One game's playtest marks. `team` holds the dated folders; `pattern` picks this game's ones."""

    def __init__(self, team, pattern="*", store=None, log=None):
        self.team = Path(team)
        self.pattern = pattern
        self.store = Path(store or GALLERY / "marks.json")
        self.log = Path(log or GALLERY / "marks_log.jsonl")
        self._lock = threading.Lock()

    def folders(self):
        return sorted(p for p in self.team.glob(f"{self.pattern}/eric_marks") if p.is_dir())

    def shots(self):
        """Every shot, newest first, with the agent's reading, Eric's answer and the status."""
        answers = _load_json(self.store)
        out = []
        for folder in self.folders():
            readings = read_readings(folder)
            name = folder.parent.name
            for marked in folder.glob("*" + MARKED):
                stem = marked.name[: -len(MARKED)]
                sid = f"{name}/{stem}"
                raw = folder / (stem + RAW)
                ans, rd = answers.get(sid) or {}, readings.get(stem) or {}
                out.append({
                    "id": sid, "folder": name, "stem": stem, "t": int(marked.stat().st_mtime),
                    "has_raw": raw.is_file(), "reading": rd.get("reading"), "reading_at": rd.get("reading_at"),
                    "fixed": rd.get("fixed"), "fixed_at": rd.get("fixed_at"),
                    "answer": ans.get("answer"), "text": ans.get("text"), "at": ans.get("at"),
                    "status": status(ans, rd),
                })
        # Newest first: by date folder, then by the headset's shot number (pulled files share one mtime).
        out.sort(key=lambda s: (s["folder"].rsplit("_", 1)[-1], s["t"], s["stem"]), reverse=True)
        return out

    def image(self, sid, kind):
        """Path of one shot's marked or raw image, or None. Only files inside this board's folders."""
        if kind not in ("marked", "raw") or not isinstance(sid, str) or sid.count("/") != 1:
            return None
        name, stem = sid.split("/")
        if not NAME_RE.match(name) or not STEM_RE.match(stem):
            return None
        folder = self.team / name / "eric_marks"
        if folder not in self.folders():
            return None
        p = folder / (stem + (MARKED if kind == "marked" else RAW))
        return p if p.is_file() else None

    def answer(self, sid, answer, text="", now=None):
        """Record Confirm or Correct. -> (ok, message). Re-reads under a lock and replaces the file atomically."""
        if answer not in ("confirm", "correct"):
            return False, "answer must be confirm or correct"
        if self.image(sid, "marked") is None:
            return False, "unknown shot"
        text = str(text or "").strip()
        if answer == "correct" and not text:
            return False, "say what you actually marked"
        if len(text) > TEXT_MAX:
            return False, f"correction is longer than {TEXT_MAX} characters"
        entry = {"answer": answer, "at": time.strftime(STAMP, time.localtime(now or time.time()))}
        if text:
            entry["text"] = text
        with self._lock:
            data = _load_json(self.store)
            data[sid] = entry
            tmp = self.store.with_suffix(".json.tmp")
            tmp.write_text(json.dumps(data, indent=1, ensure_ascii=False, sort_keys=True), encoding="utf-8")
            os.replace(tmp, self.store)
            with open(self.log, "a", encoding="utf-8") as f:
                f.write(json.dumps({"id": sid, **entry}, ensure_ascii=False) + "\n")
        return True, "confirmed" if answer == "confirm" else "corrected"


# The HiVE WAR page: every D:/Tests/HiveWar/playtest/hw_<date>/eric_marks folder (screenshots stay out of git).
BOARD = Board(Path("D:/Tests/HiveWar/playtest"), "hw_*")

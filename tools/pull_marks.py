"""Pull Eric's in-headset snapshot markups into the Playtest marks folders.

The Quest app saves each snapshot as "HiVE WAR NNNN marked.png" + "... raw.png" in
files/logs/markup on the headset. This copies new pairs to
D:/Tests/HiveWar/playtest/hw_<YYYY-MM-DD>/eric_marks/ (date = when the shot was saved), where the
art review page's Playtest marks section shows them. Shots already pulled are skipped, and nothing is deleted
from the headset.

    python tools/pull_marks.py            # adb must already be connected to the headset
    python tools/pull_marks.py --from DIR # copy from a folder instead of adb (tests, or a manual pull)

After pulling, look at each new shot and add your reading to readings.jsonl in the same folder:
    {"shot": "<stem>", "reading": "what you think he marked", "at": "2026-12-13 03:45 PM"}
Don't fix anything until Eric confirms the reading on the page.
"""
import argparse
import datetime
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

TEAM = Path("D:/Tests/HiveWar/playtest")
DEVICE_DIR = "/sdcard/Android/data/com.eric.hivewar.vr/files/logs/markup"
MARKED, RAW = " marked.png", " raw.png"


def already_pulled(team):
    """Stems of every shot already in any hw_*/eric_marks folder."""
    return {p.name[: -len(MARKED)] for p in Path(team).glob("hw_*/eric_marks/*" + MARKED)}


def copy_new(src, team):
    """Copies new marked/raw pairs from src into team/hw_<date>/eric_marks. Returns the destinations."""
    src, team = Path(src), Path(team)
    have = already_pulled(team)
    copied = []
    for marked in sorted(src.glob("*" + MARKED)):
        stem = marked.name[: -len(MARKED)]
        raw = src / (stem + RAW)
        if stem in have or not raw.is_file():
            continue
        day = datetime.date.fromtimestamp(marked.stat().st_mtime).isoformat()
        dest = team / f"hw_{day}" / "eric_marks"
        dest.mkdir(parents=True, exist_ok=True)
        for f in (marked, raw):
            shutil.copy2(f, dest / f.name)
        copied.append(dest / marked.name)
    return copied


def adb_pull(into):
    """Pulls the headset's markup folder into `into`; returns the folder holding the PNGs, or None."""
    r = subprocess.run(["adb", "pull", "-a", DEVICE_DIR, str(into)], capture_output=True, text=True)
    if r.returncode != 0 and "No such file" in (r.stderr or ""):
        return Path(into)  # nothing saved on the headset yet
    if r.returncode != 0:
        print("adb pull failed:", (r.stderr or r.stdout).strip(), file=sys.stderr)
        return None
    pulled = Path(into) / "markup"
    return pulled if pulled.is_dir() else Path(into)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--from", dest="src", help="copy from this folder instead of the headset")
    ap.add_argument("--team", default=str(TEAM), help="playtest folder (default %(default)s)")
    a = ap.parse_args(argv)
    with tempfile.TemporaryDirectory() as tmp:
        src = Path(a.src) if a.src else adb_pull(tmp)
        if src is None:
            return 1
        copied = copy_new(src, a.team)
    for c in copied:
        print("pulled", c)
    print(f"{len(copied)} new shot(s)" + ("; add readings to readings.jsonl beside them" if copied else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())

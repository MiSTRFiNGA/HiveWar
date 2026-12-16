"""How each picture of an asset is meant to be looked at, for the live viewer on the asset page (asset_viewer.js).

The game's own code says how fast a strip plays, so the page reads the frame rates from index.html instead of
keeping a second list. The viewer works out the number of frames from the picture's shape.
"""
import re
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GAME = ROOT / "index.html"
DEFAULT_FPS = 8
# Sheets whose cells are not animation frames.
TURNAROUND = re.compile(r"(^|/)hive_[a-z_]+_walk\.png$")       # four drawn sides of one standing figure
ICON_SET = re.compile(r"(^|/)(perk|weapon)_icons\.png$")
SCENERY = re.compile(r"(^|/)(env/|icons/|tile_|parallax)")
TURN_ANGLES = (90, 0, -90, 180)                                # the order the turnaround cells are drawn in
VIEW_ANGLES = {"s": 0, "se": 45, "e": 90, "ne": 135, "n": 180, "nw": -135, "w": -90, "sw": -45}
VIEW_SUFFIX = re.compile(r"_(s|se|sw|n|ne|nw|e|w)\.[a-z]+$")


@lru_cache(maxsize=4)
def _speeds(_stamp, game):
    text = Path(game).read_text(encoding="utf-8", errors="replace")
    speeds = {f"assets/swarm/{stem}_walk": int(fps)
              for stem, _, fps in re.findall(r"load3\('(\w+)',(\d+),(\d+)\)", text)}
    for path, _, fps in re.findall(r"'(assets/[\w/]+)\.png'\s*,\s*(\d+)\s*,\s*(\d+)", text):
        speeds[path] = int(fps)
    return speeds


def speeds(game=GAME):
    """-> {asset key: frames per second the game plays it at}."""
    try:
        return _speeds(Path(game).stat().st_mtime, str(game))
    except OSError:
        return {}


def kind(path):
    """'strip' (frames, if the shape says so), 'turn' (drawn sides), 'set' (icons) or 'still'."""
    p = str(path).replace("\\", "/")
    if TURNAROUND.search(p):
        return "turn"
    if ICON_SET.search(p):
        return "set"
    return "still" if SCENERY.search(p) else "strip"


def angle(path):
    m = VIEW_SUFFIX.search(str(path).lower())
    return VIEW_ANGLES[m.group(1)] if m else 0


def spec(key, files, url_for, label=""):
    """What the viewer needs to show one version of an asset. files: its pictures, the main one first."""
    views = [{"url": url_for(f), "angle": angle(f)} for f in files if f and url_for(f)]
    if not views:
        return None
    k = kind(files[0])
    out = {"label": label, "kind": k, "fps": speeds().get(key, DEFAULT_FPS), "views": views}
    return {**out, "angles": list(TURN_ANGLES)} if k == "turn" else out

"""Cuts clean game strips from Eric's full-size source sheets into art_review/concepts/ (proposals only).

The first strips were shrunk before their background was removed, which ate dark parts (the soldier's knees, boots and
rifle). The sheets in art_src/_desktop_import already have a clean transparent background, so this crops at full size,
keeps every frame of a strip at one scale with the feet on one line, and shrinks last.

    python tools/recut_sheets.py
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SHEETS = Path("D:/Dev/HiveWar/art_src/_desktop_import")  # not in git (large originals)
OUT = ROOT / "art_review" / "concepts"
CELL = 256
MARGIN = 6          # clear pixels around a figure in its cell
SPECK = 60          # source pixels: smaller loose parts are dropped
MOTION_LINE = 1500  # the Xenoid's walk has loose motion lines drawn around one pose: those go too
RIM = 4             # source pixels from the edge where the sheet's green screen tints the outline

CUT_ROW = 521       # where the Xenoid sheet slices the standing feet of its top row
CLAWS = [(820, 3.2, -3), (828.5, 2.8, -2), (837.5, 3.8, -1), (851.5, 3.6, 0),        # pose 2, then pose 4: each foot's claws
         (895.5, 3.8, 0), (911, 3.6, 1), (919, 2.8, 2), (926.5, 3.2, 3),
         (1983, 3.2, -3), (1990.5, 2.8, -2), (1999.5, 3.6, -1), (2013.5, 3.6, 0),
         (2058, 3.6, 0), (2072, 3.6, 1), (2081, 2.8, 2), (2088, 3.2, 3)]

QUEEN_BODY_X = 383  # her body's middle in the cut-out: the game centres the picture, and shots, on it
QUEEN_HEIGHT = 540  # the game fits this height to its boss size; the spare room on top keeps her tail on screen


def without_green_rim(img: np.ndarray) -> np.ndarray:
    """The outline without the green screen's tint, and no leftover specks of it; the rest keeps its colours."""
    out = img.copy()
    rim = ndimage.binary_dilation(img[..., 3] < 250, iterations=RIM)
    limit = np.maximum(img[..., 0], img[..., 2])
    specks = img[..., 1] > limit * 1.3 + 12      # bits of the screen left between fingers: the art itself is never this green
    out[..., 1] = np.where(rim | specks, np.minimum(img[..., 1], limit), img[..., 1])
    return out


def with_foot(sheet: np.ndarray, leg: tuple[int, int, int], foot: tuple[int, int, int]) -> np.ndarray:
    """The sheet with a drawn foot joined to a leg the artist's page cut off at the ankle.

    leg: x0, x1 around it and the row where the join starts. foot: x0, x1 and the row that matches the join."""
    blend, height = 10, 36                       # rows of cross-fade, rows from the join to the toes
    lx, _, ly = leg
    fx0, fx1, fy = foot
    out = sheet.astype(np.float32)
    source = sheet[fy:fy + height, fx0:fx1].astype(np.float32)
    target = out[ly:ly + height, lx:lx + fx1 - fx0]
    k = np.clip(np.arange(height) / blend, 0, 1)[:, None, None]
    alpha = target[..., 3:] * (1 - k) + source[..., 3:] * k
    colour = target[..., :3] * target[..., 3:] * (1 - k) + source[..., :3] * source[..., 3:] * k
    target[..., :3] = colour / np.maximum(alpha, 1)
    target[..., 3:] = alpha
    return out.round().astype(np.uint8)


def with_claw_tips(sheet: np.ndarray, claws: list[tuple[float, float, float]]) -> np.ndarray:
    """The sheet cuts every standing foot off in a straight line through its claws; this draws the missing tips.

    claws: middle x at the cut, half width, sideways lean. Each tip carries on its claw: dark outline, teal-grey body, a
    lit side, narrowing to a blunt point."""
    fine = 8
    top, length = CUT_ROW - 3, 12
    out = sheet.copy()
    for middle, half, lean in claws:
        x0, width = int(middle) - 12, 25
        rows, cols = np.mgrid[0:(length + 2) * fine, 0:width * fine] / fine
        down = np.clip(rows / length, 0, 1)
        centre = middle - x0 + lean * down ** 1.5
        wide = half * np.sqrt(np.clip(1 - down ** 2.4, 0, 1))
        side = (cols - centre) / np.maximum(wide, 1e-3)
        inside = (np.abs(side) < 1) & (rows < length)
        body = inside & (np.abs(cols - centre) < wide - 1.1) & (rows < length - 1.3)
        light = np.exp(-((side + 0.25) / 0.45) ** 2) * (1 - 0.55 * down)
        colour = np.where(body[..., None], np.array([46, 54, 58]) + light[..., None] * np.array([66, 88, 80]), np.array([10, 13, 16]))
        shape = inside.reshape(length + 2, fine, width, fine).mean((1, 3))
        mixed = (colour * inside[..., None]).reshape(length + 2, fine, width, fine, 3).mean((1, 3)) / np.maximum(shape, 1e-6)[..., None]
        part = out[top:top + length + 2, x0:x0 + width].astype(float)
        fade = np.clip(np.arange(length + 2) / 3, 0, 1)[:, None] * shape          # grows out of the drawn claw
        alpha = fade + part[..., 3] / 255 * (1 - fade)
        part[..., :3] = (mixed * fade[..., None] + part[..., :3] * (part[..., 3] / 255 * (1 - fade))[..., None]) / np.maximum(alpha, 1e-6)[..., None]
        part[..., 3] = alpha * 255
        out[top:top + length + 2, x0:x0 + width] = part.round().astype(np.uint8)
    return out


def without_motion_line(sheet: np.ndarray) -> np.ndarray:
    """Pose 2 of the Xenoid's walk has a motion line drawn over the tip of a back spike; the spike stays."""
    out = sheet.copy()
    rows = np.arange(205, 253)
    edge = np.interp(rows, (205, 215, 225, 235, 241, 252), (906, 912, 918, 923, 925.5, 926))
    for y, x in zip(rows, edge):
        out[y, int(np.ceil(x)):985, 3] = 0
    return out


def cut(sheet: np.ndarray, box: tuple[int, int, int, int], smallest: int = SPECK) -> Image.Image:
    """One figure from the sheet (x0, y0, x1, y1), without loose parts under `smallest` pixels."""
    x0, y0, x1, y1 = box
    piece = sheet[y0:y1, x0:x1].copy()
    parts, _ = ndimage.label(piece[..., 3] > 24, structure=np.ones((3, 3)))
    sizes = np.bincount(parts.ravel())
    keep = sizes >= smallest
    keep[0] = False
    piece[..., 3] = np.where(keep[parts], piece[..., 3], 0)
    return Image.fromarray(piece)


def shrink(img: Image.Image, scale: float) -> Image.Image:
    """Resizes with premultiplied alpha, so transparent white never bleeds into the edges."""
    size = (max(1, round(img.width * scale)), max(1, round(img.height * scale)))
    return img.convert("RGBa").resize(size, Image.LANCZOS).convert("RGBA")


def strip(figures: list[Image.Image], centre: bool) -> Image.Image:
    """Figures side by side in square cells at one shared scale, bottoms on one line."""
    boxes = [f.getbbox() for f in figures]
    if centre:
        figures = [f.crop(b) for f, b in zip(figures, boxes)]
    else:  # same window in every frame: keep the drawn sway and recoil, trim what all frames leave empty
        shared = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
        figures = [f.crop(shared) for f in figures]
    scale = (CELL - 2 * MARGIN) / max(max(f.size) for f in figures)
    out = Image.new("RGBA", (CELL * len(figures), CELL))
    for i, f in enumerate(figures):
        s = shrink(f, scale)
        out.alpha_composite(s, (CELL * i + (CELL - s.width) // 2, CELL - MARGIN - s.height))
    return out


def load(name: str) -> np.ndarray:
    return np.array(Image.open(SHEETS / name).convert("RGBA"))


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    soldiers = load("Player soilders.png")
    panels = [(40 + i * 695, 84, 690 + i * 695, 566) for i in range(4)]
    strip([cut(soldiers, p) for p in panels], centre=False).save(OUT / "soldier_fire.png")

    xenoid = load("Enemies/Xenoid.png")
    xenoid[CUT_ROW + 2:562, :, 3] = 0            # the captions, to make room for the toes
    xenoid = with_claw_tips(xenoid, CLAWS)
    xenoid = without_motion_line(xenoid)
    xenoid = with_foot(xenoid, (235, 290, 511), (815, 870, 500))      # pose 1 gets pose 2's left foot
    xenoid = with_foot(xenoid, (1451, 1506, 511), (2040, 2095, 500))  # pose 3 gets pose 4's right foot
    xenoid = without_green_rim(xenoid)
    poses = [(140, 203, 415, 556), (725, 203, 985, 556), (1298, 203, 1573, 556), (1886, 203, 2146, 556)]
    strip([cut(xenoid, p, MOTION_LINE) for p in poses], centre=True).save(OUT / "xeno_walk.png")

    queen = cut(without_green_rim(load("Enemies/Alien  Queen02.png")), (25, 66, 605, 486))
    queen = queen.crop(queen.getbbox())
    left, right = QUEEN_BODY_X, queen.width - QUEEN_BODY_X
    picture = Image.new("RGBA", (2 * max(left, right) + 2 * MARGIN, QUEEN_HEIGHT))
    picture.alpha_composite(queen, (picture.width // 2 - QUEEN_BODY_X, QUEEN_HEIGHT - MARGIN - queen.height))
    picture.save(OUT / "queen_hero.png")


if __name__ == "__main__":
    main()

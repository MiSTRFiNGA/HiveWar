"""Cuts our own queen and Xeno designs out of their plain blue renders into art_review/concepts/ (proposals only).

Renders: art_src/original_creatures/<name>.png, plus <name>_step.png for a Xeno's walking pose (local Qwen Image).
The designs are symmetric, so the other step is the same picture mirrored: standing, step, standing, other step.

    python tools/cut_creatures.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "art_src" / "original_creatures"
OUT = ROOT / "art_review" / "concepts"
QUEENS = ("queen_bee", "queen_moth")
XENOS = ("xeno_mantis", "xeno_beetle")
QUEEN_HEIGHT = 540       # the game fits this height to its boss size
CELL, MARGIN = 256, 6
BACKGROUND = 70          # colour distance to the backdrop that still counts as backdrop
SOLID = 190              # an outline pixel this far from the backdrop is fully solid
RIM = 3                  # pixels along the outline that may be mixed with the backdrop
SPECK = 400              # smaller loose parts are dropped


def cut(path: Path) -> Image.Image:
    """The figure on a clear background, without the blue edge."""
    rgb = np.asarray(Image.open(path).convert("RGB")).astype(float)
    edge = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    backdrop = np.median(edge, axis=0)
    far = np.linalg.norm(rgb - backdrop, axis=2)
    solid = far > BACKGROUND
    parts, count = ndimage.label(solid)
    sizes = ndimage.sum(solid, parts, range(1, count + 1))
    solid = np.isin(parts, 1 + np.flatnonzero(sizes >= SPECK))
    rim = solid & ~ndimage.binary_erosion(solid, iterations=RIM)
    alpha = np.where(rim, np.clip(far / SOLID, 0, 1), solid.astype(float))
    mixed = np.maximum(alpha, 0.05)[..., None]
    colour = np.where(rim[..., None], (rgb - backdrop * (1 - mixed)) / mixed, rgb)
    out = np.dstack([np.clip(colour, 0, 255), alpha * 255]).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def shrink(figure: Image.Image, scale: float) -> Image.Image:
    size = (max(1, round(figure.width * scale)), max(1, round(figure.height * scale)))
    return figure.convert("RGBa").resize(size, Image.LANCZOS).convert("RGBA")


def walk(stand: Image.Image, step: Image.Image) -> Image.Image:
    """Four square frames. Both renders show the same framing, so one crop around the middle keeps the body still."""
    step = shrink(step, stand.width / step.width)   # the step comes back on a larger canvas
    poses = [stand, step, ImageOps.mirror(stand), ImageOps.mirror(step)]
    boxes = [pose.getchannel("A").getbbox() for pose in poses]
    middle, top = stand.width // 2, min(b[1] for b in boxes)
    half = max(max(middle - b[0], b[2] - middle) for b in boxes)
    floor = max(b[3] for b in boxes)
    scale = (CELL - 2 * MARGIN) / max(2 * half, floor - top)
    sheet = Image.new("RGBA", (CELL * len(poses), CELL))
    for i, pose in enumerate(poses):
        frame = shrink(pose.crop((middle - half, top, middle + half, floor)), scale)
        sheet.paste(frame, (i * CELL + (CELL - frame.width) // 2, CELL - MARGIN - frame.height))
    return sheet


def main() -> None:
    for name in QUEENS:
        queen = cut(SOURCE / f"{name}.png")
        queen = queen.crop(queen.getchannel("A").getbbox())
        shrink(queen, QUEEN_HEIGHT / queen.height).save(OUT / f"{name}.png")
    for name in XENOS:
        step = SOURCE / f"{name}_step.png"
        if not step.is_file():
            print(f"{name}: no walking pose yet")
            continue
        walk(cut(SOURCE / f"{name}.png"), cut(step)).save(OUT / f"{name}_walk_s.png")


if __name__ == "__main__":
    main()

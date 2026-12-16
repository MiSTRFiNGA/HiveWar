"""Cuts our own queen and Xeno designs out of their plain blue renders into art_review/concepts/ (proposals only).

Renders: art_src/original_creatures/<name>.png, plus <name>_step.png for a Xeno's walking pose (local Qwen Image).
The Xenos are symmetric, so the other step is the same picture mirrored: standing, step, standing, other step.
A queen is one picture bent a little differently in each frame (she breathes, her limbs shift, her light pulses), so
every frame is the same creature and the loop never flickers.

    python tools/cut_creatures.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "art_src" / "original_creatures"
OUT = ROOT / "art_review" / "concepts"
QUEENS: tuple[str, ...] = ()   # names of the renders to animate
XENOS = ("xeno_mantis", "xeno_beetle")
QUEEN_CELL, QUEEN_FRAMES = 512, 8
BREATH = 0.018           # how far she rises and falls, as a part of her height
SWAY = 0.016             # how far the ends of her limbs move, as a part of her height
PULSE = 0.35             # how much her cold light brightens and dims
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


def idle_frame(figure: np.ndarray, phase: float) -> np.ndarray:
    """The figure (premultiplied RGBA floats, feet on the bottom row) at one moment of its idle loop."""
    height, width = figure.shape[:2]
    rows, cols = np.mgrid[0:height, 0:width].astype(float)
    above = 1 - rows / height                                  # 0 at the feet, 1 at the top: the feet stay planted
    side = (cols - width / 2) / (width / 2)                    # -1 .. 1 across her
    out = np.abs(side)
    loose = np.clip(out * 1.4 - 0.35, 0, 1) * np.clip(above * 3, 0, 1)   # limbs swing, her body does not
    up = BREATH * height * above * np.sin(phase) + SWAY * height * loose * np.sin(phase - 1.1 - 2.2 * out + 0.5 * np.sign(side))
    wide = np.sign(side) * SWAY * 0.6 * height * loose * np.sin(phase - 0.6) + 0.004 * width * side * above * np.sin(phase)
    where = [rows + up, cols - wide]
    bent = np.dstack([ndimage.map_coordinates(figure[..., c], where, order=1, mode="constant") for c in range(4)])
    red, green, blue = bent[..., 0], bent[..., 1], bent[..., 2]
    light = np.clip((np.minimum(green, blue) - red - 25) / 70, 0, 1)[..., None]  # only the teal glow
    bent[..., :3] *= 1 + PULSE * light * np.sin(phase - 0.8)
    return np.clip(bent, 0, 255)


def idle(queen: Image.Image) -> Image.Image:
    """Her idle loop in square cells side by side, feet on one line."""
    room = QUEEN_CELL * 0.93 - 2 * MARGIN                      # the rest is what her movement needs
    small = shrink(queen, room / max(queen.size))
    cell = Image.new("RGBA", (QUEEN_CELL, QUEEN_CELL))
    cell.paste(small, ((QUEEN_CELL - small.width) // 2, QUEEN_CELL - MARGIN - small.height))
    figure = np.asarray(cell.convert("RGBa")).astype(float)[:QUEEN_CELL - MARGIN]
    sheet = Image.new("RGBA", (QUEEN_CELL * QUEEN_FRAMES, QUEEN_CELL))
    for i in range(QUEEN_FRAMES):
        bent = idle_frame(figure, 2 * np.pi * i / QUEEN_FRAMES).round().astype(np.uint8)
        bent[..., :3] = np.minimum(bent[..., :3], bent[..., 3:])
        sheet.paste(Image.frombytes("RGBa", (bent.shape[1], bent.shape[0]), bent.tobytes()).convert("RGBA"), (i * QUEEN_CELL, 0))
    return sheet


def main() -> None:
    for name in QUEENS:
        queen = cut(SOURCE / f"{name}.png")
        queen = queen.crop(queen.getchannel("A").getbbox())
        idle(queen).save(OUT / f"{name}_idle.png")
    for name in XENOS:
        step = SOURCE / f"{name}_step.png"
        if not step.is_file():
            print(f"{name}: no walking pose yet")
            continue
        walk(cut(SOURCE / f"{name}.png"), cut(step)).save(OUT / f"{name}_walk_s.png")


if __name__ == "__main__":
    main()

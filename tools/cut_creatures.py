"""Cuts our own queen and Xeno designs out of their plain blue or purple renders into art_review/concepts/ (proposals only).

Renders: art_src/original_creatures/<name>.png, plus <name>_step.png for a Xeno's walking pose (local Qwen Image).
The Xenos are symmetric, so the other step is the same picture mirrored: standing, step, standing, other step.
A queen is one picture bent a little differently in each frame (she breathes, her limbs shift, her light pulses), so
every frame is the same creature and the loop never flickers.

    python tools/cut_creatures.py
"""
from collections.abc import Callable
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "art_src" / "original_creatures"
OUT = ROOT / "art_review" / "concepts"
QUEENS = ("queen_maw", "queen_reaper", "queen_widow")
XENOS = ("xeno_mantis", "xeno_beetle")
QUEEN_CELL, QUEEN_FRAMES = 512, 8
BREATH = 0.018           # how far she rises and falls, as a part of her height
SWAY = 0.016             # how far the ends of her limbs move, as a part of her height
RIM_LIGHT = np.array([38, 120, 118])
GREEN_RIM = np.array([95, 175, 60])
SMALL_GAMMA = 0.55       # small enemies are opened up more than a boss: they must read from far away
WING_JOINT = (0.07, 0.42)  # the winged one's shoulders: from the middle, from the top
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


def cut_purple(path: Path) -> Image.Image:
    """A dark figure on a magenta or purple backdrop. Near-black armour is too close to the backdrop in brightness, so
    this goes by colour: the backdrop has red and blue without green, the figure never does."""
    rgb = np.asarray(Image.open(path).convert("RGB")).astype(float)
    purple = np.minimum(rgb[..., 0], rgb[..., 2]) - rgb[..., 1]
    edge = np.concatenate([purple[0], purple[-1], purple[:, 0], purple[:, -1]])
    alpha = np.clip(1.15 - 1.3 * purple / np.median(edge), 0, 1)
    parts, count = ndimage.label(alpha > 0.1)
    sizes = ndimage.sum(alpha > 0.1, parts, range(1, count + 1))
    alpha = np.where(np.isin(parts, 1 + np.flatnonzero(sizes >= SPECK)), alpha, 0)
    spill = np.clip(purple, 0, None)[..., None] * np.array([1, 0, 1])   # what the backdrop added to the edges
    out = np.dstack([np.clip(rgb - spill, 0, 255), alpha * 255]).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def cold_light(figure: Image.Image, colour: np.ndarray = RIM_LIGHT, gamma: float = 0.74) -> Image.Image:
    """Black armour in a black hive: opens the middle tones and runs a thin teal light along her outline, stronger
    towards the top, so her shape reads at game size."""
    rgba = np.asarray(figure).astype(float)
    alpha = rgba[..., 3] / 255
    depth = ndimage.distance_transform_edt(alpha > 0.5)
    rim = np.exp(-((depth - 2.5) / 3.5) ** 2) * (alpha > 0.5)
    high = np.linspace(1, 0.35, rgba.shape[0])[:, None]
    grain = 0.45 + np.clip(rgba[..., :3].max(2) / 70, 0, 1) * 0.55      # follows the painting, so it isn't a drawn line
    open_tones = 255 * (rgba[..., :3] / 255) ** gamma
    lit = open_tones + (rim * high * grain)[..., None] * colour
    return Image.fromarray(np.dstack([np.clip(lit, 0, 255), rgba[..., 3]]).astype(np.uint8), "RGBA")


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


def bend(figure: np.ndarray, rows: np.ndarray, cols: np.ndarray) -> np.ndarray:
    """The figure with every pixel taken from (rows, cols) of the original."""
    return np.dstack([ndimage.map_coordinates(figure[..., c], [rows, cols], order=1, mode="constant") for c in range(4)])


def pulse(figure: np.ndarray, phase: float) -> np.ndarray:
    """Her cold light, or a creature's green light, brightening and dimming."""
    light = np.clip((figure[..., 1] - figure[..., 0] - 25) / 70, 0, 1)[..., None]
    figure[..., :3] *= 1 + PULSE * light * np.sin(phase - 0.8)
    return np.clip(figure, 0, 255)


def lunge_frame(figure: np.ndarray, phase: float) -> np.ndarray:
    """The burrower heaves up out of its hole and sinks back; the rubble around it lies still."""
    height, width = figure.shape[:2]
    rows, cols = np.mgrid[0:height, 0:width].astype(float)
    top, floor = np.flatnonzero(figure[..., 3].max(1) > 20)[[0, -1]]
    free = np.clip((top + 0.62 * (floor - top) - rows) / (0.3 * (floor - top)), 0, 1)
    side = (cols - width / 2) / (width / 2)
    heave = 0.045 * height * free * np.sin(phase)
    snap = np.sign(side) * 0.035 * width * np.clip(np.abs(side) * 2 - 0.5, 0, 1) * free * np.sin(phase - 0.7)
    return pulse(bend(figure, rows + heave, cols + snap), phase)


def flap_frame(figure: np.ndarray, phase: float) -> np.ndarray:
    """One moment of the wing beat: each wing turns around its shoulder, the body bobs against it."""
    height, width = figure.shape[:2]
    rows, cols = np.mgrid[0:height, 0:width].astype(float)
    side = (cols - width / 2) / (width / 2)
    wing = np.clip((np.abs(side) - 0.14) / 0.3, 0, 1)
    angle = np.radians(-18 + 24 * np.cos(phase)) * wing * -np.sign(side)   # from a little above the drawing to well below it
    py, px = WING_JOINT[1] * height, width / 2 + np.sign(side) * WING_JOINT[0] * width
    dy, dx = rows - py, cols - px
    bob = 0.025 * height * np.cos(phase)
    turned_rows = py + dy * np.cos(angle) - dx * np.sin(angle) - bob
    turned_cols = px + dx * np.cos(angle) + dy * np.sin(angle)
    return pulse(bend(figure, turned_rows, turned_cols), phase)


def loop(figure: Image.Image, cell: int, frames: int, moment: Callable[[np.ndarray, float], np.ndarray], part: float) -> Image.Image:
    """A creature's loop in square cells; the figure fills `part` of a cell, the rest is room to move."""
    small = shrink(figure, cell * part / max(figure.size))
    square = Image.new("RGBA", (cell, cell))
    square.paste(small, ((cell - small.width) // 2, (cell - small.height) // 2))
    pixels = np.asarray(square.convert("RGBa")).astype(float)
    sheet = Image.new("RGBA", (cell * frames, cell))
    for i in range(frames):
        sheet.paste(as_picture(moment(pixels, 2 * np.pi * i / frames)), (i * cell, 0))
    return sheet


def as_picture(premultiplied: np.ndarray) -> Image.Image:
    whole = premultiplied.round().astype(np.uint8)
    whole[..., :3] = np.minimum(whole[..., :3], whole[..., 3:])
    return Image.frombytes("RGBa", (whole.shape[1], whole.shape[0]), whole.tobytes()).convert("RGBA")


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
    return pulse(bend(figure, rows + up, cols - wide), phase)


def idle(queen: Image.Image) -> Image.Image:
    """Her idle loop in square cells side by side, feet on one line."""
    room = QUEEN_CELL * 0.93 - 2 * MARGIN                      # the rest is what her movement needs
    small = shrink(queen, room / max(queen.size))
    cell = Image.new("RGBA", (QUEEN_CELL, QUEEN_CELL))
    cell.paste(small, ((QUEEN_CELL - small.width) // 2, QUEEN_CELL - MARGIN - small.height))
    figure = np.asarray(cell.convert("RGBa")).astype(float)[:QUEEN_CELL - MARGIN]
    sheet = Image.new("RGBA", (QUEEN_CELL * QUEEN_FRAMES, QUEEN_CELL))
    for i in range(QUEEN_FRAMES):
        sheet.paste(as_picture(idle_frame(figure, 2 * np.pi * i / QUEEN_FRAMES)), (i * QUEEN_CELL, 0))
    return sheet


def main() -> None:
    for name in QUEENS:
        queen = cold_light(cut_purple(SOURCE / f"{name}.png"))
        queen = queen.crop(queen.getchannel("A").getbbox())
        idle(queen).save(OUT / f"{name}_idle_s.png")
    for name, strip, frames, moment, part in (("burrower", "subterra_scan", 5, lunge_frame, 0.9),
                                               ("winged", "xenoptera_fly", 4, flap_frame, 0.84)):
        creature = cold_light(cut_purple(SOURCE / f"{name}.png"), GREEN_RIM, SMALL_GAMMA)
        creature = creature.crop(creature.getchannel("A").getbbox())
        shrink(creature, CELL * 2 / max(creature.size)).save(OUT / f"{name}.png")
        loop(creature, CELL, frames, moment, part).save(OUT / f"{strip}_s.png")
    for name in XENOS:
        step = SOURCE / f"{name}_step.png"
        if not step.is_file():
            print(f"{name}: no walking pose yet")
            continue
        walk(cut(SOURCE / f"{name}.png"), cut(step)).save(OUT / f"{name}_walk_s.png")


if __name__ == "__main__":
    main()

"""Real surfaces for the city: colour, bump (normal) and shine (roughness) pictures, sized for phones.

    python tools/prep_surfaces.py <folder of wall pictures> [name ...]

Ground and plaster come from the Poly Haven scans (CC0) Maple Lane already has. Walls are our own pictures; their bump is
worked out from light and dark, so recessed windows and mortar catch the light. Writes assets/city/<name>.jpg, _n.jpg, _r.jpg.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SCANS = Path("D:/Dev/MapleLane-Merge/Unreal/SourceArt/Real")
OUT = Path(__file__).resolve().parent.parent / "assets/city"
SCANNED = {"asphalt": "T_RealAsphalt", "paving": "T_RealSidewalk"}
# name: how deep the bump looks, how rough the driest part is
WALLS = {"brick": (2.2, 0.92), "office": (2.4, 0.85), "stone": (2.4, 0.9), "plaster": (2.0, 0.9), "shops": (2.6, 0.75), "roof": (2.0, 0.95), "bio_skin": (3.4, 0.5), "bone": (2.4, 0.6),
         "resin": (3.0, 0.6), "shell": (3.0, 0.6), "brood": (2.8, 0.6), "queen": (3.0, 0.55), "concrete": (2.0, 0.95), "steel": (2.6, 0.7), "factory": (2.4, 0.9)}
# How a picture is graded before use: gamma (under 1 is lighter), how much of its colour stays, tint. Floors under the dark
# swarm must be paler than the swarm; new brick and concrete come out too clean.
GRADE = {"resin": (0.62, 0.45, (1, 0.97, 0.9)), "shell": (0.55, 0.4, (0.95, 1, 1)), "brood": (0.6, 0.6, (1, 0.93, 0.9)), "queen": (0.55, 0.45, (0.94, 1, 1.03)),
         "concrete": (1.7, 0.8, (0.95, 0.96, 0.94)), "steel": (1.6, 0.8, (0.95, 0.95, 0.9)), "factory": (1.7, 0.6, (0.95, 0.92, 0.88))}
SMALL_BUMP = set(GRADE)                          # half size bump pictures, to spare phones
SIZE = 1024


def save(im, name, quality=86):
    im.convert("RGB").save(OUT / f"{name}.jpg", quality=quality, optimize=True)


def bump(im, depth):
    """A normal picture (OpenGL style) from brightness, wrapping at the edges."""
    grey = np.asarray(im.convert("L").filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255
    broad = np.asarray(im.convert("L").filter(ImageFilter.GaussianBlur(5)), np.float32) / 255
    h = grey * 0.5 + broad * 0.8
    dx, dy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * depth * 2, (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * depth * 2
    n = np.stack([-dx, dy, np.ones_like(h)], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return Image.fromarray(((n * 0.5 + 0.5) * 255).astype(np.uint8))


def grade(im, gamma, colour, tint):
    a = (np.asarray(im, np.float32) / 255) ** gamma
    a = a.mean(-1, keepdims=True) * (1 - colour) + a * colour
    return Image.fromarray((np.clip(a * np.array(tint), 0, 1) * 255).astype(np.uint8))


def main():
    source, wanted = Path(sys.argv[1]), set(sys.argv[2:])
    for name, scan in SCANNED.items():
        if wanted and name not in wanted:
            continue
        for part, tail, size in (("A", "", SIZE), ("N", "_n", SIZE), ("R", "_r", SIZE // 2)):
            save(Image.open(SCANS / f"{scan}_{part}.png").resize((size, size), Image.LANCZOS), name + tail)
        print(name, "from the scan")
    for name, (depth, rough) in WALLS.items():
        path = source / f"{name}.png"
        if (wanted and name not in wanted) or not path.exists():
            continue
        im = Image.open(path).convert("RGB")
        im = im.resize((SIZE, SIZE * im.height // im.width), Image.LANCZOS)
        if name in GRADE:
            im = grade(im, *GRADE[name])
        save(im, name)
        ridges = bump(im, depth)
        save(ridges.resize((SIZE // 2, SIZE // 2), Image.LANCZOS) if name in SMALL_BUMP else ridges, name + "_n")
        dark = 1 - np.asarray(im.convert("L"), np.float32) / 255            # dark glass and wet stains shine more
        shine = np.clip(rough - 0.45 * np.clip(dark - 0.6, 0, 1) / 0.4, 0.2, 1) * 255
        save(Image.fromarray(shine.astype(np.uint8)).resize((im.width // 2, im.height // 2)), name + "_r")
        print(name, im.size)


main()

"""Makes the level pictures in art_src/original_levels (local Qwen Image renders) ready for the game, as proposals.

A wall repeats along the corridor, so its left and right ends are blended into each other; the floor tile's top and
bottom are. Each picture keeps the shape of the one it replaces and gets about twice its size.

    python tools/cut_levels.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "art_src" / "original_levels"
OUT = ROOT / "art_review" / "concepts"
SIZES = {                                                       # about twice the old picture, same shape
    "L9_bg": (1092, 630), "L10_bg": (1132, 630), "L3_side": (538, 992), "L4_side": (532, 978), "L6_side": (1024, 434),
    "L8_side": (622, 980), "L9_side": (528, 748), "L10_side": (958, 732), "Tile_cyber01": (1024, 1024)}
SEAM = 0.14                                                     # how much of a picture is spent on blending its ends


def seamless(picture: np.ndarray) -> np.ndarray:
    """The picture with its first and last rows running into each other; it gets shorter by the blend."""
    blend = round(len(picture) * SEAM)
    k = (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, blend)))[:, None, None]
    joined = picture[-blend:] * (1 - k) + picture[:blend] * k
    return np.concatenate([joined, picture[blend:-blend]])


def main() -> None:
    for name, size in SIZES.items():
        path = SOURCE / f"{name}.png"
        if not path.is_file():
            print(f"{name}: no render yet")
            continue
        picture = np.asarray(Image.open(path).convert("RGB")).astype(float)
        if name.endswith("_side"):
            picture = seamless(picture.transpose(1, 0, 2)).transpose(1, 0, 2)
        elif name.startswith("Tile"):
            picture = seamless(picture)
        ImageOps.fit(Image.fromarray(picture.round().astype(np.uint8)), size, Image.LANCZOS).save(OUT / f"{name}.png")


if __name__ == "__main__":
    main()

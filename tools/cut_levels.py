"""Makes the new level 10 background ready for the game, as a proposal (art_src/original_levels/L10_bg.png, a local Qwen
Image render). It keeps the shape of the picture it would replace at twice its size, and is toned down to the dark
teal-green of the rest of the hive.

    python tools/cut_levels.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SIZE = (1132, 630)
TINT = np.array([0.82, 1.0, 0.90])                              # a step from blue to the hive's green
DARKEN = 1.75                                                   # gamma: shadows sink, the glow stays


def main() -> None:
    render = Image.open(ROOT / "art_src" / "original_levels" / "L10_bg.png").convert("RGB")
    light = np.asarray(ImageOps.fit(render, SIZE, Image.LANCZOS)) / 255
    grey = light.mean(2, keepdims=True)
    toned = (grey + (light - grey) * 0.85) ** DARKEN * TINT
    Image.fromarray((np.clip(toned, 0, 1) * 255).round().astype(np.uint8)).save(ROOT / "art_review" / "concepts" / "L10_bg.png")


if __name__ == "__main__":
    main()

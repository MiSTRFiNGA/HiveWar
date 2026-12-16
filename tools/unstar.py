"""Takes the see-through star out of Eric's own level pictures and changes nothing else.

The star was laid over the finished picture as part-transparent white, so the painting is still under it: each pixel is
star * white + (1 - star) * painting. The star's shape is measured on the floor tile, where the ground behind it is plain,
then fitted to each wall and subtracted. Pixels outside the star stay byte for byte the same.

    python tools/unstar.py            (writes proposals to art_review/concepts/<name>.png)
"""
from pathlib import Path
from typing import NamedTuple

import cv2
import numpy as np
from PIL import Image
from scipy import ndimage, optimize

ROOT = Path(__file__).resolve().parent.parent
ENV = ROOT / "assets" / "env"
OUT = ROOT / "art_review" / "concepts"
WHITE = 255.0
STRENGTH = 0.295                                                # the same star was laid on every picture; this fits them all
RIM = 0.2                                                       # how steep the star's edge must be to count as outline
REACH = 1.25                                                    # how far past the points to look, in star sizes


class Star(NamedTuple):
    x: float
    y: float
    size: float                                                 # centre to point


TILE = Star(1808, 1808, 49)
WALLS = {"L3_side": Star(175, 405, 40), "L4_side": Star(173, 398, 40), "L6_side": Star(423, 158, 33),
         "L8_side": Star(157, 330, 36), "L9_side": Star(184, 177, 47), "L10_side": Star(335, 212, 34)}


def measured_star(tile: np.ndarray) -> np.ndarray:
    """How opaque the star is, from -REACH to REACH star sizes, averaged over its eight mirror images."""
    half = round(TILE.size * REACH)
    best = None
    for cy in range(TILE.y - 4, TILE.y + 5):
        for cx in range(TILE.x - 4, TILE.x + 5):
            part = tile[cy - half:cy + half + 1, cx - half:cx + half + 1].mean(2)
            ground = np.median(part[:8])
            alpha = (part - ground) / (WHITE - ground)
            looks = [m for a in (alpha, alpha.T) for m in (a, a[::-1], a[:, ::-1], a[::-1, ::-1])]
            spread = np.std(looks, axis=0).mean()
            if best is None or spread < best[0]:
                best = (spread, np.median(looks, axis=0), (cx, cy))
    print("tile star centre", best[2], "strongest", best[1].max().round(3))
    return best[1]


def clean_shape(alpha: np.ndarray) -> np.ndarray:
    """The measured star without the grain of the tile: 1 inside, 0 outside, soft only at its edge."""
    smooth = ndimage.gaussian_filter(alpha, 1.0)
    full = np.median(alpha[smooth > 0.2])
    return np.clip((smooth / full - 0.12) / 0.76, 0, 1)


def placed(shape: np.ndarray, size: tuple[int, int], fit: np.ndarray) -> np.ndarray:
    """The star's opacity over a whole picture; fit = centre x, centre y, width, height, strength, edge softness."""
    cx, cy, wide, high, strength, soft = fit
    half = shape.shape[0] // 2
    unit = half / REACH
    rows, cols = np.mgrid[0:size[0] * 3, 0:size[1] * 3] / 3 - 1 / 3          # three samples a pixel, so edges stay smooth
    star = ndimage.map_coordinates(shape, [(rows - cy) / high * unit + half, (cols - cx) / wide * unit + half], order=1)
    star = ndimage.gaussian_filter(star, 3 * min(abs(soft), 1.5) + 1e-3)
    return strength * star.reshape(size[0], 3, size[1], 3).mean((1, 3))


def lifted(picture: np.ndarray, alpha: np.ndarray) -> np.ndarray:
    return (picture - alpha[..., None] * WHITE) / (1 - alpha[..., None])


def healed(part: np.ndarray, alpha: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """The hairline along the star's outline, filled from the pixels right beside it."""
    rim = np.hypot(*np.gradient(ndimage.gaussian_filter(alpha, 0.5) / alpha.max())) > RIM
    return cv2.inpaint(part, rim.astype(np.uint8), 2, cv2.INPAINT_NS), rim


def fit_star(picture: np.ndarray, guess: Star, shape: np.ndarray) -> tuple[np.ndarray, tuple[slice, slice]]:
    """Finds where the star lies: in the right place and strength, lifting it leaves the fewest edges behind."""
    reach = round(guess.size * 1.6)
    top, left = max(0, round(guess.y) - reach), max(0, round(guess.x) - reach)
    box = (slice(top, round(guess.y) + reach), slice(left, round(guess.x) + reach))
    part = picture[box]

    middle = np.array([guess.x - left, guess.y - top, guess.size, guess.size, 0.31, 0.5])
    room = np.array([7, 7, guess.size * 0.15, guess.size * 0.15, 0.07, 0.5])

    def edges_left(fit: np.ndarray) -> float:
        outside = np.clip(np.abs(fit - middle) - room, 0, None) / room
        if outside.any():
            return 1e3 * (1 + outside.sum())
        out = lifted(part, placed(shape, part.shape[:2], fit))
        below = np.clip(-out, 0, None).mean() * 4               # a star lifted too hard goes below black
        return np.sqrt(np.diff(out, axis=0)[:, :-1] ** 2 + np.diff(out, axis=1)[:-1] ** 2 + 4).mean() + below

    def search(start: np.ndarray, spread: float, rounds: int) -> optimize.OptimizeResult:
        step = np.vstack([start, start + spread * np.diag([3, 3, 3, 3, 0.05, 0.3])])
        return optimize.minimize(edges_left, start, method="Nelder-Mead",
                                 options={"initial_simplex": step, "maxiter": rounds, "xatol": 0.01, "fatol": 1e-4})

    starts = [np.array([guess.x - left + dx, guess.y - top + dy, guess.size * scale, guess.size * scale, 0.3, 0.5])
              for dx, dy in ((0, 0), (-3, 0), (3, 0), (0, -3), (0, 3)) for scale in (0.94, 1.06)]
    best = min((search(start, 1, 70) for start in starts), key=lambda found: found.fun)
    return search(best.x, 0.3, 300).x, box


def without_star(path: Path, guess: Star, shape: np.ndarray, heal: bool = True) -> Image.Image:
    image = Image.open(path)
    pixels = np.asarray(image).copy()
    picture = pixels[..., :3].astype(float)
    fit, box = fit_star(picture, guess, shape)
    fit = np.array([*fit[:4], STRENGTH, fit[5]])
    alpha = placed(shape, picture[box].shape[:2], fit)
    touched = alpha > 0.004
    part = pixels[box]
    part[..., :3][touched] = np.clip(lifted(picture[box], alpha), 0, 255).round().astype(np.uint8)[touched]
    if heal:
        mended, rim = healed(part[..., :3].copy(), alpha)
        part[..., :3][rim] = mended[rim]
        touched = touched | rim
    print(path.stem, "star", fit.round(2), "pixels changed", int(touched.sum()), "of", pixels.shape[0] * pixels.shape[1])
    return Image.fromarray(pixels, image.mode)


def main() -> None:
    tile_path = ENV / "shared" / "Tile_cyber01.png"
    shape = clean_shape(measured_star(np.asarray(Image.open(tile_path).convert("RGB")).astype(float)))
    jobs = [(tile_path, TILE), *((ENV / f"{name}.png", guess) for name, guess in WALLS.items())]
    for path, guess in jobs:
        without_star(path, guess, shape).save(OUT / path.name)


if __name__ == "__main__":
    main()

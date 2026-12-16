"""Trim the breakdown-sheet margins, frame lines and captions baked into assets/env/L<n>_{path,side,bg}.png.

The level art was cut from Eric's concept sheets with a little of the sheet still around it. Tiled across the road
and walls that margin showed as a white grid and white pillars. The pictures themselves are untouched: this only
crops. Each rectangle belongs to an original size, so running it again (or on replaced art) changes nothing.

    python tools/trim_env_art.py
"""
import pathlib

from PIL import Image

ENV = pathlib.Path(__file__).resolve().parents[1] / "assets" / "env"
# name: (original size, crop box left/top/right/bottom)
TRIM = {
    "L1_path": ((434, 296), (14, 124, 406, 262)),  # the lower row of panels; the upper one is smeared
    "L2_path": ((512, 129), (34, 24, 438, 129)),
    "L3_path": ((512, 172), (0, 0, 433, 172)),
    "L4_path": ((512, 209), (0, 0, 510, 200)),
    "L5_path": ((512, 383), (0, 0, 499, 366)),
    "L6_path": ((512, 128), (0, 0, 512, 114)),
    "L7_path": ((512, 169), (0, 4, 512, 139)),
    "L8_path": ((469, 152), (0, 9, 459, 111)),
    "L9_path": ((512, 147), (0, 0, 504, 147)),
    "L10_path": ((512, 112), (0, 9, 501, 112)),
    "L1_side": ((224, 484), (4, 92, 224, 480)),
    "L2_side": ((146, 361), (41, 17, 146, 361)),
    "L3_side": ((301, 512), (2, 3, 271, 499)),
    "L4_side": ((297, 512), (2, 4, 268, 493)),
    "L5_side": ((183, 512), (0, 0, 175, 494)),
    "L7_side": ((447, 413), (0, 0, 401, 395)),
    "L8_side": ((319, 512), (0, 3, 311, 493)),
    "L9_side": ((330, 374), (0, 0, 264, 374)),
    "L10_side": ((512, 390), (4, 2, 483, 368)),
    "L1_bg": ((992, 516), (38, 0, 992, 516)),
    "L2_bg": ((604, 361), (44, 7, 602, 361)),
    "L3_bg": ((1080, 598), (0, 0, 1017, 586)),
    "L4_bg": ((1080, 590), (0, 5, 995, 575)),
    "L5_bg": ((673, 379), (0, 0, 654, 366)),
    "L6_bg": ((787, 379), (0, 0, 787, 371)),
    "L7_bg": ((590, 351), (0, 5, 590, 333)),
    "L8_bg": ((469, 269), (0, 0, 458, 256)),
    "L9_bg": ((568, 318), (3, 3, 549, 318)),
    "L10_bg": ((600, 318), (0, 3, 566, 318)),
}


def main():
    for name, (size, box) in TRIM.items():
        path = ENV / f"{name}.png"
        with Image.open(path) as im:
            if im.size != size:
                print(f"{name}: {im.size}, not the untrimmed original; left alone")
                continue
            trimmed = im.crop(box)
            trimmed.load()
        trimmed.save(path)
        print(f"{name}: {size} -> {trimmed.size}")


if __name__ == "__main__":
    main()

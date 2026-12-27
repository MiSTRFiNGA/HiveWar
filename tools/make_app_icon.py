"""The app icon for the phone and the headset: the bone logo on black.  python tools/make_app_icon.py <out.png> [size] [share of the width]"""
import sys

from PIL import Image

LOGO = 'assets/city/logo.webp'


def icon(size, share):
    logo = Image.open(LOGO).convert('RGBA')
    logo = logo.crop(logo.getbbox())
    logo.thumbnail((int(size * share), int(size * share)), Image.LANCZOS)
    square = Image.new('RGBA', (size, size), (7, 8, 12, 255))
    square.alpha_composite(logo, ((size - logo.width) // 2, (size - logo.height) // 2))
    return square.convert('RGB')


if __name__ == '__main__':
    icon(int(sys.argv[2]) if len(sys.argv) > 2 else 512, float(sys.argv[3]) if len(sys.argv) > 3 else 0.92).save(sys.argv[1])

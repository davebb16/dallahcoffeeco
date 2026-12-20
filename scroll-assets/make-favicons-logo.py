"""Favicon set: the WHOLE logo (pot, coffee stream, cup with دلة), texture and all, in the AMBER accent (#d98a2c) on
ESPRESSO (#1e1b18, the site's black) (client, Dec 20: "make the favicon background black again, and just put the
normal logo on it, texture and all, and make the logo the accent color"). Earlier tries are kept: the white
whole-logo versions (flat pot, solid cup) in make-favicons-logo.py.white-solid-cup, the pot-alone sets in
make-favicons.py and scroll-assets/favicons-*/.
Usage: python3 make-favicons-logo.py <dallah-logo-gold.png> <out dir>   (needs Pillow)"""
import sys
from PIL import Image, ImageDraw

src, out = sys.argv[1], sys.argv[2]
logo = Image.open(src).convert('RGBA')
logo = logo.crop(logo.getbbox())
# Recolour to flat amber, keeping the logo's own alpha (so every texture line and the lettering stay).
amber = Image.new('RGBA', logo.size, (255, 185, 0, 255))  # Tailwind amber-400 #ffb900 (client: one shade lighter; was the accent #d98a2c)
amber.putalpha(logo.getchannel('A'))
logo = amber

BG = (42, 38, 34, 255)  # warm brown-black #2a2622 (client, Dec 20: "not quite true black"; was espresso #1e1b18)


def tile(size, pad, radius):
    S = 1024
    canvas = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    mask = Image.new('L', (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, S - 1, S - 1), radius=int(S * radius), fill=255)
    canvas.paste(Image.new('RGBA', (S, S), BG), (0, 0), mask)
    inner = int(S * (1 - 2 * pad))
    scale = inner / max(logo.size)
    p = logo.resize((round(logo.width * scale), round(logo.height * scale)), Image.LANCZOS)
    canvas.alpha_composite(p, ((S - p.width) // 2, (S - p.height) // 2))
    return canvas.resize((size, size), Image.LANCZOS)


tile(512, 0.12, 0.22).save(f'{out}/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
tile(32, 0.1, 0.22).save(f'{out}/favicon-32x32.png')
tile(16, 0.08, 0.22).save(f'{out}/favicon-16x16.png')
tile(180, 0.16, 0).convert('RGB').save(f'{out}/apple-touch-icon.png')
tile(192, 0.14, 0.22).save(f'{out}/icon-192.png')
tile(512, 0.14, 0.22).save(f'{out}/icon-512.png')
tile(512, 0.24, 0).convert('RGB').save(f'{out}/icon-512-maskable.png')

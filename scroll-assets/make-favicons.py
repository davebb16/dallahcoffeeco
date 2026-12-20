"""Favicon set for Dallah Coffee Co.: the dallah pot alone, upright, as a SOLID silhouette (no inner texture), padded
on a square. Since Dec 20 (client): a WHITE pot at the logo's pouring angle on the AMBER accent (#d98a2c) (the
upright espresso-on-amber set is in scroll-assets/favicons-espresso-on-amber/); the gold-on-espresso set is in
scroll-assets/favicons-espresso/. Usage: python3 make-favicons.py <dallah-logo-gold.png> <out dir>   (needs Pillow)"""
import sys
from collections import deque
from PIL import Image, ImageDraw

src, out = sys.argv[1], sys.argv[2]
FG = (255, 255, 255)  # WHITE pot (client, Dec 20; espresso before, the logo's gold before that)
im = Image.open(src).convert('RGBA')

# 1. Cut the pot out of the full logo and cut the coffee stream off at the spout's lip (source coords).
ox, oy = 260, 20
reg = im.crop((ox, oy, 700, 440))
a = reg.getchannel('A')
ImageDraw.Draw(a).polygon(
    [(x - ox, y - oy) for x, y in [(260, 240), (318, 248), (331, 281), (334, 440), (260, 440)]], fill=0
)
reg.putalpha(a)
pot = reg.crop(reg.getbbox())
W, H = pot.size
o = pot.load()

# 2. Find enclosed gaps (background not connected to the edge). The largest is the handle's opening: keep it.
#    Every other gap is inner texture: fill it, with a 3px margin so no faint outlines remain.
solid = [[o[x, y][3] > 110 for x in range(W)] for y in range(H)]
seen = [[False] * W for _ in range(H)]
holes = []
for y0 in range(H):
    for x0 in range(W):
        if solid[y0][x0] or seen[y0][x0]:
            continue
        q = deque([(x0, y0)])
        seen[y0][x0] = True
        pts, border = [], False
        while q:
            x, y = q.popleft()
            pts.append((x, y))
            if x in (0, W - 1) or y in (0, H - 1):
                border = True
            for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if 0 <= nx < W and 0 <= ny < H and not solid[ny][nx] and not seen[ny][nx]:
                    seen[ny][nx] = True
                    q.append((nx, ny))
        if not border:
            holes.append(pts)
holes.sort(key=len, reverse=True)
cols = sorted(o[x, y][:3] for y in range(H) for x in range(W) if o[x, y][3] == 255)
gold = cols[len(cols) // 2]
for hole in holes[1:]:
    for x, y in hole:
        for dx in range(-3, 4):
            for dy in range(-3, 4):
                nx, ny = x + dx, y + dy
                if 0 <= nx < W and 0 <= ny < H and (o[nx, ny][3] > 0 or (dx, dy) == (0, 0)):
                    o[nx, ny] = gold + (255,)
# flat gold everywhere, keeping the outer edge's anti-aliasing
for y in range(H):
    for x in range(W):
        if o[x, y][3]:
            o[x, y] = FG + (o[x, y][3],)

# 3. Kept AT THE LOGO'S ANGLE, pouring (client, Dec 20). Was turned upright (rotate -42).

BG = (217, 138, 44, 255)  # amber accent #d98a2c (was espresso #1e1b18)


def tile(size, pad, radius):
    S = 1024  # supersample
    canvas = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    mask = Image.new('L', (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, S - 1, S - 1), radius=int(S * radius), fill=255)
    canvas.paste(Image.new('RGBA', (S, S), BG), (0, 0), mask)
    inner = int(S * (1 - 2 * pad))
    scale = inner / max(pot.size)
    p = pot.resize((round(pot.width * scale), round(pot.height * scale)), Image.LANCZOS)
    canvas.alpha_composite(p, ((S - p.width) // 2, (S - p.height) // 2))
    return canvas.resize((size, size), Image.LANCZOS)


# Browser tabs: rounded square. Padding (client: "a bit of padding") is the share of the side on each edge.
tile(512, 0.16, 0.22).save(f'{out}/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
tile(32, 0.15, 0.22).save(f'{out}/favicon-32x32.png')
tile(16, 0.12, 0.22).save(f'{out}/favicon-16x16.png')
# iOS rounds the corners itself and wants no transparency: full square.
tile(180, 0.2, 0).convert('RGB').save(f'{out}/apple-touch-icon.png')
# Android / home screen, plus a maskable version with a wide safe zone.
tile(192, 0.18, 0.22).save(f'{out}/icon-192.png')
tile(512, 0.18, 0.22).save(f'{out}/icon-512.png')
tile(512, 0.26, 0).convert('RGB').save(f'{out}/icon-512-maskable.png')

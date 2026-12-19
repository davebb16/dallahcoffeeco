"""AVIF copies of the site photos (Dec 18 SEO/speed audit). For every .webp in src/assets/images that a page shows as a
photo, writes a .avif with the same name next to it; src/lib/photos.ts finds them by name. Re-run after adding or
changing a photo:  python3 scroll-assets/make-avif.py   (needs Pillow 11.3+ with AVIF)."""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent / 'src/assets/images'
SKIP = ('logo', 'mark-', 'cart-front', 'cart-overhead', 'hero-scene')  # logos; images no page shows now
total_in = total_out = 0
for webp in sorted(root.glob('*.webp')):
    if webp.name.startswith(SKIP):
        continue
    avif = webp.with_suffix('.avif')
    im = Image.open(webp)
    im.save(avif, 'AVIF', quality=62, speed=4)
    a, b = webp.stat().st_size, avif.stat().st_size
    if b >= a:  # no gain: drop it, the page keeps the webp
        avif.unlink()
        print(f'{webp.name}: kept webp ({a // 1024} KB, avif not smaller)')
        continue
    total_in += a
    total_out += b
    print(f'{webp.name}: {a // 1024} KB -> {b // 1024} KB')
print(f'total {total_in // 1024} KB -> {total_out // 1024} KB')

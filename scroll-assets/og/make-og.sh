#!/bin/sh
# Renders public/og-image.jpg (1200×630 share image) from og-image.html with headless Chrome (needs `npm run build`
# first: the page loads the fonts from dist/assets; if their hashed names change, update the two @font-face URLs).
# The HTML holds absolute file:// paths to this project; re-run this script after moving the folder.
set -e
cd "$(dirname "$0")"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=2 --window-size=1200,630 --screenshot="$PWD/og@2x.png" "file://$PWD/og-image.html"
python3 -c "
from PIL import Image
Image.open('og@2x.png').convert('RGB').resize((1200, 630), Image.LANCZOS).save('../../public/og-image.jpg', quality=90, optimize=True, progressive=True)"
echo "wrote public/og-image.jpg"

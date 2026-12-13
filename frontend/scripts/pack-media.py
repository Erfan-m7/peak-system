"""Packs the exercise stills into a few sprite sheets, for builds that cannot ship one file per
image (see src/lib/media-pack.js). Needs Pillow.

    python3 scripts/pack-media.py <img dir> <out dir> [per sheet]

Writes <out>/sheet-N.jpg (a grid of 180 px tiles) and <out>/index.json:
{ "tile": 180, "cols": 10, "files": { name: [sheet, slot] } }.
"""
import json, math, os, sys
from PIL import Image

TILE, COLS = 180, 10
if len(sys.argv) < 3:
    sys.exit(__doc__)
src, out = sys.argv[1], sys.argv[2]
per = int(sys.argv[3]) if len(sys.argv) > 3 else 100
names = sorted(n for n in os.listdir(src) if n.lower().endswith(('.jpg', '.jpeg')))
os.makedirs(out, exist_ok=True)
files = {}
for s in range(math.ceil(len(names) / per)):
    batch = names[s * per:(s + 1) * per]
    sheet = Image.new('RGB', (TILE * COLS, TILE * math.ceil(len(batch) / COLS)), 'white')
    for i, name in enumerate(batch):
        with Image.open(os.path.join(src, name)) as im:
            im = im.convert('RGB')
            if im.size != (TILE, TILE):
                im = im.resize((TILE, TILE))
            sheet.paste(im, ((i % COLS) * TILE, (i // COLS) * TILE))
        files[name] = [s, i]
    sheet.save(os.path.join(out, f'sheet-{s}.jpg'), quality=88, optimize=True)
with open(os.path.join(out, 'index.json'), 'w') as f:
    json.dump({'tile': TILE, 'cols': COLS, 'files': files}, f, separators=(',', ':'))
print(f'{len(names)} stills in {math.ceil(len(names) / per)} sheets -> {out}')

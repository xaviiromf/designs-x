# raw/still-N.png (from stills.mjs) -> ../img/N.webp, lossless; the busiest skies are brought down to 128 colours
import os
from PIL import Image
for m in range(1, 13):
    a = Image.open('raw/still-%d.png' % m).convert('RGB'); n = '../img/%d.webp' % m; a.save(n, 'WEBP', lossless=True, quality=100, method=6)
    if os.path.getsize(n) > 95000: a.quantize(128, Image.Quantize.MAXCOVERAGE, dither=0).convert('RGB').save(n, 'WEBP', lossless=True, quality=100, method=6)

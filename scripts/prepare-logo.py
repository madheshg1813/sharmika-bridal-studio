"""
Turns the gold-on-black logo into transparent PNGs for the site.

    1. Save the logo as  Assets/logo.png   (or .jpg)
    2. python scripts/prepare-logo.py

Outputs into public/img/ (so they are covered by the Cloudinary upload):
    logo-full.png     whole lockup, transparent  (footer, OG, print)
    logo-mark.png     just the crowned S emblem  (header brand mark)

Why not a plain "make black transparent" pass: the artwork is antialiased, so a
hard threshold leaves a black fringe around every gold edge. Instead the alpha
channel is taken from the pixel's own brightness and the colour is
un-premultiplied, which keeps the soft edges clean at any size.
"""

import os
import sys

from PIL import Image

SRC_CANDIDATES = [
    "Assets/logo.png",
    "Assets/logo.jpg",
    "Assets/logo.jpeg",
    "Assets/logo.webp",
]

src = next((p for p in SRC_CANDIDATES if os.path.exists(p)), None)
if src is None:
    sys.exit(
        "\nNo logo found. Save the file as one of:\n  "
        + "\n  ".join(SRC_CANDIDATES)
        + "\nthen re-run: python scripts/prepare-logo.py\n"
    )

img = Image.open(src).convert("RGB")
w, h = img.size
print(f"source: {src}  {w}x{h}")

# ---- black background -> alpha ------------------------------------------
px = img.load()
out = Image.new("RGBA", (w, h))
op = out.load()

# Compression noise leaves the "black" background sitting at brightness 1-25.
# Left alone that becomes a faint grey haze over the whole canvas, very visible
# once the logo is placed on a white header. Anything under FLOOR is cut to
# fully transparent; everything above is rescaled so real edges stay smooth.
FLOOR = 26

for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        a = max(r, g, b)  # brightness drives opacity
        if a <= FLOOR:
            op[x, y] = (0, 0, 0, 0)
        else:
            # un-premultiply so edge pixels keep their true gold, not a
            # darkened blend with the black they were sitting on
            s = 255 / a
            op[x, y] = (
                min(255, int(r * s)),
                min(255, int(g * s)),
                min(255, int(b * s)),
                min(255, int((a - FLOOR) * 255 / (255 - FLOOR))),
            )

# ---- trim fully transparent margins -------------------------------------
bbox = out.getbbox()
if bbox:
    out = out.crop(bbox)
os.makedirs("public/img", exist_ok=True)
out.save("public/img/logo-full.png", "PNG", optimize=True)
print(f"wrote public/img/logo-full.png  {out.size[0]}x{out.size[1]}")

# ---- emblem only ---------------------------------------------------------
# The wordmark sits under the crowned S. At header size a stacked lockup is
# unreadable, so the round emblem is cut out for the brand mark and the
# existing text stays beside it.
ew, eh = out.size
emblem = out.crop((0, 0, ew, int(eh * 0.60)))
bbox = emblem.getbbox()
if bbox:
    emblem = emblem.crop(bbox)

# pad to a square so it drops into a circular chip without distortion
side = max(emblem.size)
square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
square.paste(
    emblem,
    ((side - emblem.size[0]) // 2, (side - emblem.size[1]) // 2),
    emblem,
)
square.save("public/img/logo-mark.png", "PNG", optimize=True)
print(f"wrote public/img/logo-mark.png  {square.size[0]}x{square.size[1]}")

print(
    "\nCheck public/img/logo-mark.png — if the crop cut off the crown or included "
    "part of the wordmark, adjust the 0.60 factor in this script.\n"
)

#!/usr/bin/env python3
"""
Shrinks gallery photos and rewrites the grid in gallery.html.

Usage (run from your site folder):
    pip install pillow
    python make_images.py

For every photo in gllary/ it creates:
    gllary/opt/<name>-640.webp    small grid version (phones)
    gllary/opt/<name>-1280.webp   grid version (desktop / retina)
    gllary/opt/<name>-2000.webp   lightbox (full-screen) version
Then it replaces everything between the GALLERY markers in gallery.html
with <img> tags that have the right width/height, so the page doesn't jump while loading.
Your original photos are never modified.
"""
import hashlib
from pathlib import Path
from PIL import Image, ImageOps

SRC_DIR = Path("gllary")
OUT_DIR = SRC_DIR / "opt"
HTML = Path("gallery.html")
SIZES = [640, 1280, 2000]
QUALITY = 78
EAGER = 2  # first N images load immediately (above the fold)
INCLUDE_EXTRA = False  # True = also show photos in gllary/ that aren't listed in ALTS

# file -> alt text (order = display order). Unknown files are appended with a generic alt.
ALTS = {
    "myimage.jpg": "Portrait",
    "pi2.jpg": "Pi art",
    "106250110.png": "Graphic",
    "picfour.jpg": "Landscape",
    "harvard.png": "Harvard",
    "IMG20210106-2.jpg": "Travel",
    "IMG20201025.jpg": "City",
    "IMG20210116.jpg": "Nature",
}

CLASSES = ("mb-4 w-full h-auto break-inside-avoid rounded-xl border border-slate-200 "
           "dark:border-slate-700 shadow-soft cursor-zoom-in hover:opacity-95 bg-slate-100 dark:bg-slate-800")


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    files = [SRC_DIR / f for f in ALTS if (SRC_DIR / f).exists()]
    if INCLUDE_EXTRA:
        files += sorted(p for p in SRC_DIR.iterdir()
                        if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}
                        and p.name not in ALTS)

    # skip exact duplicate files (same photo saved under two names)
    seen, unique = {}, []
    for f in files:
        digest = hashlib.md5(f.read_bytes()).hexdigest()
        if digest in seen:
            print(f"skipping {f.name}: same picture as {seen[digest]}")
            continue
        seen[digest] = f.name
        unique.append(f)
    files = unique

    # clear old generated files so stale versions can't be shown
    for old in OUT_DIR.glob("*.webp"):
        old.unlink()

    tags = []
    for i, src in enumerate(files):
        im = ImageOps.exif_transpose(Image.open(src))  # fix phone-photo rotation
        # Flatten transparent PNGs/graphics onto white so they never look blank in the grid
        if im.mode in ("P", "LA", "PA") or "transparency" in im.info:
            im = im.convert("RGBA")
        if im.mode == "RGBA":
            bg = Image.new("RGB", im.size, (255, 255, 255))
            bg.paste(im, mask=im.getchannel("A"))
            im = bg
        elif im.mode != "RGB":
            im = im.convert("RGB")
        stem = src.stem + "-" + src.suffix.lstrip(".").lower()  # harvard.png -> harvard-png
        made = []
        widths = sorted({min(w, im.width) for w in SIZES})  # small images: no fake upscaled sizes
        while len(widths) < 3:
            widths.append(widths[-1])
        for w, w2 in zip(SIZES, widths):
            h2 = round(im.height * w2 / im.width)
            out = OUT_DIR / f"{stem}-{w}.webp"
            im.resize((w2, h2), Image.LANCZOS).save(out, "WEBP", quality=QUALITY, method=6)
            made.append((w, w2, h2, out))
        before = src.stat().st_size / 1024
        after = made[1][3].stat().st_size / 1024
        print(f"{src.name}: {before:,.0f} KB -> {after:,.0f} KB (grid)")

        _, gw, gh, _ = made[1]
        uniq = {w2: o for _, w2, _, o in made[:2]}  # no duplicate width entries
        srcset = ", ".join(f"{o.as_posix()} {w2}w" for w2, o in uniq.items())
        load = 'loading="eager" fetchpriority="high"' if i < EAGER else 'loading="lazy"'
        alt = ALTS.get(src.name, src.stem)
        tags.append(
            f'    <img src="{made[1][3].as_posix()}" srcset="{srcset}"\n'
            f'         sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"\n'
            f'         width="{gw}" height="{gh}" alt="{alt}" {load} decoding="async"\n'
            f'         data-full="{made[2][3].as_posix()}" class="{CLASSES}">'
        )

    html = HTML.read_text(encoding="utf-8")
    start, end = "<!-- GALLERY:START -->", "<!-- GALLERY:END -->"
    a, b = html.index(start) + len(start), html.index(end)
    HTML.write_text(html[:a] + "\n" + "\n\n".join(tags) + "\n    " + html[b:], encoding="utf-8")
    print(f"\nUpdated {HTML} with {len(tags)} images.")


if __name__ == "__main__":
    main()  
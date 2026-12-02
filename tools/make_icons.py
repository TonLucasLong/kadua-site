"""Render the app icons from the brand symbol. Run once: python tools/make_icons.py
Needs Playwright's Chromium (python -m playwright install chromium)."""
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

SITE = Path(__file__).resolve().parent.parent
fav = (SITE / "favicon.svg").read_text(encoding="utf-8")
inner = re.search(r"(<svg x=.*</svg>)\s*</svg>\s*$", fav, flags=re.S).group(1)
inner_symbol = re.sub(r'^<svg x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*"', "<svg", inner)
out = SITE / "img" / "app"
out.mkdir(parents=True, exist_ok=True)


def svg(size, rounded, scale):
    # symbol is 30x54 of a 64 box in the favicon; scale sets its height as a share of the tile
    h = size * scale
    w = h * 30 / 54
    x, y = (size - w) / 2, (size - h) / 2
    sym = inner_symbol.replace("<svg", f'<svg x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}"', 1)
    rx = size * 14 / 64 if rounded else 0
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 {size} {size}"><rect width="{size}" height="{size}" rx="{rx}" fill="#3770bf"/>{sym}</svg>'


jobs = [("icon-192.png", 192, False, 0.72), ("icon-512.png", 512, False, 0.72), ("icon-180.png", 180, False, 0.72),
        ("maskable-512.png", 512, False, 0.5)]
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    for name, size, rounded, scale in jobs:
        pg.set_viewport_size({"width": size, "height": size})
        pg.set_content(f'<html><body style="margin:0;background:#3770bf">{svg(size, rounded, scale)}</body></html>')
        pg.screenshot(path=str(out / name), clip={"x": 0, "y": 0, "width": size, "height": size})
        print("wrote", name)
    b.close()

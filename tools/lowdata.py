"""Low-data helpers for the Kadua build (called from tools/build.py).

1. make_webp(): for every photo img/NAME-1600.jpg, writes img/NAME-480.webp, -800.webp and
   -1600.webp next to it. WebP at this quality is about half the bytes of the JPEG, and the
   480 size lets a budget phone skip the 800 file. Files are only rewritten when the JPEG is newer.
2. picture_webp(html): wraps each photo <img srcset="...jpg"> in a <picture> with a WebP
   <source>, so browsers that read WebP (almost all phones) get the small file and the rest
   keep the JPEG. It also marks the photo with data-photo so text-only mode can hide it.
   Safe to run again: a photo already inside a WebP <picture> is left alone.
"""
import re
from pathlib import Path

from PIL import Image

WIDTHS = (480, 800, 1600)
QUALITY = 70

IMG_RE = re.compile(
    r'(?<!<picture>)<img src="(?P<pre>(?:\.\./)*)img/(?P<name>[a-z0-9-]+)-(?:800|1600)\.jpg" '
    r'srcset="(?P<srcset>[^"]+)" sizes="(?P<sizes>[^"]+)"(?P<rest>[^>]*)>')


def make_webp(site: Path):
    made = 0
    for src in sorted((site / "img").glob("*-1600.jpg")):
        name = src.name[:-len("-1600.jpg")]
        im = None
        for w in WIDTHS:
            out = site / "img" / f"{name}-{w}.webp"
            if out.exists() and out.stat().st_mtime >= src.stat().st_mtime:
                continue
            if im is None:
                im = Image.open(src).convert("RGB")
            h = round(im.height * w / im.width)
            im.resize((w, h), Image.LANCZOS).save(out, "WEBP", quality=QUALITY, method=6)
            made += 1
    return made


def _picture(m):
    pre, name, sizes, rest = m.group("pre"), m.group("name"), m.group("sizes"), m.group("rest")
    webp = ", ".join(f"{pre}img/{name}-{w}.webp {w}w" for w in WIDTHS)
    img = m.group(0)
    if "data-photo" not in rest:
        img = img[:-1] + " data-photo>"
    return f'<picture><source type="image/webp" srcset="{webp}" sizes="{sizes}">{img}</picture>'


def picture_webp(html: str) -> str:
    # Leave photos that already sit inside a <picture> with a WebP source.
    out, pos = [], 0
    for m in IMG_RE.finditer(html):
        before = html[max(0, m.start() - 400):m.start()]
        already = before.rfind('<source type="image/webp"') > before.rfind("</picture>")
        out.append(html[pos:m.start()])
        out.append(m.group(0) if already else _picture(m))
        pos = m.end()
    out.append(html[pos:])
    return "".join(out)


def apply_pictures(site: Path):
    changed = 0
    for f in site.rglob("*.html"):
        if {".git", "content", "worker", "node_modules"} & set(f.parts):
            continue
        t = f.read_text(encoding="utf-8")
        n = picture_webp(t)
        if n != t:
            f.write_text(n, encoding="utf-8", newline="\n")
            changed += 1
    return changed


# 3. One stylesheet instead of four. site.css pulls tokens.css and fonts.css with @import, which a
#    browser fetches one after another, and extras.css is a fourth request. On a 400 ms phone link
#    every extra round trip delays the first paint, so the build joins them into css/kadua.css.
#    Keep editing the four source files; this file is rewritten on every build.
CSS_PARTS = ("tokens.css", "fonts.css", "site.css", "extras.css")
LINK_RE = re.compile(r'<link rel="stylesheet" href="(?P<pre>(?:\.\./)*)css/site\.css\?v=\w+">\n?')
EXTRAS_RE = re.compile(r'<link rel="stylesheet" href="(?:\.\./)*css/extras\.css\?v=\w+">\n?')
BUNDLE_RE = re.compile(r'<link rel="stylesheet" href="(?:\.\./)*css/kadua\.css\?v=\w+">\n?')


def bundle_css(site: Path):
    parts = []
    for name in CSS_PARTS:
        t = (site / "css" / name).read_text(encoding="utf-8")
        t = re.sub(r'@import url\("[^"]+"\);\n?', "", t)
        parts.append(f"/* ---- {name} ---- */\n{t.strip()}\n")
    out = "/* Built by tools/build.py from tokens.css, fonts.css, site.css and extras.css. Edit those, not this. */\n" + "\n".join(parts)
    (site / "css" / "kadua.css").write_text(out, encoding="utf-8", newline="\n")


def relink_css(site: Path, version: str):
    changed = 0
    for f in site.rglob("*.html"):
        if {".git", "content", "worker", "node_modules"} & set(f.parts):
            continue
        t = f.read_text(encoding="utf-8")
        n = EXTRAS_RE.sub("", t)
        n = LINK_RE.sub(lambda m: f'<link rel="stylesheet" href="{m.group("pre")}css/kadua.css?v={version}">\n', n)
        n = BUNDLE_RE.sub(lambda m: re.sub(r"\?v=\w+", f"?v={version}", m.group(0)), n)
        if n != t:
            f.write_text(n, encoding="utf-8", newline="\n")
            changed += 1
    return changed


# 4. The crisis pages carry their styles inside the page. A person can land on Immediate Help
#    straight from a search with one bar of signal; skipping the stylesheet request saves a full
#    round trip before the hotline numbers appear. Rebuilt on every build from css/kadua.css.
INLINE_RE = re.compile(r'<style data-inline="kadua">.*?</style>\n?', re.S)


def inline_css(site: Path, pages, version: str):
    css = (site / "css" / "kadua.css").read_text(encoding="utf-8")
    css = css.replace('url("../fonts/', 'url("fonts/')
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\n\s*\n+", "\n", css)
    block = f'<style data-inline="kadua">{css}</style>\n'
    for name in pages:
        f = site / name
        t = f.read_text(encoding="utf-8")
        n = INLINE_RE.sub("", t)
        n = re.sub(r'<link rel="stylesheet" href="css/kadua\.css\?v=\w+">\n?', "", n)
        n = n.replace("</head>", block + "</head>", 1)
        if n != t:
            f.write_text(n, encoding="utf-8", newline="\n")

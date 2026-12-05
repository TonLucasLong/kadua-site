"""Kadua Phase 2 build. Run from anywhere:  python tools/build.py

What it does, every time, safely repeatable:
  1. Puts one shared header, footer, and script set on every page (nav, report link, app link).
  2. Builds the self-care kit (free and paid guides) from content/kit/*.md.
  3. Builds the weekly blog from content/blog/*.md. Posts carry a publish date; the site shows a
     post only from that date on, so a new one appears every Monday with nobody touching it.
  4. Builds plans.html, checkout.html (GCash DEMO), get-the-app.html, offline.html.
  5. Writes the app files (manifest, service worker, icons, QR codes), sitemap.xml, feed.xml,
     robots.txt, and data/catalog.js.
Edit SITE_URL once the Kadua domain is live, then run this again.
"""
import datetime as dt
import html
import json
import re
from pathlib import Path

import markdown
import qrcode
import qrcode.image.svg
import yaml

import article as A
import lowdata
import gzip

SITE = Path(__file__).resolve().parent.parent
SITE_URL = "https://tonlucaslong.github.io/kadua-site/"   # change to the Kadua domain, then rebuild
V = "20261205d"                                              # cache-busting version for css/js
TODAY = dt.date.today()
THEME_OLD = '<meta name="theme-color" content="#f3f6ff">'
THEME_NEW = ('<meta name="theme-color" content="#f3f6ff" media="(prefers-color-scheme: light)">\n'
             '<meta name="theme-color" content="#0d1828" media="(prefers-color-scheme: dark)">')
THEME_INIT = ('<script data-theme-init>(function(){var d=document.documentElement,k="kadua-theme",s=null;'
              'try{s=localStorage.getItem(k)}catch(e){}var m=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;'
              'function apply(){var t=s||(m&&m.matches?"dark":"light");d.setAttribute("data-theme",t);'
              'var c=t==="dark"?"#0d1828":"#f3f6ff",ms=document.querySelectorAll(\'meta[name="theme-color"]\');'
              'for(var i=0;i<ms.length;i++)ms[i].setAttribute("content",c)}'
              'window.kaduaTheme=function(t){s=t;try{localStorage.setItem(k,t)}catch(e){}apply()};apply();'
              'if(m&&m.addEventListener)m.addEventListener("change",function(){if(!s)apply()});'
              'document.addEventListener("DOMContentLoaded",apply)})();</script>')
VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
THEME_BTN = ('<button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to dark mode">'
             '<svg class="ico-moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
             '<svg class="ico-sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>')
# UNLISTED: while True, every page tells search engines not to list it, and robots.txt drops the
# sitemap line. People reach the site only by QR or the exact link. Set to False (and rebuild) on
# the day Kadua moves to its own domain, or after the Dec 14 2026 school-wide event, whichever comes first.
UNLISTED = True
NOINDEX = '<meta name="robots" content="noindex, nofollow">'
E = html.escape

# The four home-page doors all have a way in from the top bar: three as links, Immediate Help as the
# "Need help now" button. The phone menu uses the same words as the desktop bar.
NAV = [("find-support.html", "Find support"), ("free-consult.html", "Free consult"), ("self-care.html", "Self-care"),
       ("community.html", "Community"), ("blog/index.html", "Blog"), ("about.html", "About")]
SHEET = [("find-support.html", "Find support"), ("free-consult.html", "Free consult"), ("self-care.html", "Self-care"),
         ("community.html", "Community"), ("blog/index.html", "Blog"), ("plans.html", "Plans"),
         ("get-the-app.html", "Get the app"), ("immediate-help.html", "Need help now"), ("about.html", "About")]
PHONE = ('<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
         'stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 '
         '4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 '
         '1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>')


# ---------------------------------------------------------------- shared chrome
def header(p, cur):
    links = "\n".join(f'      <li><a href="{p}{h}"{" aria-current=\"page\"" if h == cur else ""}>{t}</a></li>' for h, t in NAV)
    sheet = "\n".join(f'      <li><a href="{p}{h}">{t}</a></li>' for h, t in SHEET)
    return f'''<header class="site-header">
  <div class="wrap nav">
    <a class="wordmark" href="{p}index.html" aria-label="Kadua home"><img class="logo-day" src="{p}img/brand/kadua-logo-blue-notag.svg" alt="" width="752" height="398"><img class="logo-night" src="{p}img/brand/kadua-logo-light-notag.svg" alt="" width="752" height="398"></a>
    <ul class="nav__links">
{links}
    </ul>
    <div class="nav__right">
      {THEME_BTN}
      <a class="btn btn--urgent" href="{p}immediate-help.html">{PHONE} Need help now</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span class="nav-toggle__label">Menu</span></button>
    </div>
  </div>
  <nav class="sheet" id="site-menu" aria-label="Sections">
    <div class="wrap"><ul>
{sheet}
    </ul></div>
  </nav>
</header>'''


def footer(p):
    return f'''<footer class="foot">
  <div class="wrap">
    <div class="foot__grid">
      <div>
        <a class="wordmark" href="{p}index.html"><img src="{p}img/brand/kadua-logo-lime.svg" alt="Kadua, Kasama sa Bawat Hakbang. Home" width="745" height="389"></a>
        <p class="muted max-40">Kadua is a connection point, not a clinic or an emergency service. If someone is in danger right now, call <a href="tel:911">911</a>.</p>
      </div>
      <div>
        <h2>Sections</h2>
        <ul>
          <li><a href="{p}find-support.html">Find support</a></li>
          <li><a href="{p}free-consult.html">Free consultation</a></li>
          <li><a href="{p}self-care.html">Self-care kit</a></li>
          <li><a href="{p}blog/index.html">Blog</a></li>
          <li><a href="{p}community.html">Community and hobbies</a></li>
          <li><a href="{p}immediate-help.html">Immediate help</a></li>
        </ul>
      </div>
      <div>
        <h2>Kadua</h2>
        <ul>
          <li><a href="{p}about.html">About Kadua</a></li>
          <li><a href="{p}plans.html">Plans and paid guides</a></li>
          <li><a href="{p}get-the-app.html">Get the app</a></li>
          <li><a href="{p}privacy.html">Your information</a></li>
          <li><a href="{p}about.html#limits">What Kadua is not</a></li>
          <li><a href="#" data-report="">Report a problem or contact us</a></li>
        </ul>
      </div>
    </div>
    <div class="foot__base">
      <span>Kadua, <span data-year>2026</span></span>
      <span>Hotlines last checked <span data-last-checked>2026-10-25</span></span>
      <span>Photos from Unsplash photographers, credited on the <a href="{p}credits.html">credits page</a></span>
    </div>
  </div>
</footer>
<aside class="cta-sticky" aria-label="Immediate help">
  <span>Kailangan mo ba ng tulong ngayon?</span>
  <a class="btn btn--urgent" href="{p}immediate-help.html">{PHONE} Need help now</a>
</aside>'''


def head_extra(p):
    return (f'<link rel="manifest" href="{p}manifest.webmanifest">\n'
            f'<link rel="apple-touch-icon" href="{p}img/app/icon-180.png">\n'
            f'<meta name="apple-mobile-web-app-title" content="Kadua">\n')


def scripts(p, extra=""):
    return (f'<script src="{p}js/config.js?v={V}"></script>\n{extra}'
            f'<script src="{p}js/site.js?v={V}"></script>\n<script src="{p}js/motion.js"></script>\n'
            f'<script src="{p}js/extras.js?v={V}"></script>')


def page(path, title, desc, body_html, cur="", body_class="has-sticky", extra_head="", extra_js="", og_type="website"):
    depth = path.count("/")
    p = "../" * depth
    url = SITE_URL + path
    out = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
{THEME_INIT}
{NOINDEX if UNLISTED else ""}
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:type" content="{og_type}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE_URL}img/app/icon-512.png">
<link rel="stylesheet" href="{p}css/kadua.css?v={V}">
<link rel="icon" href="{p}favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#f3f6ff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0d1828" media="(prefers-color-scheme: dark)">
{head_extra(p)}{extra_head}</head>
<body class="{body_class}">
<a class="skip" href="#main">Skip to content</a>
{header(p, cur)}
{body_html}
{footer(p)}
{scripts(p, extra_js)}
</body>
</html>
'''
    (SITE / path).parent.mkdir(parents=True, exist_ok=True)
    (SITE / path).write_text(out, encoding="utf-8", newline="\n")


# ---------------------------------------------------------------- existing pages
def rechrome():
    files = sorted(SITE.glob("*.html")) + sorted((SITE / "guides").glob("*.html"))
    generated = {"self-care.html", "plans.html", "checkout.html", "get-the-app.html", "offline.html"}
    for f in files:
        if f.name in generated:
            continue
        rel = f.relative_to(SITE).as_posix()
        p = "../" * rel.count("/")
        cur = "self-care.html" if rel.startswith("guides/") else rel
        t = f.read_text(encoding="utf-8")
        t = re.sub(r'<header class="site-header">.*?</header>', lambda m: header(p, cur), t, count=1, flags=re.S)
        t = re.sub(r'<footer class="foot">.*?</footer>\s*<aside class="cta-sticky".*?</aside>', lambda m: footer(p), t, count=1, flags=re.S)
        t = re.sub(r'(kadua\.css|site\.css|extras\.css|extras\.js|config\.js|site\.js|clinics\.js|qc-health-centers\.js|providers\.js|directory\.js|communities\.js|community\.js)\?v=\w+', lambda m: f"{m.group(1)}?v={V}", t)
        t = t.replace(THEME_OLD, THEME_NEW)
        if UNLISTED and NOINDEX not in t:
            t = t.replace("<title>", NOINDEX + "\n<title>", 1)
        if not UNLISTED:
            t = t.replace(NOINDEX + "\n", "")
        if "data-theme-init" not in t:
            t = t.replace(VIEWPORT, VIEWPORT + "\n" + THEME_INIT, 1)
        if 'rel="manifest"' not in t:
            t = re.sub(r'<link rel="manifest"[^\n]*\n<link rel="apple-touch-icon"[^\n]*\n<meta name="apple-mobile-web-app-title"[^\n]*\n', '', t)
            t = t.replace("</head>", head_extra(p) + "</head>", 1)
        if "js/extras.js" not in t:
            t = t.replace("</body>", f'<script src="{p}js/extras.js?v={V}"></script>\n</body>', 1)
        t = t.replace('href="#" data-form="feedback">Report a wrong or missing number', 'href="#" data-report="wrong-number">Report a wrong or missing number')
        t = t.replace('href="#" data-form="feedback"', 'href="#" data-report=""')
        if rel.startswith("guides/"):
            t = t.replace('<article class="article">', f'<article class="article" data-read="guide-{f.stem}">', 1)
        f.write_text(t, encoding="utf-8", newline="\n")


# ---------------------------------------------------------------- content
def nice_date(d):
    d = dt.date.fromisoformat(str(d))
    return f"{d:%B} {d.day}, {d.year}"


def load(folder):
    items = []
    for f in sorted((SITE / "content" / folder).glob("*.md")):
        raw = f.read_text(encoding="utf-8")
        m = re.match(r"^---\s*\n(.*?)\n---\s*\n(.*)$", raw, flags=re.S)
        if not m:
            print("  skipped (no front matter):", f.name)
            continue
        meta = yaml.safe_load(m.group(1)) or {}
        meta.setdefault("slug", f.stem)
        meta["body"] = m.group(2)
        items.append(meta)
    return items


def md(text):
    h = markdown.markdown(text, extensions=["tables", "sane_lists", "attr_list", "nl2br"])
    # Wide tables scroll sideways on a phone. tabindex lets a keyboard user scroll them; each gets its own name.
    n = iter(range(1, 999))
    h = re.sub("<table>", lambda m: f'<div class="table-scroll" tabindex="0" role="region" aria-label="Table {next(n)}, scrolls sideways"><table>', h)
    h = h.replace("</table>", "</table></div>")
    return h


def split_refs(body):
    m = re.search(r"^##\s+(References|Sources|Mga sanggunian)\b.*$", body, flags=re.M | re.I)
    if not m:
        return body, ""
    return body[:m.start()], body[m.start():]


def refs_box(refs_html):
    """Sources fold into a dropdown that says how many there are, so the page ends on the help, not a wall of citations."""
    inner = re.sub(r"<h2>.*?</h2>", "", refs_html, count=1, flags=re.S)
    n = len(re.findall(r"<li>", inner)) or len(re.findall(r"<p>", inner))
    return (f'<details class="refs"><summary><span class="refs__t">Sources</span>'
            f'<span class="refs__n">{n} studies and guidelines this is built on</span></summary>{inner}</details>')


NOTE = ('<p class="note"><strong>Information, not diagnosis or treatment.</strong> Drafted from the studies and public health '
        'guidance listed at the end. Review by a licensed mental health adviser: pending. If you are in danger right now, go to '
        '<a href="../immediate-help.html">Immediate Help</a>.</p>')


def has_note(body):
    first = body.strip().split("\n\n")[0].lower()
    return "diagnos" in first or "not treatment" in first


KIND = {"card": "Pocket card", "worksheet": "Worksheet", "guide": "Guide", "program": "14-day program", "workbook": "Workbook"}


def build_kit(kit):
    for k in kit:
        slug, paid = k["slug"], k.get("access") == "paid"
        body = k["body"]
        when = f'{k["pages"]} pages' if k.get("pages") else f'{k.get("minutes", 5)} min read'
        pills = ('<span class="pill pill--paid">Kadua Plus</span>' if paid else '<span class="pill">Free</span>') + \
                f'<span class="pill pill--sample">{E(KIND.get(k.get("kind"), "Guide"))}</span><span class="pill pill--sample">{E(when)}</span>' + \
                (f'<span class="pill pill--owned" data-owned-badge="{slug}" hidden>Yours</span>' if paid else "")
        note = "" if has_note(body) else NOTE
        actions = '<div class="article-actions"><button class="btn btn--ghost btn--sm" type="button" data-print>Save as PDF or print</button></div>'
        toc = ""
        if paid and "<!-- preview-end -->" in body:
            pre, rest = body.split("<!-- preview-end -->", 1)
            rest, refs = split_refs(rest)
            refs_html = refs_box(md(refs)) if refs else ""
            lock = f'''<div class="paywall" data-paid="{slug}">
  <div class="lockbox" data-buy-box>
    <span class="pill pill--paid">Kadua Plus guide</span>
    <h2>Keep going with the full guide</h2>
    <p>You've read the free part. The rest has the full practice plan, the worksheets, and a printable PDF.</p>
    <div class="row"><a class="btn" href="../checkout.html?item={slug}">Get this guide, <span data-price="guide">&#8369;99</span></a>
    <a class="btn btn--ghost" href="../checkout.html?item=plus">All guides with Plus, <span data-price="plusMonthly">&#8369;149</span> a month</a></div>
    <details class="redeem"><summary>Have a gift code?</summary><form class="redeem__form" data-redeem="{slug}" novalidate><label>Gift code<input type="text" name="code" autocomplete="off" placeholder="KADUA-XXXX-X" maxlength="14"></label><button class="btn btn--sm" type="submit">Unlock this guide</button><p class="kform__status" role="alert"></p></form></details>
    <p class="muted small">Payments on Kadua are a demo during the study. No money moves. <a href="../plans.html">How Plus works</a></p>
  </div>
  <template>{actions}{A.enhance(md(rest), toc=False)[1]}{refs_html}</template>
</div>'''
            content_html = A.enhance(md(pre), toc=False)[1] + lock
        else:
            main, refs = split_refs(body)
            toc, main_html = A.enhance(md(main), label="In this guide")
            content_html = actions + main_html + (refs_box(md(refs)) if refs else "")
        owned = '<p class="owned-note" data-owned-note hidden>This guide is yours on this device. Thank you for supporting Kadua.</p>' if paid else ""
        art = f'''<div class="readbar" aria-hidden="true"><span></span></div>
<div class="wrap"><main id="main"><article class="article article--rich" data-read="kit-{slug}">
<header class="art-hero">
  <div class="art-hero__text">
    <p class="crumb"><a href="../self-care.html">&larr; Self-care kit</a></p>
    <div class="kit-head">{pills}</div>
    <h1>{E(k["title"])}</h1>
    <p class="lede">{E(k.get("subtitle", ""))}</p>
  </div>
  {A.cover(slug)}
</header>
{f'<p class="pullquote" lang="fil">{E(k["fil"])}</p>' if k.get("fil") else ""}
{owned}
{note}
{toc}
{content_html}
{A.next_row("../self-care.html", "More self-care tools", "The full kit, free")}
</article></main></div>'''
        page(f"kit/{slug}.html", f'{k["title"]} · Kadua', k.get("summary", ""), art, cur="self-care.html")


GUIDES = [  # the five Phase 1 guides, all free
    ("guides/choosing-a-professional.html", "Choosing · 5 min", "Psychologist, psychiatrist, or counselor: who do I need?", "What each one does, who they're for, and how to check a license."),
    ("guides/first-session.html", "Starting · 4 min", "What to expect in a first session", "How to prepare, what gets asked, and what a good fit feels like."),
    ("guides/before-you-call.html", "Hotlines · 4 min", "Before you call a hotline", "What the call is like, what to have ready, and what to do if you can't get through."),
    ("guides/everyday-self-care.html", "Everyday · 5 min", "Everyday self-care that costs nothing", "Sleep, movement, daylight, routine, and people: small moves with evidence behind them."),
    ("guides/supporting-someone.html", "For a friend · 5 min", "How to support someone who's struggling", "Listening without fixing, asking the hard question, and knowing when to call."),
]


def kit_card(k, i):
    paid = k.get("access") == "paid"
    when = f'{k["pages"]} pages' if k.get("pages") else f'{k.get("minutes", 5)} min'
    meta = f'{KIND.get(k.get("kind"), "Guide")} · {when}'
    price = ('<span class="price"><span data-owned-badge="' + k["slug"] + '" hidden>Yours · </span>Free preview, then <span data-price="guide">&#8369;99</span> or with Plus</span>') if paid else ""
    return (f'<li class="d{i % 5}" data-reveal><a class="card card--cover" href="kit/{k["slug"]}.html">{A.cover(k["slug"], small=True)}<span class="meta">'
            f'{"<b>Plus</b> · " if paid else "<b>Free</b> · "}{E(meta)}</span><h3>{E(k["title"])}</h3>'
            f'<p>{E(k.get("summary", ""))}</p>{price}</a></li>')


def build_selfcare(kit):
    free = [k for k in kit if k.get("access") != "paid"]
    paid = [k for k in kit if k.get("access") == "paid"]
    gcards = "\n".join(f'<li class="d{i % 5}" data-reveal><a class="card card--cover" href="{h}">{A.cover(Path(h).stem, small=True)}<span class="meta"><b>Free</b> · {E(m)}</span><h3>{E(t)}</h3><p>{E(d)}</p></a></li>'
                       for i, (h, m, t, d) in enumerate(GUIDES))
    fcards = "\n".join(kit_card(k, i) for i, k in enumerate(free))
    pcards = "\n".join(kit_card(k, i) for i, k in enumerate(paid))
    body = f'''<main id="main">
  <section class="wrap page-hero">
    <div data-reveal>
      <h1>Self-care, the practical kind</h1>
      <p class="lede">Short guides and tools you can use today, built on studies and public health guidance, written in plain Filipino and English. Everything you need to start is free. The longer practice guides help keep Kadua running.</p>
      <p class="muted">Information, not diagnosis or treatment. These never replace a professional. In danger right now? <a href="immediate-help.html">Immediate Help</a>.</p>
    </div>
    <div class="page-hero__photo d2" data-reveal><img src="img/journal-tea-1600.jpg" srcset="img/journal-tea-800.jpg 800w, img/journal-tea-1600.jpg 1600w" sizes="(min-width: 56rem) 35vw, 100vw" width="800" height="533" alt="A journal and a teapot in warm light"></div>
  </section>

  <section class="section pt-0" aria-labelledby="need-t">
    <div class="wrap">
      <div class="section__head" data-reveal><h2 id="need-t">What do you need right now?</h2><p>Start from how you feel. Each one opens a free tool.</p></div>
      {A.need_row()}
    </div>
  </section>

  <section class="section pt-0" id="free">
    <div class="wrap">
      <div class="section__head" data-reveal><h2>The free self-care kit</h2><p>Tools for the moment, the week, and the people around you. Free, always.</p></div>
      <ul class="cards cards--3">
{fcards}
{gcards}
        <li data-reveal><div class="card card--note"><span class="meta">How these are written</span><h3>Studies first, plain words</h3><p>Every technique traces to a published study or a public health guideline, cited at the end of each guide. A licensed mental health adviser reads each one before it is marked reviewed; unreviewed guides say so at the top.</p></div></li>
      </ul>
    </div>
  </section>

  <section class="section section--tint" id="paid">
    <div class="wrap">
      <div class="section__head" data-reveal><h2>Kadua Plus guides</h2><p>Longer, step-by-step practice guides with worksheets. Read the first part free, then get one guide or all of them with Plus.</p></div>
      <ul class="cards cards--3">
{pcards}
        <li data-reveal><div class="card card--note"><span class="meta">Kadua Plus</span><h3>Every paid guide, plus a new one each month</h3><p>One plan, cancel any time. Free help on Kadua stays free.</p><p class="price"><span data-price="plusMonthly">&#8369;149</span> a month</p><a class="btn btn--sm" href="plans.html">See plans</a></div></li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="wrap split split--rev">
      <div data-reveal>
        <h2>Self-care products, later</h2>
        <p class="lede">A Kasama Kit (guided journal, grounding cards, tea) and the guided journal on its own are planned for a later phase, only if enough people want them and only after suppliers, packaging, and delivery are confirmed. Nothing Kadua sells will ever be presented as a replacement for professional treatment.</p>
        <p>If you'd buy something like this, two questions will help us decide what to make, and whether to make it at all.</p>
        <a class="btn" href="#" data-form="productInterest">Answer two questions</a>
      </div>
      <div class="split__photo d2" data-reveal><img src="img/desk-window-800.jpg" srcset="img/desk-window-800.jpg 800w, img/desk-window-1600.jpg 1600w" sizes="(min-width: 56rem) 45vw, 100vw" width="800" height="1000" alt="A study desk with plants beside a bright window" loading="lazy"></div>
    </div>
  </section>
</main>'''
    page("self-care.html", "Self-care kit · Kadua", "Free self-care tools and guides in plain Filipino and English, built on studies. Information, not treatment.", body, cur="self-care.html")


def letter_band(p=""):
    return '''<aside class="section" aria-label="Weekly email"><div class="wrap"><div class="letter-band" data-reveal>
  <div><h2>One useful read every Monday</h2><p>The new blog post or guide, in your inbox once a week. Free, short, and you can leave any time.</p></div>
  <div data-letter></div>
</div></div></aside>'''


def build_blog(posts):
    posts = sorted(posts, key=lambda x: str(x["date"]), reverse=True)
    tags = sorted({t for x in posts for t in x.get("tags", [])})
    for x in posts:
        d = str(x["date"])
        body_md, refs_md = split_refs(x["body"])
        srcs = x.get("sources") or []
        src_html = ""
        if srcs:
            src_html = refs_box('<ol>' + "".join(
                f'<li>{E(s.get("text", ""))}{" " if s.get("url") else ""}{f"<a href=\"{E(s["url"])}\" rel=\"noopener\">{E(s["url"])}</a>" if s.get("url") else ""}</li>' for s in srcs) + "</ol>")
        elif refs_md:
            src_html = refs_box(md(refs_md))
        toc, body_html = A.enhance(md(body_md))
        tag_pills = "".join(f'<span class="pill pill--sample">{E(t.replace("-", " "))}</span>' for t in x.get("tags", []))
        nice = nice_date(d)
        ld = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": x["title"], "datePublished": d,
              "description": x.get("summary", ""), "inLanguage": "en-PH", "publisher": {"@type": "Organization", "name": "Kadua"},
              "mainEntityOfPage": SITE_URL + f'blog/{x["slug"]}.html'}
        art = f'''<div class="readbar" aria-hidden="true"><span></span></div>
<div class="wrap"><main id="main"><article class="article article--rich" data-read="post-{x["slug"]}" data-post-date="{d}">
<header class="art-hero">
  <div class="art-hero__text">
    <p class="crumb"><a href="index.html">&larr; All posts</a></p>
    <div class="kit-head">{tag_pills}</div>
    <h1>{E(x["title"])}</h1>
    <p class="lede">{E(x.get("summary", ""))}</p>
    <div class="post-meta"><time datetime="{d}">{nice}</time><span>{x.get("minutes", 5)} min read</span></div>
  </div>
  {A.cover(x["slug"])}
</header>
{f'<p class="pullquote" lang="fil">{E(x["fil"])}</p>' if x.get("fil") else ""}
<p class="note"><strong>Information, not diagnosis or treatment.</strong> Review by a licensed mental health adviser: {E(str(x.get("review", "pending")))}. In danger right now? <a href="../immediate-help.html">Immediate Help</a>.</p>
{toc}
{body_html}
{src_html}
{A.next_row("../self-care.html", "Try a self-care tool", "Free, short, studies-based")}
</article></main></div>
{letter_band()}'''
        page(f'blog/{x["slug"]}.html', f'{x["title"]} · Kadua', x.get("summary", ""), art, cur="blog/index.html",
             extra_head=f'<script type="application/ld+json">{json.dumps(ld)}</script>\n', og_type="article")
    cards = "\n".join(
        f'<li data-publish="{x["date"]}" data-tags="{E(" ".join(x.get("tags", [])))}"><a class="card card--cover" href="{x["slug"]}.html">{A.cover(x["slug"], small=True)}'
        f'<time datetime="{x["date"]}">{nice_date(x["date"])}</time><h3>{E(x["title"])}</h3>'
        f'<p>{E(x.get("summary", ""))}</p><span class="meta">{x.get("minutes", 5)} min read</span></a></li>' for x in posts)
    tagbtn = '<button type="button" data-tag="" aria-pressed="true">All</button>' + "".join(
        f'<button type="button" data-tag="{E(t)}" aria-pressed="false">{E(t.replace("-", " "))}</button>' for t in tags)
    body = f'''<main id="main">
  <section class="wrap page-hero page-hero--compact">
    <div data-reveal>
      <h1>The Kadua blog</h1>
      <p class="lede">A new post every Monday on stress, sleep, family, school, work, and getting help in the Philippines. Plain words, real sources.</p>
    </div>
  </section>
  <section class="section pt-0"><div class="wrap">
    <div class="tagbar" id="blog-tags" aria-label="Filter by topic">{tagbtn}</div>
    <h2 class="visually-hidden">All posts</h2>
    <ul class="cards cards--3" id="blog-list">
{cards}
    </ul>
  </div></section>
{letter_band()}
</main>'''
    page("blog/index.html", "Blog · Kadua", "Weekly mental health awareness posts for Filipinos: stress, sleep, family, school, work, and where to get help.",
         body, cur="blog/index.html",
         extra_head=f'<link rel="alternate" type="application/rss+xml" title="Kadua blog" href="{SITE_URL}feed.xml">\n')
    return posts


def home_blog(posts):
    f = SITE / "index.html"
    t = f.read_text(encoding="utf-8")
    cards = "\n".join(
        f'<li data-publish="{x["date"]}"><a class="card" href="blog/{x["slug"]}.html"><time datetime="{x["date"]}">'
        f'{nice_date(x["date"])}</time><h3>{E(x["title"])}</h3><p>{E(x.get("summary", ""))}</p></a></li>'
        for x in posts)
    block = f'''<!-- phase2:home -->
  <section class="section">
    <div class="wrap">
      <div class="section__head" data-reveal><h2>From the blog</h2><p>A new post every Monday. <a href="blog/index.html">See all posts</a>.</p></div>
      <ul class="cards cards--3" data-limit="3">
{cards}
      </ul>
    </div>
  </section>
  <section class="section pt-0"><div class="wrap"><div class="letter-band" data-reveal>
    <div><h2>One useful read every Monday</h2><p>The new post or guide in your inbox once a week. Free, short, leave any time.</p></div>
    <div data-letter></div>
  </div></div></section>
<!-- /phase2:home -->
'''
    if "<!-- phase2:home -->" in t:
        t = re.sub(r"<!-- phase2:home -->.*?<!-- /phase2:home -->\n", lambda m: block, t, flags=re.S)
    else:
        i = t.find('<div class="section__head" data-reveal><h2>Common questions')
        j = t.rfind("<section", 0, i)
        t = t[:j] + block + "  " + t[j:]
    f.write_text(t, encoding="utf-8", newline="\n")


# ---------------------------------------------------------------- plans, checkout, app, offline
def build_plans(paid):
    lis = "".join(f'<li>{E(k["title"])}</li>' for k in paid)
    body = f'''<main id="main">
  <section class="wrap page-hero page-hero--compact"><div data-reveal>
    <h1>Free help first. Deeper help when you want it.</h1>
    <p class="lede">Hotlines, the directory, free-consult finder, blog, and the free self-care kit stay free for everyone. Paid guides and Plus are for people who want a longer, guided practice, and they help keep Kadua running.</p>
  </div></section>
  <section class="section pt-0"><div class="wrap">
    <p class="demo-banner">Payments are a demo during the study. Nothing is charged and no payment details are asked for.</p>
    <h2 class="visually-hidden">Plans</h2>
    <ul class="plans">
      <li data-reveal><div class="plan"><h3>Free</h3><p class="plan__price">&#8369;0</p>
        <ul class="checks"><li>Verified hotlines and Immediate Help</li><li>Directory and free-consult finder</li><li>The free self-care kit and every guide</li><li>The weekly blog and letter</li><li>Gaby, the Kadua Guide chat</li></ul>
        <a class="btn btn--ghost" href="self-care.html#free">Start free</a></div></li>
      <li class="d1" data-reveal><div class="plan plan--main" data-billing="month"><span class="pill pill--paid">Most value</span><h3>Kadua Plus</h3>
        <div class="billing" role="group" aria-label="Billing"><button type="button" data-bill="month" aria-pressed="true">Monthly</button><button type="button" data-bill="year" aria-pressed="false">Yearly <span>2 months free</span></button></div>
        <p class="plan__price" data-bill-show="month"><span data-price="plusMonthly">&#8369;149</span> <small>a month</small></p>
        <p class="plan__price" data-bill-show="year" hidden><span data-price="plusYearly">&#8369;1,490</span> <small>a year, about &#8369;124 a month</small></p>
        <ul class="checks">{lis}<li>A new practice guide every month</li><li>Printable PDF of every guide</li></ul>
        <a class="btn" href="checkout.html?item=plus" data-bill-link>Get Plus monthly</a><p class="muted small" data-bill-note>Cancel any time. Free help stays free.</p></div></li>
      <li class="d2" data-reveal><div class="plan"><h3>One guide</h3><p class="plan__price"><span data-price="guide">&#8369;99</span> <small>each, yours to keep</small></p>
        <ul class="checks"><li>Pick a single practice guide</li><li>Web version and printable PDF</li><li>Read the first part free before you decide</li></ul>
        <a class="btn btn--ghost" href="self-care.html#paid">Choose a guide</a></div></li>
    </ul>
  </div></section>
  <section class="section pt-0" id="support"><div class="wrap">
    <div class="section__head" data-reveal><h2>Support Kadua</h2><p>Don't need a guide yourself? You can still help someone else get one, or help keep the free parts running.</p></div>
    <ul class="plans plans--2">
      <li data-reveal><div class="plan"><span class="pill pill--sample">Pay it forward</span><h3>Gift a guide</h3><p class="plan__price"><span data-price="guide">&#8369;99</span> <small>per gift</small></p>
        <ul class="checks"><li>You get a gift code right away</li><li>Give it to a friend, a student, a family member</li><li>It unlocks any one paid guide, theirs to keep</li></ul>
        <a class="btn" href="checkout.html?item=gift">Gift a guide</a></div></li>
      <li class="d1" data-reveal><div class="plan"><span class="pill pill--sample">Any amount</span><h3>Support Kadua</h3><p class="plan__price">From <span data-price="supportMin">&#8369;50</span> <small>once</small></p>
        <ul class="checks"><li>Pays for checking hotline numbers and listings</li><li>Keeps the free self-care kit and blog going</li><li>Choose &#8369;50, &#8369;100, &#8369;250, &#8369;500, or your own amount</li></ul>
        <a class="btn" href="checkout.html?item=support">Support Kadua</a></div></li>
    </ul>
    <p class="muted small mt-md">Kadua is a registered business partnership, not a charity, so support isn't a tax-deductible donation. Payments are a demo during the study.</p>
  </div></section>
  <section class="section section--tint"><div class="wrap split">
    <div data-reveal>
      <h2>For mental health professionals</h2>
      <p>Licensed psychologists, psychiatrists, counselors, and psychometricians can apply for a verified listing in the directory. Every listing is checked against the PRC license register before it goes live, and Kadua never charges per booking or per click.</p>
      <p class="plan__price">Free <small>during the pilot, then <span data-price="listingYearly">&#8369;4,990</span> a year</small></p>
      <a class="btn" href="#" data-form="providerApply">Apply to be listed</a>
    </div>
    <div class="d2" data-reveal>
      <h2>Kasama Kit, later</h2>
      <p>A guided journal, grounding cards, and tea in one box (<span data-price="kasamaKit">&#8369;799</span>), and the journal on its own (<span data-price="journal">&#8369;349</span>). Planned for a later phase, only after suppliers and delivery are confirmed. Not on sale yet.</p>
    </div>
  </div></section>
  <section class="section"><div class="wrap faq">
    <h2>Questions about paying</h2>
    <details><summary>How does payment work?</summary><p>At launch, payment will run through GCash and a licensed payment gateway. During the study it is a demo: you'll see the full flow, and nothing is charged.</p></details>
    <details><summary>Does paying get me therapy?</summary><p>No. Paid guides are self-help practice guides. They never replace a professional. To talk to one, use <a href="find-support.html">Find support</a> or the <a href="free-consult.html">free-consult finder</a>.</p></details>
    <details><summary>What's the difference between monthly and yearly Plus?</summary><p>Same guides, same features. Yearly is paid once for 12 months and costs the same as 10 months, so you get 2 months free. Monthly can be cancelled any time.</p></details>
    <details><summary>Is supporting Kadua a donation?</summary><p>Not in the tax sense. Kadua is a registered business partnership, not a charity, so it can't give tax-deductible receipts. Support is a voluntary payment that keeps the free parts running. If you'd rather help one person directly, gift a guide.</p></details>
    <details><summary>How do gift codes work?</summary><p>After you pay, you get a code like KADUA-AB3D-K. Whoever you give it to opens any paid guide, taps <b>Have a gift code?</b>, and enters it. One code unlocks one guide.</p></details>
    <details><summary>Will free things become paid later?</summary><p>No. Hotlines, the directory, the free kit, and the blog stay free.</p></details>
    <details><summary>Running a demo at a booth?</summary><p>Demo purchases are remembered only in this browser. <button class="btn btn--ghost btn--sm" type="button" data-reset-demo>Clear demo purchases on this device</button></p></details>
  </div></section>
</main>'''
    page("plans.html", "Plans · Kadua", "Free help first. Paid self-care guides and Kadua Plus for deeper guided practice. Professional listings.", body)


def build_checkout():
    body = '''<main id="main"><section class="section"><div class="wrap">
  <div class="checkout" id="checkout">
    <p class="demo-banner">This is a payment demo for the Kadua feasibility study. No money moves.</p>
    <div data-step="1">
      <h1 class="h2">Checkout</h1>
      <dl><dt>Item</dt><dd data-co-name></dd><dt>About</dt><dd data-co-desc></dd><dt>Amount</dt><dd data-co-amount></dd></dl>
      <div class="amounts" data-co-amounts hidden>
        <p class="mt-md"><b>Choose an amount</b></p>
        <div class="amounts__row" role="group" aria-label="Amount"></div>
        <label class="amounts__other">Or type an amount (&#8369;50 or more)<input type="number" inputmode="numeric" min="50" step="1" data-co-other placeholder="e.g. 150"></label>
        <p class="muted small">Kadua is a registered business partnership, not a charity, so this isn't a tax-deductible donation. It pays for hotline checks, listing checks, and hosting.</p>
      </div>
      <p class="kform__status" data-co-msg role="alert"></p>
      <p class="mt-md"><b>Pay with</b></p>
      <div class="row">
        <button class="paymethod" type="button" data-go="2"><span><b>GCash</b><span>Scan a QR code with the GCash app (demo)</span></span><span aria-hidden="true">&rarr;</span></button>
        <button class="paymethod" type="button" disabled><span><b>Debit or credit card</b><span>Coming with the payment gateway</span></span></button>
      </div>
    </div>
    <div data-step="2" hidden>
      <h2>Pay with GCash</h2>
      <p>At launch you'd open the GCash app, tap <b>Scan QR</b>, and pay the amount below. Kadua never asks for your GCash number, MPIN, or OTP.</p>
      <div class="demo-qr"><img src="img/demo-pay-qr.svg" alt="Sample QR code marked DEMO" width="240" height="240"></div>
      <dl><dt>Amount</dt><dd data-co-amount></dd><dt>Reference</dt><dd data-co-ref></dd></dl>
      <p class="stamp">DEMO. No payment is taken.</p>
      <div class="row"><button class="btn" type="button" data-go="done">Finish demo payment</button><button class="btn btn--ghost" type="button" data-go="1">Back</button></div>
    </div>
    <div data-step="done" hidden>
      <h2>Done. Salamat!</h2>
      <p data-co-done>In the demo, your guide is now unlocked on this device. At launch you'd also get a receipt by email.</p>
      <div class="giftcode" data-co-gift hidden><span>Gift code</span><b data-co-code></b><button class="btn btn--ghost btn--sm" type="button" data-co-copy>Copy code</button><p class="small">Give this to anyone. They open any paid guide, tap <b>Have a gift code?</b>, and enter it. One code unlocks one guide.</p></div>
      <p class="stamp">DEMO. No payment was taken.</p>
      <a class="btn" data-co-open href="self-care.html">Open your guide</a>
    </div>
  </div>
</div></section></main>'''
    page("checkout.html", "Checkout (demo) · Kadua", "Kadua payment demo. No money moves during the feasibility study.", body,
         body_class="has-sticky no-prompt", extra_js='<script src="data/catalog.js?v=' + V + '"></script>\n')


def build_provider():
    """One profile page for every sample listing; js/directory.js fills it from data/providers.js by ?id=."""
    body = """<main id="main"><section class="section section--pro"><div class="wrap" id="pro">
  <noscript><p class="lede">Profiles need JavaScript. <a href="find-support.html">Back to all listings</a>.</p></noscript>
</div></section></main>"""
    page("provider.html", "Sample profile · Kadua", "A sample professional profile on Kadua: fees, languages, how sessions go, and a demo session request.",
         body, cur="find-support.html", body_class="has-sticky no-prompt",
         extra_js=f'<script src="data/providers.js?v={V}"></script>\n<script src="js/directory.js?v={V}"></script>\n')


def build_group():
    """One page for every sample community group; js/community.js fills it from data/communities.js by ?id=."""
    body = """<main id="main"><section class="section section--pro"><div class="wrap" id="grp">
  <noscript><p class="lede">Group pages need JavaScript. <a href="community.html">Back to all groups</a>.</p></noscript>
</div></section></main>"""
    page("group.html", "Sample group · Kadua", "A sample community group on Kadua: when it meets, what a first visit is like, and a demo of saving a spot.",
         body, cur="community.html", body_class="has-sticky no-prompt",
         extra_js=f'<script src="data/communities.js?v={V}"></script>\n<script src="js/community.js?v={V}"></script>\n')


def build_app():
    body = '''<main id="main">
  <section class="wrap page-hero">
    <div data-reveal>
      <h1>Kadua on your phone</h1>
      <p class="lede">Install Kadua like an app: one tap from your home screen, full screen, and the hotlines and guides still open when you have no signal.</p>
      <div class="row"><button class="btn" type="button" data-install>Install Kadua</button></div>
      <div class="install-help" id="install-ios" hidden>
        <p><b>On iPhone or iPad, open this page in Safari, then:</b></p>
        <ol class="install-steps">
          <li><img src="img/install/ios-step-1.svg" alt="" width="180" height="260" loading="lazy"><span>Tap the <b>three dots</b> next to the address bar.</span></li>
          <li><img src="img/install/ios-step-2.svg" alt="" width="180" height="260" loading="lazy"><span>Tap <b>Share</b>.</span></li>
          <li><img src="img/install/ios-step-3.svg" alt="" width="180" height="260" loading="lazy"><span>Scroll down and tap <b>Add to Home Screen</b>.</span></li>
          <li><img src="img/install/ios-step-4.svg" alt="" width="180" height="260" loading="lazy"><span>Leave <b>Open as Web App</b> on, then tap <b>Add</b>.</span></li>
        </ol>
        <p class="muted small">On an older iPhone, the Share button sits right in the bottom bar: tap it, then go to step 3. Opened the link inside Messenger or Facebook? Tap the menu there and choose <b>Open in Safari</b> first.</p>
      </div>
      <div class="install-help" id="install-other" hidden>
        <p><b>On Android (Chrome)</b></p>
        <ol><li>Tap the three dots at the top right.</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Tap <b>Install</b>.</li></ol>
        <p class="muted small">On a computer, look for the install icon at the right end of the address bar.</p>
      </div>
      <p class="mt-md"><a class="btn btn--ghost" data-apk href="#" hidden download>Download the Android app (APK)</a></p>
    </div>
    <div class="d2 app-shot" data-reveal>
      <img class="qr" src="img/app-qr.svg" alt="QR code that opens this page on your phone" width="192" height="192">
      <p class="muted">Scan with your phone camera to open this page, then tap Install.</p>
    </div>
  </section>
  <section class="section section--tint"><div class="wrap split">
    <div data-reveal>
      <h2>What works without signal</h2>
      <ul class="checks"><li>The Immediate Help page and every verified hotline number</li><li>Pages and guides you've opened before</li><li>The free self-care kit once you've opened it</li></ul>
      <p class="muted">Calling still needs a phone signal. The directory map and forms need internet.</p>
    </div>
    <div class="d2 lowdata" data-reveal id="save-data">
      <h2>Low on data?</h2>
      <p>Kadua saves the hotlines, the chat, and the free consult list on your phone the first time you open it. That's about <b data-offline-size="shell">a small download</b>.</p>
      <p><button class="btn" type="button" data-save-all>Save every guide for offline use</button> <span class="muted small" data-offline-note>About <span data-offline-size="kit">a few hundred KB</span>, one time.</span></p>
      <p class="form-note" role="status" data-save-status></p>
      <label class="kcheck"><input type="checkbox" data-lite><span><b>Text-only mode.</b> Skip photos and the video to save data. You can turn it off any time.</span></label>
    </div>
    <div class="d2" data-reveal>
      <h2>App stores</h2>
      <p>Kadua installs straight from this page on Android and iPhone, so there's nothing to wait for. Listings on Google Play and the App Store come in a later phase, after store review.</p>
      <p class="muted">The app is the same Kadua: no account, nothing collected.</p>
    </div>
  </div></section>
</main>'''
    page("get-the-app.html", "Get the app · Kadua", "Install Kadua on your phone. Works on Android and iPhone, with hotlines available offline.", body)


def build_offline():
    body = '''<main id="main"><section class="section section--urgent"><div class="wrap">
  <h1>You're offline</h1>
  <p class="lede">This page isn't saved on your phone yet. The hotlines still work if you have phone signal:</p>
  <div class="tels"><a class="tel" href="tel:911">911 <small>emergency</small></a><a class="tel" href="tel:1553">1553 <small>NCMH, landline</small></a>
  <a class="tel" href="tel:+639190571553">0919-057-1553 <small>NCMH</small></a><a class="tel" href="tel:+639178998727">0917-899-8727 <small>NCMH</small></a>
  <a class="tel" href="tel:+639178001123">0917-800-1123 <small>In Touch</small></a></div>
  <p class="mt-lg"><a href="index.html">Try the home page again</a></p>
</div></section></main>'''
    page("offline.html", "Offline · Kadua", "Kadua offline page with crisis hotlines.", body, body_class="has-sticky is-help")


# ---------------------------------------------------------------- app files, feeds, QR
def qr_svg(data, out):
    img = qrcode.make(data, image_factory=qrcode.image.svg.SvgPathFillImage, box_size=10, border=2)
    img.save(str(out))


def app_files(kit, posts):
    cat = {"plus": {"title": "Kadua Plus, monthly", "desc": "Every paid guide, plus a new one each month", "priceKey": "plusMonthly", "per": "a month"},
           "plus-year": {"title": "Kadua Plus, yearly", "desc": "Every paid guide and a new one each month, for 12 months (2 months free)", "priceKey": "plusYearly", "per": "a year"},
           "gift": {"title": "Gift a guide", "desc": "You pay for one paid guide and get a code to give someone. It unlocks any one paid guide.", "priceKey": "guide"},
           "support": {"title": "Support Kadua", "desc": "Helps keep the free parts running: hotline checks, listing checks, and hosting.", "priceKey": "supportMin", "flexible": True}}
    for k in kit:
        if k.get("access") == "paid":
            cat[k["slug"]] = {"title": k["title"], "desc": k.get("subtitle", ""), "priceKey": "guide"}
    (SITE / "data" / "catalog.js").write_text("// Generated by tools/build.py from content/kit. Do not edit by hand.\nwindow.KADUA_CATALOG = "
                                              + json.dumps(cat, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8", newline="\n")
    manifest = {
        "name": "Kadua: Kasama sa Bawat Hakbang", "short_name": "Kadua", "lang": "en-PH",
        "description": "Find mental health support in the Philippines: verified hotlines, free consults, a directory, and self-care guides.",
        "start_url": "./index.html?source=app", "scope": "./", "display": "standalone", "orientation": "portrait",
        "background_color": "#f3f6ff", "theme_color": "#3770bf", "categories": ["health", "lifestyle", "medical"],
        "icons": [{"src": "img/app/icon-192.png", "sizes": "192x192", "type": "image/png"},
                  {"src": "img/app/icon-512.png", "sizes": "512x512", "type": "image/png"},
                  {"src": "img/app/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}],
        "shortcuts": [{"name": "Need help now", "url": "./immediate-help.html", "icons": [{"src": "img/app/icon-192.png", "sizes": "192x192"}]},
                      {"name": "Free consult near me", "url": "./free-consult.html"}, {"name": "Self-care kit", "url": "./self-care.html"}]}
    (SITE / "manifest.webmanifest").write_text(json.dumps(manifest, indent=1), encoding="utf-8", newline="\n")
    pages = sorted(x.relative_to(SITE).as_posix() for x in SITE.rglob("*.html") if not {".git", "content", "worker", "screenshots", "tests", "tools", "vendor", "node_modules"} & set(x.parts))
    # SHELL is saved on the first visit, on any connection: everything a person in trouble needs
    # with no signal (hotlines, the chat, the free-consult list). The rest of the site (KIT) is
    # saved only on a fast connection, or when the person taps "Save every guide" on the app page,
    # because on prepaid data every megabyte is someone's money.
    shell_pages = ["index.html", "immediate-help.html", "offline.html", "free-consult.html", "self-care.html", "get-the-app.html"]
    shell_assets = ["css/kadua.css?v=" + V, "fonts/Coda-800-latin.woff2",
                    "js/config.js?v=" + V, "js/site.js?v=" + V, "js/motion.js", "js/extras.js?v=" + V, "js/guide-bot.js?v=" + V,
                    "data/guide-kb.js?v=" + V, "data/hotlines.js?v=" + V, "data/clinics.js?v=" + V, "data/qc-health-centers.js?v=" + V,
                    "data/providers.js", "data/communities.js", "data/catalog.js?v=" + V,
                    "img/brand/kadua-logo-blue-notag.svg", "img/brand/kadua-logo-light-notag.svg", "img/brand/kadua-logo-lime.svg",
                    "favicon.svg", "manifest.webmanifest", "img/app/icon-192.png"]
    kit_files = [u for u in pages if u not in shell_pages] + ["data/providers.js?v=" + V, "js/directory.js?v=" + V, "data/communities.js?v=" + V,
                 "js/community.js?v=" + V, "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "img/demo-pay-qr.svg", "img/app-qr.svg"]

    def gz(urls):
        return sum(len(gzip.compress((SITE / u.split("?")[0]).read_bytes())) for u in urls if (SITE / u.split("?")[0]).exists())
    sizes = {"shell": gz(shell_pages + shell_assets), "kit": gz(kit_files)}
    (SITE / "data" / "offline-size.js").write_text(
        "// Generated by tools/build.py: compressed size of the saved-for-offline parts, for the app page.\n"
        f"window.KADUA_OFFLINE = {json.dumps(sizes)};\n", encoding="utf-8", newline="\n")
    sw = rf'''// Kadua service worker, generated by tools/build.py (version {V}). Built for slow, costly data.
//  - First visit saves only SHELL: hotlines, the chat, the free-consult list ({sizes["shell"] // 1024} KB compressed).
//  - The rest (KIT, {sizes["kit"] // 1024} KB) is saved when the page asks: on a fast connection, or when the
//    person taps "Save every guide" on Get the app.
//  - Immediate Help opens from the phone first, always, then refreshes quietly.
//  - Other pages try the network for 4 seconds, then show the saved copy, then offline.html.
//  - Text-only mode (or the phone's data saver) skips photos it hasn't saved yet.
const V = "{V}";
const CORE = "kadua-core-" + V, PAGES = "kadua-pages-" + V, IMG = "kadua-img", SETTINGS = "kadua-settings";
const SHELL = {json.dumps(shell_pages + shell_assets)};
const KIT = {json.dumps(kit_files)};
const IMG_MAX = 60, WAIT_MS = 4000;
const BLANK = '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8" fill="#e6ecf7"/></svg>';
let lite = null;

function getLite() {{
  if (lite !== null) return Promise.resolve(lite);
  return caches.open(SETTINGS).then(c => c.match("/__lite")).then(r => r ? r.text() : "0").then(t => (lite = t === "1"));
}}
function saveAll(list, port) {{
  return caches.open(PAGES).then(c => {{
    let done = 0;
    return Promise.all(list.map(u => caches.match(u).then(m => m || c.add(u)).catch(() => null)
      .then(() => {{ done++; if (port) port.postMessage({{ type: "progress", done, total: list.length }}); }})));
  }}).then(() => {{ if (port) port.postMessage({{ type: "saved" }}); }});
}}
function trimImages() {{
  return caches.open(IMG).then(c => c.keys().then(ks => Promise.all(ks.slice(0, Math.max(0, ks.length - IMG_MAX)).map(k => c.delete(k)))));
}}

self.addEventListener("install", e => {{
  e.waitUntil(caches.open(CORE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
}});
self.addEventListener("activate", e => {{
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^kadua-(core|pages)-/.test(k) && k !== CORE && k !== PAGES)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()));
}});
self.addEventListener("message", e => {{
  const d = e.data || {{}}, port = e.ports && e.ports[0];
  if (d.type === "save-all") e.waitUntil(saveAll(KIT, port));
  if (d.type === "lite") {{ lite = !!d.on; e.waitUntil(caches.open(SETTINGS).then(c => c.put("/__lite", new Response(lite ? "1" : "0")))); }}
}});

self.addEventListener("fetch", e => {{
  const r = e.request, url = new URL(r.url);
  if (r.method !== "GET" || url.origin !== location.origin) return;
  // Video streams in pieces (range requests): let the browser fetch it directly, never cache it.
  if (r.headers.has("range") || url.pathname.indexOf("/video/") >= 0) return;

  if (r.mode === "navigate") {{
    const page = url.pathname.split("/").pop();
    // The crisis page never waits for the network.
    if (page === "immediate-help.html" || page === "offline.html") {{
      const fresh = fetch(r).then(res => {{ if (res.ok) caches.open(CORE).then(c => c.put(r, res.clone())); return res; }});
      e.respondWith(caches.match(r, {{ ignoreSearch: true }}).then(m => m || fresh.catch(() => caches.match("offline.html"))));
      e.waitUntil(fresh.catch(() => null));
      return;
    }}
    const net = fetch(r).then(res => {{ if (res.ok) {{ const copy = res.clone(); caches.open(PAGES).then(c => c.put(r, copy)); }} return res; }});
    const saved = () => caches.match(r, {{ ignoreSearch: true }});
    const slow = new Promise(res => setTimeout(res, WAIT_MS)).then(saved);
    e.respondWith(Promise.race([net.catch(() => null), slow]).then(x => x || net)
      .catch(() => saved().then(m => m || caches.match("offline.html"))));
    e.waitUntil(net.catch(() => null));
    return;
  }}

  if (/\.(jpe?g|webp|png)$/.test(url.pathname) && url.pathname.indexOf("/img/") >= 0) {{
    const saveData = r.headers.get("save-data") === "on" || (self.navigator.connection && /2g/.test(self.navigator.connection.effectiveType || ""));
    e.respondWith(caches.match(r).then(m => m || getLite().then(on => {{
      if ((on || saveData) && /-(480|800|1600)\.(jpe?g|webp)$/.test(url.pathname))
        return new Response(BLANK, {{ headers: {{ "Content-Type": "image/svg+xml" }} }});
      return fetch(r).then(res => {{
        if (res.ok) {{ const copy = res.clone(); e.waitUntil(caches.open(IMG).then(c => c.put(r, copy)).then(trimImages)); }}
        return res;
      }});
    }})));
    return;
  }}

  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {{
    if (res.ok) {{ const copy = res.clone(); caches.open(PAGES).then(c => c.put(r, copy)); }} return res; }})));
}});
'''
    (SITE / "sw.js").write_text(sw, encoding="utf-8", newline="\n")
    live = [x for x in posts if dt.date.fromisoformat(str(x["date"])) <= TODAY]
    urls = [u for u in pages if u not in ("checkout.html", "offline.html", "provider.html", "group.html") and not (u.startswith("blog/") and u != "blog/index.html")]
    urls += [f'blog/{x["slug"]}.html' for x in live]
    sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(
        f"  <url><loc>{SITE_URL}{u}</loc></url>\n" for u in sorted(urls)) + "</urlset>\n"
    (SITE / "sitemap.xml").write_text(sm, encoding="utf-8", newline="\n")
    items = "".join(
        f'<item><title>{E(x["title"])}</title><link>{SITE_URL}blog/{x["slug"]}.html</link><guid>{SITE_URL}blog/{x["slug"]}.html</guid>'
        f'<pubDate>{dt.datetime.combine(dt.date.fromisoformat(str(x["date"])), dt.time(6)).strftime("%a, %d %b %Y %H:%M:%S +0800")}</pubDate>'
        f'<description>{E(x.get("summary", ""))}</description></item>\n' for x in live)
    rss = (f'<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Kadua blog</title><link>{SITE_URL}blog/index.html</link>'
           f'<description>Weekly mental health awareness posts for Filipinos.</description><language>en-ph</language>\n{items}</channel></rss>\n')
    (SITE / "feed.xml").write_text(rss, encoding="utf-8", newline="\n")
    bots = ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "anthropic-ai", "CCBot", "Google-Extended", "PerplexityBot",
            "Bytespider", "Amazonbot", "Applebot-Extended", "meta-externalagent", "Diffbot", "ImagesiftBot", "cohere-ai"]
    robots = "# Search engines are welcome. AI training crawlers are not.\n" + "".join(f"User-agent: {b}\nDisallow: /\n\n" for b in bots) + \
             f"User-agent: *\nDisallow: /checkout.html\nDisallow: /worker/\nDisallow: /content/\nAllow: /\n" + ("" if UNLISTED else f"\nSitemap: {SITE_URL}sitemap.xml\n")
    (SITE / "robots.txt").write_text(robots, encoding="utf-8", newline="\n")
    qr_svg(SITE_URL + "get-the-app.html", SITE / "img" / "app-qr.svg")
    qr_svg("KADUA PAYMENT DEMO. No money moves. Kadua feasibility study.", SITE / "img" / "demo-pay-qr.svg")


def text_of(h):
    return re.sub(r"<[^>]+>", "", h).strip()


def build_guides():
    """The five Phase 1 guides were hand-written HTML. Their text is kept in content/guides/<slug>.html
    (saved from the original page the first time this runs), and each build pours it into the same
    rich template as the kit, so all guides look like one family."""
    src_dir = SITE / "content" / "guides"
    src_dir.mkdir(parents=True, exist_ok=True)
    meta = {Path(h).stem: (m, d) for h, m, _t, d in GUIDES}
    for f in sorted((SITE / "guides").glob("*.html")):
        slug, src = f.stem, src_dir / f"{f.stem}.html"
        if not src.exists():
            page_t = f.read_text(encoding="utf-8")
            if "article--rich" in page_t:
                print("  no source saved for", slug, "(page already rebuilt), skipped")
                continue
            m = re.search(r'<article class="article"[^>]*>(.*?)</article>', page_t, flags=re.S)
            src.write_text(m.group(1).strip() + "\n", encoding="utf-8", newline="\n")
        inner = src.read_text(encoding="utf-8")
        title = re.search(r"<h1>(.*?)</h1>", inner, flags=re.S).group(1)
        inner = re.sub(r"<h1>.*?</h1>", "", inner, count=1, flags=re.S)
        note_m = re.search(r'<p class="note">.*?</p>', inner, flags=re.S)
        note = note_m.group(0) if note_m else NOTE
        inner = inner.replace(note, "", 1) if note_m else inner
        refs_html = ""
        sm = re.search(r'<p class="muted">\s*Sources:\s*(.*?)</p>', inner, flags=re.S)
        if sm:
            inner = inner.replace(sm.group(0), "")
            items = [s.strip() for s in re.split(r";\s+(?![^<]*</a>)", sm.group(1)) if s.strip()]
            refs_html = refs_box("<ol>" + "".join(f"<li>{s}</li>" for s in items) + "</ol>")
        toc, body_html = A.enhance(inner, label="In this guide")
        when, sub = meta.get(slug, ("Guide", ""))
        cat, _, mins = when.partition(" · ")
        pills = f'<span class="pill">Free</span><span class="pill pill--sample">{E(cat)}</span>' + (f'<span class="pill pill--sample">{E(mins)} read</span>' if mins else "")
        art = f"""<div class="readbar" aria-hidden="true"><span></span></div>
<div class="wrap"><main id="main"><article class="article article--rich" data-read="guide-{slug}">
<header class="art-hero">
  <div class="art-hero__text">
    <p class="crumb"><a href="../self-care.html">&larr; Self-care kit</a></p>
    <div class="kit-head">{pills}</div>
    <h1>{title}</h1>
    <p class="lede">{E(sub)}</p>
  </div>
  {A.cover(slug)}
</header>
{note}
{toc}
{body_html}
{refs_html}
{A.next_row("../self-care.html", "More self-care tools", "The full kit, free")}
</article></main></div>"""
        old = f.read_text(encoding="utf-8")
        desc_m = re.search(r'<meta name="description" content="([^"]*)"', old)
        ttl_m = re.search(r"<title>(.*?)</title>", old, flags=re.S)
        page(f"guides/{slug}.html", html.unescape(ttl_m.group(1)) if ttl_m else f"{text_of(title)} · Kadua",
             html.unescape(desc_m.group(1)) if desc_m else sub, art, cur="self-care.html")


def main():
    kit, posts = load("kit"), load("blog")
    print(f"kit: {len(kit)}  posts: {len(posts)}")
    rechrome()
    build_guides()
    build_kit(kit)
    build_selfcare(kit)
    posts = build_blog(posts)
    home_blog(posts)
    build_plans([k for k in kit if k.get("access") == "paid"])
    build_checkout()
    build_provider()
    build_group()
    build_app()
    build_offline()
    lowdata.bundle_css(SITE)
    print("webp files written:", lowdata.make_webp(SITE), " pages given webp photos:", lowdata.apply_pictures(SITE),
          " pages relinked to kadua.css:", lowdata.relink_css(SITE, V))
    lowdata.inline_css(SITE, ["immediate-help.html", "offline.html"], V)
    app_files(kit, posts)
    print("built. live posts:", sum(1 for x in posts if dt.date.fromisoformat(str(x["date"])) <= TODAY))


if __name__ == "__main__":
    main()

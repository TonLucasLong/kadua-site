"""Article template for Kadua blog posts and self-care guides.

Turns plain Markdown output into a page people can scan: an illustrated cover, an "In this post"
box, bold lead-in paragraphs as a card grid, "try this" steps as an action card, myth/fact cards,
an evidence note, and the closing help section as a blue band with call buttons.
Everything is detected from the writing itself, so writers keep using plain Markdown.
"""
import html
import re

E = html.escape

# Simple line icons drawn for Kadua (24x24, stroke). No third-party icon set.
ICONS = {
    "parol": '<path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><path d="M12 6l1.8 4.2L18 12l-4.2 1.8L12 18l-1.8-4.2L6 12l4.2-1.8z"/>',
    "moon": '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/><path d="M16 3.5l.6 1.4L18 5.5l-1.4.6L16 7.5l-.6-1.4L14 5.5l1.4-.6z"/>',
    "chat": '<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3.5-3H12"/>',
    "wave": '<path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 7c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/>',
    "battery": '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/><path d="M5 10v4"/>',
    "pin": '<path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    "question": '<circle cx="12" cy="12" r="10"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5v.01"/>',
    "heart": '<path d="M12 20s-7-4.5-9-9a4.5 4.5 0 0 1 9-3 4.5 4.5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
    "hands": '<path d="M7 11V6a1.5 1.5 0 0 1 3 0v5"/><path d="M10 10V4.5a1.5 1.5 0 0 1 3 0V10"/><path d="M13 10V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 5 16l-2-4a1.5 1.5 0 0 1 2.6-1.5L7 12.5"/>',
    "breath": '<path d="M3 8h10a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
    "pen": '<path d="M4 20l1-4L16 5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/><path d="M4 20h16"/>',
    "shield": '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    "book": '<path d="M4 4h6a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3"/><path d="M20 4v13.5h-6.5A2.5 2.5 0 0 0 11 20"/>',
    "calendar": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17h2"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
}

# Cover art per post or guide: (icon, colour variant). Variants: blue, sky, deep, paper.
ART = {
    "holiday-stress-pasko": ("parol", "deep"), "stress-or-anxiety": ("wave", "sky"),
    "hiya-and-asking-for-help": ("hands", "blue"), "sleep-and-your-mind": ("moon", "deep"),
    "talking-to-family-about-mental-health": ("chat", "sky"), "free-mental-health-services-ph": ("pin", "blue"),
    "burnout-school-and-work": ("battery", "paper"), "therapy-myths-ph": ("question", "sky"),
    "grounding-and-breathing": ("breath", "sky"), "sleep-reset": ("moon", "deep"), "journaling-prompts": ("pen", "paper"),
    "my-support-plan": ("shield", "blue"), "everyday-anxiety-14-days": ("calendar", "deep"),
    "explaining-anxiety-to-family": ("chat", "blue"), "student-stress-workbook": ("book", "sky"),
    "choosing-a-professional": ("question", "blue"), "first-session": ("chat", "paper"), "before-you-call": ("heart", "deep"),
    "everyday-self-care": ("sun", "sky"), "supporting-someone": ("hands", "paper"),
}


def icon(name, size=24, cls="ico"):
    return (f'<svg class="{cls}" viewBox="0 0 24 24" width="{size}" height="{size}" aria-hidden="true" fill="none" '
            f'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{ICONS[name]}</svg>')


def cover(slug, label="", small=False):
    name, variant = ART.get(slug, ("heart", "blue"))
    return (f'<div class="cover cover--{variant}{" cover--sm" if small else ""}" aria-hidden="true">'
            f'<span class="cover__ring"></span><span class="cover__ring cover__ring--2"></span>{icon(name, 96, "cover__ico")}'
            f'{f"<span class=cover__label>{E(label)}</span>" if label else ""}</div>')


def text_of(h):
    return re.sub(r"<[^>]+>", "", h).strip()


def slugify(t):
    return re.sub(r"[^a-z0-9]+", "-", text_of(t).lower()).strip("-")[:60] or "section"


def leadins(body):
    """Two or more paragraphs in a row that start with a bold phrase become a card grid."""
    pat = re.compile(r"((?:<p><strong>[^<]{1,70}</strong>.*?</p>\s*){2,})", flags=re.S)

    def card(m):
        items = re.findall(r"<p><strong>([^<]{1,70})</strong>(.*?)</p>", m.group(1), flags=re.S)
        cells = "".join(f'<div class="leadin"><h2 class="leadin__h">{t.strip().rstrip(".:")}</h2><p>{rest.strip().lstrip(".:").strip()}</p></div>' for t, rest in items)
        return f'<div class="leadins">{cells}</div>'
    return pat.sub(card, body)


def steplists(body):
    """Numbered lists whose items open with a bold phrase become step cards."""
    def fix(m):
        ol = m.group(0)
        items = re.findall(r"<li>(.*?)</li>", ol, flags=re.S)
        if len(items) >= 2 and sum(1 for i in items if i.lstrip().startswith("<strong>")) >= len(items) - 1:
            return ol.replace("<ol>", '<ol class="steplist">', 1)
        return ol
    return re.sub(r"<ol>.*?</ol>", fix, body, flags=re.S)


def facts_box(body):
    """A blockquote holding 'What this is / How long / What you'll need' becomes three tiles;
    a 'Note' line in it becomes the standard note."""
    def fix(m):
        inner = m.group(1)
        pairs = re.findall(r"<strong>([^<]{2,30}):</strong>\s*(.*?)(?=<br\s*/?>|</p>|<strong>)", inner, flags=re.S)
        labels = [p[0].lower() for p in pairs]
        if not any("what this is" in l or "how long" in l for l in labels):
            return m.group(0)
        note = "".join(f'<p class="note"><strong>{E(t)}.</strong> {v.strip()}</p>' for t, v in pairs if t.lower() == "note")
        tiles = "".join(f'<div class="fact"><span>{E(t)}</span><p>{v.strip()}</p></div>' for t, v in pairs if t.lower() != "note")
        return note + f'<div class="facts">{tiles}</div>'
    return re.sub(r"<blockquote>(.*?)</blockquote>", fix, body, flags=re.S)


HELP_TELS = ('<div class="tels"><a class="tel" href="tel:911">911 <small>emergency</small></a>'
             '<a class="tel" href="tel:1553">1553 <small>NCMH, landline</small></a>'
             '<a class="tel" href="tel:+639190571553">0919-057-1553 <small>NCMH, mobile</small></a></div>')


def next_row(more_href, more_label, more_sub, up="../"):
    """Every article ends with somewhere to go: a person, a free consult, or more to read. No dead ends."""
    cards = [(f"{up}immediate-help.html", "heart", "Talk to someone now", "Free hotlines, 24/7"),
             (f"{up}free-consult.html", "chat", "Book a free consult", "Low-cost and free options"),
             (more_href, "book", more_label, more_sub)]
    return ('<nav class="nextrow" aria-label="Where to next"><h2>Where to next</h2><ul>' +
            "".join(f'<li><a href="{h}">{icon(i)}<span>{E(t)}<small>{E(s)}</small></span></a></li>' for h, i, t, s in cards) +
            "</ul></nav>")


NEEDS = [  # self-care hub: start from how you feel, not from a topic name (Kids Help Phone, MentalHealthPH)
    ("kit/grounding-and-breathing.html", "breath", "Calm down right now", "2 minutes"),
    ("kit/sleep-reset.html", "moon", "Sleep better tonight", "7-night plan"),
    ("kit/journaling-prompts.html", "pen", "Get my thoughts out", "Prompts to write"),
    ("kit/my-support-plan.html", "shield", "Plan for a hard day", "Fill-in worksheet"),
    ("guides/supporting-someone.html", "hands", "Help a friend", "5 min read"),
    ("immediate-help.html", "heart", "Talk to a person now", "Free, 24/7"),
]


def need_row():
    return ('<ul class="needrow">' + "".join(f'<li><a href="{h}">{icon(i)}<span>{E(t)}</span><small>{E(s)}</small></a></li>'
                                           for h, i, t, s in NEEDS) + "</ul>")


def enhance(h, toc=True, label="In this post"):
    """Returns (toc_html, body_html)."""
    h = facts_box(h)
    parts = re.split(r"(?=<h2>)", h)
    intro, secs = parts[0], []
    for p in parts[1:]:
        m = re.match(r"<h2>(.*?)</h2>(.*)", p, flags=re.S)
        if m:
            secs.append((m.group(1), m.group(2)))
    intro = re.sub(r"<p>(?!<strong>)", '<p class="opener">', intro, count=1)
    out, toc_items, n_myth = [leadins(intro)], [], 0
    grouped, run = [], []
    def short(b):
        return re.fullmatch(r"\s*<p>(?:(?!</p>).){1,420}</p>\s*", b, flags=re.S) is not None
    for title, body in secs:
        if short(body) and not re.search(r"heavier|more help|when to call|how strong|evidence|myth", text_of(title).lower()):
            run.append((title, body)); continue
        if len(run) >= 3: grouped.append(("__cards__", run))
        else: grouped.extend(run)
        run = []; grouped.append((title, body))
    if len(run) >= 3: grouped.append(("__cards__", run))
    else: grouped.extend(run)
    for title, body in grouped:
        if title == "__cards__":
            sid = slugify(body[0][0])
            cells = "".join(f'<div class="leadin"><h2 class="leadin__h">{tt}</h2>{bb.strip()}</div>' for tt, bb in body)
            out.append(f'<div class="leadins leadins--sec" id="{sid}">{cells}</div>')
            names = [text_of(tt) for tt, _ in body]
            toc_items.append((sid, f"{names[0]}, {names[1].lower()}, and more"))
            continue
        t, sid = text_of(title).lower(), slugify(title)
        body = steplists(leadins(body))
        if "heavier" in t or "when to get more help" in t or "when to call" in t or t.startswith("kung mabigat"):
            out.append(f'<section class="helpband" id="{sid}"><h2>{title}</h2>{body}{HELP_TELS}</section>')
            continue
        if re.search(r"how strong|the evidence|a note on this|what the evidence", t):
            out.append(f'<aside class="evidence" id="{sid}"><span class="tag">Evidence check</span><h2>{title}</h2>{body}</aside>')
            continue
        mm = re.match(r"myth\s*(\d+)\s*:\s*(.*)", text_of(title), flags=re.I)
        if mm:
            n_myth += 1
            q = mm.group(2).strip()
            out.append(f'<section class="myth" id="{sid}"><span class="tag">Myth {mm.group(1)}</span><h2>{E(q)}</h2>'
                       f'<div class="myth__fact"><span class="tag tag--fact">The facts</span>{body}</div></section>')
            toc_items.append((sid, f"Myth {mm.group(1)}: {q}"))
            continue
        if re.search(r"research says|what the research|why this approach|why this is hard|why family matters|why start here|why write it now|why these two|why it works", t):
            out.append(f'<section class="research" id="{sid}"><span class="tag">Backed by research</span><h2>{title}</h2>{body}</section>')
            toc_items.append((sid, text_of(title)))
            continue
        if "<ol" in body and re.search(r"today|tonight|this week|try|first step|what to do|steps|pick one|before your|recovery|how to have|small moves", t):
            out.append(f'<section class="trybox" id="{sid}"><span class="tag">Try this</span><h2>{title}</h2>{body}</section>')
        else:
            body = re.sub(r"<ul>(?=(?:(?!</ul>).)*?<li>(?:(?!</ul>).)*?<li>(?:(?!</ul>).)*?<li>)", '<ul class="ticks">', body, flags=re.S)
            out.append(f'<section class="sec" id="{sid}"><h2>{title}</h2>{body}</section>')
        toc_items.append((sid, text_of(title)))
    toc_html = ""
    if toc and 3 <= len(toc_items) <= 12:
        toc_html = (f'<nav class="toc" aria-label="{label}"><p class="toc__t">{label}</p><ol>' +
                    "".join(f'<li><a href="#{sid}">{E(label)}</a></li>' for sid, label in toc_items) + "</ol></nav>")
    return toc_html, "\n".join(out)

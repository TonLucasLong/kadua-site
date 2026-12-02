"""Draws the four iPhone install-step illustrations for Kadua's Get the app page.
Simple drawings of Safari's iOS 26 flow (not Apple screenshots). Output: img/install/ios-step-N.svg"""
import sys
from pathlib import Path

OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)
BLUE, LIME, INK, MUTED, LINE = "#3770bf", "#cef26d", "#1c1c1e", "#8e8e93", "#e5e5ea"
FONT = 'font-family="-apple-system, Helvetica Neue, Helvetica, Arial, sans-serif"'


def frame(inner, label):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 260" role="img" aria-label="{label}">
<rect x="0" y="0" width="180" height="260" rx="26" fill="{INK}"/>
<rect x="6" y="6" width="168" height="248" rx="21" fill="#ffffff"/>
<g {FONT}>{inner}</g>
</svg>
'''


def page(dim=False):
    o = 0.35 if dim else 1
    return f'''<g opacity="{o}">
<rect x="18" y="22" width="60" height="12" rx="3" fill="{BLUE}"/>
<rect x="18" y="46" width="144" height="9" rx="4" fill="{LINE}"/>
<rect x="18" y="62" width="120" height="9" rx="4" fill="{LINE}"/>
<rect x="18" y="78" width="132" height="9" rx="4" fill="{LINE}"/>
<rect x="18" y="100" width="144" height="54" rx="10" fill="#eef3fd"/>
<rect x="18" y="164" width="110" height="9" rx="4" fill="{LINE}"/>
</g>'''


def bar(ring=False):
    r = f'<circle cx="150" cy="228" r="17" fill="none" stroke="{BLUE}" stroke-width="3"/>' if ring else ""
    return f'''<rect x="12" y="210" width="156" height="36" rx="18" fill="#f2f2f7" stroke="{LINE}"/>
<circle cx="31" cy="228" r="11" fill="#ffffff"/><path d="M33 222l-6 6 6 6" fill="none" stroke="{INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="47" y="218" width="84" height="20" rx="10" fill="#ffffff"/>
<text x="89" y="232" font-size="10" text-anchor="middle" fill="{INK}">kadua</text>
<circle cx="150" cy="228" r="11" fill="#ffffff"/>
<circle cx="145" cy="228" r="1.8" fill="{INK}"/><circle cx="150" cy="228" r="1.8" fill="{INK}"/><circle cx="155" cy="228" r="1.8" fill="{INK}"/>
{r}'''


def row(y, text, icon="", ring=False, x=0, w=0):
    rr = f'<rect x="{x+2}" y="{y-13}" width="{w-4}" height="24" rx="8" fill="none" stroke="{BLUE}" stroke-width="3"/>' if ring else ""
    weight = ' font-weight="700"' if ring else ""
    return f'<text x="{x+12}" y="{y+3}" font-size="11"{weight} fill="{INK}">{text}</text>{icon}{rr}'


share_icon = lambda x, y: (f'<g fill="none" stroke="{BLUE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'
                           f'<path d="M{x} {y-6}v9M{x-3} {y-3}l3-3 3 3"/><path d="M{x-4} {y-1}h-1.5v7h11v-7h-1.5"/></g>')

# Step 1: tap the three dots
s1 = frame(page() + bar(ring=True), "Step 1: in Safari, tap the button with three dots next to the address bar")

# Step 2: menu, tap Share
menu = f'''<rect x="62" y="96" width="108" height="108" rx="14" fill="#ffffff" stroke="{LINE}"/>
{row(114, "Share", share_icon(152, 114), ring=True, x=62, w=108)}
<line x1="70" y1="128" x2="162" y2="128" stroke="{LINE}"/>
{row(142, "Add Bookmark", x=62, w=108)}
<line x1="70" y1="156" x2="162" y2="156" stroke="{LINE}"/>
{row(170, "Find on Page", x=62, w=108)}
<line x1="70" y1="184" x2="162" y2="184" stroke="{LINE}"/>
{row(196, "New Tab", x=62, w=108)}'''
s2 = frame(page(dim=True) + menu + bar(), "Step 2: in the menu that opens, tap Share")

# Step 3: share sheet, scroll, tap Add to Home Screen
home_icon = (f'<g fill="none" stroke="{INK}" stroke-width="1.5"><rect x="146" y="{{y}}" width="12" height="12" rx="3"/>'
             f'<path d="M152 {{a}}v6M149 {{b}}h6"/></g>')
def hi(y):
    return home_icon.replace("{y}", str(y - 9)).replace("{a}", str(y - 6)).replace("{b}", str(y - 3))
sheet = f'''<rect x="6" y="70" width="168" height="184" rx="21" fill="#f2f2f7"/>
<rect x="76" y="78" width="28" height="4" rx="2" fill="#c7c7cc"/>
<circle cx="34" cy="104" r="12" fill="{LINE}"/><circle cx="70" cy="104" r="12" fill="{LINE}"/><circle cx="106" cy="104" r="12" fill="{LINE}"/><circle cx="142" cy="104" r="12" fill="{LINE}"/>
<rect x="14" y="126" width="152" height="120" rx="12" fill="#ffffff"/>
{row(142, "Copy", x=14, w=152)}
<line x1="22" y1="154" x2="158" y2="154" stroke="{LINE}"/>
{row(168, "Add to Reading List", x=14, w=152)}
<line x1="22" y1="180" x2="158" y2="180" stroke="{LINE}"/>
{row(194, "Add Bookmark", x=14, w=152)}
<line x1="22" y1="206" x2="158" y2="206" stroke="{LINE}"/>
{row(222, "Add to Home Screen", hi(222), ring=True, x=14, w=152)}
<text x="90" y="250" font-size="8.5" text-anchor="middle" fill="{MUTED}">scroll down to find it</text>'''
s3 = frame(page(dim=True) + sheet, "Step 3: scroll down the share list and tap Add to Home Screen")

# Step 4: Open as Web App on, tap Add
import base64
_icon = OUT.parent / "app" / "icon-192.png"
ICON = (f'<clipPath id="ic"><rect x="24" y="82" width="40" height="40" rx="10"/></clipPath>'
        f'<image href="data:image/png;base64,{base64.b64encode(_icon.read_bytes()).decode()}" x="24" y="82" width="40" height="40" clip-path="url(#ic)"/>'
        if _icon.exists() else f'<rect x="24" y="82" width="40" height="40" rx="10" fill="{BLUE}"/>')
add = f'''<rect x="6" y="6" width="168" height="248" rx="21" fill="#f2f2f7"/>
<text x="20" y="34" font-size="11" fill="{BLUE}">Cancel</text>
<text x="160" y="34" font-size="11" font-weight="700" text-anchor="end" fill="{BLUE}">Add</text>
<rect x="134" y="20" width="32" height="22" rx="8" fill="none" stroke="{BLUE}" stroke-width="3"/>
<text x="90" y="60" font-size="11" font-weight="700" text-anchor="middle" fill="{INK}">Add to Home Screen</text>
<rect x="14" y="72" width="152" height="60" rx="12" fill="#ffffff"/>
{ICON}
<text x="76" y="98" font-size="12" font-weight="700" fill="{INK}">Kadua</text>
<text x="76" y="114" font-size="9" fill="{MUTED}">kadua</text>
<rect x="14" y="142" width="152" height="36" rx="12" fill="#ffffff"/>
<text x="26" y="164" font-size="11" fill="{INK}">Open as Web App</text>
<rect x="128" y="150" width="30" height="18" rx="9" fill="#34c759"/><circle cx="149" cy="159" r="7.5" fill="#ffffff"/>
<text x="90" y="198" font-size="9" text-anchor="middle" fill="{MUTED}">Leave this switched on</text>'''
s4 = frame(add, "Step 4: leave Open as Web App switched on, then tap Add")

for i, s in enumerate([s1, s2, s3, s4], 1):
    (OUT / f"ios-step-{i}.svg").write_text(s, encoding="utf-8")
print("wrote 4")

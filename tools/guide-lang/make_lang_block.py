import json, re
S = str(__import__('pathlib').Path(__file__).parent) + '/'
KB = str(__import__('pathlib').Path(__file__).parents[2] / 'data' / 'guide-kb.js')
L = {}
# out-5 covers the Dec 3 topics and the answers rewritten that day: its entries replace the older
# ones whole, so a newer Filipino answer is never overwritten by an older translation.
for k in range(1, 6):
    L.update(json.load(open(S + f'out-{k}.json', encoding='utf-8')))
LONG = L.pop('__longChat', {})
extra = json.load(open(S + 'extra.json', encoding='utf-8'))
if LONG:
    extra.setdefault('top', {})['longChat'] = LONG
for i, o in extra.get('fix', {}).items():
    L.setdefault(i, {}).update(o)


def js(v, indent=None):
    t = json.dumps(v, ensure_ascii=False, indent=indent)
    return t.replace("\n", "\n  ") if indent is not None else t


NL = "\n"
parts = [
    "",
    "// ---- LANG BLOCK: Filipino and Taglish versions, typing helpers (generated; tests in tests/run-lang-tests.js) ----",
    "// The guide answers in the language the person typed: English (a), Filipino (a_fil), or Taglish",
    "// (a_tl). Each entry in L is merged into the intent with the same id. New intents for random",
    "// typing (laughing, keyboard mash, rude or flirty messages, \"ha?\") are added from NEW, and",
    "// extra safety rules found by the messy-typing tests are added from EXT, EXT_LEX and EXT_COMBOS.",
    "(function (KB) {",
    "  var L = " + js(L, 0) + ";",
    "  var ADD_Q = " + js(extra['add_q']) + ";",
    "  var ADD_X = " + js(extra.get('add_x', {})) + ";",
    "  var NEW = " + js(extra['new'], 0) + ";",
    "  var TOP = " + js(extra['top'], 0) + ";",
    "  var EXT = " + js(extra.get('extend', {})) + ";",
    "  var EXT_LEX = " + js(extra.get('extend_lex', {})) + ";",
    "  var EXT_COMBOS = " + js(extra.get('extend_combos', [])) + ";",
    "  KB.intents.forEach(function (it) {",
    "    var o = L[it.id]; if (o) Object.keys(o).forEach(function (k) { if (o[k]) it[k] = o[k]; });",
    "    if (ADD_Q[it.id]) it.q = (it.q || []).concat(ADD_Q[it.id]);",
    "  });",
    "  KB.intents = KB.intents.concat(NEW);",
    "  // Whole-message phrases (\"luh\", \"gtg\", \"menu\"): matched only when they are the entire message, so a",
    "  // one-word filler never drags a longer question to the wrong answer through typo matching.",
    "  KB.exactOnly = {}; Object.keys(ADD_X).forEach(function (id) { ADD_X[id].forEach(function (p) { KB.exactOnly[p] = id; }); });",
    "  Object.keys(TOP).forEach(function (k) { Object.keys(TOP[k]).forEach(function (f) { KB[k][f] = TOP[k][f]; }); });",
    "  Object.keys(EXT).forEach(function (k) { KB[k] = (KB[k] || []).concat(EXT[k]); });",
    "  Object.keys(EXT_LEX).forEach(function (g) { KB.riskLex[g] = (KB.riskLex[g] || []).concat(EXT_LEX[g]); });",
    "  KB.riskCombos = KB.riskCombos.concat(EXT_COMBOS);",
    "})(window.KADUA_KB);",
    "// ---- END LANG BLOCK ----",
    "",
]
block = NL.join(parts)
s = open(KB, encoding='utf-8').read()
s = re.sub(r"\n// ---- LANG BLOCK.*?// ---- END LANG BLOCK ----\n", "", s, flags=re.S)
s = s.rstrip("\n") + "\n" + block
open(KB, 'w', encoding='utf-8', newline='\n').write(s)
print("lang block:", len(block), "chars,", len(L), "intents")

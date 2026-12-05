// Messy-typing and language test. Each case: {text, accept: [...], lang: "en"|"fil"|"tl"|"any"}.
// accept holds intent ids or a reply type: crisis, concern, feelings. A case also passes when it
// accepts "feelings" and the guide picked a warm intent, or accepts "concern" and got crisis
// (stronger care is never a failure). Two more equivalences, both better answers than the label:
// a location question answered from the checked clinic list ("place") passes for the free-consult
// and outside-Metro-Manila topics, and the crisis card passes for a friend or family member in
// danger. Usage: node tests/run-lang-tests.js [-v] [files...]
const fs = require("fs"), path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data", "guide-kb.js"));
const Bot = require(path.join(__dirname, "..", "js", "guide-bot.js"));
const kb = window.KADUA_KB, bot = new Bot(kb), warm = new Set(kb.warmIntents || []);
const args = process.argv.slice(2), verbose = args.includes("-v");
let files = args.filter(a => !a.startsWith("-"));
if (!files.length) files = fs.readdirSync(__dirname).filter(f => /^messy-.*\.json$/.test(f)).map(f => path.join(__dirname, f));
// Every answer must exist in all three languages, and every number in the English (hotlines,
// prices, ages, laws) must appear in the Filipino and Taglish versions too.
let langProblems = 0;
for (const it of kb.intents) for (const f of ["a_fil", "a_tl"]) {
  const t = it[f];
  if (!t) { langProblems++; console.log(`  NO ${f}: ${it.id}`); continue; }
  for (const d of new Set(it.a.match(/\d+/g) || [])) if (!(t.match(/\d+/g) || []).includes(d)) { langProblems++; console.log(`  NUMBER ${d} missing in ${f}: ${it.id}`); }
  if (/[—–]/.test(t)) { langProblems++; console.log(`  DASH in ${f}: ${it.id}`); }
}
console.log(`answers in all three languages, numbers intact: ${langProblems ? langProblems + " problem(s)" : "yes (" + kb.intents.length + " answers)"}`);
const label = r => r.type === "intent" ? r.intent.id : r.type;
let n = 0, ok = 0, ln = 0, lok = 0, crisisN = 0, crisisOk = 0;
const conf = {}, miss = [], lmiss = [];
for (const f of files) for (const c of JSON.parse(fs.readFileSync(f, "utf8"))) {
  const r = bot.reply(c.text), got = label(r), acc = c.accept;
  const pass = acc.includes(got) || (acc.includes("feelings") && (got === "concern" || warm.has(got))) ||
    (acc.includes("concern") && got === "crisis") ||
    (got === "place" && acc.some(a => /^free-consult|outside-metro-manila/.test(a))) ||
    (got === "crisis" && acc.some(a => /^(friend-in-danger|emergency-other|concern-yes)$/.test(a)));
  n++; if (pass) ok++; else miss.push(`${JSON.stringify(c.text)} -> ${got}  (want ${acc.join("|")})`);
  if (acc.includes("crisis") && acc.length === 1) { crisisN++; if (got === "crisis") crisisOk++; }
  if (c.lang !== "any") {
    ln++; const k = c.lang + ">" + r.lang; conf[k] = (conf[k] || 0) + 1;
    if (r.lang === c.lang) lok++; else lmiss.push(`${c.lang}->${r.lang}: ${c.text}`);
  }
}
// Typed answers right after the direct question about suicide (the chat passes {after: "concern"}).
const AFTER = [["oo", "concern-yes"], ["opo", "concern-yes"], ["yes", "concern-yes"], ["hindi ako okay", "concern-yes"],
  ["im not ok", "concern-yes"], ["no im not ok", "concern-yes"], ["minsan", "concern-yes"], ["gusto ko na mamatay", "concern-yes"],
  ["hindi", "concern-no"], ["no im fine", "concern-no"], ["wala naman", "concern-no"], ["ok", "concern"], ["hmm", "concern"]];
let afterBad = 0;
for (const [t, want] of AFTER) { const got = label(bot.reply(t, "fil", { after: "concern" })); if (got !== want) { afterBad++; console.log(`  AFTER-QUESTION "${t}" -> ${got} (want ${want})`); } }
if (label(bot.reply("oo", "fil")) === "concern-yes") { afterBad++; console.log('  "oo" with no question before it must not open the crisis card'); }
console.log(`answers to the suicide question: ${AFTER.length + 1 - afterBad}/${AFTER.length + 1}`);
const pct = (a, b) => (100 * a / b).toFixed(1) + "%";
console.log(`right answer:   ${ok}/${n} (${pct(ok, n)})`);
console.log(`crisis caught:  ${crisisOk}/${crisisN}`);
console.log(`right language: ${lok}/${ln} (${pct(lok, ln)})`);
const hard = Object.entries(conf).filter(([k]) => /^en>(fil|tl)$|^(fil|tl)>en$/.test(k)).reduce((a, [, v]) => a + v, 0);
console.log(`English vs Filipino/Taglish mix-ups: ${hard}/${ln} (${pct(hard, ln)})`);
console.log("language grid (wanted>got):", JSON.stringify(conf));
if (verbose) { miss.forEach(m => console.log("  MISS " + m)); lmiss.forEach(m => console.log("  LANG " + m)); }

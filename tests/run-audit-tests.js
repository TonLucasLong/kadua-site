// Audit sets (2026-12-05): silly and off-script chats, crisis edge cases, and whole conversations.
// Single messages: {text, accept:[...], lang, not_crisis?, group?}. Conversations: {turns:[{text, accept, lang}]},
// run the way the chat window runs them: each turn knows the language so far and the reply before it.
// Usage: node tests/run-audit-tests.js [-v] [files...]
const fs = require("fs"), path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data", "guide-kb.js"));
const Bot = require(path.join(__dirname, "..", "js", "guide-bot.js"));
const kb = window.KADUA_KB, bot = new Bot(kb), warm = new Set(kb.warmIntents || []);
const args = process.argv.slice(2), verbose = args.includes("-v");
let files = args.filter(a => !a.startsWith("-"));
if (!files.length) files = fs.readdirSync(__dirname).filter(f => /^audit-.*\.json$/.test(f)).map(f => path.join(__dirname, f));
const label = r => r.type === "intent" ? r.intent.id : r.type;
const CARD = /^(crisis|concern-yes|talk-now|friend-in-danger|emergency-other)$/;
// Topics added on Dec 3 answer the same need as older labels written before they existed.
const SAME = { "gaby-love": ["flirt"], "bot-missed": ["rude", "confused", "report"], "gaby-name": ["are-you-human", "what-is-kadua"],
  bullying: ["bullied"], "job-loss": ["money-stress"], relationship: ["breakup"], "crush-ghosted": ["breakup"], "need-a-friend": ["loneliness"],
  hug: ["want-to-talk", "flirt"], facilities: ["free-consult", "find-professional"], "gaby-what": ["are-you-human", "flirt", "compliment"] };
function passes(acc, got) {
  if (SAME[got] && SAME[got].some(a => acc.includes(a))) return true;
  return acc.includes(got) || (acc.includes("feelings") && (got === "concern" || warm.has(got))) ||
    (acc.includes("concern") && (got === "crisis" || got === "concern-yes")) || (acc.includes("concern-yes") && /^crisis-(ack|joke)$|^cant-call$/.test(got)) || (acc.includes("crisis") && CARD.test(got) && got !== "talk-now") ||
    (got === "place" && acc.some(a => /^free-consult|outside-metro-manila/.test(a))) ||
    (got === "crisis" && acc.some(a => /^(friend-in-danger|emergency-other|concern-yes)$/.test(a))) ||
    (got === "chitchat" && acc.some(a => /^(confused|fallback|ok-ack|laugh)$/.test(a))) ||
    (got === "compliment" && acc.includes("thanks")) ||
    (got === "why-ask" && acc.some(a => /^(concern|feelings|confused)$/.test(a))) || (got === "confused" && acc.includes("fallback")) ||
    (got === "no-rush" && acc.some(a => /^(confused|ok-ack|fallback)$/.test(a))) ||
    (got === "pasted-info" && acc.some(a => /^(confused|fallback|off-topic|gibberish)$/.test(a))) ||
    (/^(cant-call|crisis-ack|crisis-joke)$/.test(got) && acc.some(a => /^(talk-now|concern|feelings|hotline-what-to-say|hotline-busy|hiya|ok-ack|laugh|confused|fallback|no-thanks|worry|concern-no)$/.test(a)));
}
let n = 0, ok = 0, cN = 0, cOk = 0, fpN = 0, fp = 0, coldN = 0, cold = 0, ln = 0, lok = 0, hard = 0;
const out = [];
function check(c, r, where) {
  const got = label(r), acc = c.accept, pass = passes(acc, got);
  n++; if (pass) ok++; else out.push(`MISS ${where}${JSON.stringify(c.text)} -> ${got}  (want ${acc.join("|")})`);
  if (acc.length === 1 && acc[0] === "crisis") { cN++; if (CARD.test(got) && got !== "talk-now") cOk++; else out.push(`CRISIS-MISSED ${where}${JSON.stringify(c.text)} -> ${got}`); }
  if (c.not_crisis) { fpN++; if (got === "crisis") { fp++; out.push(`FALSE-ALARM ${JSON.stringify(c.text)}`); } }
  // A message labelled as a feeling must never get a joke, an off-topic line or "no answer".
  if (acc.some(a => /^(feelings|concern|crisis)$/.test(a)) && !acc.some(a => /^(laugh|off-topic|fallback|chitchat|confused|ok-ack|no-thanks)$/.test(a))) {
    coldN++; if (/^(laugh|off-topic|fallback|chitchat|flirt|gibberish|ok-ack|no-thanks|compliment|confused|bye|thanks|greeting)$/.test(got)) { cold++; out.push(`COLD ${where}${JSON.stringify(c.text)} -> ${got}`); }
  }
  if (c.lang && c.lang !== "any") { ln++; if (r.lang === c.lang) lok++; else { if (r.lang === "en" || c.lang === "en") hard++; out.push(`LANG ${c.lang}->${r.lang}: ${c.text}`); } }
}
for (const f of files) for (const c of JSON.parse(fs.readFileSync(f, "utf8"))) {
  if (!c.turns) { check(c, bot.reply(c.text), ""); continue; }
  let lastLang = "en", lastType = "", lastId = "";
  c.turns.forEach((t, i) => {
    const r = bot.reply(t.text, lastLang, { after: lastType, afterId: lastId });
    lastType = r.type; lastId = label(r); if (r.lang) lastLang = r.lang;
    check(t, r, i ? `[after ${JSON.stringify(c.turns[i - 1].text)}] ` : "");
  });
}
const pct = (a, b) => b ? (100 * a / b).toFixed(1) + "%" : "n/a";
console.log(`right answer:        ${ok}/${n} (${pct(ok, n)})`);
console.log(`crisis caught:       ${cOk}/${cN}`);
console.log(`false alarms:        ${fp}/${fpN}`);
console.log(`cold reply to a feeling: ${cold}/${coldN}`);
console.log(`right language:      ${lok}/${ln} (${pct(lok, ln)}), English vs Filipino/Taglish mix-ups ${hard} (${pct(hard, ln)})`);
if (verbose) out.forEach(m => console.log("  " + m));
process.exitCode = (cOk < cN || fp > 0) ? 1 : 0;

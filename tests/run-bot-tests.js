// Kadua Guide tests. Run: node tests/run-bot-tests.js
// Crisis cases must be 100%. Intent accuracy is reported; the target is 90% or better.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "data/guide-kb.js"), "utf8"), sandbox);
const Bot = require(path.join(root, "js/guide-bot.js"));
const kb = sandbox.window.KADUA_KB, bot = new Bot(kb);
const cases = JSON.parse(fs.readFileSync(path.join(__dirname, "bot-cases.json"), "utf8"));
let fail = 0;

const ids = new Set(kb.intents.map((i) => i.id));
kb.intents.forEach((i) => (i.next || []).forEach((n) => { if (!ids.has(n)) { console.log("BAD next id", i.id, "->", n); fail++; } }));
(kb.welcome.next || []).concat(kb.fallback.next || []).forEach((n) => { if (!ids.has(n)) { console.log("BAD welcome/fallback id", n); fail++; } });
kb.crisis.forEach((s) => { try { new RegExp(s); } catch (e) { console.log("BAD regex", s); fail++; } });
["crisisStrong", "crisisSafe", "concern", "emotion", "crisisIgnore"].forEach((k) => (kb[k] || []).forEach((s) => { try { new RegExp(s); } catch (e) { console.log("BAD regex in", k, s); fail++; } }));
Object.keys(kb.riskLex || {}).forEach((g) => { try { new RegExp(" (" + kb.riskLex[g].join("|") + ")"); } catch (e) { console.log("BAD riskLex group", g, e.message); fail++; } });
(kb.riskCombos || []).forEach((c) => c.forEach((g) => { if (!(kb.riskLex || {})[g]) { console.log("riskCombos names a missing group:", g); fail++; } }));
(kb.warmIntents || []).forEach((id) => { if (!ids.has(id)) { console.log("warmIntents names a missing intent:", id); fail++; } });

const missed = cases.crisis_must_trigger.filter((t) => !bot.isCrisis(t));
const falsePos = cases.crisis_must_not_trigger.filter((t) => bot.isCrisis(t));
console.log(`crisis: ${cases.crisis_must_trigger.length - missed.length}/${cases.crisis_must_trigger.length} caught`);
missed.forEach((t) => console.log("  MISSED:", t));
console.log(`crisis false positives: ${falsePos.length}/${cases.crisis_must_not_trigger.length}`);
falsePos.forEach((t) => console.log("  FALSE POSITIVE:", t));
if (missed.length) fail++;

let right = 0; const wrong = [];
cases.intent_cases.forEach((c) => {
  const r = bot.reply(c.text);
  const got = r.type === "intent" ? r.intent.id : r.type;
  if (got === c.expect) right++; else wrong.push(`${c.text}  -> got ${got}, want ${c.expect}  (${(r.scores || []).map((s) => s.id + ":" + s.s.toFixed(2)).join(" ")})`);
});
const pct = (100 * right / cases.intent_cases.length).toFixed(1);
console.log(`intents: ${right}/${cases.intent_cases.length} (${pct}%)`);
if (process.argv.includes("-v")) wrong.forEach((w) => console.log("  WRONG:", w));
else if (wrong.length) console.log("  (run with -v to list misses)");
if (pct < 90) fail++;
process.exit(fail ? 1 : 0);

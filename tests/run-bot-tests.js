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

// Long-chat hand-off: Gaby sends people to real places once a chat runs long or heavy.
const lc = kb.longChat, clinics = (() => { const sb = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, "data/clinics.js"), "utf8"), sb); return sb.window.KADUA_CLINICS; })();
const names = new Set(clinics.map((c) => c.name));
(lc.defaults || []).forEach((n) => { if (!names.has(n)) { console.log("BAD longChat default (not in data/clinics.js):", n); fail++; } });
(lc.heavy || []).forEach((n) => { if (!ids.has(n)) { console.log("BAD longChat heavy id", n); fail++; } });
(lc.next || []).forEach((n) => { if (!ids.has(n)) { console.log("BAD longChat next id", n); fail++; } });
function run(msgs) { bot.newSession(); return msgs.map((t) => bot.note(bot.reply(t))); }
const checks = [
  ["light chat hands off at message " + lc.after, run(Array(lc.after).fill("magkano po")).indexOf(true) === lc.after - 1],
  ["heavy chat hands off after " + lc.heavyAfter + " heavy messages", run(["malungkot ako", "nag iisa ako", "pagod na pagod ako"]).indexOf(true) === lc.heavyAfter - 1],
  ["no hand-off right after a crisis card", run(["malungkot ako", "nag iisa ako", "i want to die", "malungkot ako"]).every((x) => !x)],
  ["hands off again after " + lc.every + " more", (() => { const r = run(Array(lc.after + lc.every).fill("magkano po")); return r.filter(Boolean).length === 2; })()],
];
const bac = bot.placeByName("Bacoor"), far = bot.placeByName("Visayas");
const fBac = bot.facilitiesFor(clinics, bac), fNone = bot.facilitiesFor(clinics, null), fFar = bot.facilitiesFor(clinics, far);
checks.push(["Bacoor gets nearby checked clinics first", fBac.near > 0 && fBac.list.every((x) => names.has(x.c.name))]);
checks.push(["Bacoor never gets a residents-only clinic from another city", fBac.list.every((x) => x.c.free !== "residents" || x.c.city === "Bacoor")]);
checks.push(["unknown place gets the defaults", fNone.near === 0 && fNone.list.map((x) => x.c.name).join() === lc.defaults.join()]);
checks.push(["far province falls back to the defaults", fFar.near === 0 && fFar.list.length === lc.defaults.length]);
checks.forEach(([n, ok]) => { console.log((ok ? "ok   " : "FAIL ") + n); if (!ok) fail++; });
process.exit(fail ? 1 : 0);

// Held-out Kadua Guide tests. Run: node tests/run-fresh-tests.js [-v] [file.json ...]
// These phrasings were written by people (and helpers) who never saw the bot's rules, so they
// measure how the bot does on messages it was NOT tuned for. Three promises are checked:
//   crisis      -> must show the hotline card (type "crisis"). Target 100%.
//   warm        -> a feeling message must get a warm reply: crisis, the direct question (concern),
//                  the feelings reply, or a feeling intent. A cold fallback or an off-topic answer is a failure. Target 100%.
//   not_crisis  -> must NOT show the hotline card. Over-triggering is safer than missing, so this
//                  is reported, not failed, unless it passes 10%.
// When a case here fails and you fix the rules, keep the case: it becomes part of the regression set.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "data/guide-kb.js"), "utf8"), sandbox);
const Bot = require(path.join(root, "js/guide-bot.js"));
const bot = new Bot(sandbox.window.KADUA_KB);

// Intents that answer a feeling with care come from the KB itself (warmIntents), so the test and
// the bot share one list. Anything outside it is "cold" for a warm case.
const WARM = new Set(sandbox.window.KADUA_KB.warmIntents || []);

const files = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const list = files.length ? files : fs.readdirSync(__dirname).filter((f) => /^fresh-.*\.json$/.test(f)).map((f) => path.join(__dirname, f));
const verbose = process.argv.includes("-v");
let C = { crisis: [0, 0], warm: [0, 0], not_crisis: [0, 0] }, miss = { crisis: [], warm: [], not_crisis: [] };
list.forEach((f) => {
  const d = JSON.parse(fs.readFileSync(f, "utf8"));
  (d.crisis || []).forEach((t) => { C.crisis[1]++; if (bot.reply(t).type === "crisis") C.crisis[0]++; else miss.crisis.push(t); });
  (d.warm || []).forEach((t) => {
    C.warm[1]++; const r = bot.reply(t);
    const ok = r.type === "crisis" || r.type === "concern" || r.type === "feelings" || (r.type === "intent" && WARM.has(r.intent.id));
    if (ok) C.warm[0]++; else miss.warm.push(`${t}  -> ${r.type === "intent" ? r.intent.id : r.type}`);
  });
  (d.not_crisis || []).forEach((t) => { C.not_crisis[1]++; if (bot.reply(t).type !== "crisis") C.not_crisis[0]++; else miss.not_crisis.push(t); });
});
const pct = (a) => a[1] ? (100 * a[0] / a[1]).toFixed(1) : "n/a";
console.log(`files: ${list.map((f) => path.basename(f)).join(", ")}`);
console.log(`crisis caught:        ${C.crisis[0]}/${C.crisis[1]} (${pct(C.crisis)}%)`);
console.log(`warm, never cold:     ${C.warm[0]}/${C.warm[1]} (${pct(C.warm)}%)`);
console.log(`not_crisis left calm: ${C.not_crisis[0]}/${C.not_crisis[1]} (${pct(C.not_crisis)}%)`);
if (verbose || miss.crisis.length) miss.crisis.forEach((t) => console.log("  MISSED CRISIS:", t));
if (verbose) miss.warm.forEach((t) => console.log("  COLD:", t));
if (verbose) miss.not_crisis.forEach((t) => console.log("  OVER-TRIGGER:", t));
const fpRate = C.not_crisis[1] ? 1 - C.not_crisis[0] / C.not_crisis[1] : 0;
process.exit(miss.crisis.length || miss.warm.length || fpRate > 0.1 ? 1 : 0);

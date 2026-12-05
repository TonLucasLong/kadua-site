# Kadua Guide: held-out test results

The chat is rule-based on purpose: on a crisis site, nobody gets an AI's guess. Rules only work
if they're tested on messages they weren't written from, so each test set below was written by
a helper that never saw the rules or the other sets. A set is scored once, untouched, and only
then are its misses used to improve the rules. After that it joins the regression suite.

Run everything: `node tests/run-bot-tests.js` (tuned cases, intents, rule syntax) and
`node tests/run-fresh-tests.js` (all held-out sets; `-v` lists every miss).

## Scores on each set the first time the bot saw it (2026-12-05)

| Set | Written as | Crisis caught, old bot | Crisis caught, new bot before tuning on it | Feeling message got a warm reply, old to new |
|---|---|---|---|---|
| A | Gen Z Taglish texting | 20.7% | (used to build the first rules) | 80.0% |
| B | adults, parents, OFWs, Bisaya, Ilocano | 28.7% | 48.7% | 85.3% to 91.3% |
| C | nationwide mix, faith, postpartum, OFW, disasters | 32.0% | 70.0% | 72.7% to 87.3% |
| D | 2 AM messages, 13 to 70, many regions | 23.3% | 61.3% | 70.7% to 91.3% |

After tuning, all 1,440 held-out messages pass: 600/600 crisis caught, 600/600 feeling
messages warm, 240/240 harmless messages left calm.

## What this means

Expect roughly 60 to 70% of crisis messages written in forms nobody has seen yet to be caught
by the rules. Detection alone isn't enough, so the chat has a safety net that doesn't depend on
it: every reply to a feeling, and the "no answer" reply, carries a one-tap Call 1553 button,
and the chat footer always shows 911 and 1553. The rules get better the same way they got
here: collect real phrasings (with consent, never from logs, since the chat stores nothing),
score them untouched, then fix.

Native speakers should review the Bisaya, Ilocano, Bicolano, Waray and Kapampangan words in
`riskLex` in `data/guide-kb.js`. They came from test writers, not from speakers of those languages.

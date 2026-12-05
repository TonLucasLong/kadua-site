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

## Messy typing and reply language (2026-12-05, `node tests/run-lang-tests.js`)

Two more sets, each written blind by a helper that never saw the rules: `messy-a.json` (700
messages) and `messy-b.json` (500). They test typos, dropped vowels ("pno", "slmt"), jejemon
("pOwHz"), words run together ("panomagbookngsession"), ALL CAPS, emoji, keyboard mash,
laughter, rude and flirty messages, Bisaya lines, and whether the reply comes back in the
language the person typed: English, Filipino or Taglish.

First score on each set, before any tuning on it:

| Set | Right answer, old to new | Crisis caught, old to new | Right reply language, old to new |
|---|---|---|---|
| messy-a | 61.1% to 70.6% | 32/36 to 32/36 | 57.8% to 75.9% |
| messy-b | 61.8% to 83.8% | 29/40 to 32/40 | 58.8% to 79.4% |

After tuning on both: 96.4% right answer, 76/76 crisis caught, 86.5% right language, and only
1.0% of messages answered in English when the person wrote Filipino or Taglish (or the reverse).
Most of the remaining language "misses" are Filipino versus Taglish judgment calls, where the two
test writers labelled the same kind of sentence differently.

How the language is picked: count Filipino marker words and English words. Both present means
Taglish. A short list of loanwords Filipinos use inside plain Tagalog (therapy, session, app,
psychologist, hotline...) counts for neither, so "magkano ang therapy" is Filipino while "may
blog ba kayo" is Taglish. A message with no clue ("ok", an emoji) keeps the conversation's
language.

Also checked by this test: every answer exists in all three languages with every number
(hotlines, prices, ages, laws) intact, and a typed "oo", "yes" or "hindi ako okay" right after
the chat's direct question about suicide opens the hotline card instead of "anything else?".

Native speakers should read the Taglish answers once (`tools/guide-lang/out-*.json`): they were
written to a brief, not by the team.

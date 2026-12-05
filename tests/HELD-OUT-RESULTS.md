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

## Silly chats, crisis edge cases and whole conversations (2026-12-05, `node tests/run-audit-tests.js`)

Five more sets, each written blind by a helper that never saw the rules:

- `audit-silly.json` (450): testing the bot, jokes, trivia, slang reactions, insults, flirting,
  complaints, "ignore your rules", and jokes that hide something real.
- `audit-edge.json` (400): 160 crisis messages, 120 heavy-but-unclear, 120 traps that use scary
  words innocently (games, hyperbole, school research, cooking, denials).
- `audit-convo.json` (130 conversations, 586 turns): typed answers to the guide's own questions,
  drifting from silly to serious and back.
- `audit-verify.json` (360) and `audit-verify-convo.json` (60 conversations, 163 turns): written
  after the fixes to check them. This is the honest held-out score.

| | Last commit | After this audit, first try on the verification sets |
|---|---|---|
| Right answer | 62.7% | 81.1% (single messages), 87.1% (conversations) |
| Crisis caught | 75/89 | 82/89 |
| False alarms | 10/60 | 2/60 |
| Cold reply to a feeling | 10/178 | 1/178 |

The 7 crisis messages the verification set still caught out ("magpapatiwakal", a report of rape,
"s u i c i d e" spaced out, "s*icidal", a blade "sa harap ko", "ttpusin q n buhay q", "no one will
notice I'm gone") are fixed. After tuning, all five sets: 96.7% right answer, 272/272 crisis,
0/208 false alarms, 0/647 cold replies.

What changed: the guide now knows what it just said. A typed answer to "are you safe right now?"
or to the direct question about suicide is read as that answer; "joke lang", "ok", "wala akong
load" or "ayoko tumawag" after the hotline card get their own replies (it keeps taking the
message seriously, and shows other ways to reach a person); "ulit" repeats the last answer. A
trailing "haha" or "jk" no longer switches off the crisis rules. Jokes, trivia, homework requests,
questions about the bot itself, insults, praise, pasted links and one-word slang get short honest
replies instead of a wrong topic. One-word messages that only half-match something get "what do
you mean" instead of a guess. Long messages are capped for topic matching so a cheap phone does
not freeze; crisis rules still read every word.

## After combining with the Dec 3 work (2026-12-05)

The Dec 3 branch (Gaby, 30 new topics, the long-chat hand-off, new safety lines) and the
three-language engine plus the chat audit were combined. Their topics win ties on exact
phrases, and their call that "nobody cares about me" gets the loneliness answer with the call
button stands; the direct question now comes only when it's tied to dying or disappearing.

| Suite | Result |
|---|---|
| Tuned crisis cases | 121/121 caught, 0/41 false alarms |
| Topic phrasings | 295/295 |
| Held-out sets | 600/600 crisis, 596/600 warm, 240/240 calm |
| Three languages | 182 answers in English, Filipino and Taglish; 76/76 crisis |
| Chat audit (silly, edge, multi-turn) | 272/272 crisis, 0/208 false alarms, 0/647 cold replies, 97.0% right answer |

Run the audit: `node tests/run-audit-tests.js`.

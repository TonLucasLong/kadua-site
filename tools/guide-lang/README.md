# Guide languages: how the Filipino and Taglish answers are built

`data/guide-kb.js` ends with a generated LANG BLOCK. It holds the Filipino (`a_fil`) and Taglish
(`a_tl`) version of every answer, the extra example phrasings, the five random-typing intents
(laugh, rude, flirt, confused, gibberish), and the extra safety rules found by the messy-typing
tests. This folder is its source.

- `out-1.json` to `out-4.json`: translations, written to `BRIEF.md` (facts, numbers and the
  "automated helper" line kept exactly).
- `extra.json`: fixes to older Filipino answers, extra phrasings (`add_q`), the new intents
  (`new`), Taglish for the feelings/fallback/concern replies (`top`), and extra rules (`extend`,
  `extend_lex`, `extend_combos`). `add_x` holds whole-message phrases ("luh", "gtg", "menu",
  "omsim"): they match only when they are the entire message, so a filler word never pulls a
  longer question to the wrong answer.

To change an answer or add phrasings: edit these files, then run
`python tools/guide-lang/make_lang_block.py` and all three tests:
`node tests/run-bot-tests.js`, `node tests/run-fresh-tests.js`, `node tests/run-lang-tests.js`,
`node tests/run-audit-tests.js`.
Editing the LANG BLOCK by hand works too, but the next run of the script overwrites it.

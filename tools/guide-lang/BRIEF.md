# Translation brief: Kadua Guide chat answers

Kadua is a Filipino mental wellness site (student feasibility study). Its chat is a rule-based
"automated helper". It must reply in the language the person typed in: English, Filipino
(Tagalog), or Taglish. You write the Filipino and Taglish versions of existing English answers.

## Input
Your input file is a JSON list of {id, chip, chip_fil, a, a_fil}. `a` is the English answer and
`chip` is a short button label that opens that answer. `a_fil` / `chip_fil` exist for some.

## Output
Write ONE JSON file (UTF-8, valid JSON) mapping id -> object:
  { "<id>": { "a_fil": "...", "a_tl": "...", "chip_fil": "...", "chip_tl": "..." }, ... }
- a_fil: write it ONLY when the input has no a_fil. Never rewrite an existing a_fil.
- chip_fil: write it ONLY when the input has no chip_fil.
- a_tl and chip_tl: write for EVERY id.
Validate the file with: python -c "import json;json.load(open(r'PATH',encoding='utf-8'))"

## Voice
- Filipino (a_fil): natural conversational Tagalog the way a kind 20-something from Metro Manila
  texts, NOT textbook or deep Tagalog. Use the loanwords Filipinos really use (therapy, session,
  app, online, consult, stress, guide, link, schedule). Informal "ka/mo", no "po". Match the tone
  of existing a_fil entries, for example: "Ang bigat niyan. Salamat at sinabi mo."
- Taglish (a_tl): real Manila code-switching, roughly half English, half Tagalog, switching
  inside sentences the way people actually type. Example: "Free 'yung consult sa health center,
  pero magdala ka ng valid ID para sure." / "Okay lang 'yan. Try mo muna 'yung grounding guide,
  2 minutes lang siya." Not cringe, not forced slang, no "charot", no jejemon.
- Chips: short button labels, max about 28 characters. chip_tl can equal the English chip when
  that is what a Taglish speaker would say (e.g. "Book a free consult" stays).

## Hard rules (a checker will verify these mechanically)
1. Keep EVERY fact exactly: every number, peso amount, phone/hotline number, age, year, law name,
   organization name (NCMH, PRC, PhilHealth, YAKAP, Ateneo Bulatao Center...), and time.
   Every digit sequence in `a` must appear in a_fil and a_tl.
2. Keep **bold** markers around the same thing. Keep page and button names in English exactly as
   in the English answer (e.g. **Talk to someone now**, Immediate Help, Free consultation, Plans
   page), because the site's buttons are in English.
3. Keep the words "automated helper" verbatim wherever the English says the bot is automated or
   not a person (e.g. "Automated helper lang ako, hindi tao."). The bot never pretends to be human.
4. Add nothing that is not in the English: no new facts, promises, advice or numbers. Remove
   nothing, especially safety lines and hotline mentions.
5. No em dashes (—) or en dashes (–) anywhere. Use commas, periods or colons.
6. Never call support payments "donations" (use "suporta").
7. No AI-sounding filler: no "Siyempre!", "Absolutely!", "Great question", no "journey", "delve".
8. Keep the length close to the English.

When done, reply with only: the output path, the count of ids, and any answer where you were
unsure of a term (one line each).

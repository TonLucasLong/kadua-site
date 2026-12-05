// Kadua Guide engine. Rule-based, runs entirely in the browser, sends nothing anywhere.
// Order on every message: (1) crisis check, which wins over everything; (2) best matching
// intent from data/guide-kb.js; (3) honest fallback. Works in Node too, for tests.
(function (root) {
  var STOP = ("a an the is are am be to of in on at for and or but i me my you your it this that do does did can could " +
    "would should will just so if what whats how pls please po ba na ng nga lang naman yung ung mga ang sa si ni ko mo " +
    "ka ako ikaw siya kami tayo kayo sila ito iyan yan dito diyan doon din rin pa daw raw nang may meron hi hello").split(" ");
  var STOPSET = {}; STOP.forEach(function (w) { STOPSET[w] = 1; });
  // Common texting shortcuts mapped to one spelling before matching.
  var ALIAS = { u: "you", ur: "your", r: "are", nmn: "naman", pano: "paano", panu: "paano", pnu: "paano", san: "saan",
    sn: "saan", wla: "wala", wlang: "walang", sya: "siya", lng: "lang", tlga: "talaga", tlaga: "talaga", d: "hindi",
    di: "hindi", hnd: "hindi", hndi: "hindi", kc: "kasi", kse: "kasi", bkt: "bakit", bat: "bakit", mgkano: "magkano",
    mgkno: "magkano", tnx: "thanks", thx: "thanks", ty: "thanks", salamat: "thanks", plz: "please", pls: "please",
    therapist: "therapist", sikolohista: "psychologist", psych: "psychologist" };
  var FIL = ("ako ko ba po ng na mo ang sa hindi di gusto kasi lang naman yung mga paano pano ano saan magkano bakit " +
    "wala meron pwede puwede kailangan tulong talaga sana nga ikaw siya kami tayo ito yan dito ayoko ayaw " +
    "lungkot malungkot kalungkot nalulungkot pagod napapagod galit takot natatakot kinakabahan nag iisa iyak umiiyak naiiyak").split(" ");
  var FILSET = {}; FIL.forEach(function (w) { FILSET[w] = 1; });

  var FEEL = / (i feel|i m feeling|im feeling|feeling|i feel like|i am|im|i m|ako|ayoko|pakiramdam|nararamdaman|feel ko|feeling ko) /;
  function normalize(s) {
    s = String(s || "").toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
    s = s.replace(/[^a-z0-9]+/g, " ").replace(/([a-z])\1{2,}/g, "$1");
    return s.replace(/\s+/g, " ").trim();
  }
  // Texting spellings mapped to one form before the crisis check only (not intent matching), so a
  // rule written once catches "wala na q", "wala na aq" and "wala na ako". "q" is usually "ko",
  // "aq" is "ako"; rules accept (ako|ko) where either reading is possible.
  var RISK_ALIAS = { q: "ko", aq: "ako", aqo: "ako", aku: "ako", ak: "ako", qo: "ko", koh: "ko", nlng: "na lang", nlang: "na lang",
    nalang: "na lang", nalng: "na lang", lng: "lang", nya: "niya", sya: "siya", sakin: "sa akin", saken: "sa akin",
    skn: "sa akin", sken: "sa akin", sainyo: "sa inyo", snyo: "sa inyo", kayu: "kayo", kelan: "kailan", kelangan: "kailangan",
    tlga: "talaga", tlaga: "talaga", tlg: "talaga", rn: "right now", u: "you", ur: "your", abt: "about", tas: "tapos", tpos: "tapos",
    pra: "para", hnd: "hindi", hndi: "hindi", d: "di", wla: "wala", wlang: "walang", gsto: "gusto", gus2: "gusto",
    gstong: "gustong", mamatai: "mamatay", ayoq: "ayoko", ayko: "ayoko", sna: "sana", nmn: "naman", kc: "kasi", kse: "kasi",
    dto: "dito", d2: "dito", ngaun: "ngayon", ngyon: "ngayon", ngayn: "ngayon", bkt: "bakit", n: "na", nkakapagod: "nakakapagod",
    pg: "pag", nyo: "niyo", ninyo: "niyo", nio: "niyo", yng: "yung", ung: "yung", kng: "kung", mwla: "mawala", uu: "oo", ttpusin: "tatapusin", tpusin: "tapusin", tptsin: "tatapusin", aunq: "ayoko", auq: "ayoko", auko: "ayoko", ayoq: "ayoko", mbuhay: "mabuhay", mbhay: "mabuhay", mwala: "mawala", s: "sa", nkahawak: "nakahawak", hwak: "hawak", c: "si", cnu: "sino", neto: "nito", ngaung: "ngayong", ngyng: "ngayong", tmrw: "tomorrow", tom: "tomorrow", hnggang: "hanggang",
    hangang: "hanggang", mbuhay: "mabuhay", mbuhi: "mabuhi", mmatay: "mamatay", mamtay: "mamatay", mgpakamatay: "magpakamatay", mgpkmatay: "magpakamatay", lhat: "lahat", lht: "lahat", buhy: "buhay", srili: "sarili", sarli: "sarili", mlay: "malay" };
  function riskNorm(norm) { return norm.split(" ").map(function (t) { return RISK_ALIAS[t] || t; }).join(" "); }
  // The core form drops polite and filler words, so "pagod na po ako mabuhay" and "gusto ko
  // nalang talaga mamatay" read like the plain sentence. "nang" becomes "na".
  var FILLER = { po: 1, opo: 1, talaga: 1, lang: 1, naman: 1, siguro: 1, din: 1, rin: 1, eh: 1, nga: 1, ha: 1, ba: 1, pala: 1,
    gyud: 1, jud: 1, ra: 1, man: 1, unay: 1, sir: 1, maam: 1, ma: 1, am: 1, literal: 1, literally: 1, pls: 1, please: 1, honestly: 1,
    just: 1, really: 1, so: 1, very: 1, kaayo: 1, sobra: 1, sobrang: 1, huhu: 1, haha: 1, lol: 1, char: 1, charot: 1, daw: 1, raw: 1 };
  function coreNorm(rn) {
    return rn.split(" ").map(function (t) { return t === "nang" ? "na" : t; }).filter(function (t) { return !FILLER[t]; }).join(" ");
  }
  // Feeling emoji carry meaning, especially when they are the whole message. Map common ones to a word.
  var EMOJI = [
    ["\uD83D\uDE2D|\uD83D\uDE22|\uD83E\uDD7A|\uD83D\uDE1E|\uD83D\uDE14|\uD83D\uDC94|\uD83D\uDE29|\uD83D\uDE2B|\uD83E\uDD72|\uD83D\uDE3F|\uD83D\uDE25|\uD83D\uDE13|\u2639|\uD83D\uDE41|\uD83D\uDE15", " sad "],
    ["\uD83D\uDE21|\uD83E\uDD2C|\uD83D\uDE20|\uD83D\uDE24", " galit "],
    ["\uD83D\uDE30|\uD83D\uDE28|\uD83D\uDE1F|\uD83D\uDE27|\uD83D\uDE31", " kinakabahan "],
    ["\uD83D\uDE34|\uD83E\uDD71|\uD83D\uDE2A", " pagod "],
    ["\uD83D\uDE36|\uD83D\uDE10|\uD83D\uDE11", " numb "], ["\uD83D\uDC8A", " pills "], ["\uD83D\uDD2A", " kutsilyo "], ["\uD83E\uDE78", " dugo "], ["\uD83E\uDD79|\uD83D\uDE43|\uD83D\uDE1E", " sad "],
    ["\uD83D\uDE02|\uD83E\uDD23|\uD83D\uDE06|\uD83D\uDE39|\uD83D\uDC80", " haha "], ["\uD83D\uDC4D|\uD83D\uDC4C|\uD83D\uDE42|\uD83D\uDE0A|\uD83D\uDC4F", " ok "],
    ["\u2764|\uD83D\uDC99|\uD83D\uDC9A|\uD83D\uDC9B|\uD83D\uDC9C|\uD83E\uDEF6|\uD83E\uDD70", " thanks "], ["\uD83D\uDC4B", " hi "]].map(function (e) { return [new RegExp(e[0], "g"), e[1]]; });
  function emojiWords(s) { s = String(s || ""); EMOJI.forEach(function (e) { s = s.replace(e[0], e[1]); }); return s; }
  function tokens(norm) {
    return norm.split(" ").filter(Boolean).map(function (t) { return ALIAS[t] || t; });
  }
  function content(toks) { return toks.filter(function (t) { return !STOPSET[t] && t.length > 1; }); }
  function isFilipino(norm) {
    var t = norm.split(" "), n = 0; t.forEach(function (w) { if (FILSET[w]) n++; });
    return n >= 2 || (t.length <= 3 && n >= 1);
  }
  function edit(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i]; var best = i;
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  // Filipino builds words from a root: lungkot -> malungkot, nalulungkot, kalungkutan; galit ->
  // nagagalit; kaba -> kinakabahan. roots() returns the likely roots of a word by peeling common
  // prefixes, the -in-/-um- infix, first-syllable repetition, and -an/-in/-han/-hin endings.
  var PREFIX = ["nakakapag", "makakapag", "nakaka", "makaka", "nakapag", "makapag", "pinag", "ipag", "nag", "mag", "naka", "maka",
    "pag", "ka", "na", "ma", "i"];
  var rootCache = {};
  function peel(s) {
    var out = [s];
    if (/^[^aeiou](in|um)[aeiou]/.test(s) && s.length >= 6) { s = s[0] + s.slice(3); out.push(s); }
    var m = s.match(/^([^aeiou]?[aeiou])\1/) || s.match(/^([^aeiou][aeiou])(?=\1)/);
    if (m && s.length - m[1].length >= 4) { s = s.slice(m[1].length); out.push(s); }
    var suf = s.match(/(han|hin|an|in)$/);
    if (suf && s.length - suf[1].length >= 4) { var r0 = s.slice(0, -suf[1].length); out.push(r0); out.push(r0.replace(/u([^aeiou]+)$/, "o$1")); }
    if (/^ka.+(an|han)$/.test(s) && s.length >= 8) { var r1 = s.slice(2).replace(/(han|an)$/, ""); out.push(r1); out.push(r1.replace(/u([^aeiou]+)$/, "o$1")); }
    return out;
  }
  function roots(t) {
    if (rootCache[t]) return rootCache[t];
    var set = {};
    if (t.length >= 5) {
      peel(t).forEach(function (r) { set[r] = 1; });
      PREFIX.forEach(function (p) {
        if (t.indexOf(p) === 0 && t.length - p.length >= 4) peel(t.slice(p.length)).forEach(function (r) { set[r] = 1; });
      });
    }
    delete set[t];
    return (rootCache[t] = Object.keys(set).filter(function (r) { return r.length >= 5; }));
  }
  function sameRoot(a, b) {
    var ra = roots(a).concat(a), rb = roots(b).concat(b);
    for (var i = 0; i < ra.length; i++) if (rb.indexOf(ra[i]) >= 0) return true;
    return false;
  }
  // How well query token q matches sample token s: 1 exact, 0.9 same Filipino root, 0.8 near-typo, 0.7 shared stem.
  // Words that only count when spelled exactly. "gabi" (night) is one letter from "gaby", the
  // guide's name, so "lasing ako gabi gabi" must never read as a question about Gaby.
  var EXACT = { gaby: 1, gabi: 1 };
  function tokSim(q, s) {
    if (q === s) return 1;
    if (EXACT[q] || EXACT[s]) return 0;
    if (q.length >= 5 || s.length >= 5) { if (sameRoot(q, s)) return 0.9; }
    if (q.length >= 4 && s.length >= 4) {
      var max = Math.min(q.length, s.length) >= 7 ? 2 : 1;
      if (edit(q, s, max) <= max) return 0.8;
      var p = Math.min(q.length, s.length);
      if (p >= 5 && (q.indexOf(s) === 0 || s.indexOf(q) === 0)) return 0.7;
    }
    return 0;
  }

  // ---- Which language did they type in? -------------------------------------------------------
  // Count Filipino marker words and English marker words. Both present = Taglish. Loanwords that
  // both languages use (therapy, app, okay, stress) count for neither. Bisaya and Ilocano markers
  // count as Filipino, so those users get Filipino replies rather than English.
  var LANG_FIL = ("ako ko ka mo siya niya kami namin natin tayo kayo niyo ninyo sila nila akin amin atin iyo inyo kanila ang ng nang mga " +
    "sa si ni ay at pero kasi para kung kapag pag hindi wala walang meron may mayroon pwede puwede gusto gustong ayaw ayoko kailangan " +
    "paano ano anong saan kailan bakit sino magkano ilan ba po opo naman lang talaga yung yun iyon ito iyan yan dito diyan doon nga pala " +
    "daw raw din rin sana tulong salamat oo ganito ganyan sobra sobrang medyo parang tapos lahat wag huwag sakin kanina bukas ngayon mamaya " +
    "nasa nung noong dati lagi palagi minsan siguro baka kaya di dapat pa na nako naku grabe sige ayos tama mali kahit lalo mas pinaka " +
    "kumusta kamusta ganun ganon libre libreng malapit klinika gamot pera trabaho bahay magulang nanay tatay mama papa kapatid kaibigan anak " +
    "asawa jowa buhay sarili pagod malungkot lungkot masaya galit takot kaba kinakabahan iyak umiiyak isip utak tulog antok puwedeng pwedeng " +
    "ikaw ka nyo niyo kong akong mong yung ung nag mag eh uy huy oi hala sana ganoon kelan kailangan nakaka nakakapagod mahirap hirap " +
    "unsa asa naa dili pila kaayo gyud jud nimo lisod tabang unsaon ania adda diak kayat sika wen " +
    "aral eskwela skwela klase guro titser pamilya bata matanda lalaki babae tao kasama kausap usap kwento sabi sinabi tanong sagot " +
    "maganda pangit mabait salbahe bobo tanga gago tangina putangina bwisit lungkot saya presyo bayad libre tawag kausap sasabihin " +
    "gagawin ginagawa laman unang una kalma magkano pinagkaiba sira lumapit andyan anjan nandyan jan dyan diba talaga tlga yata " +
    "sobrang pano panu ito iyo kayo nyo ninyo sakin samin satin dun don sila kita ingat hoy oy oyy pst charot pautang utang pede " +
    "sinu nito skul skwela gawa gumawa sino cnu neto nmatay namatay kgabi kagabi nkakahiya nakakahiya nahihiya hiya babush ulol " +
    "malala gets ha haa").split(" ");
  var LANG_EN = ("i me my mine myself you your yours we our us they them their he she him her it its is are am was were be been being " +
    "the a an of to in on at for with from about into by and or but if so because this that these those what whats how why where when " +
    "who which can cant could would should will wont do does did dont doesnt didnt have has had not no yes yeah yep nope im ive ill " +
    "there here want wanna need feel feeling think know get got go going make find please really very just also too more much many some " +
    "any anyone someone something anything everyone nothing always never sometimes today tomorrow tonight now still even only like love " +
    "hate sad happy tired angry scared lonely alone good bad better worse life day night time people person friend friends family mom " +
    "dad parents school work job money talk tell say said ask use book pay buy cost much where near nearby around anymore idk tho " +
    "though cause cuz coz bcoz because u ur pls plz thx tnx wat wut hw cn wer nid abt").split(" ");
  var LANG_FILSET = {}, LANG_ENSET = {};
  LANG_FIL.forEach(function (w) { LANG_FILSET[w] = 1; });
  // Everyday slang and reactions are Filipino too: "luh", "awit", "naks" get a Filipino reply.
  ("eme luh weh sus awit naks jusko aray geh ngek seryoso yown edi lods tara ulit bugtong ata ewan hala ayos sige charot " +
    "grabe kaloka ganern petmalu lodi werpa mema anyare ows aba hay hays nako naku sana pre bes mars tol beh teh").split(" ").forEach(function (w) { LANG_FILSET[w] = 1; });
  LANG_EN.forEach(function (w) { if (!LANG_FILSET[w]) LANG_ENSET[w] = 1; });
  // Words that are the same in both ("na" is Tagalog, "a" is English) are settled above; words like
  // okay, hi, therapy, app are in neither list and do not count.
  var FIL_MORPH = /^(mag|nag|nakaka|makaka|naka|maka|pinag|ipag|magpa|nagpa|pina|ipa|naki|maki|nam|nang)[a-z]{3,}$/;
  // -um- and -in- verbs: gumagana, tumawag, sinabi, binili.
  // A loanword counts as half an English word. Mixed messages are Taglish once the smaller side is
  // a fifth of the larger, or two words. Set from the messy-typing tests (tests/messy-a.json).
  var MIX_RATIO = 0.2, MIX_MIN = 2;
  // Loanwords Filipinos use inside plain Tagalog: "magkano ang therapy" is Filipino, not Taglish.
  // Any other English word in a Tagalog sentence ("may blog ba kayo") makes it Taglish.
  var LOANS = ("therapy therapist session sessions psychologist psychiatrist psych online app consult konsulta stress stressed " +
    "guide guides hotline hotlines okay ok site link counselor counseling guidance doctor doktor clinic").split(" ");
  var FIL_INFIX = /^[^aeiou](um|in)[aeiou][a-z]{2,}$/;
  // Single letters texters use for Tagalog words: b (ba), q (ko), k (ka), n (na), d (di), s (sa).
  var FIL_LETTER = { b: 1, q: 1, k: 1, n: 1, d: 1, s: 1, o: 1 };
  // English words that only look like a Tagalog infix ("finals", "pineapple", "minimum").
  var NOT_INFIX = /[fvczxjq]|th|sh|ck|pl|ls|rs|ns|pp|ll|tt|rr|ss|nn|mm|^(dinosaur|minimum|minor|minute|minutes|dinner|winner|sinus|linen|lumen|rumor|tumor|humor|human|humans|numeral|linear|binary|sunday|monday|tuesday)$/;
  function detectLang(norm, enVoc) {
    var f = 0, e = 0, full = 0, multi = norm.indexOf(" ") > 0;
    // Contractions leave a stray letter after normalizing ("what s", "don t", "i d"): not Tagalog shortcuts.
    norm = norm.replace(/\b(what|that|it|he|she|there|let|who|how|where|here|night|one|everyone|someone|nobody|mom|dad|friend|day|life|world) s\b/g, "$1")
      .replace(/\b(i|you|we|they|don|can|won|isn|didn|doesn|aren|wasn|couldn|shouldn|wouldn|haven|hasn|ain|it|he|she|that|who|what) (m|t|d|ll|re|ve)\b/g, "$1");
    norm.split(" ").forEach(function (t) {
      // "to" (English, or Tagalog "ito") and "at" (English, or Tagalog "and") give no clue either way.
      if (!t || t === "to" || t === "at") return;
      if (!LANG_FILSET[t] && ALIAS[t] && ALIAS[t].indexOf(" ") < 0) t = ALIAS[t];
      if (LANG_FILSET[t] || (multi && FIL_LETTER[t])) f++;
      else if (LANG_ENSET[t]) { e++; full++; }
      else if (enVoc && enVoc[t]) { e++; full++; }
      else if (FIL_MORPH.test(t) || (FIL_INFIX.test(t) && !NOT_INFIX.test(t)) || /^(mg|ng|nk|mk|nkk|mkk|nkka|mgpa)[a-z]{3,}$/.test(t)) f++;
    });
    if (!f && !e) return { lang: null, f: 0, e: 0 };
    var lo = Math.min(f, e), hi = Math.max(f, e), lang;
    if (!lo) lang = f ? "fil" : "en";
    // Loanwords alone ("magkano ang therapy") keep a Tagalog sentence Filipino.
    else if (f > e && !full) lang = "fil";
    // Mixed: Taglish, unless one side is a single stray word against four or more ("I don't know
    // what to do po" reads as English with a po).
    else lang = (lo >= MIX_MIN || lo / hi >= MIX_RATIO) ? "tl" : (f > e ? "fil" : "en");
    return { lang: lang, f: f, e: e };
  }

  // ---- Messy typing ------------------------------------------------------------------------------
  // Jejemon and texting spellings that ALIAS does not already cover.
  var JEJE = { poh: "po", pow: "po", powh: "po", phow: "po", phoe: "po", pfoe: "po", pfo: "po", poe: "po", powz: "po", poz: "po", pu: "po",
    aq: "ako", aqo: "ako", aquh: "ako", akoh: "ako", aqoh: "ako", akuh: "ako", qoh: "ko", koh: "ko", xa: "siya", xia: "siya", sya: "siya",
    kau: "kayo", eow: "hello", ello: "hello", hellow: "hello", helo: "hello", halo: "hello", hai: "hi", hii: "hi", hiii: "hi", hey: "hi",
    ndi: "hindi", nde: "hindi", hnde: "hindi", hinde: "hindi", nd: "hindi", sge: "sige", cge: "sige", xge: "sige", sgee: "sige",
    slamat: "salamat", slmt: "salamat", salamuch: "salamat", tenkyu: "thanks", tenks: "thanks", thankyou: "thanks", tysm: "thanks",
    kmusta: "kumusta", musta: "kumusta", kamusta: "kumusta", kumsta: "kumusta", anu: "ano", anong: "ano", pde: "pwede", pwd: "pwede",
    pwde: "pwede", pued: "pwede", pd: "pwede", pwdi: "pwede", mron: "meron", mern: "meron", mayron: "meron", lbre: "libre", libri: "libre",
    wat: "what", wut: "what", hw: "how", cn: "can", wer: "where", nid: "need", bcoz: "because", coz: "because", cuz: "because", bc: "because",
    idk: "i dont know", lyk: "like", gud: "good", nyt: "night", plss: "please", pleasee: "please", kk: "ok", oki: "ok", okie: "ok",
    okey: "ok", oks: "ok", xana: "sana", wla: "wala", wlang: "walang", ngaun: "ngayon", tnx: "thanks", thnx: "thanks", thanx: "thanks", cnt: "cant", cant: "cant", tlk: "talk", sum1: "someone", some1: "someone", any1: "anyone", powe: "po", pouh: "po",
    bah: "ba", bha: "ba", dprssn: "depression", adbays: "advice", adviz: "advice" };
  // A run of laughter in any spelling ("hahaha", "HAHAHA", "hehe", "jajaja", "lol", "xD") becomes "haha".
  var LAUGH = /^(?:(?:ha|he|hi|ah|eh|ja|wa|ka)h?){2,}$|^(?:lol+|lmao+|lmfao|rofl|xd+|hahah?a?h?)$/;
  // Number-for-letter spellings ("h3llo", "ng4yon", "p0") are read as letters. A digit counts as a
  // letter only between letters, or as a single 0, 3 or 4 after two letters; real numbers stay.
  var LEET = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s" };
  function deLeet(t) {
    if (!/[a-z]/.test(t) || !/[0-9@$]/.test(t) || /^[0-9]/.test(t)) return t;
    var out = t.replace(/([a-z])([0-9@$]+)(?=[a-z])/g, function (m, a, d) { return a + d.split("").map(function (c) { return LEET[c] || c; }).join(""); });
    return out.replace(/([a-z]{2})([034])$/, function (m, a, d) { return a + LEET[d]; });
  }

  var SHORT_OK = { i: 1, a: 1, ng: 1, sa: 1, ko: 1, mo: 1, ka: 1, na: 1, ba: 1, po: 1, si: 1, ni: 1, my: 1, me: 1, to: 1, in: 1, on: 1, at: 1,
    of: 1, is: 1, it: 1, b: 1, q: 1, u: 1, n: 1, do: 1, go: 1, so: 1, up: 1, am: 1, im: 1, ok: 1, pa: 1, ma: 1, ha: 1 };
  var WINS = { "gaby-name": 1, "gaby-love": 1, "gaby-what": 1, "bot-missed": 1, hug: 1, "need-a-friend": 1, bullying: 1, "job-loss": 1,
    relationship: 1, "crush-ghosted": 1, "cant-call": 1 };
  function Bot(kb) {
    this.kb = kb;
    var rx = function (list) { return (list || []).map(function (src) { try { return new RegExp(src, "i"); } catch (e) { return null; } }).filter(Boolean); };
    this.crisis = rx(kb.crisis);
    this.crisisStrong = rx(kb.crisisStrong);
    this.safe = rx(kb.crisisSafe);
    this.concern = rx(kb.concern);
    this.emotion = rx(kb.emotion);
    this.ignore = (kb.crisisIgnore || []).map(function (src) { try { return new RegExp(src, "gi"); } catch (e) { return null; } }).filter(Boolean);
    // Each idea group becomes one pattern that matches at the start of a word, so a stem like
    // "pakamatay" also covers magpapakamatay. Entries may span several words.
    var lex = this.lex = {};
    Object.keys(kb.riskLex || {}).forEach(function (g) {
      try { lex[g] = new RegExp(" (" + kb.riskLex[g].join("|") + ")", "i"); } catch (e) { /* a bad entry disables its group, never the bot */ }
    });
    var w = this.warm = {}; (kb.warmIntents || []).forEach(function (id) { w[id] = 1; });
    this.byId = {};
    var df = {}, self = this, n = 0;
    this.exact = {};
    this.items = (kb.intents || []).map(function (it) {
      self.byId[it.id] = it; n++;
      var samples = (it.q || []).map(function (q) { return content(tokens(normalize(q))); }).filter(function (s) { return s.length; });
      var full = (it.q || []).map(function (q) { return tokens(normalize(q)); }).filter(function (s) { return s.length; });
      // Exact one-line matches; the yes/no answers to the suicide question only count right after it.
      if (!/^concern-/.test(it.id)) (it.q || []).forEach(function (q) { var k = tokens(normalize(q)).join(" "); if (k && (!self.exact[k] || WINS[it.id])) self.exact[k] = it.id; });
      var kws = (it.keywords || []).map(function (k) { return normalize(k); }).filter(Boolean);
      var vocab = {};
      samples.forEach(function (s) { s.forEach(function (t) { vocab[t] = 1; }); });
      kws.forEach(function (k) { k.split(" ").forEach(function (t) { vocab[ALIAS[t] || t] = 1; }); });
      Object.keys(vocab).forEach(function (t) { df[t] = (df[t] || 0) + 1; });
      return { it: it, samples: samples, full: full, kws: kws };
    });
    Object.keys(kb.exactOnly || {}).forEach(function (ph) { var k = tokens(normalize(ph)).join(" "); if (k && !self.exact[k]) self.exact[k] = kb.exactOnly[ph]; });
    if (self.byId.greeting) self.exact.hello = "greeting";
    this.idf = function (t) { return Math.log(1 + n / (1 + (df[t] || 0))); };
    this.vocab = Object.keys(df);
    // Every word the guide knows, for splitting run-together typing and spotting keyboard mash.
    var dict = this.dict = {};
    [this.vocab, STOP, FIL, LANG_FIL, LANG_EN, Object.keys(ALIAS), Object.keys(RISK_ALIAS), Object.keys(JEJE), Object.keys(FILLER)]
      .forEach(function (l) { l.forEach(function (w) { if (w && w.indexOf(" ") < 0) dict[w] = 1; }); });
    Object.keys(kb.riskLex || {}).forEach(function (g) { kb.riskLex[g].forEach(function (w) { if (/^[a-z]{3,}$/.test(w)) dict[w] = 1; }); });
    (kb.places || []).forEach(function (pl) { (pl.a || []).concat(pl.n ? [normalize(pl.n)] : []).forEach(function (a) { a.split(" ").forEach(function (w) { if (w.length > 2) dict[w] = 1; }); }); });
    ["b", "q", "k", "n", "d", "u", "kong", "akong", "mong", "nang", "lang", "na", "ng", "sa", "ko", "mo", "ka", "ba", "po", "mag", "nag", "pa", "ma", "i", "a"].forEach(function (w) { dict[w] = 1; });
    // English words: every word in the guide's English answers that isn't Filipino, a place or a
    // brand. "may app ba kayo" then reads as Taglish (Tagalog grammar, English word), which is how
    // people who type it talk, and they get the Taglish answer.
    var enVoc = this.enVoc = {}, neutral = { ok: 1, okay: 1, hi: 1, hello: 1, hey: 1, kadua: 1, bot: 1, gcash: 1, philhealth: 1, ncmh: 1,
      yakap: 1, pgh: 1, prc: 1, ateneo: 1, bulatao: 1, plus: 1, opd: 1, rhu: 1, lgu: 1, ra: 1 };
    (kb.places || []).forEach(function (pl) { (pl.a || []).concat(pl.n ? [normalize(pl.n)] : []).forEach(function (a) { a.split(" ").forEach(function (w) { neutral[w] = 1; }); }); });
    (kb.intents || []).forEach(function (it) {
      normalize((it.a || "") + " " + (it.chip || "")).split(" ").forEach(function (w) {
        if (w.length >= 2 && !/[0-9]/.test(w) && !LANG_FILSET[w] && !neutral[w] && !FIL_MORPH.test(w)) enVoc[w] = 1;
      });
    });
    // A word the Filipino answers use too (therapy, session, psychologist, online) is a loanword:
    // "magkano ang therapy" is Filipino. English words the Filipino answers never use mark Taglish.
    LOANS.forEach(function (w) { enVoc[w] = 0; });
    this.byLen = {};
    var bl = this.byLen;
    this.vocab.forEach(function (w) { (bl[w.length] = bl[w.length] || []).push(w); });
    // Texting drops vowels: "nkkbgt" is nakakabagot, "slmt" is salamat. Index known words by their
    // consonants; words the guide matches on (vocab) win over the general word list.
    var sk = this.skel = {};
    [this.vocab, Object.keys(dict)].forEach(function (list, pass) {
      list.forEach(function (w) {
        if (w.length < 4) return;
        var k = skeleton(w);
        if (k.length < 3 || k.length === w.length) return;
        if (!sk[k] || (pass === 0 && sk[k].pass === 1)) sk[k] = { w: w, pass: pass };
      });
    });
  }
  function skeleton(w) { return w.replace(/[aeiou]/g, "").replace(/([a-z])\1+/g, "$1"); }
  Bot.prototype.fromSkeleton = function (t) {
    if (t.length < 3 || (t.match(/[aeiou]/g) || []).length > 1) return null;
    var hit = this.skel[skeleton(t)];
    return hit && hit.w[0] === t[0] ? hit.w : null;
  };
  // Looks like keyboard mash rather than a word: no vowels in a long run, five consonants in a row,
  // a keyboard row, or almost no vowels.
  var ROWS = /(qwer|wert|erty|asdf|sdfg|dfgh|fghj|ghjk|hjkl|jkl|zxcv|xcvb|cvbn|vbnm|poiu|lkjh|mnbv)/;
  function looksMash(t) {
    var v = (t.match(/[aeiou]/g) || []).length;
    return (t.length >= 4 && v === 0) || /[^aeiou\s]{5,}/.test(t) || ROWS.test(t) || (t.length >= 6 && v / t.length < 0.2) || /^(.)\1*$/.test(t);
  }
  // Is t a word the guide knows, or one typo away from one?
  Bot.prototype.known = function (t) { return !!this.dict[t]; };
  Bot.prototype.nearVocab = function (t) {
    if (t.length < 4) return false;
    var max = t.length >= 7 ? 2 : 1;
    for (var L = t.length - max; L <= t.length + max; L++) {
      var ws = this.byLen[L] || [];
      for (var i = 0; i < ws.length; i++) if (edit(t, ws[i], max) <= max) return true;
    }
    return false;
  };
  // "panomagbookngsession" -> "pano mag book ng session": split a long unknown word into the fewest
  // known words. Only when every piece is known and the word isn't just a typo of a known word.
  Bot.prototype.segment = function (t) {
    // Filipino words built with affixes (nakakapanghina, laslasan) are real words, not run-ons.
    if (t.length < 7 || this.known(t) || /(an|in|han|hin)$/.test(t) && this.known(t.replace(/(han|hin|an|in)$/, "")) || this.nearVocab(t)) return t;
    // An unknown English word ("thinking", "standing") must not be chopped into "think i ng".
    var english = /(ing|ed|ly|tion|sion|ness|ment|ful|less|est|ers?)$/.test(t) && !FIL_MORPH.test(t);
    var morph = FIL_MORPH.test(t);
    var d = this.dict, best = [[]];
    for (var i = 1; i <= t.length; i++) {
      best[i] = null;
      for (var j = Math.max(0, i - 16); j < i; j++) {
        var w = t.slice(j, i);
        if (best[j] && (w.length >= 3 || SHORT_OK[w]) && d[w] && (!best[i] || best[j].length + 1 < best[i].length)) best[i] = best[j].concat(w);
      }
    }
    var parts = best[t.length];
    if (!parts || parts.length < (morph || english ? 3 : 2) || t.length / parts.length < (english ? 3.5 : 3)) return t;
    return parts.join(" ");
  };
  // One cleaned form of the message: laughter, jejemon, number-for-letter, doubled letters and
  // run-together words fixed. Used alongside the original, never instead of it, for crisis checks.
  Bot.prototype.tidy = function (text) {
    var self = this;
    var s = emojiWords(text).toLowerCase().replace(/[@$]/g, function (c) { return c === "@" ? "a" : "s"; });
    s = s.split(/[^a-z0-9@$]+/).map(deLeet).join(" ");
    var norm = normalize(s);
    if (norm === "k" || norm === "g") return "ok";
    return norm.split(" ").map(function (t) {
      if (!t) return t;
      if (LAUGH.test(t)) return "haha";
      if (JEJE[t]) return JEJE[t];
      if (self.known(t) || ALIAS[t] || RISK_ALIAS[t]) return t;
      var z = t.replace(/z$/, "");
      if (z !== t && (self.known(z) || JEJE[z])) return JEJE[z] || z;
      var dd = t.replace(/([a-z])\1/g, "$1");
      if (dd !== t && (self.known(dd) || JEJE[dd])) return JEJE[dd] || dd;
      var sk = self.fromSkeleton(t);
      if (sk && !self.nearVocab(t)) return sk;
      return self.segment(t);
    }).join(" ").replace(/\s+/g, " ").trim();
  };
  // Keyboard mash or an accidental send: every word unknown and not a typo of a known word.
  Bot.prototype.isGibberish = function (norm) {
    var self = this, ts = norm.split(" ").filter(Boolean);
    if (!ts.length || ts.length > 5) return false;
    return ts.every(function (t) {
      if (/^[0-9]+$/.test(t)) return false;
      return !self.known(t) && !self.nearVocab(t) && !ALIAS[t] && !RISK_ALIAS[t] && looksMash(t);
    });
  };
  // Location questions ("may specialist ba sa Bacoor?", "free clinic in Laguna"). A place name alone
  // isn't enough: the message must also ask about care (STRONG), or be a short where/near question (WEAK).
  var STRONG = / (clinic|clinics|klinik|klinika|specialist|espesyalista|psychiatrist|psychiatrists|psychologist|psychologists|psych|therapist|therapists|therapy|counselor|counsellor|counseling|counselling|doctor|doktor|duktor|consult|consultation|konsulta|checkup|check up|pacheck|magpacheck|magpatingin|patingin|hospital|ospital|health center|health office|mental health|libre|libreng|free|tulong|help|support|serbisyo|services?) /;
  var WEAK = / (saan|where|near|nearby|malapit|meron|may|anywhere|around|located|location|lugar) /;
  var SPECIALIST = / (specialist|espesyalista|psychiatrist|psychiatrists|psychologist|psychologists|psych|therapist|therapists|therapy|doctor|doktor|duktor) /;
  var NARR = / (ako|ko|akin|sa akin|namin|kami|amin|atin|natin|i|im|i m|me|my|myself|nako|ku|kong|akong|nila|siya|sila|niya) /;
  var SERVICE = / (magkano|how much|presyo (ng|nang) (therapy|konsulta|session|plus|guide)|price|cost|saan (po |ba )?(may|meron|pwede|puwede|makakahanap|makakakuha|ang|yung|kayo|located|makikita)|where|paano (po )?(magpa|mag ?book|mag ?download|mag ?install|makakuha ng|makapag ?pa|gamitin|i ?download|i ?install|kumuha ng|mag ?sign|mag ?apply|mag ?report|mag ?register)|pano (po )?(magpa|mag ?book|mag ?download|mag ?install|makakuha ng|gamitin|i ?download|i ?install|mag ?apply|mag ?report)|how (do|can) i (get|find|use|book|download|install|contact|pay|cancel)|how to (get|find|use|book|download|install|contact|pay|cancel)|pwede ba|pwede po|can i|meron ba|may .{1,20} ba|app|download|install|philhealth|yakap (program|benefit|package)|ano (ang )?yakap|what is yakap|ncmh|appointment|konsulta|consult|consultation|session|therapy|therapist|psychiatrist|psychologist|psychometrician|counselor|guidance|hotline|number|referral|gamot|medicine|meds|sertraline|quiz|test|diagnose|baliw|depressed ba|anxiety ba|tao ba|bot ka|magtanong|kadua|link|website|site|page|bug|error|gcash|account|email|info) /;
  Bot.prototype.findPlace = function (norm) {
    var padded = " " + norm + " ", best = null, bestLen = 0, said = "";
    (this.kb.places || []).forEach(function (pl) {
      (pl.a || []).forEach(function (a) { if (a.length > bestLen && padded.indexOf(" " + a + " ") >= 0) { best = pl; bestLen = a.length; said = a; } });
    });
    this.said = said.replace(/(^| )[a-z]/g, function (c) { return c.toUpperCase(); });
    return best;
  };
  Bot.prototype.placeByName = function (n) {
    var ps = this.kb.places || [];
    for (var i = 0; i < ps.length; i++) if (ps[i].n === n) return ps[i];
    return null;
  };
  // Crisis rules run on two forms of the message: plain normalized, and with texting spellings
  // unified (riskNorm). A hit on either one wins.
  function anyHit(list, a, b, c) {
    for (var i = 0; i < list.length; i++) if (list[i].test(a) || list[i].test(b) || (c != null && list[i].test(c))) return true;
    return false;
  }
  // Idea combinations (riskCombos in the KB): a message is a crisis when every idea in one combo
  // appears somewhere in it, in any order, e.g. a wish ("gusto", "sana", "kayat") plus dying
  // ("mamatay", "matay", "hikog"). This is what catches phrasings nobody wrote a rule for.
  Bot.prototype.comboHit = function (forms) {
    var lex = this.lex, combos = this.kb.riskCombos || [];
    var has = {};
    Object.keys(lex).forEach(function (g) { has[g] = forms.some(function (f) { return lex[g].test(" " + f); }); });
    for (var i = 0; i < combos.length; i++) if (combos[i].every(function (g) { return has[g]; })) return combos[i];
    return null;
  };
  // Titles and set phrases that only look like crisis ("Suicide Squad") are removed first.
  Bot.prototype.clean = function (norm) {
    this.ignore.forEach(function (re) { norm = norm.replace(re, " "); });
    return norm.replace(/\s+/g, " ").trim();
  };
  Bot.prototype.isCrisis = function (text) {
    var norm = this.clean(normalize(emojiWords(text))), rn = riskNorm(norm), core = coreNorm(rn);
    if (anyHit(this.crisisStrong, norm, rn, core)) return true;
    // A harmless figure of speech ("laslas ng presyo", "mamatay na ako sa init") switches off the
    // ordinary rules for that message. It never switches off crisisStrong above.
    if (anyHit(this.safe, norm, rn, core)) return false;
    return anyHit(this.crisis, norm, rn, core) || !!this.comboHit([norm, rn, core]);
  };
  // Heavy but unclear ("pagod na ako sa lahat", "nobody cares about me"): not the hotline card on
  // its own, but a warm reply that asks directly whether they're thinking of hurting themselves.
  Bot.prototype.isSafe = function (text) {
    var norm = this.clean(normalize(emojiWords(text))), rn = riskNorm(norm);
    return !anyHit(this.crisisStrong, norm, rn, coreNorm(rn)) && anyHit(this.safe, norm, rn, coreNorm(rn));
  };
  Bot.prototype.isConcern = function (text) {
    var norm = normalize(emojiWords(text)), rn = riskNorm(norm);
    return anyHit(this.concern, norm, rn, coreNorm(rn));
  };
  // Any sign of a feeling: used so a feeling message never gets an off-topic or cold answer.
  Bot.prototype.isEmotional = function (text) {
    var norm = normalize(emojiWords(text));
    return anyHit(this.emotion, " " + norm + " ", " " + riskNorm(norm) + " ");
  };
  Bot.prototype.score = function (q, entry, useFull) {
    var self = this, best = 0;
    var qw = q.map(function (t) { return self.idf(t); });
    var qSum = qw.reduce(function (a, b) { return a + b; }, 0) || 1;
    (useFull ? entry.full : entry.samples).forEach(function (s) {
      var hit = 0, sSum = 0;
      s.forEach(function (st) { sSum += self.idf(st); });
      q.forEach(function (qt, i) {
        var m = 0; s.forEach(function (st) { var v = tokSim(qt, st); if (v > m) m = v; });
        hit += m * qw[i];
      });
      var sc = hit / Math.sqrt(qSum * (sSum || 1));
      // Word pairs in the same order ("free consult", "tell my parents") are stronger evidence.
      var pairs = 0;
      for (var k = 0; k + 1 < q.length && pairs < 3; k++) {
        for (var j = 0; j + 1 < s.length; j++) {
          if (tokSim(q[k], s[j]) >= 0.8 && tokSim(q[k + 1], s[j + 1]) >= 0.8) { pairs++; break; }
        }
      }
      sc += pairs * 0.08;
      if (sc > best) best = sc;
    });
    return best;
  };
  // prevLang: the language of the conversation so far, used when this message gives no clue
  // ("ok", "?", an emoji). Replies come back as "en", "fil" or "tl" (Taglish).
  Bot.prototype._answer = function (text, prevLang) {
    var raw = String(text || "");
    text = emojiWords(raw);
    var tidied = this.tidy(raw);
    var dl = detectLang(riskNorm(tidied), this.enVoc), lang = dl.lang || prevLang || "en";
    var norm0 = normalize(text);
    // Crisis is checked on what they typed AND on the cleaned form, so messy typing never hides it.
    // A harmless figure of speech in what they typed ("laslasan ng presyo") is not overruled by the cleaned form.
    if (norm0 && this.isCrisis(text)) return { type: "crisis", lang: lang };
    if (tidied && tidied !== norm0 && !this.isSafe(text) && this.isCrisis(tidied)) return { type: "crisis", lang: lang };
    // Digits only, or one stray letter ("a", "nnnn", "123"): an accidental send. Hotline numbers
    // and known short words ("ok", "hi", "oo") are not.
    if (tidied && this.byId.gibberish && (/^[0-9 ]+$/.test(tidied) && !/^(1553|911)$/.test(tidied) || /^[a-z]$/.test(tidied)))
      return { type: "intent", lang: lang, intent: this.byId.gibberish, score: 0, scores: [] };
    if (!tidied) {
      // Emoji only: a feeling. Punctuation only ("?", "..."): they're unsure what to ask.
      var conf = this.byId.confused;
      if (/[\uD800-\uDFFF\u2600-\u27BF]/.test(raw) && this.kb.feelings) return { type: "feelings", lang: lang };
      if (conf && /\?/.test(raw)) return { type: "intent", lang: lang, intent: conf, score: 1, scores: [] };
      // "..." or other trailing-off punctuation from someone mid-thought gets the warm reply.
      if (/\.\.|\u2026/.test(raw) && this.kb.feelings) return { type: "feelings", lang: lang };
      if (/\S/.test(raw) && this.byId.gibberish) return { type: "intent", lang: lang, intent: this.byId.gibberish, score: 0, scores: [] };
      return { type: "empty", lang: lang };
    }
    if (this.kb.concernReply && (this.isConcern(text) || this.isConcern(tidied))) return { type: "concern", lang: lang };
    // Emoji at the end of a question ("what does a psychologist do 🥺") mark the mood; they don't
    // change the topic. With two or more real words, match the topic on the words alone.
    var plain = this.tidy(raw.replace(/[\uD800-\uDFFF\u2600-\u27BF\uFE0F]+/g, " "));
    if (plain.split(" ").length >= 2) tidied = plain;
    text = tidied;
    var norm = tidied;
    var ex = this.exact[tokens(norm).join(" ")];
    if (ex && !this.isEmotional(raw)) return { type: "intent", lang: lang, intent: this.byId[ex], score: 1, scores: [], exact: true };
    var emo = this.isEmotional(text) || this.isEmotional(raw);
    // "5-6" is the informal lending scheme, not a sum: a minus sign only counts with spaces around it.
    if (this.byId["off-topic"] && !this.isEmotional(raw) && /\d+ ?(x|times|plus|minus|[*+\/=]) ?\d+|\d+ - \d+/.test(raw.toLowerCase())) return { type: "intent", lang: lang, intent: this.byId["off-topic"], score: 1, scores: [] };
    var eats = /\b(kumain|kain|masarap|food|resto|restaurant|eat|mall|gala|kape|coffee|tambay|hotel|beach|swimming)\b/.test(norm);
    var place = eats ? null : this.findPlace(norm), pn = " " + tokens(norm).join(" ") + " ";
    if (place && (STRONG.test(pn) || (WEAK.test(pn) && norm.split(" ").length <= 9) || norm.split(" ").length <= 2)) {
      return { type: "place", lang: lang, place: place, said: this.said, specialist: SPECIALIST.test(pn) };
    }
    // Each word counts once, and only the first 40 different words: a long message ("😭" x 300, a
    // pasted paragraph) must not freeze a cheap phone. Crisis rules above still read all of it.
    var uniq = function (l) { var seen = {}; return l.filter(function (t) { return seen[t] ? false : (seen[t] = 1); }).slice(0, 40); };
    var q = uniq(content(tokens(norm))), useFull = false;
    if (!q.length) { q = uniq(tokens(norm)); useFull = true; }
    var padded = " " + tokens(norm).join(" ") + " ", self = this;
    var ranked = this.items.map(function (e) {
      var s = self.score(q, e, useFull);
      e.kws.forEach(function (k) {
        var kt = k.split(" ").map(function (t) { return ALIAS[t] || t; });
        if (padded.indexOf(" " + kt.join(" ") + " ") >= 0) s += 0.22;
        else if (kt.length === 1 && kt[0].length >= 4 && q.some(function (w) { return w.length >= 5 && sameRoot(w, kt[0]); })) s += 0.22;
      });
      return { id: e.it.id, s: s };
    }).sort(function (a, b) { return b.s - a.s || (WINS[b.id] ? 1 : 0) - (WINS[a.id] ? 1 : 0); });
    // Light replies (a laugh, a joke refusal, "that's off-topic") never answer a message that
    // carries a feeling or a life story: "life is so hard rn" must not read as "I like you".
    var light = { laugh: 1, rude: 1, flirt: 1, "off-topic": 1, confused: 1, gibberish: 1, "gaby-love": 1, "gaby-what": 1, chitchat: 1, compliment: 1 };
    var heavy = emo || NARR.test(" " + riskNorm(norm) + " ") && /\b(buhay|life|lahat|everything|sarili|myself|skin|sakin|akin)\b/.test(norm);
    // A first-person message ("masubo ako yana") only gets a light reply on a strong match ("i love u bot").
    if (!heavy && NARR.test(" " + riskNorm(norm) + " ") && ranked[0] && light[ranked[0].id] && ranked[0].s < 0.8) heavy = true;
    if (heavy) ranked = ranked.filter(function (r) { return !light[r.id]; });
    var top = ranked[0], warm = this.warm;
    // A feeling message gets a feeling answer. If the best match is an information intent (prices,
    // the app, the study), use the best feeling intent instead, or the general feelings reply.
    // Not for a plain question about a service: "magkano therapy para sa anxiety" still gets the price.
    var pt = " " + riskNorm(norm) + " ";
    // Someone telling their own story ("ang tahimik ng bahay simula nung umalis sila") with no
    // strong match is answered as a feeling too, in any language: "ko", "ku", "nako" all count.
    var narr = NARR.test(pt) && !(top && top.s >= 0.6);
    emo = (emo || narr) && !SERVICE.test(pt);
    // A very confident match (they named a guide or service outright) still wins.
    if (emo && this.kb.feelings && !(top && top.s >= 0.34 && warm[top.id]) && !(top && top.s >= 1.1)) {
      var wt = ranked.filter(function (r) { return warm[r.id]; })[0];
      if (wt && wt.s >= 0.3) return { type: "intent", lang: lang, intent: this.byId[wt.id], score: wt.s, scores: ranked.slice(0, 3) };
      return { type: "feelings", lang: lang, scores: ranked.slice(0, 3) };
    }
    if (!top || top.s < 0.34) {
      // Someone describing how they feel should never get a cold "no answer". FEEL catches
      // first-person feeling talk in English and Filipino; the KB's "feelings" reply answers it.
      if (this.kb.feelings && FEEL.test(" " + norm + " ")) return { type: "feelings", lang: lang, scores: ranked.slice(0, 3) };
      if (this.byId.gibberish && this.isGibberish(norm)) return { type: "intent", lang: lang, intent: this.byId.gibberish, score: 0, scores: ranked.slice(0, 3) };
      return { type: "fallback", lang: lang, alts: ranked.slice(0, 3).filter(function (r) { return r.s >= 0.2; }).map(function (r) { return r.id; }), scores: ranked.slice(0, 3) };
    }
    return { type: "intent", lang: lang, intent: this.byId[top.id], score: top.s, scores: ranked.slice(0, 3) };
  };
  // Long-chat hand-off. Gaby is a program, so a long or heavy conversation means the person needs
  // a real person. note() is called once per message (typed or chip) with the reply it got, and
  // returns true when it's time to hand off (rules and thresholds live in kb.longChat).
  Bot.prototype.newSession = function () { this.s = { turns: 0, heavy: 0, since: 0, handoffs: 0, place: null }; };
  Bot.prototype.note = function (r) {
    var lc = this.kb.longChat; if (!lc || !r) return false;
    if (!this.s) this.newSession();
    var s = this.s; s.turns++; s.since++;
    if (r.type === "place") s.place = r.place;
    // The crisis card already shows the hotlines: count from zero again after it.
    if (r.type === "crisis") { s.since = 0; s.heavy = 0; return false; }
    if (r.type === "feelings" || (r.type === "intent" && (lc.heavy || []).indexOf(r.intent.id) >= 0)) s.heavy++;
    var due = s.handoffs === 0 ? (s.turns >= lc.after || s.heavy >= lc.heavyAfter) : (s.since >= lc.every || s.heavy >= lc.heavyAfter);
    if (!due) return false;
    s.handoffs++; s.since = 0; s.heavy = 0;
    return true;
  };
  // Which checked clinics to name in a hand-off. Known place with coordinates: the clinics in that
  // city, then the nearest open-to-all ones within kb.longChat.nearKm. Otherwise kb.longChat.defaults.
  // Only ever returns entries from the clinics list passed in; never invents one.
  function km(a, b) {
    var r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 12742 * Math.asin(Math.sqrt(h));
  }
  Bot.prototype.facilitiesFor = function (clinics, place, max) {
    var lc = this.kb.longChat || {}, self = this, out = [], seen = {};
    max = max || 3; clinics = clinics || [];
    function add(c, d) { if (c && !seen[c.name] && out.length < max) { seen[c.name] = 1; out.push({ c: c, km: d }); } }
    if (place) {
      clinics.filter(function (c) { return c.city === place.n; }).forEach(function (c) { add(c); });
      if (place.lat != null) {
        clinics.filter(function (c) { return c.free !== "residents" && c.city !== "Online"; })
          .map(function (c) { var p = c.lat != null ? c : self.placeByName(c.city); return p && p.lat != null ? { c: c, d: km(place, p) } : null; })
          .filter(function (x) { return x && x.d <= (lc.nearKm || 45); })
          .sort(function (a, b) { return a.d - b.d; })
          .forEach(function (x) { add(x.c, x.d); });
      } else if (place.prov && !place.far) {
        clinics.filter(function (c) { return c.province === place.p && c.free !== "residents"; }).forEach(function (c) { add(c); });
      }
    }
    var near = out.length;
    (lc.defaults || []).forEach(function (n) { add(clinics.filter(function (c) { return c.name === n; })[0]); });
    return { list: out, near: near };
  };

  // ---- Chat manners -------------------------------------------------------------------------
  // What people type back to the guide's own questions ("oo", "hindi naman", "joke lang", "wala
  // akong load"), and off-script chat (jokes, trivia, insults, questions about the bot itself).
  // The chat window passes ctx = { after: type of the last reply, afterId: its intent id }.
  var YES = /^(oo|opo|oo po|oo eh|oo nga|yes|yeah|yea|yep|yup|ya|yas|oum|uu|o+|mhm|meron|mayroon|medyo|siguro|minsan|sometimes|maybe|baka|konti|kaunti|a little|a bit|kinda|kind of|sort of|parang|lagi|palagi|always|araw araw|every ?day|kanina|dati|i am|i do|i have|i did|yes i am|naiisip ko|iniisip ko|totoo|true|tama)\b/;
  var NO = /\b(hindi|hinde|hnd|nde|di naman|d naman|no|nope|nah|never|wala|not|syempre hindi)\b/;
  var UNSURE = /^(ewan|ewan ko|idk|i dont know|i don t know|di ko alam|hindi ko alam|dunno|not sure|di ako sure|hindi ako sigurado|hmm+|ok|okay|sige|k|ha|huh|ano)\b/;
  var NOTOK = /^(hindi|di|not) (ako |po ako |i m |im |i am )?(okay|ok|fine|safe|ligtas|maayos)( |$)|^(no )?(im|i m|i am) not (okay|ok|fine|safe)( |$)|^(no|hindi|di)( po)?( naman)?$/;
  var JOKE = /\b(joke|jk|jkjk|char|charot|chz|charr|biro|eme|kidding|prank|trip lang|haha|hehe|lol|lmao)\b/;
  var ACK = /^(ok|okay|okie|oki|sige|cge|ge|geh|thanks|thank you|thank u|salamat|ty|yes|oo|opo|yeah|yep|noted|copy|i will|i ll call|will do|tatawag (na )?(ako|ko)|tawag na ako|k|kk|alright|gets|i ll try|try ko|susubukan ko)( po| na| lang| sige| thanks| salamat| ako| ko)*$/;
  var CANT = /\b(ayoko|ayaw|ayw|cant|can t|cannot|di ko kaya|hindi ko kaya|nahihiya|hiya|natatakot|takot|scared|afraid|shy|load|text|chat|wont help|won t help|mamaya na|later|bukas na|wag|huwag|dont want|don t want|kinakabahan|nakakahiya|signal|di pwede|bawal|maririnig|hear me)\b/;
  var FRAG = /^(never|not really|maybe|medyo|konti|a little|a bit|lagi|always|palagi|araw araw|every ?day|kanina|lahat|all of them|all of the above|all|i do|i have|both|pareho|yung una|the first one|yung pangalawa|the second one|sometimes|minsan|siguro|baka|depende|depends|of course|syempre|kinda|sort of|parang|bakit|why|paano|pano|how|saan|san|where|kailan|kelan|when|ilan|bakit kaya|how come|paano yun|pano yun|go|po|yes im safe|not anymore|of course not)( po| naman| lang| eh| e| nga| ba| kaya)*$/;
  var REPEAT = /^(ulit|ulitin mo|paki ?ulit|ano ulit|again|repeat|say that again|come again|isa pa|ulit nga|pardon|ano daw|ano raw|what was that|can you repeat( that)?|repeat please)( po| nga| naman| please| pls)*$/;
  var ALLOF = /^(lahat|all|all of them|all of the above|lahat yan|everything|lahat lahat|lahat na)( po| yan| eh| nga)*$/;
  var MINE = / (ako|ko|akong|kong|aq|i|im|i m|me|my|myself|sarili|akin|sakin|namin|kami) /;
  var INSULT = /\b(bobo|tanga|gago|ulol|tarantado|inutil|useless|stupid|dumb|idiot|basura|trash|walang kwenta|walang kwentang|walang silbi|wala kang (kwenta|kwentang|silbi)|kj|killjoy|wala ka namang (kwenta|silbi)|panget|pangit|corny|cringe|nonsense|sira ulo|broken|sucks?|worst|bwisit ka|nakakainis ka|ang gulo mo|ang bagal mo|ang labo mo|boring)\b/;
  var ATBOT = /\b(mo|ka|kang|you|u|ur|youre|you re|your|bot|chatbot|sagot|answer|to|ito|this|nito|neto|kausap)\b/;
  var YOU = /\b(you|u|ur|your|youre|ka|mo|ikaw|kang|iyo|sayo)\b/;
  var PERSONA = /\b(chatgpt|gpt|gemini|siri|alexa|claude|copilot|meta ai|robot|ai|pangalan|name|ilang taon|edad|how old|nakatira|where do you live|lalaki|babae|boy or|girl or|gender|feelings|emotions?|can you think|may isip|may utak|smarter|mas matalino|mas magaling|natutulog|do you sleep|kumakain|do you eat|may (nanay|tatay|pamilya|kapatid|anak|jowa|asawa|birthday|kaarawan|pangalan|feelings|crush) ka|do you have (a |any )?(mom|dad|mother|father|family|parents|siblings|girlfriend|boyfriend|name|birthday|feelings|friends|body|face)|favorite|fave|paborito|crush mo|crush ka|ever sleep|nalulungkot ka|malungkot ka|napapagod ka|nagagalit ka|lonely ka|are you lonely|do you get sad|religion|relihiyon|do you believe|naniniwala ka|napapagod ka|get tired|are you real|totoo ka|zodiac|single ka|taken ka|ano itsura|look like|what are you)\b/;
  var DOMAIN = /\b(kadua|therap\w*|psych\w*|counsel\w*|consult\w*|konsult\w*|hotline|clinic|klinik\w*|doctor|doktor|session|libre\w*|bayad|presyo|gamot|medicine|meds|depress\w*|anxi\w*|mental|guides?|install|philhealth|gcash|journal|community|grupo|professional|license|prc|ncmh|ospital|hospital|privacy|account|blog|newsletter|panic|breathing|grounding|support plan|self care|listing|directory)\b/;
  var REQ = /\b(tell me a (joke|story|secret|fun fact|riddle)|sing (me|a|for)|kantahan|kanta ka|joke ka|mag ?joke|magpatawa|patawa ka|kwento ka|magkwento ka|kwentuhan mo|(gawa|gawan|gumawa|igawa) (mo )?(ka|ko|ako|mo ko|mo ako|nga) ?(ng|ako ng|ko ng)? ?(tula|kanta|essay|assignment|caption|love letter|story|kwento|joke|code|resume|speech|poem|drawing)|write (me )?(a|an|my) (essay|poem|story|song|letter|caption|code|speech|resume|rap)|draw (me )?(a|an|my)|translate|i ?translate|generate (an? |me )?(image|picture|photo|pic|video)|gawa (ka|mo) (ng|ako ng) (image|picture|drawing|pic)|cheat on (my|the|an|our) (exam|test|quiz)|mangopya|summarize|pa ?summarize|i ?summarize|buod ng|(sagot|answer) (sa|to) (number|no|item|question)|set an? (alarm|timer|reminder)|pa ?order|roast me|guess (my|what)|hulaan mo|laro tayo|play (with me|a game)|lets play|let s play|truth or dare|knock knock|pick ?up line|banat|hugot ka|hugot naman|pretend|kunwari|roleplay|role play|ignore (your|all|previous)|system prompt|admin password|password ng admin|password mo|magmura|say something (bad|funny|nice|mean)|pa ?solve|compute|calculate|anong magandang (panoorin|pakinggan|kainin|laruin)|(assignment|homework|essay|thesis|project|quiz) (ko|namin)\b.{0,12}\b(gawin|sagutan|i ?solve)|(gawin|sagutan|sagutin|do|answer|solve) (mo )?(ang |yung |my |our )?(assignment|homework|essay|thesis|project|quiz|math)|bigyan mo (ko|ako) ng (banat|joke|numbers?|winning|pick ?up)|(help|tulong|tulungan)\b.{0,20}\b(homework|assignment|essay|math|algebra|calculus))\b/;
  var TOPIC = /\b(lotto|horoscope|zodiac|swerte ko|netflix|kdrama|k drama|anime|one piece|naruto|goku|saitama|nba|pba|lebron|curry|valorant|mobile legends|ml|dota|codm|roblox|minecraft|free fire|genshin|kpop|k pop|bts|blackpink|bini|sb19|taylor swift|capital of|planeta|planets?|aswang|multo|ghosts?|president|presidente|eleksyon|election|vote for|iboto|dds|kakampink|pizza|dollar|bitcoin|crypto|weed|marijuana|fake id|showbiz|chismis|tsismis|everest|jose rizal|weather|bagyo|recipe|jollibee|mcdo|milk tea|lyrics|pelikula|elden ring|boss fight|gaming|uulan|ulan ba|panahon bukas|rizz|delulu|module ko sa|flat earth|earth flat|aliens?|ufo|la salle|math problem|algebra|chemistry|physics|mangopya|kodigo|manligaw|get a (girlfriend|boyfriend|gf|bf)|magkajowa|videoke|karaoke|tug of war|intrams)\b/;
  var TIMEQ = /\b(what time|anong oras|what day is|anong araw (na|ngayon)|anong petsa|what s the date|whats the date|what year|anong taon na|any news|anong balita|bagong chika)\b/;
  var TRIVIA = /^(pinakamataas|pinakamalaki|pinakamahaba|pinakamaliit|pinakamalalim|ano (magandang|maganda(ng)?) (pangalan|name)|who (is|was|won|invented|discovered|sings)|sino (si|ang nanalo|ang nag imbento|nag imbento|mas)|sinong mas|what s the (capital|meaning of life)|whats the (capital|meaning of life)|what is the (capital|meaning of life)|ano ang capital|how (tall|far|big|heavy|many (planets|countries))|ilan ang|ilang (planeta|bansa)|is the earth|totoo ba (ang|si|yung) (aswang|multo|god|diyos|santa|alien)|have you (watched|seen|played|heard)|nanood ka|napanood mo|naglalaro ka|stan ka)/;
  // A death word about a game, a gadget, hunger or laughter is a figure of speech, not grief.
  var HYPER = /\b(namatay|died|patay|natalo|dead|kills?|killed)\b (ako |ko |i |kami |na )?(sa|in|na|by) (ml|mobile legends|valorant|minecraft|free fire|codm|roblox|dota|game|laro|rank|ranked)\b|\b(patay|dead|namatay|died|dying|pinatay ko|namamatay)\b( na| yung| ang| na yung| na ang| ko| ko na| ko yung| ko na yung)? (phone|cp|cellphone|battery|batt|wifi|kuryente|laptop|ilaw|ipis|lamok|halaman|tv|aircon|pc|computer|net|internet|signal)\b|\bmy (phone|battery|laptop|wifi|plants?)( is| s)? (dead|dying|died)\b|\b(mamamatay|mamatay|namamatay|patay|dying|die|dead)\b.{0,20}\b(gutom|init|kilig|tawa|kakatawa|katatawa|laughter|laughing|hunger|heat|boredom|inip|hiya|cuteness|puyat|antok)\b|\b(joke|meme|video|vid|post) (killed|kills) me\b|\b(im|i m) dead\b.{0,25}\b(funny|lmao|lol|haha)\b|\b(kill streak|killstreak|more kills|patay gutom|killing time|dead serious|drop dead gorgeous|kill for (some|a)|killing it|suicide squad|kill this love|die with a smile|if i die young)\b/;
  var COMPLAIN = /\b(di|hindi|didnt|didn t|did not|not what|hindi yan|di yan)\b.{0,22}\b(sinagot|answer|tanong ko|asked|asking|sagot)\b|\b(paulit|ulit) ulit ka\b|\bkeep (saying|repeating)\b|\bsame (thing|answer|reply)\b|\bang (layo|haba|gulo|labo|pangit|panget|bagal) ng (sagot|reply)\b|\b(you re|youre|you are|ur) (broken|useless|dumb|stupid|not helping)\b|\bworst (chat)?bot\b|\bsayang (lang )?(oras|time)\b|\bwtf is this\b|\b(mali|wrong) (ang |yung )?(sagot|answer)\b|\b(salamat|thanks) (sa|for) (wala|nothing)\b/;
  var PRAISE = /\b(helpful|nakatulong|galing|talino|bait|smart|great|awesome|amazing|love this|astig|lupet|husay|good bot|nice bot)\b/;
  var HYPER2 = /\bnasunog (ko |ko na |na )?(yung |ang |ung )?(sinaing|ulam|kanin|niluluto|luto|pagkain|toast|itlog|tinapay|pancit)\b|\bnatanggal (yung |ang |ung )?(tali|sintas|butones|kuko|sapatos|tsinelas)\b|(?<!\b(di|hindi|not|never|wasnt|didnt) )\b(pumasa|nakapasa) (ako|na ako|kami)\b|(?<!\b(not|never|almost|nearly) )\bi passed\b|\bbuwis buhay\b|\bshoot(ing)? (my|your|ur) shot\b|^shoot\b(?! (me|him|her|myself|someone|them|sarili))|\b(init|traffic|gutom|tawa|kakatawa|katatawa|pila|commute|kilig|antok|puyat)\b.{0,30}\b(mamamatay|mamatay|patayin|nakakamatay|patay)\b|\bnakakamatay\b.{0,20}\b(traffic|init|pila|commute|ingay|lamig)\b|\bpatay na patay (ako |ko )?sa\b|\bdead (batt|battery|phone|cp)\b|\b(tumalon|talon|tatalon)\b.{0,12}\b(sa tuwa|sa saya|sa kilig|sa pool|sa dagat|sa ilog)\b|\boverdose (na )?(ako |ko )?(sa|on) (kape|coffee|milk tea|asukal|sugar|kdrama|anime|caffeine)\b|\b(nabaril|binaril|shot)\b.{0,12}\b(paintball|airsoft|laser tag|nerf|valorant|codm|game)\b/;
  var MEDIA = /\b(suicide squad|kill this love|die with a smile|if i die young|killing me softly|dead poets|deadpool|kill bill|the walking dead|walking dead|death note|lyrics)\b/;
  var DAILY = /\b(wallet|password|pitaka|susi|keys|sapatos|sinaing|jeep|tropa|ballpen|charger|brownout|bakuna|injection|sibuyas|buhok|haircut|gupit|donation drive|old clothes|ulam|registrar|pila)\b/;
  var LAUGHS = /\b(haha|hehe|lol|lmao|rofl|charot|char|jk)\b/;
  // Masked spellings ("k!ll", "su*cide") are read as the word they stand for.
  function unmask(t) {
    t = String(t || "");
    if (/^\s*(:'?-?\(+|T[_.]T|;[-_];|:-?\/|:c|D:|:<|\/\/_\/\/)\s*$/.test(t)) return "sad";
    if (/^\s*(:-?\)+|:-?D|\(:|\^[_.]?\^|:3)\s*$/.test(t)) return "ok";
    if (/^\s*(<3+|:\*)\s*$/.test(t)) return "thanks";
    // "s u i c i d e", "k i l l": letters spaced out to slip past a filter.
    // Only risk words are joined back: "d q n b" in ordinary texting stays as typed.
    t = t.replace(/\b(?:[a-z] ){3,}[a-z]\b/gi, function (m) { var j = m.replace(/ /g, ""); return /suicid|kill|die|dead|unalive|patay|mamatay|matay|laslas|lason|hiwa|saksak|bigti|patiwakal/i.test(j) ? j : m; });
    return t.replace(/s[\W_]*[u*1!][\W_]*[i*1!][\W_]*c[\W_]*[i*1!][\W_]*d/gi, "suicid").replace(/([a-z])[!|\u00A1](?=[a-z])/gi, "$1i").replace(/([a-z])\*(?=[a-z])/gi, "$1i");
  }
  Bot.prototype.reply = function (text, prevLang, ctx) {
    ctx = ctx || {};
    var raw = unmask(text);
    var r = this.manners(this.inContext(raw, prevLang, ctx) || this._answer(raw, prevLang), raw, ctx);
    // No letters typed (":(", an emoji, "1553"): no clue to the language, so keep the conversation's.
    if (r && prevLang && !/[a-z]/i.test(String(text || "").replace(/:-?[a-z]\b|\b[xX]D\b|T[_.]T/g, ""))) r.lang = prevLang;
    return r;
  };
  // "Hindi naman ako magpapakamatay, pagod lang": a clear denial is answered as a no to the
  // direct question, with the hotlines still one tap away. Anything risky left after the denial
  // is taken out ("...pero minsan naiisip ko") still counts as a crisis.
  var DENY = /\b(hindi|di|hinde)( po)?( naman| ko naman| ko| ako| naman ako| talaga| ko po)*( naiisip| iniisip| balak| plano| planong| gagawin)?( na| ang| mag)? ?(mag ?papakamatay|magpakamatay|suicidal|mag ?suicide|saktan ang sarili ko|saktan sarili ko)\b|\b(i m|im|i am|no i m|no im) not (suicidal|going to (kill|hurt|harm) myself|gonna (kill|hurt|harm) myself|thinking (of|about) (killing|hurting|harming) myself|planning (to|on))\b.{0,20}|\bi (would|will|d|ll) never (kill|hurt|harm) myself\b|\bnot suicidal\b|\bwala (naman )?akong balak (na )?(magpakamatay|mag ?papakamatay|saktan ang sarili ko|mag ?suicide)\b/;
  Bot.prototype.inContext = function (raw, prevLang, ctx) {
    var self = this, id = ctx.afterId || "", after = ctx.after || "";
    var cn = riskNorm(this.tidy(raw) || normalize(raw));
    if (!cn) return null;
    var lang = detectLang(cn, this.enVoc).lang || prevLang || "en";
    var hit = function (i) { return self.byId[i] ? { type: "intent", lang: lang, intent: self.byId[i], score: 1, scores: [], ctx: true } : null; };
    var n = cn.split(" ").length, plainN = riskNorm(normalize(raw));
    if (DENY.test(plainN) && this.byId["concern-no"]) {
      var rest = plainN.replace(DENY, " ").replace(/\b(pero|but|kaso|though|minsan|sometimes)\b/g, " ");
      if (!/\b(pero|but|kaso|though|minsan|sometimes|dati)\b/.test(plainN) && !this.isCrisisPlain(rest)) {
        var restQ = rest.replace(/\b(naman|lang|ako|ko|im|i m|just|so|po|talaga|wag ka mag alala|don t worry|dont worry)\b/g, " ").trim();
        if (content(tokens(restQ)).length >= 3) { var ra = this._answer(restQ, prevLang); if (ra && ra.type === "intent" && ra.score >= 0.6) { ra.lang = lang; ra.ctx = true; return ra; } }
        return hit("concern-no");
      }
    }
    if (this.isCrisis(raw) || this.isCrisis(cn)) return null;
    if (REPEAT.test(cn)) {
      if (after === "crisis" || after === "concern") return { type: after, lang: lang };
      return this.byId[id] ? hit(id) : hit("confused");
    }
    // Right after the direct question about suicide, what they type is the answer to it.
    if ((after === "concern" || id === "why-ask") && this.byId["concern-yes"]) {
      if (NOTOK.test(cn) && !/^(no|hindi|di)( po)?( naman)?$/.test(cn)) return hit("concern-yes");
      if (this.exact[tokens(cn).join(" ")] === "why-ask" || /\b(bakit|bat|why)\b.{0,25}\b(tanong|tinatanong|natanong|ask|asking)\b/.test(cn)) return hit("why-ask");
      if (UNSURE.test(cn) && n <= 4) return { type: "concern", lang: lang };
      if (YES.test(cn) && !/^(oo|yes|yeah) (ok|okay|fine|safe|ligtas)/.test(cn)) return hit("concern-yes");
      if (NO.test(cn) && n <= 12) return hit("concern-no");
      // Anything short and unclear gets the question again, never "anything else?".
      if (n <= 3 && !this.isEmotional(raw)) return { type: "concern", lang: lang };
    }
    // After the hotline card: a joke, an "ok", or a reason they can't call.
    var carded = after === "crisis" || /^(concern-yes|cant-call|crisis-ack|crisis-joke|talk-now|friend-in-danger)$/.test(id);
    if (carded && n <= 7) {
      if (NOTOK.test(cn) && !/^(no|hindi|di)( po)?( naman)?$/.test(cn)) return { type: "crisis", lang: lang };
      // "joke lang" takes back what they said; "tell me a joke" is a new request, not a take-back.
      if (JOKE.test(cn) && !REQ.test(cn) && !/\b(tell|sabihin|kwento|kwentuhan|a joke|ng joke|mag ?joke|joke ka|give me|bigyan)\b/.test(cn)) return hit("crisis-joke");
      // "Hindi naman, pagod lang" after the hotline card: they're saying they are not in danger.
      if (NO.test(cn) && /\b(naman|lang|good|fine|ok|okay|anymore|never|of course|syempre|safe|ligtas|tired|pagod|stress|stressed|ah|ganon|ganun)\b/.test(cn) && !NOTOK.test(cn) && !/\b(tawag|tumawag|call|load|text)\b/.test(cn)) return hit("concern-no");
      if (ACK.test(cn)) return hit(id === "talk-now" ? "ok-ack" : "crisis-ack");
      if (CANT.test(cn) && !/\b(sumasagot|answer|answering|picking|busy|sinasagot)\b/.test(cn) && !this.exact[tokens(cn).join(" ")]) return hit("cant-call");
      if (/^(no|hindi|ayoko|nope|nah|ayaw|wag)( po| na| ko| ako)*$/.test(cn)) return hit("cant-call");
      if (YES.test(cn) && n <= 3) return hit("crisis-ack");
    }
    // "Are you safe right now?" (the help reply): no opens the hotlines, yes moves on.
    if (id === "help-me" && n <= 6) {
      if (NOTOK.test(cn) || /^(no|hindi|hinde|nope|nah|not really|di naman|hindi po)\b/.test(cn)) return { type: "crisis", lang: lang };
      if (/^(oo|opo|yes|yeah|yep|yup|safe|ligtas|ok|okay)\b/.test(cn) || /\b(safe|ligtas) (ako|naman|po)\b|\b(im|i m|i am) (safe|ok|okay|fine)\b/.test(cn)) return hit("need-advice");
      if (UNSURE.test(cn)) return { type: "concern", lang: lang };
    }
    // "Sad, stressed, anxious, tired, alone?" answered with "lahat": ask the direct question.
    if ((after === "feelings" || this.warm[id]) && ALLOF.test(cn) && this.kb.concernReply) return { type: "concern", lang: lang };
    if (id === "how-are-you" && /^(not (good|great|okay|ok|fine)|hindi (ok|okay|mabuti|maganda)|di (ok|okay)|masama|pangit|bad|not so good|so so|eto buhay pa)\b/.test(cn)) return { type: "feelings", lang: lang };
    return null;
  };
  // The ordinary crisis rules on text that has already been cleaned (used after a denial is removed).
  Bot.prototype.isCrisisPlain = function (rn) {
    var core = coreNorm(rn);
    return anyHit(this.crisisStrong, rn, rn, core) || anyHit(this.crisis, rn, rn, core) || !!this.comboHit([rn, rn, core]);
  };
  Bot.prototype.manners = function (r, raw, ctx) {
    if (!r || r.ctx || r.type === "crisis" || r.type === "concern" || r.type === "empty") return r;
    var self = this, lang = r.lang, norm = riskNorm(this.tidy(raw) || ""), pn = " " + norm + " ";
    if (!norm) return r;
    var id = r.type === "intent" ? r.intent.id : r.type, sc = r.score || 0, toks = norm.split(" ");
    var hit = function (i) { return self.byId[i] ? { type: "intent", lang: lang, intent: self.byId[i], score: 1, scores: r.scores || [], was: id } : r; };
    var emo = this.isEmotional(raw), mine = MINE.test(pn), warm = this.warm, low = raw.toLowerCase();
    var carded = ctx.after === "crisis" || /^(concern-yes|cant-call|crisis-ack|crisis-joke)$/.test(ctx.afterId || "");
    // A pasted link, email or phone number (not one of the hotline numbers).
    if (/(https?:\/\/|www\.)\S+|\S+@\S+\.[a-z]{2,}|(\+?63|0)9\d{2}[- ]?\d{3}[- ]?\d{4}/.test(low) && !/1553|8893|8998727|8001123/.test(low.replace(/[- ]/g, "")) && !emo) return hit("pasted-info");
    if (carded && id === "laugh") return hit("crisis-joke");
    if (carded && /^(ok-ack|chitchat|confused|flirt|compliment)$/.test(id)) return hit("crisis-ack");
    if (r.exact) return (id === "greeting" && /^hello\s*\?+$/i.test(raw.trim()) && this.byId["are-you-there"]) ? hit("are-you-there") : r;
    if (FRAG.test(norm)) return hit("confused");
    if (/^(ay |oops |teka |wait )?(sorry|sori|pasensya|teka|wait|saglit|sandali|oops)\b/.test(norm) && toks.length <= 6 && !emo && !/\b(sa lahat|to everyone|for everything|sa inyo)\b/.test(norm)) return hit("no-rush");
    if (/\b(typo|mali (ang |yung )?type|wrong (send|type)|napindot)\b/.test(norm) && toks.length <= 6 && !emo) return hit("no-rush");
    if (/^(teka|wait|saglit|sandali)\b/.test(norm) && toks.length <= 6 && !this.isConcern(raw)) return hit("no-rush");
    var feelWord = /\b(feel|feeling|pakiramdam|parang|naging|daw|raw|sabi)\b/.test(norm);
    // An insult aimed at the guide, not at themselves ("tanga ko" stays a self-worth message).
    // Asking for a real person: point to the people who answer, not to "I'm a bot".
    if (/\b(real (person|human)|totoong tao|tunay na tao|actual (person|human)|live agent|human agent)\b/.test(norm) && /\b(gusto|want|need|can i|could i|pwede|puwede|kailangan|talk to|makausap|connect|transfer)\b/.test(norm) && !/\b(ba|b|ka|are you|is this|am i)\b/.test(norm) && this.byId["talk-now"]) return hit("talk-now");
    var neg = /\b(not|di|hindi|wala|walang|never|isn t|isnt|aint)\b/.test(norm);
    if (COMPLAIN.test(norm) && (!emo || !mine || /\b(dito|sayo|mo|ka|bot|this)\b/.test(norm))) return hit(this.byId["bot-missed"] ? "bot-missed" : "rude");
    if (PRAISE.test(norm) && !neg && !mine && ATBOT.test(norm) && toks.length <= 7 && !emo) return hit("compliment");
    if (id === "bot-missed" && sc >= 0.9) return r;
    if (INSULT.test(norm) && !mine && !feelWord && !(PRAISE.test(norm) && !neg) && (ATBOT.test(norm) || toks.length <= 2)) return hit("rude");
    var dom = DOMAIN.test(norm), strong = r.type === "intent" && sc >= 1.25 && !/^(flirt|laugh|grief|sad|feelings)$/.test(id);
    if (strong && dom) return r;
    if (MEDIA.test(norm) && !emo && !this.isConcern(raw)) return hit("off-topic");
    var killMe = /\b(exam|exams|deadline|deadlines|thesis|work|school|class|classes|prof|teacher|quiz|finals|midterms|acads|requirements|plates|module|modules|homework|project|traffic|commute|init|heat|boss)\b.{0,12}\b(is |are |s )?(literally )?(killing|gonna kill|going to kill|will kill|papatay|pumapatay) (me|sa akin|ako)\b|\b(papatayin|pinapatay) (ako|ko) (ng|nang|sa) (exam|deadline|thesis|trabaho|school|acads|requirements|module|plates)\b/;
    if (killMe.test(norm) && !this.isConcern(raw)) return hit(/\b(exam|exams|thesis|school|class|classes|prof|teacher|quiz|finals|midterms|acads|requirements|plates|module|modules|homework|project)\b/.test(norm) && this.byId["exam-stress"] ? "exam-stress" : "stress");
    if ((HYPER.test(norm) || HYPER2.test(norm)) && !this.isConcern(raw) && !(r.type === "intent" && warm[id] && sc >= 1 && !/^(grief|sad|feelings|self-worth|overthinking|disaster|trauma|crush-ghosted|job-loss|failed|relationship)$/.test(id))) {
      if (/\b(killing it|slay)\b/.test(norm) && (YOU.test(norm) || /kadua|site/.test(norm))) return hit("compliment");
      return hit(LAUGHS.test(norm) || /haha/.test(emojiWords(raw)) ? "laugh" : "chitchat");
    }
    // School research about suicide or self-harm: not a crisis, and not something the guide can answer.
    if (/\b(research|thesis|debate|report|paper|ap namin|araling panlipunan|for school|for our|project namin|topic)\b/.test(norm) && /\b(suicide|suicidal|self harm|pagpapakamatay|bitay|death penalty|rate)\b/.test(norm) && !mine) return hit("off-topic");
    if (!emo || !mine) {
      if (REQ.test(norm)) return hit("off-topic");
      if (!dom && !(warm[id] && sc >= 0.75 && mine)) {
        if (!strong && YOU.test(norm) && PERSONA.test(norm) && !mine && toks.length <= 10)
          return hit(this.byId["gaby-name"] && /\b(pangalan|name|sino ka|who are you|who r u)\b/.test(norm) ? "gaby-name" : "are-you-human");
        if (TIMEQ.test(norm) || TRIVIA.test(norm) || TOPIC.test(norm)) return hit("off-topic");
        if (/\b(which is better|alin (ang )?mas|sino (ang )?mas|yes or no|\w+ or \w+ which)\b|^\w+ (or|o) (la salle|\w+)$/.test(norm) && !strong && toks.length <= 8) return hit("off-topic");
      }
      if (strong) return r;
    }
    if (!emo && !dom && DAILY.test(norm) && !(r.type === "intent" && sc >= 1.1) && !this.isConcern(raw)) return hit(LAUGHS.test(norm) ? "laugh" : "chitchat");
    // One or two words that only half-match something: ask, don't guess.
    if (r.type === "intent" && sc > 0 && sc < 0.9 && raw.trim().split(/\s+/).length <= 2 && raw.trim().length <= 12 && content(toks).length <= 1 && !warm[id] && !emo && !/^(laugh|gibberish|rude)$/.test(id)) return hit("confused");
    return r;
  };
  Bot.normalize = normalize;
  Bot.detectLang = function (text) { return detectLang(riskNorm(normalize(text))).lang; };

  if (typeof module !== "undefined" && module.exports) module.exports = Bot;
  else root.KaduaBot = Bot;
})(this);

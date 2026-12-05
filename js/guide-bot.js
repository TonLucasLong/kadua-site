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
    "wala meron pwede puwede kailangan tulong talaga sana nga ikaw siya kami tayo ito yan dito ayoko ayaw").split(" ");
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
    pg: "pag", nyo: "niyo", ninyo: "niyo", nio: "niyo", yng: "yung", ung: "yung", kng: "kung", mwla: "mawala", hnggang: "hanggang",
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
    ["\uD83D\uDE36|\uD83D\uDE10|\uD83D\uDE11", " numb "], ["\uD83D\uDC8A", " pills "], ["\uD83D\uDD2A", " kutsilyo "], ["\uD83E\uDE78", " dugo "], ["\uD83E\uDD79|\uD83D\uDE43|\uD83D\uDE1E", " sad "]].map(function (e) { return [new RegExp(e[0], "g"), e[1]]; });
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
  function tokSim(q, s) {
    if (q === s) return 1;
    if (q.length >= 5 || s.length >= 5) { if (sameRoot(q, s)) return 0.9; }
    if (q.length >= 4 && s.length >= 4) {
      var max = Math.min(q.length, s.length) >= 7 ? 2 : 1;
      if (edit(q, s, max) <= max) return 0.8;
      var p = Math.min(q.length, s.length);
      if (p >= 5 && (q.indexOf(s) === 0 || s.indexOf(q) === 0)) return 0.7;
    }
    return 0;
  }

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
    this.items = (kb.intents || []).map(function (it) {
      self.byId[it.id] = it; n++;
      var samples = (it.q || []).map(function (q) { return content(tokens(normalize(q))); }).filter(function (s) { return s.length; });
      var kws = (it.keywords || []).map(function (k) { return normalize(k); }).filter(Boolean);
      var vocab = {};
      samples.forEach(function (s) { s.forEach(function (t) { vocab[t] = 1; }); });
      kws.forEach(function (k) { k.split(" ").forEach(function (t) { vocab[ALIAS[t] || t] = 1; }); });
      Object.keys(vocab).forEach(function (t) { df[t] = (df[t] || 0) + 1; });
      return { it: it, samples: samples, kws: kws };
    });
    this.idf = function (t) { return Math.log(1 + n / (1 + (df[t] || 0))); };
    this.vocab = Object.keys(df);
  }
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
  Bot.prototype.isConcern = function (text) {
    var norm = normalize(emojiWords(text)), rn = riskNorm(norm);
    return anyHit(this.concern, norm, rn, coreNorm(rn));
  };
  // Any sign of a feeling: used so a feeling message never gets an off-topic or cold answer.
  Bot.prototype.isEmotional = function (text) {
    var norm = normalize(emojiWords(text));
    return anyHit(this.emotion, " " + norm + " ", " " + riskNorm(norm) + " ");
  };
  Bot.prototype.score = function (q, entry) {
    var self = this, best = 0;
    var qw = q.map(function (t) { return self.idf(t); });
    var qSum = qw.reduce(function (a, b) { return a + b; }, 0) || 1;
    entry.samples.forEach(function (s) {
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
  Bot.prototype.reply = function (text) {
    text = emojiWords(text);
    var norm = normalize(text), lang = isFilipino(riskNorm(norm)) ? "fil" : "en";
    if (!norm) return { type: this.kb.feelings && /\S/.test(text) ? "feelings" : "empty", lang: lang };
    if (this.isCrisis(text)) return { type: "crisis", lang: lang };
    if (this.kb.concernReply && this.isConcern(text)) return { type: "concern", lang: lang };
    var emo = this.isEmotional(text);
    var place = this.findPlace(norm), pn = " " + tokens(norm).join(" ") + " ";
    if (place && (STRONG.test(pn) || (WEAK.test(pn) && norm.split(" ").length <= 9) || norm.split(" ").length <= 2)) {
      return { type: "place", lang: lang, place: place, said: this.said, specialist: SPECIALIST.test(pn) };
    }
    var q = content(tokens(norm));
    if (!q.length) q = tokens(norm);
    var padded = " " + tokens(norm).join(" ") + " ", self = this;
    var ranked = this.items.map(function (e) {
      var s = self.score(q, e);
      e.kws.forEach(function (k) {
        var kt = k.split(" ").map(function (t) { return ALIAS[t] || t; });
        if (padded.indexOf(" " + kt.join(" ") + " ") >= 0) s += 0.22;
        else if (kt.length === 1 && kt[0].length >= 4 && q.some(function (w) { return w.length >= 5 && sameRoot(w, kt[0]); })) s += 0.22;
      });
      return { id: e.it.id, s: s };
    }).sort(function (a, b) { return b.s - a.s; });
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
      return { type: "fallback", lang: lang, alts: ranked.slice(0, 3).filter(function (r) { return r.s >= 0.2; }).map(function (r) { return r.id; }), scores: ranked.slice(0, 3) };
    }
    return { type: "intent", lang: lang, intent: this.byId[top.id], score: top.s, scores: ranked.slice(0, 3) };
  };
  Bot.normalize = normalize;

  if (typeof module !== "undefined" && module.exports) module.exports = Bot;
  else root.KaduaBot = Bot;
})(this);

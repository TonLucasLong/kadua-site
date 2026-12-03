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

  function Bot(kb) {
    this.kb = kb;
    this.crisis = (kb.crisis || []).map(function (src) { try { return new RegExp(src, "i"); } catch (e) { return null; } }).filter(Boolean);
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
  Bot.prototype.isCrisis = function (text) {
    var norm = normalize(text);
    for (var i = 0; i < this.crisis.length; i++) if (this.crisis[i].test(norm)) return true;
    return false;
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
    var norm = normalize(text), lang = isFilipino(norm) ? "fil" : "en";
    if (!norm) return { type: "empty", lang: lang };
    if (this.isCrisis(text)) return { type: "crisis", lang: lang };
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
    var top = ranked[0];
    if (!top || top.s < 0.34) {
      // Someone describing how they feel should never get a cold "no answer". FEEL catches
      // first-person feeling talk in English and Filipino; the KB's "feelings" reply answers it.
      if (this.kb.feelings && FEEL.test(" " + norm + " ")) return { type: "feelings", lang: lang, scores: ranked.slice(0, 3) };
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
  Bot.normalize = normalize;

  if (typeof module !== "undefined" && module.exports) module.exports = Bot;
  else root.KaduaBot = Bot;
})(this);

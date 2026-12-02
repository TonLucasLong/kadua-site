/* Kadua sample profiles and the session-request demo.
   Nothing typed here is sent or saved. Only a short record (who, when, a reference) is kept in this
   browser so a panel can see "your requests" on Find support. Contact details are never stored. */
(function () {
  var P = window.KADUA_PROVIDERS || [];
  var KEY = "kadua.requests";
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var load = function () { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  var save = function (r) { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} };
  var byId = function (id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; };
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var ampm = function (t) { var h = +t.slice(0, 2), m = t.slice(3); return (h % 12 || 12) + ":" + m + (h < 12 ? " AM" : " PM"); };
  var dayLabel = function (d) { return DAYS[d.getDay()] + ", " + MONTHS[d.getMonth()] + " " + d.getDate(); };
  var initials = function (p) { return p.ini || p.name.replace(/^(Dr\.|Sample)\s+/, "").split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join(""); };

  // Openings for the next two weeks. Some slots show as taken so the calendar looks lived in;
  // the pattern is fixed per provider and date, so it doesn't change on reload.
  function openings(p) {
    var out = [], now = new Date(), start = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    for (var i = 0; i < 16 && out.length < 6; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i);
      if (p.days.indexOf(d.getDay()) < 0) continue;
      var slots = p.times.map(function (t) {
        var s = p.id + d.getDate() + t, h = 0; for (var k = 0; k < s.length; k++) h = (h * 31 + s.charCodeAt(k)) % 997;
        return { t: t, taken: h % 3 === 0 };
      });
      if (slots.some(function (s) { return !s.taken; })) out.push({ date: d, slots: slots });
    }
    return out;
  }

  // ---------------------------------------------------------------- "your requests" on Find support
  var mine = document.getElementById("my-requests");
  function drawMine() {
    if (!mine) return;
    var r = load();
    mine.hidden = !r.length;
    if (!r.length) { mine.innerHTML = ""; return; }
    mine.className = "myreq";
    mine.innerHTML = '<h2>Your session requests <span class="pill pill--sample">Demo</span></h2><ul>' + r.map(function (x, i) {
      return '<li><a href="provider.html?id=' + esc(x.id) + '"><b>' + esc(x.name) + '</b> ' + esc(x.when) + ' · ' + esc(x.mode) + '</a><span class="muted">Ref ' + esc(x.ref) + ' · waiting for a reply</span><button class="btn btn--ghost btn--sm" type="button" data-cancel="' + i + '">Cancel</button></li>';
    }).join("") + '</ul><p class="muted small">Kept only in this browser so you can see how it works. Nothing was sent.</p>';
  }
  if (mine) {
    mine.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cancel]"); if (!b) return;
      var r = load(); r.splice(+b.getAttribute("data-cancel"), 1); save(r); drawMine();
    });
    drawMine();
  }

  // ---------------------------------------------------------------- profile page
  var root = document.getElementById("pro");
  if (!root) return;
  var q = new URLSearchParams(location.search), p = byId(q.get("id"));
  var back = "find-support.html" + (q.get("from") ? "?" + q.get("from") : "");
  if (!p) {
    root.innerHTML = '<p class="crumb"><a href="' + back + '">&larr; All listings</a></p><h1>We couldn\'t find that listing</h1><p class="lede">It may have been taken down. <a href="find-support.html">See all listings</a>.</p>';
    return;
  }
  document.title = p.name + " (sample profile) · Kadua";
  var group = p.kind === "group";
  var both = p.mode === "Online or in person";
  var modeText = both ? "Online or in person" : p.mode === "Online" ? "Online (video call)" : "In person, " + p.area;

  root.innerHTML =
    '<p class="crumb"><a href="' + esc(back) + '">&larr; All listings</a></p>' +
    '<p class="demo-banner">Sample profile for the Kadua study. This person is invented, and nothing you send leaves this page.</p>' +
    '<div class="pro">' +
    '<div class="pro__main">' +
      '<header class="pro-hero">' +
        '<span class="avatar avatar--lg avatar--' + esc(p.tone || "blue") + '" aria-hidden="true">' + esc(initials(p)) + '</span>' +
        '<div><span class="pill pill--sample">Sample, not a real provider</span>' +
        '<h1>' + esc(p.name) + '</h1><p class="pro-hero__creds">' + esc(p.creds) + '</p>' +
        '<p class="pro-hero__where">' + esc(p.type) + ' · ' + esc(p.area) + '</p></div>' +
      '</header>' +
      '<a class="btn pro-jump" href="#book">' + (group ? "Ask to join" : "Request a session") + ' <span aria-hidden="true">&darr;</span></a>' +
      '<blockquote class="pro-quote"><p>' + esc(p.quote) + '</p></blockquote>' +
      '<div class="facts">' +
        '<div class="fact"><span>Fee</span><p>' + esc(p.rate) + '</p></div>' +
        '<div class="fact"><span>' + (group ? "Each meeting" : "Session") + '</span><p>' + esc(p.length) + '</p></div>' +
        '<div class="fact"><span>How you meet</span><p>' + esc(modeText) + '</p></div>' +
        '<div class="fact"><span>Languages</span><p>' + esc(p.languages) + '</p></div>' +
      '</div>' +
      '<section class="pro-sec"><h2>About</h2>' + p.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + '</section>' +
      '<section class="pro-sec"><h2>Can help with</h2><ul class="pro-tags">' + p.helps.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul></section>' +
      '<section class="pro-sec"><h2>' + (group ? "How the circle works" : "How sessions go") + '</h2><ul class="pro-ticks">' + p.approach.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul></section>' +
      '<section class="pro-sec"><h2>' + (group ? "Your first circle" : "Your first session") + '</h2><ol class="pro-steps">' +
        (group
          ? '<li><b>Say hello.</b> A volunteer greets you and explains the house rules on privacy.</li><li><b>Listen first.</b> You can pass on sharing. Many people only listen the first time.</li><li><b>Decide after.</b> Come back next Saturday, or not. There\'s no sign-up to cancel.</li>'
          : '<li><b>Tell your story at your pace.</b> They\'ll ask what brought you in. You decide how much to share.</li><li><b>Agree on a plan.</b> How often to meet, what you\'d like to change, and what it costs.</li><li><b>Ask anything.</b> Their approach, privacy, and what happens if it doesn\'t feel like a fit.</li>') +
        '</ol><p><a href="guides/first-session.html">Read: what to expect at a first session</a></p></section>' +
      '<section class="pro-sec pro-verify"><h2>How this listing is checked</h2>' +
        '<p>Every real listing shows these four checks with dates. On a sample they read "sample".</p>' +
        '<dl><dt>PRC license</dt><dd>Sample, not checked</dd><dt>Contact details</dt><dd>Sample, not checked</dd><dt>Adviser spot-check</dt><dd>Sample</dd><dt>Last checked</dt><dd>Shown as a date on real listings</dd></dl>' +
        '<p class="small"><a href="find-support.html#verify">How verification works</a> · <a href="#" data-report="directory">Report a problem with this listing</a></p>' +
      '</section>' +
    '</div>' +
    '<aside class="pro__book" id="book" aria-label="' + (group ? "Ask to join" : "Request a session") + '"><div class="book" id="bookcard"></div></aside>' +
    '</div>';

  // ---------------------------------------------------------------- request flow
  var card = document.getElementById("bookcard");
  var open = openings(p), st = { day: 0, time: "", mode: both ? "" : (p.mode === "Online" ? "Online" : "In person"), nick: "", via: "SMS", contact: "", topics: [], note: "" };
  var existing = load().filter(function (x) { return x.id === p.id; })[0];

  function head(n, title) {
    return '<p class="book__step">' + (n ? "Step " + n + " of 3" : "") + '</p><h2 tabindex="-1">' + title + '</h2>';
  }
  function focusHead() { var h = card.querySelector("h2"); if (h) h.focus({ preventScroll: true }); }

  function step1() {
    if (!open.length) { card.innerHTML = head(0, "No openings in the next two weeks") + '<p>Join the waitlist and they\'ll message you when a slot opens.</p>'; return; }
    var d = open[st.day];
    card.innerHTML = head(1, group ? "Pick a Saturday" : "Pick a time") +
      '<p class="book__fee"><b>' + esc(p.rate) + '</b> · ' + esc(p.length) + '<br><span>You pay ' + (group ? "nothing to join" : "the professional directly") + '. Kadua takes no cut.</span></p>' +
      '<div class="book__days" role="group" aria-label="Day">' + open.map(function (o, i) {
        return '<button type="button" class="book__day" data-day="' + i + '" aria-pressed="' + (i === st.day) + '"><small>' + DAYS[o.date.getDay()] + '</small><b>' + o.date.getDate() + '</b><small>' + MONTHS[o.date.getMonth()] + '</small></button>';
      }).join("") + '</div>' +
      '<div class="book__times" role="group" aria-label="Time on ' + esc(dayLabel(d.date)) + '">' + d.slots.map(function (s) {
        return '<button type="button" class="book__time" data-time="' + s.t + '"' + (s.taken ? ' disabled aria-label="' + ampm(s.t) + ', taken"' : ' aria-pressed="' + (st.time === s.t) + '"') + '>' + ampm(s.t) + (s.taken ? " <small>taken</small>" : "") + '</button>';
      }).join("") + '</div>' +
      (both ? '<fieldset class="book__mode"><legend>How would you like to meet?</legend>' +
        ['Online', 'In person'].map(function (m) { return '<label><input type="radio" name="mode" value="' + m + '"' + (st.mode === m ? " checked" : "") + '> ' + (m === "Online" ? "Online, by video call" : "In person, " + esc(p.area)) + '</label>'; }).join("") + '</fieldset>'
        : '<p class="book__modeonly">' + esc(modeText) + '</p>') +
      '<p class="kform__status" id="bk-msg" role="alert"></p>' +
      '<button class="btn book__go" type="button" data-next="2">Continue</button>';
  }

  function step2() {
    card.innerHTML = head(2, "A little about you") +
      '<form class="kform" onsubmit="return false">' +
      '<label>What should they call you?<input type="text" name="nick" autocomplete="nickname" value="' + esc(st.nick) + '" placeholder="A first name or nickname is fine"></label>' +
      '<label>How should they reach you?<select name="via">' + ["SMS", "Email", "Messenger", "Viber"].map(function (v) { return "<option" + (st.via === v ? " selected" : "") + ">" + v + "</option>"; }).join("") + '</select></label>' +
      '<label><span data-via-label>' + viaLabel(st.via) + '</span><input type="text" name="contact" value="' + esc(st.contact) + '" autocomplete="off"></label>' +
      '<fieldset class="book__topics"><legend>What would you like help with? <span class="muted">Optional</span></legend>' + p.helps.map(function (t) {
        return '<button type="button" class="chip" data-topic="' + esc(t) + '" aria-pressed="' + (st.topics.indexOf(t) > -1) + '">' + esc(t) + '</button>';
      }).join("") + '</fieldset>' +
      '<label>Anything they should know first? <span class="muted">Optional</span><textarea name="note" rows="3">' + esc(st.note) + '</textarea></label>' +
      '<p class="form-safety">If you might hurt yourself or someone else, don\'t wait for a reply. Call <a href="tel:1553">1553</a> or <a href="tel:911">911</a> now.</p>' +
      '<p class="kform__status" id="bk-msg" role="alert"></p>' +
      '<div class="row"><button class="btn book__go" type="button" data-next="3">Review request</button><button class="btn btn--ghost" type="button" data-next="1">Back</button></div>' +
      '</form>';
  }
  function viaLabel(v) { return v === "Email" ? "Your email" : v === "Messenger" ? "Your Messenger name or link" : "Your mobile number"; }

  function step3() {
    var d = open[st.day].date;
    card.innerHTML = head(3, "Check and send") +
      '<dl class="book__sum"><dt>With</dt><dd>' + esc(p.name) + '</dd><dt>When</dt><dd>' + esc(dayLabel(d)) + ', ' + ampm(st.time) + '</dd><dt>How</dt><dd>' + esc(st.mode) + '</dd>' +
      '<dt>Fee</dt><dd>' + esc(p.rate) + '</dd><dt>Reply by</dt><dd>' + esc(st.via) + '</dd>' + (st.topics.length ? '<dt>About</dt><dd>' + esc(st.topics.join(", ")) + '</dd>' : "") + '</dl>' +
      '<label class="book__consent"><input type="checkbox" name="ok"> I agree to share these details with ' + esc(p.name) + ' so they can reply. <a href="about.html#privacy">Your information</a></label>' +
      '<p class="kform__status" id="bk-msg" role="alert"></p>' +
      '<div class="row"><button class="btn book__go" type="button" data-next="send">' + (group ? "Ask to join" : "Send request") + '</button><button class="btn btn--ghost" type="button" data-next="2">Back</button></div>' +
      '<p class="stamp">DEMO. Nothing is sent.</p>';
  }

  function done(rec) {
    card.innerHTML = '<p class="book__step">Sent (demo)</p><h2 tabindex="-1">Request sent. Salamat, ' + esc(rec.nick || "kaibigan") + '!</h2>' +
      '<p class="book__ref">Reference <b>' + esc(rec.ref) + '</b></p>' +
      '<ol class="book__next">' +
        '<li><b>' + esc(p.who || (p.name.indexOf("Dr.") === 0 ? p.name : p.name.split(" ")[0])) + ' replies within 2 working days</b> by ' + esc(rec.via) + ', to confirm ' + esc(rec.when) + ' or offer another time.</li>' +
        '<li><b>' + (group ? "Just show up" : "You pay them directly") + '</b>' + (group ? ". The circle is free." : " at their rate. Kadua never handles session fees.") + '</li>' +
        '<li><b>No reply?</b> We nudge them, and if they still don\'t answer, we check the listing.</li>' +
      '</ol>' +
      '<p class="stamp">DEMO. Nothing was sent and no one will contact you.</p>' +
      '<div class="row"><a class="btn" href="guides/first-session.html">Get ready for the first session</a><a class="btn btn--ghost" href="find-support.html">Back to listings</a></div>' +
      '<p class="small"><button class="linkbtn" type="button" data-next="cancel">Cancel this request</button></p>';
  }

  function msg(t) { var m = document.getElementById("bk-msg"); if (m) m.textContent = t; }
  function grab() {
    var f = card.querySelector("form"); if (!f) return;
    st.nick = f.nick.value.trim(); st.via = f.via.value; st.contact = f.contact.value.trim(); st.note = f.note.value;
  }

  card.addEventListener("click", function (e) {
    var b;
    if ((b = e.target.closest("[data-day]"))) { st.day = +b.getAttribute("data-day"); st.time = ""; step1(); card.querySelector('[data-day="' + st.day + '"]').focus(); return; }
    if ((b = e.target.closest("[data-time]"))) { st.time = b.getAttribute("data-time"); card.querySelectorAll("[data-time]").forEach(function (x) { if (!x.disabled) x.setAttribute("aria-pressed", x === b); }); msg(""); return; }
    if ((b = e.target.closest("[data-topic]"))) { var t = b.getAttribute("data-topic"), i = st.topics.indexOf(t); if (i > -1) st.topics.splice(i, 1); else st.topics.push(t); b.setAttribute("aria-pressed", i < 0); return; }
    if (!(b = e.target.closest("[data-next]"))) return;
    var go = b.getAttribute("data-next");
    if (go === "2" && card.querySelector("[data-time]")) {
      var r = card.querySelector('input[name=mode]:checked'); if (r) st.mode = r.value;
      if (!st.time) return msg("Pick a time first.");
      if (!st.mode) return msg("Choose online or in person.");
    }
    if (card.querySelector("form")) grab();
    if (go === "3") {
      if (!st.nick) return msg("Add a name or nickname so they know who's writing.");
      if (!st.contact) return msg("Add how they can reach you. In this demo it isn't saved or sent.");
    }
    if (go === "send") {
      if (!card.querySelector("input[name=ok]").checked) return msg("Tick the box to agree to share your details.");
      var d = open[st.day].date, rec = { id: p.id, name: p.name, nick: st.nick, via: st.via, mode: st.mode, when: dayLabel(d) + ", " + ampm(st.time), ref: "KD-" + Math.random().toString(36).slice(2, 7).toUpperCase(), at: Date.now() };
      var all = load().filter(function (x) { return x.id !== p.id; }); all.unshift({ id: rec.id, name: rec.name, nick: rec.nick, via: rec.via, mode: rec.mode, when: rec.when, ref: rec.ref, at: rec.at }); save(all);
      existing = rec; st.contact = ""; done(rec); focusHead(); return;
    }
    if (go === "cancel") { save(load().filter(function (x) { return x.id !== p.id; })); existing = null; st.time = ""; step1(); focusHead(); return; }
    ({ "1": step1, "2": step2, "3": step3 })[go](); focusHead();
    if (window.innerWidth < 900) card.scrollIntoView({ block: "start" });
  });
  card.addEventListener("change", function (e) {
    if (e.target.name === "via") { var l = card.querySelector("[data-via-label]"); if (l) l.textContent = viaLabel(e.target.value); }
    if (e.target.name === "mode") { st.mode = e.target.value; msg(""); }
  });

  if (existing) done(existing); else step1();
})();

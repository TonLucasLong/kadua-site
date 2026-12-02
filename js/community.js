/* Kadua sample community groups and the "save a spot" demo.
   Nothing typed here is sent. Only a short record (group, date, reference) stays in this browser
   so "Your groups" on the Community page can show it. Contact details are never stored. */
(function () {
  var G = window.KADUA_GROUPS || [], CATS = window.KADUA_COMMUNITIES || [];
  var KEY = "kadua.groups";
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var load = function () { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  var save = function (r) { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} };
  var byId = function (id) { for (var i = 0; i < G.length; i++) if (G[i].id === id) return G[i]; return null; };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var ampm = function (t) { var h = +t.slice(0, 2), m = t.slice(3); return (h % 12 || 12) + ":" + m + (h < 12 ? " AM" : " PM"); };
  var dayLabel = function (d) { return DAYS[d.getDay()].slice(0, 3) + ", " + MON[d.getMonth()] + " " + d.getDate(); };
  var rhythm = function (g) {
    var d = DAYS[g.day] + "s";
    return (g.every === "week" ? "Every " + DAYS[g.day] : g.every === "2weeks" ? "Every other " + DAYS[g.day] : "First " + DAYS[g.day] + " of the month") + ", " + ampm(g.time);
  };
  // The next four meetups from tomorrow on.
  function meetups(g) {
    var out = [], now = new Date(), d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1), anchor = new Date(2026, 10, 1);
    for (var i = 0; i < 140 && out.length < 4; i++, d.setDate(d.getDate() + 1)) {
      if (d.getDay() !== g.day) continue;
      if (g.every === "2weeks" && Math.round((d - anchor) / 864e5 / 7) % 2) continue;
      if (g.every === "month" && d.getDate() > 7) continue;
      out.push(new Date(d));
    }
    return out;
  }
  // A few spots are always "taken" so the counts feel real; fixed per group and date.
  var spotsLeft = function (g, d) { var s = g.id + d.getDate(), h = 0; for (var k = 0; k < s.length; k++) h = (h * 31 + s.charCodeAt(k)) % 97; return 3 + h % 9; };

  // ---------------------------------------------------------------- Community page
  var cats = document.getElementById("communities"), list = document.getElementById("groups");
  if (cats && list) {
    var chips = document.getElementById("group-chips"), mine = document.getElementById("my-groups"), cur = "";
    var count = function (c) { return G.filter(function (g) { return g.cat === c; }).length; };
    CATS.forEach(function (c) {
      var li = document.createElement("li"), n = count(c.category);
      li.innerHTML = '<button type="button" class="card cat-card" data-cat="' + esc(c.category) + '"><span class="pill pill--sample">' + n + ' sample group' + (n === 1 ? "" : "s") + '</span><h3>' + esc(c.category) + '</h3><p class="fil">' + esc(c.fil) + '</p><p>' + esc(c.description) + '</p><span class="pro-card__go">See the groups <span aria-hidden="true">&darr;</span></span></button>';
      cats.appendChild(li);
    });
    chips.innerHTML = '<button type="button" class="chip" data-cat="" aria-pressed="true">All</button>' + CATS.map(function (c) { return '<button type="button" class="chip" data-cat="' + esc(c.category) + '" aria-pressed="false">' + esc(c.category) + '</button>'; }).join("");
    function draw() {
      var rows = G.filter(function (g) { return !cur || g.cat === cur; });
      list.innerHTML = rows.map(function (g) {
        var next = meetups(g)[0];
        return '<li><a class="card pro-card" href="group.html?id=' + g.id + '"><div class="pro-card__top"><span class="avatar avatar--' + g.tone + '" aria-hidden="true">' + esc(g.ini) + '</span><div><span class="pill pill--sample">Sample group</span><h3>' + esc(g.name) + '</h3><p class="pro-card__creds">' + esc(g.cat) + '</p></div></div>' +
          '<p>' + esc(g.area) + ' · ' + esc(rhythm(g)) + '</p><p>' + esc(g.about[0]) + '</p><p class="meta">' + esc(g.cost) + ' · ' + esc(g.size) + (next ? ' · Next: ' + dayLabel(next) : "") + '</p>' +
          '<span class="pro-card__go">See the group and save a spot <span aria-hidden="true">&rarr;</span></span></a></li>';
      }).join("");
      document.getElementById("group-count").textContent = rows.length + (rows.length === 1 ? " sample group" : " sample groups") + (cur ? " in " + cur : "");
      chips.querySelectorAll("[data-cat]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cat") === cur); });
    }
    function pick(c, jump) { cur = c; draw(); if (jump) document.getElementById("group-list").scrollIntoView({ block: "start" }); }
    cats.addEventListener("click", function (e) { var b = e.target.closest("[data-cat]"); if (b) pick(b.getAttribute("data-cat"), true); });
    chips.addEventListener("click", function (e) { var b = e.target.closest("[data-cat]"); if (b) pick(b.getAttribute("data-cat")); });
    var want = new URLSearchParams(location.search).get("cat");
    pick(want && count(want) ? want : "");
    function drawMine() {
      var r = load(); mine.hidden = !r.length; if (!r.length) { mine.innerHTML = ""; return; }
      mine.innerHTML = '<h2>Your saved spots <span class="pill pill--sample">Demo</span></h2><ul>' + r.map(function (x, i) {
        return '<li><a href="group.html?id=' + esc(x.id) + '"><b>' + esc(x.name) + '</b> ' + esc(x.when) + '</a><span class="muted">Ref ' + esc(x.ref) + '</span><button class="btn btn--ghost btn--sm" type="button" data-cancel="' + i + '">Cancel</button></li>';
      }).join("") + '</ul><p class="muted small">Kept only in this browser so you can see how it works. Nothing was sent.</p>';
    }
    mine.addEventListener("click", function (e) { var b = e.target.closest("[data-cancel]"); if (!b) return; var r = load(); r.splice(+b.getAttribute("data-cancel"), 1); save(r); drawMine(); });
    drawMine();
  }

  // ---------------------------------------------------------------- Group page
  var root = document.getElementById("grp");
  if (!root) return;
  var g = byId(new URLSearchParams(location.search).get("id"));
  if (!g) { root.innerHTML = '<p class="crumb"><a href="community.html">&larr; All groups</a></p><h1>We couldn\'t find that group</h1><p class="lede">It may have been taken down. <a href="community.html#group-list">See all groups</a>.</p>'; return; }
  document.title = g.name + " (sample group) · Kadua";
  var peer = g.cat === "Peer support";
  root.innerHTML =
    '<p class="crumb"><a href="community.html?cat=' + encodeURIComponent(g.cat) + '#group-list">&larr; ' + esc(g.cat) + '</a></p>' +
    '<p class="demo-banner">Sample group for the Kadua study. The group and its organizer are invented, and nothing you send leaves this page.</p>' +
    '<div class="pro"><div class="pro__main">' +
      '<header class="pro-hero"><span class="avatar avatar--lg avatar--' + g.tone + '" aria-hidden="true">' + esc(g.ini) + '</span>' +
        '<div><span class="pill pill--sample">Sample group</span><h1>' + esc(g.name) + '</h1><p class="pro-hero__creds">' + esc(g.cat) + '</p><p class="pro-hero__where">' + esc(g.area) + ' · organized by ' + esc(g.host) + '</p></div></header>' +
      '<a class="btn pro-jump" href="#book">Save a spot <span aria-hidden="true">&darr;</span></a>' +
      '<blockquote class="pro-quote"><p>' + esc(g.quote) + '</p></blockquote>' +
      '<div class="facts">' +
        '<div class="fact"><span>When</span><p>' + esc(rhythm(g)) + '</p></div>' +
        '<div class="fact"><span>Where</span><p>' + esc(g.place) + '</p></div>' +
        '<div class="fact"><span>Cost</span><p>' + esc(g.cost) + '</p></div>' +
        '<div class="fact"><span>Group size</span><p>' + esc(g.size) + ', ' + esc(g.length.toLowerCase()) + '</p></div>' +
      '</div>' +
      '<section class="pro-sec"><h2>About the group</h2>' + g.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + '</section>' +
      '<section class="pro-sec"><h2>Your first time</h2><ol class="pro-steps">' + g.first.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ol></section>' +
      '<section class="pro-sec"><h2>What to bring</h2><ul class="pro-ticks">' + g.bring.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul></section>' +
      '<section class="pro-sec"><h2>House rules</h2><ul class="pro-tags pro-tags--rules"><li>Adults 18 and up</li><li>Public place</li><li>Be kind, no harassment</li><li>What\'s shared here stays here</li><li>No medical advice between members</li></ul>' +
        (peer ? '<p class="note"><strong>Peer support is not therapy.</strong> Facilitators help anyone in distress reach <a href="immediate-help.html">Immediate Help</a>. For one-on-one care, <a href="' + (g.provider ? "provider.html?id=" + g.provider : "find-support.html") + '">see Find support</a>.</p>' : "") +
        '<p class="small"><a href="community.html#rules">All participation rules</a></p></section>' +
      '<section class="pro-sec pro-verify"><h2>How this group is checked</h2>' +
        '<p>Every real group shows these checks with dates. On a sample they read "sample".</p>' +
        '<dl><dt>Organizer spoken with</dt><dd>Sample, not checked</dd><dt>Agreed to the rules</dt><dd>Sample</dd><dt>Meeting place is public</dt><dd>Yes, in this sample</dd><dt>Last checked</dt><dd>Shown as a date on real listings</dd></dl>' +
        '<p class="small"><a href="#" data-report="">Report a problem with this group</a></p></section>' +
    '</div><aside class="pro__book" id="book" aria-label="Save a spot"><div class="book" id="bookcard"></div></aside></div>';

  var card = document.getElementById("bookcard"), dates = meetups(g);
  var st = { i: -1, nick: "", via: "SMS", contact: "", first: true, buddy: false };
  var existing = load().filter(function (x) { return x.id === g.id; })[0];
  var head = function (n, t) { return '<p class="book__step">' + (n ? "Step " + n + " of 2" : "") + '</p><h2 tabindex="-1">' + t + "</h2>"; };
  var msg = function (t) { var m = document.getElementById("bk-msg"); if (m) m.textContent = t; };
  var viaLabel = function (v) { return v === "Email" ? "Your email" : v === "Messenger" ? "Your Messenger name or link" : "Your mobile number"; };

  function step1() {
    card.innerHTML = head(1, "Pick a meetup") +
      '<p class="book__fee"><b>' + esc(g.cost) + '</b> · ' + esc(g.length) + '<br><span>' + esc(rhythm(g)) + '</span></p>' +
      '<div class="meetups" role="group" aria-label="Meetup date">' + dates.map(function (d, i) {
        var left = spotsLeft(g, d);
        return '<button type="button" class="meetup" data-i="' + i + '" aria-pressed="' + (st.i === i) + '"><b>' + dayLabel(d) + '</b><span>' + ampm(g.time) + '</span><small>' + left + ' spots left</small></button>';
      }).join("") + '</div>' +
      '<p class="kform__status" id="bk-msg" role="alert"></p>' +
      '<button class="btn book__go" type="button" data-next="2">Continue</button>';
  }
  function step2() {
    card.innerHTML = head(2, "So the organizer knows you're coming") +
      '<form class="kform" onsubmit="return false">' +
      '<label>What should they call you?<input type="text" name="nick" autocomplete="nickname" value="' + esc(st.nick) + '" placeholder="A first name or nickname is fine"></label>' +
      '<label>How should they reach you?<select name="via">' + ["SMS", "Email", "Messenger", "Viber"].map(function (v) { return "<option" + (st.via === v ? " selected" : "") + ">" + v + "</option>"; }).join("") + '</select></label>' +
      '<label><span data-via-label>' + viaLabel(st.via) + '</span><input type="text" name="contact" value="' + esc(st.contact) + '" autocomplete="off"></label>' +
      '<label class="book__consent"><input type="checkbox" name="first"' + (st.first ? " checked" : "") + '> It\'s my first time. Please look out for me.</label>' +
      '<label class="book__consent"><input type="checkbox" name="buddy"' + (st.buddy ? " checked" : "") + '> I\'m bringing a friend.</label>' +
      '<label class="book__consent"><input type="checkbox" name="adult"> I\'m 18 or older.</label>' +
      '<label class="book__consent"><input type="checkbox" name="ok"> I agree to share these details with the organizer, ' + esc(g.host) + '. <a href="about.html#privacy">Your information</a></label>' +
      '<p class="kform__status" id="bk-msg" role="alert"></p>' +
      '<div class="row"><button class="btn book__go" type="button" data-next="send">Save my spot</button><button class="btn btn--ghost" type="button" data-next="1">Back</button></div>' +
      '<p class="stamp">DEMO. Nothing is sent.</p></form>';
  }
  function done(rec) {
    card.innerHTML = '<p class="book__step">Saved (demo)</p><h2 tabindex="-1">See you there, ' + esc(rec.nick || "kaibigan") + '!</h2>' +
      '<p class="book__ref">Reference <b>' + esc(rec.ref) + '</b></p>' +
      '<dl class="book__sum"><dt>Group</dt><dd>' + esc(g.name) + '</dd><dt>When</dt><dd>' + esc(rec.when) + '</dd><dt>Where</dt><dd>' + esc(g.place) + '</dd></dl>' +
      '<ol class="book__next">' +
        '<li><b>' + esc(g.host) + ' messages you</b> by ' + esc(rec.via) + ' the day before, with the exact spot and how to find the group.</li>' +
        (rec.first ? '<li><b>Someone looks out for you.</b> You said it\'s your first time, so the organizer will introduce you.</li>' : '') +
        '<li><b>Can\'t make it?</b> Cancel here so someone else can take the spot.</li>' +
      '</ol>' +
      '<p class="stamp">DEMO. Nothing was sent and no one will contact you.</p>' +
      '<div class="row"><a class="btn" href="community.html#group-list">Find another group</a></div>' +
      '<p class="small"><button class="linkbtn" type="button" data-next="cancel">Cancel my spot</button></p>';
  }
  function grab() { var f = card.querySelector("form"); if (!f) return; st.nick = f.nick.value.trim(); st.via = f.via.value; st.contact = f.contact.value.trim(); st.first = f.first.checked; st.buddy = f.buddy.checked; }
  card.addEventListener("click", function (e) {
    var b;
    if ((b = e.target.closest("[data-i]"))) { st.i = +b.getAttribute("data-i"); card.querySelectorAll("[data-i]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); msg(""); return; }
    if (!(b = e.target.closest("[data-next]"))) return;
    var go = b.getAttribute("data-next");
    if (go === "2" && st.i < 0) return msg("Pick a date first.");
    if (card.querySelector("form")) grab();
    if (go === "send") {
      var f = card.querySelector("form");
      if (!st.nick) return msg("Add a name or nickname so the organizer knows who's coming.");
      if (!st.contact) return msg("Add how the organizer can reach you. In this demo it isn't saved or sent.");
      if (!f.adult.checked) return msg("Groups on Kadua are for adults. If you're under 18, your school guidance office can point you to student groups.");
      if (!f.ok.checked) return msg("Tick the box to agree to share your details with the organizer.");
      var d = dates[st.i], rec = { id: g.id, name: g.name, nick: st.nick, via: st.via, first: st.first, when: dayLabel(d) + ", " + ampm(g.time), ref: "KG-" + Math.random().toString(36).slice(2, 7).toUpperCase() };
      var all = load().filter(function (x) { return x.id !== g.id; }); all.unshift(rec); save(all);
      st.contact = ""; done(rec); card.querySelector("h2").focus({ preventScroll: true }); return;
    }
    if (go === "cancel") { save(load().filter(function (x) { return x.id !== g.id; })); st.i = -1; step1(); card.querySelector("h2").focus({ preventScroll: true }); return; }
    (go === "1" ? step1 : step2)(); card.querySelector("h2").focus({ preventScroll: true });
    if (window.innerWidth < 900) card.scrollIntoView({ block: "start" });
  });
  card.addEventListener("change", function (e) { if (e.target.name === "via") { var l = card.querySelector("[data-via-label]"); if (l) l.textContent = viaLabel(e.target.value); } });
  if (existing) done(existing); else step1();
})();

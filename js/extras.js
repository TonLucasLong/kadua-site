// Kadua Phase 2: chat (Gaby, the Kadua Guide), report form, weekly-letter prompt, paid guides and the
// GCash DEMO checkout, installable app, and the weekly blog. No tracking: everything that is
// remembered stays in this browser's localStorage and can be cleared from the Plans page.
(function () {
  "use strict";
  var cfg = window.KADUA || {};
  var me = document.querySelector('script[src*="js/extras.js"]');
  var ROOT = me ? me.getAttribute("src").replace(/js\/extras\.js.*$/, "") : "";
  var VER = me && /\?v=(\w+)/.test(me.getAttribute("src")) ? RegExp.$1 : "";
  var body = document.body;
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("kadua." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("kadua." + k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem("kadua." + k); } catch (e) {} }
  };
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function parseDate(s) { var p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function peso(n) { return "₱" + Number(n).toLocaleString("en-PH"); }
  function loadScript(src) {
    return new Promise(function (res, rej) {
      if (document.querySelector('script[data-src="' + src + '"]')) return res();
      var s = document.createElement("script"); s.src = ROOT + src + (VER ? "?v=" + VER : ""); s.setAttribute("data-src", src);
      s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
  }
  function post(url, data) {
    return fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || "Request failed"); return j; }); });
  }
  var demoNote = "Demo mode: nothing was sent. Once Kadua's own inbox is connected, this goes straight to the team.";

  // ---------- Prices on any page ----------
  document.querySelectorAll("[data-price]").forEach(function (n) {
    var v = (cfg.prices || {})[n.getAttribute("data-price")]; if (v != null) n.textContent = peso(v);
  });

  // ---------- Weekly blog: a post appears on its publish date ----------
  document.querySelectorAll("[data-publish]").forEach(function (n) {
    if (parseDate(n.getAttribute("data-publish")) > today) n.remove();
  });
  // Topic buttons only for topics that have a live post.
  (function () { var list = document.getElementById("blog-list"); if (!list) return; var live = " ";
    Array.prototype.forEach.call(list.children, function (li) { live += (li.getAttribute("data-tags") || "") + " "; });
    document.querySelectorAll("#blog-tags button[data-tag]").forEach(function (b) { var tg = b.getAttribute("data-tag"); if (tg && live.indexOf(" " + tg + " ") < 0) b.remove(); });
    var tb = document.getElementById("blog-tags"); if (tb && tb.querySelectorAll("button").length <= 2) tb.hidden = true; })();
  document.querySelectorAll("[data-limit]").forEach(function (list) {
    var max = +list.getAttribute("data-limit"); Array.prototype.slice.call(list.children, max).forEach(function (c) { c.remove(); });
  });
  var postGate = document.querySelector("article[data-post-date]");
  if (postGate && parseDate(postGate.getAttribute("data-post-date")) > today) {
    postGate.innerHTML = '<h1>Coming soon</h1><p class="lede">This post goes live on ' + esc(postGate.getAttribute("data-post-date")) + '. New posts come out every Monday.</p><p><a class="btn" href="' + ROOT + 'blog/index.html">Read the latest posts</a></p>';
  }
  var tagBar = document.getElementById("blog-tags"), postList = document.getElementById("blog-list");
  if (tagBar && postList) {
    tagBar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-tag]"); if (!b) return;
      var tag = b.getAttribute("data-tag");
      tagBar.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      Array.prototype.forEach.call(postList.children, function (li) { li.hidden = tag !== "" && (" " + li.getAttribute("data-tags") + " ").indexOf(" " + tag + " ") < 0; });
    });
  }

  // ---------- Entitlements (demo purchases live in this browser only) ----------
  function plusActive() { var p = store.get("plus", null); return !!(p && new Date(p) >= today); }
  function owns(slug) { return plusActive() || store.get("owned", []).indexOf(slug) >= 0; }
  document.querySelectorAll("[data-paid]").forEach(function (wrap) {
    var slug = wrap.getAttribute("data-paid"), tpl = wrap.querySelector("template");
    if (owns(slug) && tpl) {
      wrap.innerHTML = ""; wrap.appendChild(tpl.content.cloneNode(true)); wrap.classList.add("is-open");
      wrap.querySelectorAll("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
      var tag = document.querySelector("[data-owned-note]"); if (tag) tag.hidden = false;
      document.querySelectorAll("[data-buy-box]").forEach(function (b) { b.hidden = true; });
    }
  });
  document.querySelectorAll("[data-owned-badge]").forEach(function (n) { if (owns(n.getAttribute("data-owned-badge"))) n.hidden = false; });
  document.querySelectorAll("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
  var reset = document.querySelector("[data-reset-demo]");
  if (reset) reset.addEventListener("click", function () {
    ["owned", "plus", "subscribed", "snooze", "depth", "giftsUsed", "requests", "groups"].forEach(store.del);
    reset.textContent = "Demo purchases cleared on this device";
  });

  // ---------- Checkout (GCash DEMO: never asks for a number, MPIN, or OTP) ----------
  // Gift codes look like KADUA-AB3D-K: four characters and a check letter, so a code typed on
  // another phone can be checked without a server. Demo only; real codes would be issued server-side.
  var GC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  function giftCheck(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + GC.indexOf(s[i]) + 1) % GC.length; return GC[h]; }
  function newGift() { var s = ""; for (var i = 0; i < 4; i++) s += GC[Math.floor(Math.random() * GC.length)]; return "KADUA-" + s + "-" + giftCheck(s); }
  function giftOk(code) { var m = String(code || "").toUpperCase().replace(/\s+/g, "").match(/^KADUA-?([A-Z2-9]{4})-?([A-Z2-9])$/); return !!(m && giftCheck(m[1]) === m[2]) && m[1]; }
  var co = document.getElementById("checkout");
  if (co && window.KADUA_CATALOG) {
    var params = new URLSearchParams(location.search), key = params.get("item") || "plus";
    var item = window.KADUA_CATALOG[key];
    if (!item) { co.innerHTML = '<p>That item isn\'t available. <a href="' + ROOT + 'plans.html">See the plans</a>.</p>'; }
    else {
      var price = (cfg.prices || {})[item.priceKey], min = price;
      var ref = "KD-DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      var setAmount = function (v) { price = v; co.querySelectorAll("[data-co-amount]").forEach(function (n) { n.textContent = peso(v) + (item.per ? " " + item.per : ""); }); };
      co.querySelector("[data-co-name]").textContent = item.title;
      co.querySelector("[data-co-desc]").textContent = item.desc;
      co.querySelector("[data-co-ref]").textContent = ref;
      setAmount(price);
      var amounts = co.querySelector("[data-co-amounts]"), other = co.querySelector("[data-co-other]"), coMsg = co.querySelector("[data-co-msg]");
      if (!item.flexible && amounts) amounts.remove();  // no input boxes at all on a fixed-price checkout
      if (item.flexible && amounts) {
        amounts.hidden = false;
        var row = amounts.querySelector(".amounts__row"), want = parseInt(params.get("amount"), 10);
        (cfg.supportAmounts || [50, 100, 250, 500]).forEach(function (v) {
          var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = peso(v); b.setAttribute("data-amt", v); row.appendChild(b);
        });
        var pickAmt = function (v) { setAmount(v); row.querySelectorAll("[data-amt]").forEach(function (b) { b.setAttribute("aria-pressed", +b.getAttribute("data-amt") === v); }); coMsg.textContent = ""; };
        pickAmt(want >= min ? want : (cfg.supportAmounts || [100])[1] || min);
        if (want >= min && row.querySelector('[data-amt="' + want + '"]') == null) other.value = want;
        row.addEventListener("click", function (e) { var b = e.target.closest("[data-amt]"); if (b) { other.value = ""; pickAmt(+b.getAttribute("data-amt")); } });
        other.addEventListener("input", function () { var v = parseInt(other.value, 10); if (v >= min) pickAmt(v); else coMsg.textContent = other.value ? "The smallest amount is " + peso(min) + "." : ""; });
      }
      var steps = co.querySelectorAll("[data-step]");
      function go(n) { steps.forEach(function (s) { s.hidden = s.getAttribute("data-step") !== n; }); var h = co.querySelector('[data-step="' + n + '"] h2'); if (h) { h.setAttribute("tabindex", "-1"); h.focus(); } }
      co.addEventListener("click", function (e) {
        var c = e.target.closest("[data-co-copy]");
        if (c) { var code = co.querySelector("[data-co-code]").textContent; if (navigator.clipboard) navigator.clipboard.writeText(code); c.textContent = "Copied"; return; }
        var b = e.target.closest("[data-go]"); if (!b) return; e.preventDefault();
        var n = b.getAttribute("data-go");
        if (n === "2" && item.flexible && !(price >= min)) { coMsg.textContent = "The smallest amount is " + peso(min) + "."; return; }
        if (n === "done") {
          var open = co.querySelector("[data-co-open]"), doneP = co.querySelector("[data-co-done]");
          if (key === "plus" || key === "plus-year") {
            var d = new Date(today), cur = store.get("plus", null);
            if (cur && new Date(cur) > d) d = new Date(cur);
            d.setDate(d.getDate() + (key === "plus-year" ? 365 : 30)); store.set("plus", d.toISOString().slice(0, 10));
            doneP.textContent = "In the demo, Plus is now on for this device until " + d.toISOString().slice(0, 10) + ". At launch you'd also get a receipt by email.";
            open.href = ROOT + "self-care.html#paid"; open.textContent = "Go to your guides";
          } else if (key === "gift") {
            co.querySelector("[data-co-code]").textContent = newGift();
            co.querySelector("[data-co-gift]").hidden = false;
            doneP.textContent = "Your gift is ready. Salamat for giving someone a guide.";
            open.href = ROOT + "self-care.html#paid"; open.textContent = "See the paid guides";
          } else if (key === "support") {
            doneP.textContent = "Salamat for your " + peso(price) + ". It helps keep the hotline checks, listing checks, and the free kit going. At launch you'd get a receipt by email.";
            open.href = ROOT + "index.html"; open.textContent = "Back to Kadua";
          } else {
            var o = store.get("owned", []); if (o.indexOf(key) < 0) o.push(key); store.set("owned", o);
            open.href = ROOT + "kit/" + key + ".html"; open.textContent = "Open your guide";
          }
        }
        go(n);
      });
      go("1");
    }
  }
  // Redeem a gift code on a paid guide (demo: the code is checked on this device only).
  document.querySelectorAll("[data-redeem]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var st = f.querySelector(".kform__status"), id = giftOk(f.code.value);
      if (!id) { st.textContent = "That code doesn't look right. It should look like KADUA-AB3D-K."; return; }
      var used = store.get("giftsUsed", []);
      if (used.indexOf(id) >= 0) { st.textContent = "That code was already used on this device."; return; }
      used.push(id); store.set("giftsUsed", used);
      var o = store.get("owned", []), slug = f.getAttribute("data-redeem"); if (o.indexOf(slug) < 0) o.push(slug); store.set("owned", o);
      st.textContent = "Unlocked. Opening your guide..."; setTimeout(function () { location.reload(); }, 600);
    });
  });

  // ---------- Report form (footer on every page, and inside the chat) ----------
  var CATS = [["wrong-number", "A hotline number is wrong or doesn't connect"], ["directory", "Wrong details on a listing or clinic"],
    ["content", "Something on the site is wrong or harmful"], ["privacy", "Privacy request (see or delete my data)"],
    ["partner", "I'm a professional or organization"], ["other", "Something else"]];
  function reportFields(prefix) {
    return '<label>What is this about?<select name="category" required>' + CATS.map(function (c) { return '<option value="' + c[0] + '">' + c[1] + "</option>"; }).join("") + "</select></label>" +
      '<label>What happened? <span class="muted">(required)</span><textarea name="details" rows="4" required maxlength="2000"></textarea></label>' +
      '<label>Your email, if you want a reply <span class="muted">(optional)</span><input type="email" name="email" autocomplete="email" maxlength="200"></label>' +
      '<p class="muted small">We use your email only to reply about this report, then delete it. See <a href="' + ROOT + 'privacy.html">Your information</a>.</p>' +
      '<p class="form-safety small"><strong>This inbox is not watched 24/7.</strong> If you or someone is in danger, call <a href="tel:911">911</a> or the NCMH line <a href="tel:1553">1553</a>.</p>';
  }
  function sendReport(form, done) {
    var data = { category: form.category.value, details: form.details.value.trim(), email: form.email.value.trim(), page: location.pathname, website: (form.website || {}).value || "" };
    if (!data.details) { form.details.focus(); return; }
    var url = (cfg.endpoints || {}).report, btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    if (!url) { done("Thank you. " + demoNote, "KADUA-REPORT-DEMO"); return; }
    post(url, data).then(function (j) { done("Thank you. Your report is in, and the team will look at it.", j.ref); })
      .catch(function () { btn.disabled = false; done("That didn't go through. Please try again in a minute" + (cfg.contactEmail ? ", or write to " + cfg.contactEmail : "") + ".", null, true); });
  }
  var dlg = null;
  function openReport(trigger) {
    if (!dlg) {
      dlg = el('<dialog class="kdialog" aria-labelledby="report-title"><form class="kform" method="dialog" novalidate>' +
        '<div class="kdialog__head"><h2 id="report-title">Report a problem or contact us</h2><button class="kx" type="button" data-close aria-label="Close">&times;</button></div>' +
        reportFields() + '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<div class="row"><button class="btn" type="submit">Send</button><button class="btn btn--ghost" type="button" data-close>Cancel</button></div>' +
        '<p class="kform__status" role="status"></p></form></dialog>');
      document.body.appendChild(dlg);
      dlg.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", function () { dlg.close(); }); });
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
      var f = dlg.querySelector("form");
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        sendReport(f, function (msg, ref, failed) {
          f.querySelector(".kform__status").textContent = msg + (ref ? " Reference: " + ref + "." : "");
          if (!failed) { f.querySelectorAll("select,textarea,input").forEach(function (x) { x.disabled = true; }); }
        });
      });
      dlg.addEventListener("close", function () { if (dlg._t) dlg._t.focus(); });
    }
    var f2 = dlg.querySelector("form"); f2.reset(); f2.querySelectorAll("select,textarea,input,button").forEach(function (x) { x.disabled = false; });
    f2.querySelector(".kform__status").textContent = "";
    var cat = trigger && trigger.getAttribute("data-report"); if (cat) f2.category.value = cat;
    dlg._t = trigger;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    f2.category.focus();
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-report]"); if (!t) return; e.preventDefault(); openReport(t);
  });

  // ---------- Weekly letter: inline forms and the depth-triggered card ----------
  function subscribe(form, done) {
    var email = form.email.value.trim();
    if (!form.email.checkValidity() || !email) { form.email.focus(); return done("Please enter a working email address.", true); }
    if (form.consent && !form.consent.checked) { form.consent.focus(); return done("Please tick the box so we know it's okay to email you.", true); }
    var url = (cfg.endpoints || {}).subscribe;
    if (!url) { store.set("subscribed", true); return done("You're on the list. " + demoNote); }
    post(url, { email: email, consent: true, source: location.pathname, website: (form.website || {}).value || "" })
      .then(function () { store.set("subscribed", true); done("You're on the list. The next letter comes on Monday."); })
      .catch(function () { done("That didn't go through. Please try again in a minute.", true); });
  }
  function letterForm(id) {
    return '<form class="kletter" novalidate data-subscribe>' +
      '<label for="' + id + '" class="visually-hidden">Email address</label>' +
      '<div class="kletter__row"><input id="' + id + '" type="email" name="email" placeholder="you@email.com" autocomplete="email" required maxlength="200"><button class="btn btn--sm" type="submit">Subscribe</button></div>' +
      '<label class="kcheck"><input type="checkbox" name="consent" required><span>Email me Kadua\'s weekly letter. I can unsubscribe any time. <a href="' + ROOT + 'privacy.html">How we handle your email</a>.</span></label>' +
      '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<p class="kform__status" role="status"></p></form>';
  }
  document.querySelectorAll("[data-letter]").forEach(function (slot, i) { slot.innerHTML = letterForm("letter-" + i); });
  document.addEventListener("submit", function (e) {
    var f = e.target.closest("form[data-subscribe]"); if (!f) return; e.preventDefault();
    subscribe(f, function (msg, bad) {
      f.querySelector(".kform__status").textContent = msg;
      if (!bad) { f.querySelectorAll("input,button").forEach(function (x) { x.disabled = true; }); var c = f.closest(".subcard"); if (c) setTimeout(function () { c.remove(); }, 6000); }
    });
  });

  // Depth tracking, counted on this device only. The card never shows on help pages,
  // in the first minute of a visit, while the chat is open, or after "Not now" for 30 days.
  var sp = cfg.subscribePrompt || {}, depth = store.get("depth", { pages: 0, reads: [] });
  var path = location.pathname;
  if (sessionStorage.getItem("kadua.last") !== path) { depth.pages++; sessionStorage.setItem("kadua.last", path); }
  if (!sessionStorage.getItem("kadua.start")) sessionStorage.setItem("kadua.start", String(Date.now()));
  store.set("depth", depth);
  var reading = document.querySelector("article[data-read]");
  var activeSecs = 0, lastActive = Date.now(), counted = false;
  // Reading progress bar on posts and guides.
  var bar = document.querySelector(".readbar span");
  if (bar && reading) {
    var tick = false;
    var paint = function () { tick = false; var r = reading.getBoundingClientRect(), total = r.height - window.innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1; bar.style.setProperty("--p", p.toFixed(3)); };
    window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(paint); } }, { passive: true });
    paint();
  }
  ["scroll", "keydown", "pointermove", "touchstart"].forEach(function (ev) { window.addEventListener(ev, function () { lastActive = Date.now(); }, { passive: true }); });
  function chatOpen() { return body.classList.contains("chat-open"); }
  function eligible() {
    if (body.classList.contains("is-help") || body.classList.contains("no-prompt")) return false;
    if (store.get("subscribed", false) || sessionStorage.getItem("kadua.prompted")) return false;
    var snooze = store.get("snooze", null); if (snooze && new Date(snooze) > new Date()) return false;
    if (Date.now() - Number(sessionStorage.getItem("kadua.start")) < 60000 || chatOpen()) return false;
    return depth.pages >= (sp.pages || 4) || depth.reads.length >= (sp.reads || 2) || activeSecs >= (sp.readSeconds || 180);
  }
  function showCard() {
    sessionStorage.setItem("kadua.prompted", "1");
    var card = el('<aside class="subcard" role="dialog" aria-labelledby="subcard-t" aria-describedby="subcard-d">' +
      '<button class="kx" type="button" aria-label="Close">&times;</button>' +
      '<p class="subcard__kicker">Kadua weekly letter</p><h2 id="subcard-t">One useful read every Monday</h2>' +
      '<p id="subcard-d">You\'ve been reading for a while. Want the new guide or post in your inbox each week? Free, short, and no spam.</p>' +
      letterForm("subcard-email") + '<button class="subcard__later" type="button">Not now</button></aside>');
    function later() { var d = new Date(); d.setDate(d.getDate() + (sp.snoozeDays || 30)); store.set("snooze", d.toISOString()); card.remove(); }
    card.querySelector(".kx").addEventListener("click", later);
    card.querySelector(".subcard__later").addEventListener("click", later);
    card.addEventListener("keydown", function (e) { if (e.key === "Escape") later(); });
    document.body.appendChild(card);
    requestAnimationFrame(function () { card.classList.add("is-in"); });
  }
  setInterval(function () {
    if (!document.hidden && Date.now() - lastActive < 30000 && reading) activeSecs++;
    if (reading && !counted) {
      var r = reading.getBoundingClientRect(), seen = (window.innerHeight - r.top) / r.height;
      if (seen >= 0.75) { counted = true; var slug = reading.getAttribute("data-read"); if (depth.reads.indexOf(slug) < 0) { depth.reads.push(slug); store.set("depth", depth); } }
    }
    if (!document.querySelector(".subcard") && eligible()) showCard();
  }, 1000);

  // ---------- Installable app ----------
  var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (standalone) body.classList.add("is-app");
  // ---------- Low data: offline saving and text-only mode ----------
  // The service worker saves the crisis basics on the first visit. The rest of the guides are saved
  // only on a fast connection that isn't in data-saver mode, or when the person asks on Get the app.
  var conn = navigator.connection || {}, lite = store.get("lite", false) || !!conn.saveData;
  function setLite(on) {
    lite = on; document.documentElement.classList.toggle("lite", on);
    if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ type: "lite", on: on });
  }
  setLite(lite);
  function saveAll(onProgress) {
    return navigator.serviceWorker.ready.then(function (reg) {
      return new Promise(function (res) {
        var ch = new MessageChannel();
        ch.port1.onmessage = function (e) { if (e.data.type === "progress" && onProgress) onProgress(e.data.done, e.data.total); if (e.data.type === "saved") res(); };
        (reg.active || navigator.serviceWorker.controller).postMessage({ type: "save-all" }, [ch.port2]);
      });
    });
  }
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(ROOT + "sw.js").then(function () {
        setLite(lite);
        var fast = !/2g/.test(conn.effectiveType || "") && !conn.saveData && !lite;
        if (fast && store.get("savedAll", "") !== VER) setTimeout(function () { saveAll().then(function () { store.set("savedAll", VER); }); }, 4000);
      }).catch(function () {});
    });
  }
  var saveBtn = document.querySelector("[data-save-all]");
  if (saveBtn) {
    var status = document.querySelector("[data-save-status]"), kb = function (n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.round(n / 1024) + " KB"; };
    loadScript("data/offline-size.js").then(function () {
      var z = window.KADUA_OFFLINE || {};
      document.querySelectorAll("[data-offline-size]").forEach(function (n) { var v = z[n.getAttribute("data-offline-size")]; if (v) n.textContent = kb(v); });
    }).catch(function () {});
    if (store.get("savedAll", "") === VER) { saveBtn.disabled = true; saveBtn.textContent = "Every guide is saved on this phone"; }
    saveBtn.addEventListener("click", function () {
      if (!("serviceWorker" in navigator)) { status.textContent = "This browser can't save pages for offline use. The hotlines on Immediate Help still work with phone signal."; return; }
      saveBtn.disabled = true; status.textContent = "Saving...";
      saveAll(function (d, t) { status.textContent = "Saving " + d + " of " + t + "..."; }).then(function () {
        store.set("savedAll", VER); saveBtn.textContent = "Every guide is saved on this phone"; status.textContent = "Done. The guides now open without signal.";
      });
    });
  }
  document.querySelectorAll("[data-lite]").forEach(function (b) {
    b.checked = lite;
    b.addEventListener("change", function () { store.set("lite", b.checked); setLite(b.checked); });
  });
  var deferred = null, ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; document.querySelectorAll("[data-install]").forEach(function (b) { b.hidden = false; }); });
  document.querySelectorAll("[data-install]").forEach(function (b) {
    if (standalone) { b.hidden = false; b.disabled = true; b.textContent = "Kadua is installed on this device"; return; }
    b.addEventListener("click", function () {
      if (deferred) { deferred.prompt(); deferred.userChoice.then(function () { deferred = null; }); return; }
      var help = document.getElementById(ios ? "install-ios" : "install-other"); if (help) { help.hidden = false; help.scrollIntoView({ behavior: "smooth", block: "center" }); }
    });
  });
  if (ios) document.querySelectorAll("[data-ios-first]").forEach(function (n) { n.hidden = false; });
  // iPhone has no install pop-up, so the picture steps ARE the install: show them at once, drop the button.
  if (ios && !standalone) {
    var iosHelp = document.getElementById("install-ios");
    if (iosHelp) { iosHelp.hidden = false; document.querySelectorAll("[data-install]").forEach(function (b) { b.hidden = true; }); }
  }
  var apk = document.querySelector("[data-apk]");
  if (apk) {
    if ((cfg.app || {}).apkUrl) { apk.href = cfg.app.apkUrl; apk.hidden = false; }
    else if (ios) { apk.remove(); }
    else { var p = document.createElement("p"); p.className = "form-note"; p.textContent = "The Android download (APK) is published together with the Kadua domain. Until then, use Install above: it gives you the same app."; apk.replaceWith(p); }
  }

  // ---------- Kadua Guide chat, with Gaby ----------
  if (body.classList.contains("is-help")) return;
  // Gaby, the guide's mascot: a shaded SVG (gradients give the 3D, clay look) animated with CSS in
  // css/extras.css. The gradients live once in a hidden sprite: a gradient inside an SVG that is
  // display:none stops painting everywhere, and the launcher is hidden on phones.
  var GABY_DEFS = '<svg class="gaby-defs" aria-hidden="true" focusable="false" width="0" height="0"><defs>' +
    '<radialGradient id="gb-body" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#dcedff"/><stop offset=".5" stop-color="#8dc2ff"/><stop offset="1" stop-color="#5a95e2"/></radialGradient>' +
    '<linearGradient id="gb-foot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8dc2ff"/><stop offset="1" stop-color="#5a95e2"/></linearGradient>' +
    '<radialGradient id="gb-face" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="#5592de"/><stop offset=".55" stop-color="#3770bf"/><stop offset="1" stop-color="#244f8f"/></radialGradient>' +
    '<radialGradient id="gb-eye" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#f7ffd9"/><stop offset=".5" stop-color="#cef26d"/><stop offset="1" stop-color="#a3ca38"/></radialGradient>' +
    '<radialGradient id="gb-cheek"><stop offset=".7" stop-color="#ffb7df"/><stop offset="1" stop-color="#ffb7df" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="gb-leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#edff9c"/><stop offset="1" stop-color="#b2da30"/></linearGradient>' +
    '<radialGradient id="gb-shadow"><stop offset="0" stop-color="#1f4f8f" stop-opacity=".38"/><stop offset="1" stop-color="#1f4f8f" stop-opacity="0"/></radialGradient>' +
    '</defs></svg>';
  var GABY_EAR = '<path d="M29 35 L46 41 L30.5 50 Z" fill="url(#gb-body)" stroke="url(#gb-body)" stroke-width="8" stroke-linejoin="round"/>' +
    '<path d="M30.8 37.8 L41.5 42 L32.6 47 Z" fill="#3770bf" stroke="#3770bf" stroke-width="4" stroke-linejoin="round"/>';
  var GABY_BODY = '<ellipse class="g-shadow" cx="60" cy="108" rx="30" ry="4.5" fill="url(#gb-shadow)"/><g class="g-hop"><g class="g-bob">' +
    '<g class="g-sprout"><path d="M60 41C60 36.5 59.6 33.5 60.2 29.5" fill="none" stroke="#b5db3a" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M59.2 35.6C57.6 28.6 52.6 24.6 46.6 24.4C46.4 30.8 50.8 35.4 59.2 35.6Z" fill="url(#gb-leaf)"/>' +
    '<path d="M60.6 32.6C61.8 25.6 66.4 21.8 74.6 21.9C75 28.8 70.2 33.4 60.6 32.6Z" fill="url(#gb-leaf)"/>' +
    '<path d="M57.6 34.4C55 30.4 52 27.6 48.6 26.2M62.2 31.4C65 27.6 68.4 25 72.6 23.8" fill="none" stroke="#f6ffd6" stroke-width=".9" stroke-linecap="round" opacity=".8"/></g>' +
    '<g class="g-ear">' + GABY_EAR + '</g><g transform="translate(120 0) scale(-1 1)"><g class="g-ear g-ear--r">' + GABY_EAR + '</g></g>' +
    '<rect x="33" y="86" width="15" height="19" rx="7.5" fill="url(#gb-foot)"/><rect x="72" y="86" width="15" height="19" rx="7.5" fill="url(#gb-foot)"/>' +
    '<ellipse cx="60" cy="70" rx="37" ry="31" fill="url(#gb-body)"/>' +
    '<ellipse cx="44" cy="50" rx="11" ry="4.6" fill="#fff" opacity=".5" transform="rotate(-28 44 50)"/>' +
    '<ellipse cx="60" cy="68" rx="28" ry="23.5" fill="url(#gb-face)"/>' +
    '<ellipse cx="60" cy="68" rx="28" ry="23.5" fill="none" stroke="#1d4480" stroke-opacity=".35" stroke-width="1.2"/>' +
    '<g class="g-look"><g class="g-eyes"><ellipse cx="48" cy="63" rx="7.3" ry="9.5" fill="url(#gb-eye)"/><ellipse cx="72" cy="63" rx="7.3" ry="9.5" fill="url(#gb-eye)"/>' +
    '<circle cx="45.6" cy="59" r="2.2" fill="#fff"/><circle cx="69.6" cy="59" r="2.2" fill="#fff"/>' +
    '<circle cx="50.2" cy="67.6" r="1" fill="#fff" opacity=".8"/><circle cx="74.2" cy="67.6" r="1" fill="#fff" opacity=".8"/></g></g>' +
    '<ellipse class="g-cheek" cx="36.5" cy="77" rx="6.4" ry="5" fill="url(#gb-cheek)"/><ellipse class="g-cheek" cx="83.5" cy="77" rx="6.4" ry="5" fill="url(#gb-cheek)"/>' +
    '</g></g>';
  function gaby(cls) { return '<svg class="gaby ' + (cls || "") + '" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' + GABY_BODY + "</svg>"; }
  document.body.appendChild(el(GABY_DEFS));
  var launcher = el('<button class="chat-launch" type="button" aria-haspopup="dialog" aria-controls="kchat">' + gaby("gaby--btn") + '<span>Ask Gaby</span></button>');
  document.body.appendChild(launcher);
  var panel = null, bot = null, log, input, chips;
  function bold(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }
  function scrollLog() { log.scrollTop = log.scrollHeight; }
  // Gaby's avatar sits beside her messages like a profile picture. CSS shows it only on the last
  // message of each run. Every avatar blinks and bobs on its own random timing (so they never move
  // in sync) and reacts when tapped. It is a mouse/touch extra: keyboard users get the same
  // reactions on the header and first-message Gaby, which are real buttons.
  function avatar(cls) { return '<span class="msg__av" aria-hidden="true" style="--d:-' + (Math.random() * 5).toFixed(2) + 's">' + gaby("gaby--av is-live " + (cls || "")) + "</span>"; }
  function liveAvatar(m) { log.querySelectorAll(".msg__av .gaby.is-live").forEach(function (g) { if (!m.contains(g)) g.classList.remove("is-live"); }); }
  // Tap Gaby (the big one on the first message, or the header one) and she reacts: a jump, a 3D
  // spin, a wiggle, the sprout blooming, a blush with hearts, in turn. Nothing under reduced motion.
  var REACT = ["jump", "spin", "wiggle", "bloom", "love"], reactN = 0;
  function react(btn) {
    var g = btn.querySelector(".gaby"); if (!g || reduce) return;
    var name = REACT[reactN++ % REACT.length];
    g.classList.remove("is-happy"); REACT.forEach(function (x) { g.classList.remove("do-" + x); });
    void g.getBoundingClientRect();
    g.classList.add("do-" + name);
    clearTimeout(btn._t); btn._t = setTimeout(function () { g.classList.remove("do-" + name); }, 1200);
    var glyph = name === "love" ? "\u2665" : "\u2726", colors = ["#ff8fc8", "#8dc2ff", "#3770bf", "#b5db3a"];
    for (var i = 0; i < 7; i++) {
      var sp = document.createElement("span"); sp.className = "gaby-spark"; sp.setAttribute("aria-hidden", "true"); sp.textContent = glyph;
      sp.style.setProperty("--dx", Math.round(Math.random() * 110 - 55) + "px");
      sp.style.setProperty("--dy", Math.round(-30 - Math.random() * 60) + "px");
      sp.style.setProperty("--rot", Math.round(Math.random() * 80 - 40) + "deg");
      sp.style.color = colors[i % colors.length];
      btn.appendChild(sp); setTimeout(function (n) { return function () { n.remove(); }; }(sp), 1100);
    }
  }
  function say(who, html, extra) {
    var m = el('<div class="msg msg--' + who + '">' + (who === "bot" ? avatar() : "") + '<div class="msg__b">' + html + "</div></div>");
    if (who === "bot") liveAvatar(m);
    if (extra) m.appendChild(extra);
    log.appendChild(m); scrollLog(); return m;
  }
  function linkRow(links) {
    if (!links || !links.length) return null;
    var r = el('<div class="msg__links"></div>');
    links.forEach(function (l) { r.appendChild(el('<a class="btn btn--ghost btn--sm" href="' + ROOT + esc(l.href) + '">' + esc(l.label) + "</a>")); });
    return r;
  }
  // Replies follow the language the person typed: "en", "fil" (Filipino) or "tl" (Taglish).
  // Taglish falls back to Filipino, then English, if a text has no Taglish version yet.
  function L3(lang, en, fil, tl) { return lang === "tl" ? (tl || fil || en) : lang === "fil" ? (fil || en) : en; }
  function ans(o, lang) { return L3(lang, o.a, o.a_fil, o.a_tl); }
  function setChips(ids) {
    chips.innerHTML = "";
    (ids || []).forEach(function (id) {
      var it = bot && bot.byId[id]; if (!it) return;
      var label = L3(lastLang, it.chip, it.chip_fil, it.chip_tl) || it.q[0];
      var b = el('<button type="button" class="chip">' + esc(label) + "</button>");
      b.addEventListener("click", function () { say("me", esc(label)); chips.innerHTML = ""; calm = false; lastType = "intent"; lastId = it.id; typeThen(lenOf(it, lastLang), function () { answerIntent(it, lastLang); }); afterReply({ type: "intent", intent: it }); });
      chips.appendChild(b);
    });
  }
  function crisisCard() {
    var c = el('<div class="msg__crisis"></div>');
    (window.KADUA_HOTLINES || []).forEach(function (h) {
      var g = el('<div class="hl"><b>' + esc(h.name) + '</b><span>' + esc(h.note) + '</span><div class="hl__tels"></div></div>');
      h.lines.forEach(function (l) { g.querySelector(".hl__tels").appendChild(el('<a class="tel tel--sm" href="tel:' + esc(l.tel) + '">' + esc(l.label) + "</a>")); });
      c.appendChild(g);
    });
    c.appendChild(el('<a class="btn btn--sm" href="' + ROOT + 'immediate-help.html">Open Immediate Help</a>'));
    return c;
  }
  // Gaby's moods: thinking while a reply is on its way, happy on friendly moments, calm (slow
  // breathing, no bouncing) after a crisis card. All motion stops under reduced motion.
  var HAPPY = ["greeting", "thanks", "feel-better", "gaby-name", "gaby-what", "gaby-love", "hug", "bye"], moodTimer = 0, calm = false;
  function setMood(m) {
    if (!panel) return;
    clearTimeout(moodTimer);
    panel.querySelectorAll(".gaby").forEach(function (g) { g.classList.remove("is-thinking", "is-happy", "is-calm", "is-listening"); if (m) g.classList.add("is-" + m); });
    if (m === "happy") moodTimer = setTimeout(function () { setMood(calm ? "calm" : null); }, 1600);
  }
  function crisis(lang) {
    calm = true; setMood("calm");
    var t = L3(lang,
      "Thank you for telling me. I'm an automated helper, not a person, so I can't stay with you, but these lines have real people answering right now, 24/7. <strong>Please call one of them.</strong> If you're in danger this minute, call 911.",
      "Salamat at sinabi mo ito. Automated helper lang ako, hindi tao, at hindi kita masasamahan sa tawag, pero may mga taong sasagot ngayon mismo, 24/7. <strong>Tumawag ka sa isa sa mga ito.</strong> Kung may panganib na ngayon, 911.",
      "Thank you for telling me. Automated helper lang ako, hindi tao, so hindi kita masasamahan, pero may real people na sumasagot sa mga lines na ito right now, 24/7. <strong>Please tumawag ka sa isa sa kanila.</strong> Kung in danger ka ngayon mismo, call 911.");
    say("bot", t, crisisCard());
    chips.innerHTML = "";
    var safeT = L3(lang, "I'm safe. I have another question.", "Ligtas ako. May iba akong tanong.", "Safe ako. May iba akong tanong.");
    var b = el('<button type="button" class="chip">' + safeT + "</button>");
    b.addEventListener("click", function () { say("me", safeT); chips.innerHTML = ""; lastType = ""; lastId = ""; typeThen(80, function () { say("bot", L3(lang, "Okay. Ask me anything about Kadua, finding help, or the self-care guides.", "Sige. Magtanong ka tungkol sa Kadua, paghahanap ng tulong, o sa mga self-care guide.", "Sige. Ask ka lang about Kadua, paghanap ng help, or 'yung self-care guides.")); setChips(bot.kb.welcome.next); }); });
    chips.appendChild(b);
  }
  function reportInChat() {
    var f = el('<form class="kform kform--chat" novalidate>' + reportFields() + '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn--sm" type="submit">Send report</button><p class="kform__status" role="status"></p></form>');
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      sendReport(f, function (msg, ref, failed) {
        f.querySelector(".kform__status").textContent = msg + (ref ? " Reference: " + ref + "." : "");
        if (!failed) f.querySelectorAll("select,textarea,input,button").forEach(function (x) { x.disabled = true; });
        scrollLog();
      });
    });
    return f;
  }
  // "May clinic ba sa Bacoor?": answer from the checked list in data/clinics.js, nearest first,
  // and link to the Free consult map already filtered to that area. Never invents a clinic.
  var MAP_AREAS = ["Metro Manila", "Cavite", "Laguna", "Pampanga"];
  function kmBetween(a, b) { var r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 12742 * Math.asin(Math.sqrt(h)); }
  function placeAnswer(r) {
    var pl = r.place, fil = r.lang !== "en", tl = r.lang === "tl", C = window.KADUA_CLINICS || [];
    var where = function (c) { if (c.lat != null) return c; var g = bot.placeByName(c.city); return g && g.lat != null ? g : null; };
    var freeFor = function (c) {
      if (c.free === "residents") return fil ? "libre para sa taga-" + c.city : "free for " + c.city + " residents";
      if (c.free === "referral") return fil ? "libre, kailangan ng referral" : "free, by referral";
      return fil ? "libre" : "free";
    };
    var line = function (c, km) { return "**" + c.name + "**" + (c.city !== pl.n && c.city !== "Online" ? ", " + c.city : "") + " (" + freeFor(c) + (km ? ", ~" + Math.round(km) + " km" : "") + ")"; };
    var inCity = C.filter(function (c) { return c.city === pl.n; });
    var list = [], head;
    if (inCity.length) {
      list = inCity.map(function (c) { return line(c); });
      head = tl ? "Yes. Sa " + pl.n + ", may checked free consultation sa list:" : fil ? "Oo. Sa " + pl.n + ", may na-check kaming libreng konsulta:" : "Yes. In " + pl.n + ", the list has a checked free consultation:";
    } else if (pl.prov && !pl.far) {
      var inProv = C.filter(function (c) { return c.province === pl.p; });
      list = inProv.map(function (c) { return line(c); });
      head = inProv.length
        ? (tl ? "Sa " + pl.n + ", ito 'yung checked free consultations:" : fil ? "Sa " + pl.n + ", ito ang mga na-check naming libreng konsulta:" : "In " + pl.n + ", these free consultations are checked:")
        : (fil ? "Wala pa kaming na-check na libreng clinic sa " + pl.n + "." : "We haven't checked a free clinic in " + pl.n + " yet.");
    } else if (pl.lat != null) {
      // Nearby, but residents-only clinics in another city don't count: they wouldn't take this person.
      var near = C.filter(function (c) { return c.city !== "Online" && c.free !== "residents" && where(c); })
        .map(function (c) { return { c: c, km: kmBetween(pl, where(c)) }; })
        .filter(function (x) { return x.km <= 45; })
        .sort(function (a, b) { return a.km - b.km; }).slice(0, 3);
      list = near.map(function (x) { return line(x.c, x.km); });
      head = near.length
        ? (fil ? "Wala pa kaming na-check na libreng clinic mismo sa " + pl.n + ". Ang pinakamalapit sa listahan:" : "We haven't checked a free clinic in " + pl.n + " itself yet. The nearest on the list:")
        : (fil ? "Wala pa kaming na-check na libreng clinic malapit sa " + pl.n + "." : "We haven't checked a free clinic near " + pl.n + " yet.");
    } else {
      head = fil ? "Wala pa kaming na-check na clinic sa " + (r.said || pl.n) + ". Doon, magtanong sa city o municipal health office (RHU) o sa psychiatry department ng provincial hospital." :
        "We haven't checked clinics in " + (r.said || pl.n) + " yet. There, ask your city or municipal health office (RHU) or the psychiatry department of the provincial hospital.";
    }
    var online = tl ? "Kahit saan ka: may **free online consults** sa NCMH (adults) at sa Ateneo Bulatao Center (18 and up)." : fil ? "Kahit saan ka: **libreng online consult** sa NCMH (adults) at sa Ateneo Bulatao Center (18 pataas)." : "Wherever you are: **free online consults** from NCMH (adults) and the Ateneo Bulatao Center (18 and up).";
    var spec = r.specialist ? (fil ? "Para sa private psychiatrist o psychologist, sample pa lang ang nasa directory namin. Tanungin ang ospital sa lugar ninyo kung may psychiatry o psychology department." :
      "For a private psychiatrist or psychologist, our directory only has samples for now. Ask the nearest hospital whether it has a psychiatry or psychology department.") : "";
    var txt = head + (list.length ? "\n• " + list.join("\n• ") : "") + "\n\n" + online + (spec ? " " + spec : "") + (tl ? " Call ka muna bago pumunta." : fil ? " Tumawag muna bago pumunta." : " Call ahead before you go.");
    var links = [];
    if (MAP_AREAS.indexOf(pl.p) >= 0) links.push({ label: fil ? "Tingnan sa mapa (" + pl.p + ")" : "See them on the map (" + pl.p + ")", href: "free-consult.html?province=" + encodeURIComponent(pl.p) + (inCity.length ? "&city=" + encodeURIComponent(pl.n) : "") });
    links.push({ label: fil ? "Libreng online consult" : "Free online consults", href: "free-consult.html?province=Online" });
    if (r.specialist) links.push({ label: fil ? "Directory ng professionals" : "Professional directory", href: "find-support.html" });
    say("bot", bold(txt).replace(/\n/g, "<br>"), linkRow(links));
    setChips(["consult-tips", "free-consult-online", "therapy-cost"]);
  }
  // Safety net: rules can misread a crisis written in words nobody planned for, so every reply to
  // a feeling (and the "no answer" reply) carries a one-tap call button, not only a sentence.
  function callRow(lang, extra) {
    var r = el('<div class="msg__links msg__links--call"><a class="tel tel--sm" href="tel:1553">' + L3(lang, "Call 1553 (24/7)", "Tumawag sa 1553 (24/7)", "Call 1553 (24/7)") + "</a></div>");
    if (extra) [].slice.call(extra.children).forEach(function (c) { r.appendChild(c); });
    return r;
  }
  function answerIntent(it, lang) {
    var a = ans(it, lang);
    var extra = null;
    if (it.action === "crisis-card") extra = crisisCard();
    else if (it.action === "report") extra = reportInChat();
    else extra = linkRow(it.links);
    if (!it.action && (it.call || bot.warm[it.id] && it.id !== "thanks" && it.id !== "how-are-you")) extra = callRow(lang, extra);
    say("bot", bold(a), extra);
    setChips(it.next && it.next.length ? it.next : bot.kb.welcome.next);
    setMood(HAPPY.indexOf(it.id) >= 0 ? "happy" : (calm ? "calm" : null));
  }
  // Long chat: Gaby is a program, so after a long or heavy talk she hands off to real places from
  // the checked list (data/clinics.js, chosen in js/guide-bot.js) and the hotlines. Never invents one.
  function handoff() {
    var lc = bot.kb.longChat, fil = lastLang !== "en", tl = lastLang === "tl", place = bot.s && bot.s.place;
    var pick = bot.facilitiesFor(window.KADUA_CLINICS || [], place, 3);
    var card = el('<div class="msg__places"></div>');
    if (pick.near) card.appendChild(el('<p class="pl__head">' + esc((tl && lc.near_tl ? lc.near_tl : fil ? lc.near_fil : lc.near).replace("{place}", place.n)) + "</p>"));
    pick.list.forEach(function (x) {
      var c = x.c, free = c.free === "residents" ? (fil ? "libre para sa taga-" : "free for residents of ") + c.city : c.free === "referral" ? (fil ? "libre, may referral" : "free, by referral") : (fil ? "libre" : "free");
      var where = c.city === "Online" ? "Online" : c.city;
      var p = el('<div class="pl"><b>' + esc(c.name) + '</b><span>' + esc(where + " · " + free + (x.km ? " · ~" + Math.round(x.km) + " km" : "")) + '</span><div class="pl__acts"></div></div>');
      var acts = p.querySelector(".pl__acts");
      if (c.phones && c.phones[0]) acts.appendChild(el('<a class="btn btn--sm" href="tel:' + esc(c.phones[0].tel) + '">' + (fil ? "Tumawag" : "Call") + "</a>"));
      if (c.link) acts.appendChild(el('<a class="btn btn--ghost btn--sm" href="' + esc(c.link) + '" target="_blank" rel="noopener">' + esc(c.linkLabel || (fil ? "Paano mag-book" : "How to book")) + "</a>"));
      card.appendChild(p);
    });
    card.appendChild(el('<a class="btn btn--sm" href="' + ROOT + 'free-consult.html">' + (fil ? "Lahat ng libreng konsulta" : "All free consults") + "</a>"));
    say("bot", bold(tl && lc.a_tl ? lc.a_tl : fil ? lc.a_fil : lc.a), card);
    say("bot", bold(tl && lc.after_a_tl ? lc.after_a_tl : fil ? lc.after_a_fil : lc.after_a));
    setChips(lc.next);
  }
  function afterReply(r) { if (bot.note(r)) typeThen(400, handoff); }
  // A short typing pause so replies read like a conversation, not a flash. The header still says
  // plainly that this is an automated helper. Crisis replies never wait: they show at once.
  var lastLang = "en", lastType = "", lastId = "", gen = 0, queue = Promise.resolve(), reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function lenOf(it, lang) { return (ans(it, lang) || "").length; }
  function typeThen(chars, fn) {
    var ms = Math.max(600, Math.min(1500, 400 + chars * 5));
    var g = gen;
    queue = queue.then(function () {
      if (g !== gen) return;
      return new Promise(function (res) {
        setMood("thinking");
        var dots = el('<div class="msg msg--bot msg--typing" role="status" aria-label="Gaby is typing">' + avatar("is-thinking") + '<div class="msg__b"><span></span><span></span><span></span></div></div>');
        log.appendChild(dots); liveAvatar(dots); scrollLog();
        setTimeout(function () { dots.remove(); setMood(calm ? "calm" : null); if (g === gen) fn(); res(); }, reduce ? Math.min(ms, 500) : ms);
      });
    });
  }
  function handle(text) {
    say("me", esc(text));
    // The guide knows what it just said: a typed "oo" right after the direct question about suicide is
    // the answer to it, "joke lang" after the hotline card is not a laugh, "ulit" repeats the last answer.
    var r = bot.reply(text, lastLang, { after: lastType, afterId: lastId });
    lastType = r.type; lastId = r.type === "intent" ? r.intent.id : r.type;
    if (r.lang) lastLang = r.lang;
    if (r.type === "crisis" || r.type === "concern") {
      bot.note(r); gen++; queue = Promise.resolve(); log.querySelectorAll(".msg--typing").forEach(function (d) { d.remove(); });
      if (r.type === "crisis") return crisis(r.lang);
      // Heavy but unclear: answer at once, ask directly, and keep the hotlines one tap away.
      var cr = bot.kb.concernReply, cl = r.lang;
      var row = el('<div class="msg__links"><a class="tel tel--sm" href="tel:1553">' + L3(cl, "Call 1553", "Tumawag sa 1553", "Call 1553") + '</a><a class="btn btn--ghost btn--sm" href="' + ROOT + 'immediate-help.html">' + L3(cl, "More hotlines", "Iba pang hotline", "More hotlines") + "</a></div>");
      say("bot", bold(ans(cr, cl)), row);
      return setChips(cr.next);
    }
    chips.innerHTML = ""; calm = false;
    if (r.type === "intent") typeThen(lenOf(r.intent, r.lang), function () { answerIntent(r.intent, r.lang); });
    else if (r.type === "place") typeThen(500, function () { placeAnswer(r); });
    else if (r.type === "feelings") { var fe = bot.kb.feelings; typeThen(lenOf(fe, r.lang), function () { say("bot", bold(ans(fe, r.lang)), callRow(r.lang)); setChips(fe.next); }); }
    else {
      var fb = bot.kb.fallback;
      typeThen(lenOf(fb, r.lang), function () {
        say("bot", bold(ans(fb, r.lang)), callRow(r.lang));
        setChips((r.alts && r.alts.length ? r.alts : []).concat(fb.next || []).filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 4));
      });
    }
    afterReply(r);
  }
  function build() {
    panel = el('<div class="kchat" id="kchat" role="dialog" aria-modal="false" aria-labelledby="kchat-t">' +
      '<div class="kchat__head"><div class="kchat__who"><button type="button" class="gaby-tap gaby-tap--head" aria-label="Tap Gaby">' + gaby("gaby--head") + '</button><div><h2 id="kchat-t">Gaby</h2><p>Kadua\'s guide. A program, not a person. Nothing you type is saved.</p></div></div><button class="kx" type="button" aria-label="Close chat">&times;</button></div>' +
      '<div class="kchat__log" aria-live="polite"></div><div class="kchat__chips"></div>' +
      '<form class="kchat__form"><label for="kchat-in" class="visually-hidden">Your message</label><input id="kchat-in" type="text" autocomplete="off" maxlength="600" placeholder="Type in English, Filipino, or Taglish"><button class="btn btn--sm" type="submit">Send</button></form>' +
      '<a class="kchat__urgent" href="' + ROOT + 'immediate-help.html">In danger or need a person now? Call 911 or 1553</a></div>');
    document.body.appendChild(panel);
    log = panel.querySelector(".kchat__log"); chips = panel.querySelector(".kchat__chips"); input = panel.querySelector("input");
    panel.querySelector(".kx").addEventListener("click", closeChat);
    log.addEventListener("click", function (e) { var av = e.target.closest && e.target.closest(".msg__av"); if (av) react(av); });
    var headTap = panel.querySelector(".gaby-tap--head"); headTap.addEventListener("click", function () { react(headTap); });
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") closeChat(); });
    input.addEventListener("input", function () { if (!calm) setMood(input.value ? "listening" : null); });
    panel.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault(); var v = input.value.trim(); if (!v || !bot) return; input.value = ""; handle(v);
    });
    say("bot", "Loading...");
    Promise.all([loadScript("data/hotlines.js"), loadScript("data/clinics.js"), loadScript("data/guide-kb.js"), loadScript("js/guide-bot.js")]).then(function () {
      log.innerHTML = ""; bot = new window.KaduaBot(window.KADUA_KB); bot.newSession();
      var hello = el('<button type="button" class="gaby-hello gaby-tap" aria-label="Tap Gaby to say hi" title="Tap me">' + gaby("gaby--hello is-happy") + "</button>");
      hello.addEventListener("click", function () { react(hello); });
      log.appendChild(hello);
      say("bot", bold(bot.kb.welcome.a)); setChips(bot.kb.welcome.next);
    }).catch(function () { log.innerHTML = ""; say("bot", 'The guide couldn\'t load. You can still <a href="' + ROOT + 'find-support.html">find support</a> or <a href="' + ROOT + 'immediate-help.html">get help now</a>.'); });
  }
  // Focus goes back to whichever button opened the chat (on phones that is the one in the help bar).
  var opener = launcher;
  function openChat() {
    if (!panel) build();
    panel.classList.add("is-open"); body.classList.add("chat-open"); launcher.setAttribute("aria-expanded", "true");
    var sc = document.querySelector(".subcard"); if (sc) sc.remove();
    setTimeout(function () { input.focus(); }, 50);
  }
  function closeChat() { panel.classList.remove("is-open"); body.classList.remove("chat-open"); launcher.setAttribute("aria-expanded", "false"); (opener.offsetParent ? opener : launcher).focus(); }
  launcher.setAttribute("aria-expanded", "false");
  launcher.addEventListener("click", function () { opener = launcher; panel && panel.classList.contains("is-open") ? closeChat() : openChat(); });
  // Phones: Ask Gaby sits in the help bar beside Need help now instead of floating over the page.
  var helpBar = document.querySelector(".cta-sticky");
  if (helpBar) {
    helpBar.insertBefore(el('<button class="btn btn--ghost chat-bar" type="button" data-open-chat aria-haspopup="dialog" aria-controls="kchat">' + gaby("gaby--bar") + ' Ask Gaby</button>'), helpBar.firstChild);
    body.classList.add("has-chat-bar");
  }
  document.querySelectorAll("[data-open-chat]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); opener = b; openChat(); }); });
})();
// Plans page: monthly / yearly switch for Plus.
(function () {
  var card = document.querySelector("[data-billing]"); if (!card) return;
  var link = card.querySelector("[data-bill-link]"), note = card.querySelector("[data-bill-note]");
  card.addEventListener("click", function (e) {
    var b = e.target.closest("[data-bill]"); if (!b) return;
    var v = b.getAttribute("data-bill"); card.setAttribute("data-billing", v);
    card.querySelectorAll("[data-bill]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    card.querySelectorAll("[data-bill-show]").forEach(function (x) { x.hidden = x.getAttribute("data-bill-show") !== v; });
    link.href = "checkout.html?item=" + (v === "year" ? "plus-year" : "plus");
    link.textContent = v === "year" ? "Get Plus yearly" : "Get Plus monthly";
    note.textContent = v === "year" ? "One payment for 12 months. Free help stays free." : "Cancel any time. Free help stays free.";
  });
})();
// Home film: a big play button over the poster; the browser's own controls appear once it plays.
// Without JavaScript the video keeps its normal controls.
(function () {
  var box = document.querySelector(".film__frame"); if (!box) return;
  var v = box.querySelector("video"), b = box.querySelector(".film__play"); if (!v || !b) return;
  v.controls = false; b.hidden = false;
  b.addEventListener("click", function () { v.controls = true; b.hidden = true; v.play(); v.focus(); });
  v.addEventListener("play", function () { b.hidden = true; v.controls = true; });
})();

/* Home page: sample community groups as a strip you can swipe (phone), drag (mouse), or step
   through with the arrow buttons (keyboard). Data comes from data/communities.js. */
(function () {
  var t = document.getElementById("home-groups"), G = window.KADUA_GROUPS;
  if (!t || !G || !G.length) return;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var ampm = function (x) { var h = +x.slice(0, 2); return (h % 12 || 12) + ":" + x.slice(3) + (h < 12 ? " AM" : " PM"); };
  var when = function (g) { return (g.every === "week" ? "Every " + DAYS[g.day] : g.every === "2weeks" ? "Every other " + DAYS[g.day] : "First " + DAYS[g.day] + " of the month") + ", " + ampm(g.time); };
  t.innerHTML = G.map(function (g) {
    return '<li><a class="gcard" href="group.html?id=' + esc(g.id) + '" draggable="false"><span class="avatar avatar--' + esc(g.tone) + '" aria-hidden="true">' + esc(g.ini) + '</span>' +
      '<h4>' + esc(g.name) + '</h4><p>' + esc(g.area) + ' &middot; ' + esc(g.cat) + '</p><p class="gcard__when">' + esc(when(g)) + '</p></a></li>';
  }).join("");

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var box = t.closest(".gstrip"), prev = box.querySelector('[data-dir="-1"]'), next = box.querySelector('[data-dir="1"]');
  var ends = function () {
    prev.disabled = t.scrollLeft < 4;
    next.disabled = t.scrollLeft + t.clientWidth > t.scrollWidth - 4;
  };
  [prev, next].forEach(function (b) {
    b.addEventListener("click", function () { t.scrollBy({ left: +b.getAttribute("data-dir") * t.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" }); });
  });
  t.addEventListener("scroll", ends, { passive: true });
  window.addEventListener("resize", ends);
  ends();

  // Mouse drag. Touch already swipes natively, so only the mouse needs help.
  var down = false, moved = false, x0 = 0, s0 = 0;
  t.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false; x0 = e.clientX; s0 = t.scrollLeft;
  });
  window.addEventListener("pointermove", function (e) {
    if (!down) return;
    var dx = e.clientX - x0;
    if (!moved && Math.abs(dx) > 5) { moved = true; t.classList.add("is-dragging"); }
    if (moved) t.scrollLeft = s0 - dx;
  });
  window.addEventListener("pointerup", function () {
    if (!down) return;
    down = false;
    t.classList.remove("is-dragging");
  });
  // A drag that ends on a card does not open it.
  t.addEventListener("click", function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
  t.addEventListener("dragstart", function (e) { e.preventDefault(); });
})();

/* ---------------------------------------------------------------------------------------------
   Light/dark toggle. The head script (data-theme-init) already picked the theme before paint;
   this only wires the header button and keeps its label honest. */
(function () {
  var btns = document.querySelectorAll("[data-theme-toggle]");
  if (!btns.length || !window.kaduaTheme) return;
  function sync() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    btns.forEach(function (b) { b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode"); });
  }
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      window.kaduaTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
      sync();
    });
  });
  if (window.matchMedia) {
    var m = matchMedia("(prefers-color-scheme: dark)");
    if (m.addEventListener) m.addEventListener("change", function () { setTimeout(sync, 0); });
  }
  sync();
})();

/* ---------------------------------------------------------------------------------------------
   Privacy page: one button wipes everything Kadua saved in this browser (settings, demo data,
   reading progress, offline copies). Nothing is held anywhere else, so this is all of it. */
(function () {
  var b = document.querySelector("[data-clear-all]");
  if (!b) return;
  b.addEventListener("click", function () {
    try {
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf("kadua") === 0) localStorage.removeItem(k); });
      Object.keys(sessionStorage).forEach(function (k) { if (k.indexOf("kadua") === 0) sessionStorage.removeItem(k); });
    } catch (e) {}
    if (window.caches && caches.keys) caches.keys().then(function (ks) { ks.forEach(function (k) { if (k.indexOf("kadua-") === 0) caches.delete(k); }); });
    var dark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    b.textContent = "Cleared. Nothing from Kadua is left on this device.";
    b.disabled = true;
  });
})();

// Kadua moved to kadua.help (2026-12-07). This replaces the old offline service worker: it deletes every
// saved copy of the old site on this device, unregisters itself, and reloads open tabs so they redirect.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: "window" }); })
      .then(function (tabs) { tabs.forEach(function (t) { t.navigate(t.url); }); })
  );
});

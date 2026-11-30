// Service worker: makes the store installable and lets the shell open offline.
// Network first, cache as fallback. API, admin, webhooks and downloads are never cached.
const CACHE = "store-shell-v3";
const SHELL = ["./", "index.html", "app.js", "config.js", "i18n.js", "style.css", "products.json", "refund.html", "order.html", "manifest.webmanifest", "install.html", "icons/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || /\/(api|admin|webhook|download|paypal)(\/|$)/.test(u.pathname)) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); } return res; }).catch(() => caches.match(r, { ignoreSearch: false }).then(m => m || caches.match(r, { ignoreSearch: true })).then(m => m || caches.match("index.html"))));
});

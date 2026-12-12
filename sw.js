// sw.js — Cache fora de línia. Primer xarxa (sempre l'última versió); si no hi ha xarxa, la còpia local.
const C = 'fin-v5';
const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/config.js",
  "./js/defaults.js",
  "./js/utils.js",
  "./js/state.js",
  "./js/charts.js",
  "./js/sync.js",
  "./js/prices.js",
  "./js/sheet.js",
  "./js/views/resum.js",
  "./js/views/moviments.js",
  "./js/views/any.js",
  "./js/views/inversions.js",
  "./js/views/mes.js",
  "./js/main.js"
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(C).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method != 'GET' || new URL(e.request.url).origin != location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((r) => {
        const k = r.clone();
        caches.open(C).then((c) => c.put(e.request, k));
        return r;
      })
      .catch(() => caches.match(e.request)),
  );
});

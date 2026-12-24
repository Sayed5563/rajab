// Offline cache. Raise VERSION whenever a file changes so phones fetch the update.
const VERSION = 'rajab-v22';
const SHELL = ['./', 'index.html', 'shaban.js', 'ramadan.js', 'motion.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
// These never change: kept across updates, so an update never downloads the book again. If one ever changes, raise KEEP too.
const KEEP = 'rajab-keep-1';
const FIXED = ['fonts/kufi-600.woff2', 'fonts/readex-400.woff2', 'fonts/readex-500.woff2', 'fonts/readex-600.woff2', 'fonts/scheherazade-500.woff2', ...[6,7,8,9,10,11,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35].map(n => 'img/p-' + String(n).padStart(2,'0') + '.jpg')];
const isFixed = u => /\/(img\/[mp]-\d+\.jpg|pdf\/[a-z]+\.pdf|lib\/pdf[a-z.]*\.js|fonts\/[a-z0-9-]+\.woff2)$/.test(new URL(u).pathname);
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    // cache:'reload' skips the browser's own cache, which could still hold the previous version
    await (await caches.open(VERSION)).addAll(SHELL.map(u => new Request(u, {cache: 'reload'})));
    const k = await caches.open(KEEP);
    await Promise.all(FIXED.map(async u => { if (await k.match(u)) return; const old = await caches.match(u); return old ? k.put(u, old) : k.add(u); }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const k = await caches.open(KEEP);
    for (const name of await caches.keys()) {
      if (name === VERSION || name === KEEP) continue;
      const c = await caches.open(name);
      for (const q of await c.keys()) if (isFixed(q.url) && !(await k.match(q))) await k.put(q, await c.match(q));
      await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
// Everything the app needs is served from the phone at once; a new version is fetched in the background and shows at the next opening.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (isFixed(e.request.url)) {
    e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(KEEP).then(c => c.put(e.request, copy))); } return r; })));
    return;
  }
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r ||
    fetch(e.request).catch(err => { if (e.request.mode === 'navigate') return caches.match('index.html'); throw err; })));
});

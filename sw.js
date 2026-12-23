// Offline cache. Raise VERSION whenever a file changes so phones fetch the update.
const VERSION = 'rajab-v20';
const FILES = ['./', 'index.html', 'shaban.js', 'ramadan.js', 'motion.js', 'manifest.webmanifest', 'fonts/kufi-600.woff2', 'fonts/readex-400.woff2', 'fonts/readex-500.woff2', 'fonts/readex-600.woff2', 'fonts/scheherazade-500.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', ...[6,7,8,9,10,11,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35].map(n => 'img/p-' + String(n).padStart(2,'0') + '.jpg')];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Fonts, page images, the PDFs and the PDF library never change: serve them from the cache first (fast). Everything else: network first, cache when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const put = r => { if (r && r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return r; };
  if (/\/(img\/[mp]-\d+\.jpg|pdf\/[a-z]+\.pdf|lib\/pdf[a-z.]*\.js|fonts\/[a-z0-9-]+\.woff2)$/.test(new URL(e.request.url).pathname)) {
    e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).then(put)));
    return;
  }
  e.respondWith(
    fetch(e.request).then(put)
      .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('index.html')))
  );
});

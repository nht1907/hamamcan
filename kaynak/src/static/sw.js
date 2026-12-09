/* Hamamcan çevrimdışı çalışma dosyası.
   İnternet varsa her zaman en yeni dosyalar alınır (güncellemeler kendiliğinden gelir),
   internet yoksa son kaydedilen kopya açılır. */
const CACHE = 'hamamcan-v4';
const FILES = ['./', './index.html', './icerik.js', './bulut-ayar.js', './manifest.webmanifest',
  './ikon-192.png', './ikon-512.png', './ikon-180.png', './ikon-maskable-512.png', './favicon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // bulut istekleri önbelleğe girmez
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 4000);
      const r = await fetch(e.request, { signal: ctl.signal, cache: 'no-cache' }); clearTimeout(tm);
      if (r.ok) cache.put(e.request, r.clone());
      return r;
    } catch (err) {
      return (await cache.match(e.request, { ignoreSearch: true })) ||
        (e.request.mode === 'navigate' ? await cache.match('./index.html') : Response.error());
    }
  })());
});

const C = 'rafiq-v5', CORE = ['./', 'index.html', 'style.css', 'lessons.js', 'lessons2.js', 'matn.js', 'compare.js', 'asr-worker.js', 'simple.json', 'app.js', 'quran.json', 'manifest.webmanifest', 'icon.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('rafiq-v') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const keep = (name, req, res) => { if (res.ok || res.type === 'opaque') caches.open(name).then(c => c.put(req, res)).catch(() => {}); };
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // app files: network first so updates arrive, cache when offline
  if (u.origin === location.origin) {
    e.respondWith(fetch(e.request).then(n => { keep(C, e.request, n.clone()); return n; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
    return;
  }
  // tafsir and recitations: cache first, so they work offline once fetched
  const name = u.hostname === 'api.alquran.cloud' ? 'rafiq-data' : u.hostname === 'everyayah.com' ? 'rafiq-audio' : u.hostname === 'cdn.jsdelivr.net' ? 'rafiq-lib' : null;
  if (!name) return;
  e.respondWith(caches.open(name).then(c => c.match(u.href).then(r => r || fetch(e.request).then(n => { if (n.status !== 206) keep(name, u.href, n.clone()); return n; }))));
});

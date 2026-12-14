// Small app files are cached on install. The big files (vendor/ engines, the speech model, the face model) are
// cached the first time they are used, so installing the app stays light.
const C = 'rafiq-v22', CORE = ['./', 'index.html', 'style.css', 'config.js', 'lessons.js', 'lessons2.js', 'matn.js', 'compare.js', 'klassi.js', 'app.js', 'ui.js', 'ui.css', 'search.js', 'rules.js', 'sync.js', 'data/meta.json',
  'asr-worker.js', 'hifz.js', 'tajweed.js', 'recite.js', 'recite.css', 'embed.js', 'proctor.js', 'class.js', 'class.css', 'reciters.js', 'reciters.json',
  'simple.json', 'uthmani.json', 'fonts/fonts.css', 'fonts/amiri-quran-arabic-400-normal.woff2', 'fonts/amiri-quran-latin-400-normal.woff2', 'fonts/amiri-arabic-400-normal.woff2', 'fonts/amiri-arabic-700-normal.woff2', 'fonts/cairo-arabic-wght-normal.woff2', 'fonts/cairo-latin-wght-normal.woff2', 'quran.json', 'manifest.webmanifest', 'icon.svg'];
// one missing file (for example data/ when the site is published without it) must not stop the install
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => Promise.all(CORE.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting())));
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
  const name = u.hostname === 'api.alquran.cloud' ? 'rafiq-data' : u.hostname === 'everyayah.com' || u.hostname === 'audio.qurancdn.com' ? 'rafiq-audio' : u.hostname === 'cdn.jsdelivr.net' ? 'rafiq-lib' : null;
  if (!name) return;
  const range = e.request.headers.get('range');
  e.respondWith(caches.open(name).then(c => c.match(u.href).then(r => {
    if (!r) return fetch(e.request).then(n => { if (n.status === 200) keep(name, u.href, n.clone()); return n; });
    // Safari and iOS web views only play audio that answers a Range request with 206, so cut the cached file.
    if (!range || r.type === 'opaque') return r;
    return r.arrayBuffer().then(buf => {
      const m = /bytes=(\d*)-(\d*)/.exec(range) || [], size = buf.byteLength;
      let a = m[1] ? +m[1] : 0, b = m[2] ? Math.min(+m[2], size - 1) : size - 1;
      if (!m[1] && m[2]) { a = Math.max(0, size - +m[2]); b = size - 1; }
      if (a >= size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
      return new Response(buf.slice(a, b + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${a}-${b}/${size}`, 'Content-Length': String(b - a + 1), 'Accept-Ranges': 'bytes' } });
    });
  })));
});

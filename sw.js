// Small app files are cached on install. The big files (vendor/ engines, the speech model, the face model) are
// cached the first time they are used, so installing the app stays light.
self.window = self; importScripts('config.js'); // AUDIO_CACHE_MB comes from config.js
const CFG = self.RAFIQ_CONFIG || {};
const C = 'rafiq-v43', CORE = ['./', 'index.html', 'style.css', 'config.js', 'i18n.js', 'lessons.js', 'lessons2.js', 'matn.js', 'compare.js', 'klassi.js', 'app.js', 'ui.js', 'murajaa.js', 'quiz.js', 'mutashabih.js', 'khatma.js', 'sheikh.js', 'ui.css', 'search.js', 'rules.js', 'sync.js', 'data/meta.json',
  'asr-worker.js', 'asr-core.js', 'hifz.js', 'tajweed.js', 'recite.js', 'recite.css', 'embed.js', 'proctor.js', 'class.js', 'class.css', 'reciters.js', 'reciters.json',
  'simple.json', 'uthmani.json', 'fonts/fonts.css', 'fonts/amiri-quran-arabic-400-normal.woff2', 'fonts/amiri-quran-latin-400-normal.woff2', 'fonts/amiri-arabic-400-normal.woff2', 'fonts/amiri-arabic-700-normal.woff2', 'fonts/cairo-arabic-wght-normal.woff2', 'fonts/cairo-latin-wght-normal.woff2', 'quran.json', 'manifest.webmanifest', 'icon.svg'];
// one missing file (for example data/ when the site is published without it) must not stop the install;
// cache: 'reload' skips the browser's HTTP cache, so a new version never keeps an older copy of a file
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => Promise.all(CORE.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting())));
// remove the app files kept by every older version (rafiq-v1 … rafiq-v30); rafiq-audio, rafiq-data and rafiq-lib stay
const OLD_APP_CACHE = /^rafiq-v\d+$/;
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => OLD_APP_CACHE.test(x) && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()).then(() => trim())));
const keep = (name, req, res) => { if (res.ok || res.type === 'opaque') caches.open(name).then(c => c.put(req, res)).catch(() => {}); };

// ---------- recitations kept for offline listening ----------
// everyayah.com and cdn.mp3quran.net both answer CORS requests (Access-Control-Allow-Origin: *), so the files are fetched
// in "cors" mode and kept as normal responses, never as opaque ones. Then a Range request can be answered with a real
// 206 cut from the kept file, which Safari and iOS web views need to play audio from the cache.
const AUDIO = 'rafiq-audio', AUDIO_HOSTS = ['everyayah.com', 'cdn.mp3quran.net', 'audio.qurancdn.com'];
const CAP = (CFG.AUDIO_CACHE_MB || 500) * 1024 * 1024;
// size and last use of every kept file, so the oldest-used files are removed first when the total goes over the limit
let idxDB = null;
const idb = () => idxDB ||= new Promise((ok, no) => { const r = indexedDB.open('rafiq-sw', 1); r.onupgradeneeded = () => r.result.createObjectStore('audio', { keyPath: 'url' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const op = (mode, fn) => idb().then(d => new Promise((ok, no) => { const tx = d.transaction('audio', mode), r = fn(tx.objectStore('audio')); tx.oncomplete = () => ok(r && r.result); tx.onerror = () => no(tx.error); }));
const touch = (url, size) => op('readwrite', st => st.put({ url, size, used: Date.now() })).catch(() => {});
async function trim() {
  try {
    let cap = CAP;
    try { const q = await navigator.storage.estimate(); if (q && q.quota) cap = Math.min(cap, q.quota * 0.5); } catch (e) {}
    const c = await caches.open(AUDIO), keys = await c.keys(), rows = await op('readonly', st => st.getAll()), seen = new Map(rows.map(r => [r.url, r]));
    // files kept by an older version (no size known yet): measure them once, counted as used long ago
    for (const k of keys) if (!seen.has(k.url)) { const r = await c.match(k); let size = +(r && r.headers.get('Content-Length')) || 0; if (!size && r && r.type !== 'opaque') size = (await r.blob()).size; seen.set(k.url, { url: k.url, size, used: 0 }); await op('readwrite', st => st.put(seen.get(k.url))); }
    const have = new Set(keys.map(k => k.url)), list = [...seen.values()].filter(r => have.has(r.url)).sort((a, b) => a.used - b.used);
    let total = list.reduce((n, r) => n + r.size, 0);
    for (const r of list) { if (total <= cap) break; await c.delete(r.url); await op('readwrite', st => st.delete(r.url)); total -= r.size; }
    for (const r of rows) if (!have.has(r.url)) await op('readwrite', st => st.delete(r.url));
  } catch (e) {}
}
const cors = (url, range) => fetch(url, { mode: 'cors', credentials: 'omit', headers: range ? { Range: range } : {} });
const busy = new Map(); // one full download per file at a time
function store(url) {
  if (!busy.has(url)) busy.set(url, cors(url).then(async n => {
    if (n.status !== 200) return;
    const blob = await n.blob();
    await (await caches.open(AUDIO)).put(url, new Response(blob, { headers: { 'Content-Type': n.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(blob.size) } }));
    await touch(url, blob.size); await trim();
  }).catch(() => {}).finally(() => busy.delete(url)));
  return busy.get(url);
}
async function cut(r, range) {
  // Safari and iOS web views only play audio that answers a Range request with 206, so cut the kept file.
  const blob = await r.blob(), size = blob.size, m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  let a = m[1] ? +m[1] : 0, b = m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (!m[1] && m[2]) { a = Math.max(0, size - +m[2]); b = size - 1; }
  if (a >= size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(blob.slice(a, b + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${a}-${b}/${size}`, 'Content-Length': String(b - a + 1), 'Accept-Ranges': 'bytes' } });
}
async function audio(e, url, again) {
  const range = e.request.headers.get('range');
  const c = await caches.open(AUDIO);
  if (again) await c.delete(url); // the app asks again (…?r=1) after a file failed to play: drop the kept copy
  let r = await c.match(url);
  // an opaque copy kept by an older version cannot be cut for Safari: replace it when online, else use it as it is
  if (r && r.type === 'opaque') { if (!range) return r; await store(url); r = (await c.match(url)) || r; if (r.type === 'opaque') return r; }
  if (r) { touch(url, +r.headers.get('Content-Length') || 0); return range ? cut(r, range) : r; }
  // not kept yet: play from the network now, and keep the whole file in the background for next time
  e.waitUntil(store(url));
  return cors(url, range).catch(() => fetch(e.request));
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // app files: network first so updates arrive, cache when offline. cache: 'no-cache' asks the server every time
  // (a cheap 304 when nothing changed): the site's host may tell browsers to keep files for hours, and a new
  // ui.js with an old quiz.js from the browser's cache would break the app
  if (u.origin === location.origin) {
    e.respondWith(fetch(e.request.mode === 'navigate' ? u.href : e.request, { cache: 'no-cache' }).then(n => { keep(C, e.request, n.clone()); return n; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
    return;
  }
  if (AUDIO_HOSTS.includes(u.hostname)) { const again = u.search; u.search = ''; e.respondWith(audio(e, u.href, !!again)); return; }
  // tafsir: cache first, so it works offline once fetched
  const name = u.hostname === 'api.alquran.cloud' ? 'rafiq-data' : u.hostname === 'cdn.jsdelivr.net' ? 'rafiq-lib' : null;
  if (!name) return;
  e.respondWith(caches.open(name).then(c => c.match(u.href).then(r => r || fetch(e.request).then(n => { if (n.status === 200) keep(name, u.href, n.clone()); return n; }))));
});

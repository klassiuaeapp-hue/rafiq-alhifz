// Run: node tests/sw.test.js   (needs Playwright with Chromium, and internet: everyayah.com and cdn.mp3quran.net)
// The service worker keeps recitations for offline listening:
//  - cdn.mp3quran.net and everyayah.com files are kept as normal (CORS) responses, never opaque
//  - offline, a Range request is answered with a real 206 cut from the kept file (what Safari needs)
//  - the total is kept under AUDIO_CACHE_MB: the oldest-used files are removed first
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const CAP_MB = 0.7; // small limit for the test: the mp3quran file (~570 KB) fits, then four everyayah files push it out
const wait = ms => new Promise(r => setTimeout(r, ms));
let n = 0; const ok = name => { n++; console.log('✓', name); };
(async () => {
  const srv = http.createServer((q, r) => {
    let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
    let body = fs.readFileSync(f);
    if (p === '/config.js') body = String(body).replace(/AUDIO_CACHE_MB: \d+/, `AUDIO_CACHE_MB: ${CAP_MB}`);
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(body);
  }).listen(8103, 'localhost');
  // behind a proxy (as in CI or a cloud container) the browser goes through it too
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await chromium.launch(proxy ? { proxy: { server: proxy, bypass: 'localhost' } } : {});
  const ctx = await browser.newContext({ ignoreHTTPSErrors: !!proxy });
  const p = await ctx.newPage();
  await p.goto('http://localhost:8103/icon.svg');
  await p.evaluate(async () => { await navigator.serviceWorker.register('/sw.js'); await navigator.serviceWorker.ready; });
  await p.reload(); await wait(500);
  assert.ok(await p.evaluate(() => !!navigator.serviceWorker.controller), 'page controlled by the service worker');

  const MP3Q = await p.evaluate(async () => (await (await fetch('/data/timing/index.json')).json()).husary + '112.mp3');
  const EA = s => `https://everyayah.com/data/Husary_128kbps/112${String(s).padStart(3, '0')}.mp3`;
  // a Range request like the ones an <audio> element sends
  const ask = (u, range) => p.evaluate(async ([u, range]) => { const r = await fetch(u, { headers: range ? { Range: range } : {} }); const b = await r.arrayBuffer(); return { status: r.status, type: r.type, len: b.byteLength, cr: r.headers.get('Content-Range') }; }, [u, range]);
  const kept = () => p.evaluate(async () => { const c = await caches.open('rafiq-audio'); const out = []; for (const k of await c.keys()) { const r = await c.match(k); out.push([k.url, r.type, (await r.blob()).size]); } return out; });

  await ask(MP3Q, 'bytes=0-'); await wait(4000);
  let k = await kept();
  const m = k.find(x => x[0] === MP3Q);
  assert.ok(m, 'mp3quran file kept'); assert.notStrictEqual(m[1], 'opaque', 'kept as a normal response');
  ok(`cdn.mp3quran.net surah file kept as a normal (not opaque) response, ${(m[2] / 1024).toFixed(0)} KB`);

  await ctx.setOffline(true);
  const r1 = await ask(MP3Q, 'bytes=0-1'), r2 = await ask(MP3Q, 'bytes=1000-');
  assert.strictEqual(r1.status, 206); assert.strictEqual(r1.len, 2); assert.strictEqual(r1.cr, `bytes 0-1/${m[2]}`);
  assert.strictEqual(r2.status, 206); assert.strictEqual(r2.len, m[2] - 1000);
  ok('offline: Range requests get a real 206 from the kept file (bytes=0-1 and bytes=1000-), as Safari needs');
  // an <audio> element plays it offline
  const played = await p.evaluate(u => new Promise(res => { const a = new Audio(u); a.muted = true; a.play().then(() => setTimeout(() => res(a.currentTime > 0), 1200)).catch(e => res(String(e))); }), MP3Q);
  assert.strictEqual(played, true, 'audio plays offline: ' + played);
  ok('offline: an <audio> element plays the kept mp3quran file');
  await ctx.setOffline(false);

  // limit: keep adding everyayah files; the total stays under the limit, oldest used removed first
  for (const s of [1, 2, 3, 4]) { await ask(EA(s), 'bytes=0-'); await wait(2500); }
  k = await kept();
  const total = k.reduce((a, x) => a + x[2], 0);
  assert.ok(total <= CAP_MB * 1024 * 1024, `total ${total} over the limit`);
  assert.ok(!k.some(x => x[0] === MP3Q), 'the oldest (the big mp3quran file) was removed first');
  assert.ok(k.some(x => x[0] === EA(4)), 'the newest is kept');
  assert.ok(k.every(x => x[1] !== 'opaque'), 'no opaque copies');
  ok(`size limit (test: ${CAP_MB} MB): total ${(total / 1024).toFixed(0)} KB, oldest-used files removed first, newest kept`);
  await browser.close(); srv.close();
  console.log(`\n${n} service worker checks passed`);
})().catch(e => { console.error('✗', e && e.message || e); process.exit(1); });

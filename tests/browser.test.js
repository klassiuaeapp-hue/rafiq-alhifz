// Run: node tests/browser.test.js   (needs Playwright with Chromium)
// Checks in a real browser, with the site served from two local addresses (an "old" and a "new" copy):
//  1. standalone Rafiq never contacts Klassi (KLASSI_URL / supabase.co); a #klassi= link does (control)
//  2. Klassi modes (embed=1 task/class/practice) never contact supabase.co either, and use only commercial sources:
//     no everyayah.com, no alquran.cloud, no transliteration
//  3. postMessage goes to klassi.school only
//  4. the old address goes straight to the new one, and sends nothing to Klassi from there
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json' };
const OLD = 'http://127.0.0.1:8101', NEW = 'http://127.0.0.1:8102';
function serve(port) {
  return new Promise(ok => {
    const s = http.createServer((q, r) => {
      let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
      // test parent pages (served for real: Chromium blocks frames inside a page made up by the test)
      const frame = { '/__parent.html': NEW, '/__parent_old.html': OLD }[p];
      if (frame) { r.writeHead(200, { 'Content-Type': 'text/html' }); r.end(`<iframe src="${frame}/?embed=1&mode=class&surah=112&from=1&to=4"></iframe>`); return; }
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
      r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
    }).listen(port, '127.0.0.1', () => ok(s));
  });
}
// the same config.js, but with the old/new addresses of this test (and optionally a Klassi key)
const cfg = extra => fs.readFileSync(path.join(ROOT, 'config.js'), 'utf8')
  .replace(/NEW_HOME: '[^']*'/, `NEW_HOME: '${NEW}/'`).replace(/^  OLD_ORIGINS: \[[^\]]*\]/m, `  OLD_ORIGINS: ['${OLD}']`)
  .replace(/KLASSI_KEY: '[^']*'/, `KLASSI_KEY: '${extra && extra.key || 'sb_publishable_PUT_YOUR_KEY_HERE'}'`);

let n = 0; const ok = (name) => { n++; console.log('✓', name); };
const wait = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const servers = [await serve(8101), await serve(8102)];
  const browser = await chromium.launch();
  async function page(opts = {}) {
    const ctx = await browser.newContext({ acceptDownloads: true, permissions: [] });
    const reqs = [];
    await ctx.route('**/*', route => {
      const u = new URL(route.request().url());
      reqs.push(u.href);
      if (u.pathname.endsWith('/config.js') && (u.origin === OLD || u.origin === NEW)) return route.fulfill({ contentType: 'text/javascript', body: cfg(opts) });
      if (u.origin === OLD || u.origin === NEW) return route.continue();
      if (u.hostname.endsWith('supabase.co')) return route.fulfill({ contentType: 'application/json', body: '[]' });
      return route.abort(); // no outside network in tests: only the addresses asked for are recorded
    });
    const p = await ctx.newPage();
    const errors = []; p.on('pageerror', e => errors.push(String(e)));
    return { ctx, p, reqs, errors };
  }
  const klassiHits = reqs => reqs.filter(u => /supabase\.co/.test(u) || u.includes('tbxsrftourezzdnuaimx'));

  // ---------- 1. standalone never contacts Klassi ----------
  {
    const { ctx, p, reqs, errors } = await page({ key: 'sb_publishable_test' });
    for (const h of ['home', 'mushaf', 'mem', 'check', 'learn', 'search', 'settings', 'review', 'recs', 'parent', 'matn', 'makharij']) {
      await p.goto(`${NEW}/#${h}`); await wait(700);
    }
    await wait(3500); // klassi.js would flush its queue after 3 s if it were linked
    assert.deepStrictEqual(klassiHits(reqs), [], 'standalone sent a request to Klassi: ' + klassiHits(reqs).join(' '));
    assert.deepStrictEqual(errors, []);
    ok('standalone (12 screens, with a real-looking Klassi key) sends no request to supabase.co / KLASSI_URL');
    await ctx.close();
  }
  {
    // control: the same test does catch a request when the page is opened from a Klassi assignment link
    const { ctx, p, reqs } = await page({ key: 'sb_publishable_test' });
    await p.goto(`${NEW}/#klassi=tok_ABCDEFGH12345`); await wait(1500);
    await p.goto(`${NEW}/#home`); await wait(4000);
    assert.ok(klassiHits(reqs).length > 0, 'the #klassi= link should contact Klassi');
    ok('control: a #klassi= link does contact Klassi (so the test above would catch a leak)');
    await ctx.close();
  }

  // ---------- 2. Klassi modes: no supabase, commercial sources only ----------
  for (const mode of ['class', 'task', 'practice']) {
    const { ctx, p, reqs, errors } = await page({ key: 'sb_publishable_test' });
    const q = `embed=1&mode=${mode}&surah=112&from=1&to=4&lang=en&reciter=husary_muallim&translation=1&translit=1${mode === 'task' ? '&assignment=t1' : ''}`;
    await p.goto(`${NEW}/?${q}`); await wait(2500);
    if (mode === 'class') {
      await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /▶|play/i.test(x.textContent) && x.offsetParent); b && b.click(); });
      await wait(1200);
      const tl = await p.$$eval('.kl-tl', els => els.map(e => e.textContent).join(''));
      assert.ok(tl.length > 0, 'transliteration shown in class mode (Rafiq is free inside Klassi)');
    }
    if (mode === 'practice') {
      assert.ok(p.url().includes('practice=1'), 'practice opens the app with practice=1');
      const r = await p.evaluate(() => window.RafiqCore && [window.RafiqCore.KM, window.RafiqCore.P.reciter, window.RafiqCore.Q[0].v[0][2]]);
      assert.deepStrictEqual([r[0], r[1], r[2].length > 0], [true, 'Husary_128kbps', true], 'practice: Klassi mode, husary_muallim played as husary, transliteration kept');
      await p.evaluate(() => window.RafiqCore.playList([[112, 1]], null)); await wait(1500);
      assert.ok(!await p.$('#mvbar'), 'no moved bar in practice');
    }
    if (mode === 'task') {
      await p.evaluate(() => { const b = document.getElementById('rcPlay'); b && b.click(); }); await wait(1500);
    }
    assert.deepStrictEqual(klassiHits(reqs), [], mode + ': request to supabase.co');
    assert.ok(reqs.some(u => u.includes('cdn.mp3quran.net/')), mode + ': played from mp3quran.net');
    const bad = reqs.filter(u => /everyayah\.com|alquran\.cloud|qurancdn\.com/.test(u));
    assert.deepStrictEqual(bad, [], mode + ': non-commercial source used inside Klassi: ' + bad.join(' '));
    assert.deepStrictEqual(errors, [], mode + ': page errors');
    ok(`Klassi mode ${mode}: no supabase.co, no everyayah/alquran.cloud/qurancdn${mode === 'class' ? ', mp3quran only, with transliteration' : ''}`);
    await ctx.close();
  }
  {
    // standalone still uses the standalone sources (nothing taken away from free users)
    const { ctx, p, reqs } = await page();
    await p.goto(`${NEW}/?lang=en#home`); await wait(1500);
    const r = await p.evaluate(() => [window.RafiqCore.KM, window.RafiqCore.Q[0].v[0][2].length > 0, window.RafiqCore.RECITERS.length]);
    assert.deepStrictEqual(r, [false, true, 44]);
    await p.evaluate(() => { window.RafiqCore.P.reciter = 'Husary_Muallim_128kbps'; window.RafiqCore.playList([[112, 1]], null); }); await wait(1000);
    assert.ok(reqs.some(u => u.includes('everyayah.com/data/Husary_Muallim_128kbps/112001.mp3')), 'standalone plays everyayah');
    ok('standalone keeps all 44 reciters, everyayah and the transliteration');
    await ctx.close();
  }

  // ---------- 3. postMessage only to klassi.school ----------
  {
    const src = ['embed.js', 'class.js', 'klassi.js', 'recite.js', 'app.js', 'ui.js'].map(f => [f, fs.readFileSync(path.join(ROOT, f), 'utf8')]);
    for (const [f, s] of src) assert.ok(!/postMessage\([^)]*['"]\*['"]\s*\)/.test(s), f + ' posts to "*"');
    const { ctx, p } = await page();
    // a parent page on another site: Rafiq must send nothing it can read
    await p.addInitScript(() => { window.__got = []; addEventListener('message', e => window.__got.push(e.data && e.data.type)); });
    await p.goto(`${OLD}/__parent.html`); await wait(3500);
    const got = await p.evaluate(() => window.__got);
    assert.deepStrictEqual(got, [], 'a page on another site received: ' + got.join(','));
    assert.ok(p.frames().some(f => f.url().startsWith(NEW + '/?embed=1')), 'the frame loaded');
    ok('postMessage: no "*" in the code; a parent on another site receives nothing (only klassi.school would)');
    await ctx.close();
  }

  // ---------- 4. the old address goes straight to the new one ----------
  {
    const { ctx, p, reqs } = await page({ key: 'sb_publishable_test' });
    const q = '?embed=1&mode=class&surah=112&from=1&to=4&lang=en&hl=word';
    await p.goto(`${OLD}/${q}#x`); await wait(1500);
    assert.strictEqual(p.url(), `${NEW}/${q}#x`);
    ok('old address: goes to the new one at once, with the same ?… and #…');
    await p.goto(`${OLD}/#klassi=tok_ABCDEFGH12345`); await wait(2500);
    assert.ok(p.url().startsWith(NEW + '/'), p.url());
    assert.strictEqual(await p.evaluate(() => localStorage.getItem('rafiq-klassi')), 'tok_ABCDEFGH12345', 'the Klassi link is kept on the new address');
    ok('old #klassi= link: arrives on the new address and links there');
    assert.ok(!reqs.some(u => u.startsWith(OLD) && /\.(json)$/.test(u)), 'the old page loaded app data before leaving');
    await ctx.close();
  }
  {
    // a Klassi page that still frames the old address: every message comes from the new address, none from the old
    const { ctx, p } = await page();
    await p.addInitScript(() => { window.__got = []; addEventListener('message', e => window.__got.push(e.origin + ' ' + (e.data && e.data.type))); });
    await p.goto(`${NEW}/__parent_old.html`); await wait(5000);
    const got = await p.evaluate(() => window.__got);
    assert.ok(!got.some(m => m.startsWith(OLD)), 'message from the old address: ' + got.join(','));
    assert.ok(got.some(m => m === `${NEW} rafiq-ready`), "the framed page moved to the new address: " + got.join(","));
    ok('a frame on the old address moves to the new one; no message is ever sent from the old address');
    await ctx.close();
  }

  await browser.close(); servers.forEach(s => s.close());
  console.log(`\n${n} browser checks passed`);
})().catch(e => { console.error('✗', e && e.message || e); process.exit(1); });

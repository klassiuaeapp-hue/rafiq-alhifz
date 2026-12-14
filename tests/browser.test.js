// Run: node tests/browser.test.js   (needs Playwright with Chromium)
// Checks in a real browser, with the site served from two local addresses (an "old" and a "new" copy):
//  1. standalone Rafiq never contacts Klassi (KLASSI_URL / supabase.co); a #klassi= link does (control)
//  2. Klassi modes (embed=1 task/class/practice) never contact supabase.co either, and use only commercial sources:
//     no everyayah.com, no alquran.cloud, no transliteration
//  3. postMessage goes to klassi.school only
//  4. the "moved" bar shows on the old copy for standalone use only; "Move my data" (one step and file) and "Import my data"
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json' };
const OLD = 'http://127.0.0.1:8101', NEW = 'http://127.0.0.1:8102';
function serve(port) {
  return new Promise(ok => {
    const s = http.createServer((q, r) => {
      let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
      r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
    }).listen(port, '127.0.0.1', () => ok(s));
  });
}
// the same config.js, but with the old/new addresses of this test (and optionally a Klassi key)
const cfg = extra => fs.readFileSync(path.join(ROOT, 'config.js'), 'utf8')
  .replace(/NEW_HOME: '[^']*'/, `NEW_HOME: '${NEW}/'`).replace(/OLD_ORIGINS: \[[^\]]*\]/, `OLD_ORIGINS: ['${OLD}']`)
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
      if (u.pathname === '/__parent.html') return route.fulfill({ contentType: 'text/html', body: `<iframe id="f" src="${NEW}/?embed=1&mode=class&surah=112&from=1&to=4"></iframe>` });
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
      assert.strictEqual(tl, '', 'transliteration shown in class mode');
    }
    if (mode === 'practice') {
      assert.ok(p.url().includes('practice=1'), 'practice opens the app with practice=1');
      const r = await p.evaluate(() => window.RafiqCore && [window.RafiqCore.KM, window.RafiqCore.P.reciter, window.RafiqCore.Q[0].v[0][2]]);
      assert.deepStrictEqual(r, [true, 'Husary_128kbps', ''], 'practice: Klassi mode, husary_muallim played as husary, no transliteration');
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
    ok(`Klassi mode ${mode}: no supabase.co, no everyayah/alquran.cloud/qurancdn${mode === 'class' ? ', mp3quran only, no transliteration' : ''}`);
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
    ok('postMessage: no "*" in the code; a parent on another site receives nothing (only klassi.school would)');
    await ctx.close();
  }

  // ---------- 4. moved bar, moving and importing data ----------
  {
    const { ctx, p } = await page();
    // some progress and a recording on the old copy
    await p.goto(`${OLD}/#home`); await wait(1200);
    await p.evaluate(async () => {
      const S = JSON.parse(localStorage.getItem('rafiq.v1')) || {};
      S.units = [{ id: 'u1', s: 112, a: 1, b: 4, ease: 2.5, int: 3, due: '2026-12-20', reps: 2, added: '2026-12-01', last: '2026-12-10' }];
      S.log = { '2026-12-10': 4 }; S.stars = { '112:1': '2026-12-10' }; S.prefs ||= {}; S.prefs.reciter = 'Alafasy_128kbps';
      localStorage.setItem('rafiq.v1', JSON.stringify(S)); localStorage.setItem('rafiq-klassi', 'secret-token');
      await new Promise(ok => { const r = indexedDB.open('rafiq-recs', 1); r.onupgradeneeded = () => r.result.createObjectStore('recs', { keyPath: 'id' });
        r.onsuccess = () => { const tx = r.result.transaction('recs', 'readwrite'); tx.objectStore('recs').put({ id: 'r1', key: 'm-112-1', label: 'Ikhlas 1', at: 1765000000000, blob: new Blob([new Uint8Array(3000).fill(7)], { type: 'audio/webm' }) }); tx.oncomplete = ok; }; });
    });
    await p.reload(); await wait(1200);
    assert.ok(await p.isVisible('#mvbar'), 'bar on old copy');
    assert.strictEqual(await p.getAttribute('#mvgo', 'href'), `${NEW}/#home`);
    ok('old copy, standalone: the "moved" bar shows with the new link');
    await p.screenshot({ path: '/tmp/shot-bar.png' });

    await p.goto(`${OLD}/?embed=1&mode=class&surah=112&from=1&to=4`); await wait(1500);
    assert.ok(!await p.$('#mvbar'), 'no bar inside Klassi');
    ok('old copy inside Klassi (embed=1): no bar');

    // one-step move
    await p.goto(`${OLD}/#home`); await wait(1000);
    await p.click('#mvmove'); await wait(300);
    await p.screenshot({ path: '/tmp/shot-move.png' });
    const [np] = await Promise.all([ctx.waitForEvent('page'), p.click('#mvd')]);
    await np.waitForSelector('#mvok', { timeout: 10000 });
    await np.screenshot({ path: '/tmp/shot-import.png' });
    await np.click('#mvok'); await wait(500);
    const msg = await np.textContent('dialog.mvdlg #mvs');
    assert.ok(/✓/.test(msg), 'import result: ' + msg);
    await np.click('#mvok'); await wait(1500);
    const moved = await np.evaluate(async () => {
      const S = JSON.parse(localStorage.getItem('rafiq.v1'));
      const recs = await new Promise(ok => { const r = indexedDB.open('rafiq-recs', 1); r.onsuccess = () => { const g = r.result.transaction('recs').objectStore('recs').getAll(); g.onsuccess = () => ok(g.result); }; });
      return { units: S.units.length, reciter: S.prefs.reciter, log: S.log['2026-12-10'], recs: recs.length, size: recs[0] && recs[0].blob.size, token: localStorage.getItem('rafiq-klassi') };
    });
    assert.deepStrictEqual(moved, { units: 1, reciter: 'Alafasy_128kbps', log: 4, recs: 1, size: 3000, token: null });
    await wait(500);
    assert.ok(/✓/.test(await p.textContent('dialog.mvdlg #mvs')), 'old copy says done');
    await p.screenshot({ path: '/tmp/shot-moved.png' });
    const still = await p.evaluate(() => JSON.parse(localStorage.getItem('rafiq.v1')).units.length);
    assert.strictEqual(still, 1, 'old copy keeps its data');
    ok('one-step move: progress, settings and the recording arrive on the new copy (not the Klassi token); the old copy keeps everything');
    await np.close();

    // file: export on the old copy, import on a fresh new copy, then broken files
    const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#mvf')]);
    const file = '/tmp/rafiq-data-test.json'; await dl.saveAs(file);
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.strictEqual(data.format, 'rafiq-alhifz-data'); assert.strictEqual(data.recs.length, 1); assert.ok(!('rafiq-klassi' in data.local));
    ok('file: "Download my data file" has the progress and the recording (base64), without the Klassi token');
    const c2 = await page(); const q2 = c2.p;
    await q2.goto(`${NEW}/#settings`); await wait(1200);
    assert.ok(await q2.isVisible('#mvimp'), 'import button in settings');
    assert.ok(!await q2.$('#mvbar'), 'no bar on the new copy');
    const imp = async (body, name) => {
      fs.writeFileSync('/tmp/' + name, body);
      const [fc] = await Promise.all([q2.waitForEvent('filechooser'), q2.click('#mvimp')]);
      await fc.setFiles('/tmp/' + name); await wait(500);
      const t = await q2.textContent('dialog.mvdlg'); await q2.evaluate(() => document.querySelectorAll('dialog.mvdlg').forEach(d => d.close())); await wait(200); return t;
    };
    assert.ok(/مش ملف بيانات|not a Rafiq/.test(await imp('{"broken', 'bad1.json')), 'broken JSON message');
    assert.ok(/مش من رفيق|not from Rafiq/.test(await imp('{"a":1}', 'bad2.json')), 'other file message');
    const part = { ...data, n: { ...data.n, recs: 3 } };
    assert.ok(/ناقص|incomplete/.test(await imp(JSON.stringify(part), 'bad3.json')), 'incomplete file message');
    const dmg = JSON.parse(JSON.stringify(data)); dmg.recs[0].data = dmg.recs[0].data.slice(0, 100);
    assert.ok(/مشكلة|damaged/.test(await imp(JSON.stringify(dmg), 'bad4.json')), 'damaged recording message');
    ok('import shows a clear message for a broken file, another file, an incomplete file and a damaged recording');
    await q2.screenshot({ path: '/tmp/shot-settings.png' });
    const [fc] = await Promise.all([q2.waitForEvent('filechooser'), q2.click('#mvimp')]);
    await fc.setFiles(file); await wait(400); await q2.click('#mvok'); await wait(400); await q2.click('#mvok'); await wait(1500);
    const got = await q2.evaluate(() => JSON.parse(localStorage.getItem('rafiq.v1')).units.length);
    assert.strictEqual(got, 1);
    ok('import from the file restores the progress');
    await c2.ctx.close(); await ctx.close();
  }
  {
    // merge: progress already on the new copy is kept, nothing deleted
    const { ctx, p } = await page();
    await p.goto(`${NEW}/#home`); await wait(800);
    const r = await p.evaluate(() => {
      const here = { units: [{ id: 'a', reps: 1 }], log: { d1: 2 }, prefs: { lang: 'en', reciter: 'X' }, checks: [{ at: '2', s: 1 }] };
      const inc = { units: [{ id: 'a', reps: 3 }, { id: 'b', reps: 1 }], log: { d1: 5, d2: 1 }, prefs: { lang: 'ar', reciter: 'Y', rep: 5 }, checks: [{ at: '1', s: 2 }] };
      return window.RafiqMove.merge(here, inc);
    });
    assert.deepStrictEqual(r.units.map(u => u.id + u.reps).sort(), ['a3', 'b1']);
    assert.deepStrictEqual(r.log, { d1: 5, d2: 1 }); assert.strictEqual(r.prefs.lang, 'en'); assert.strictEqual(r.prefs.rep, 5); assert.strictEqual(r.checks.length, 2);
    ok('import into a copy that already has progress adds to it and deletes nothing');
    await ctx.close();
  }

  await browser.close(); servers.forEach(s => s.close());
  console.log(`\n${n} browser checks passed`);
})().catch(e => { console.error('✗', e && e.message || e); process.exit(1); });

// Moving to the new address (config NEW_HOME), and saving / restoring "my data".
// - On an old copy (config OLD_ORIGINS), standalone use only: a bar says the app moved, with the new link and
//   "Move my data". Inside Klassi (embed=1, practice=1) the bar never shows.
// - "Move my data": straight to the new address in one step (the new page opens and receives the data by postMessage,
//   from the old origins only), or as a file. Nothing is ever deleted on the old copy.
// - Settings, on every copy: "Save my data to a file" and "Import my data", with a clear message if the file is not right.
// The data: everything Rafiq keeps in localStorage (progress, stars, review plan, settings, saved tafsir) and the
// recordings in IndexedDB. Not moved: the Klassi link token (open Rafiq again from Klassi on the new address) and
// recordings still waiting to be sent to Klassi (the old copy keeps sending them).
(() => {
  const C = window.RAFIQ_CONFIG || {};
  const qs = new URLSearchParams(location.search);
  const KLASSI = !!C.KLASSI_MODE;
  const NEW = C.NEW_HOME ? new URL(C.NEW_HOME, location.href) : null;
  const OLD = (C.OLD_ORIGINS || []).filter(Boolean);
  const onOld = !KLASSI && NEW && location.origin !== NEW.origin && (OLD.includes(location.origin) || qs.get('moved') === '1');
  const FORMAT = 'rafiq-alhifz-data', V = 1;
  const SKIP = k => k === 'rafiq-klassi'; // the Klassi token stays on this device

  const lang = (() => { const l = qs.get('lang'); if (l === 'ar' || l === 'en') return l; try { return (JSON.parse(localStorage.getItem('rafiq.v1')) || {}).prefs.lang || 'ar'; } catch (e) { return 'ar'; } })();
  const TX = {
    ar: {
      moved: 'رفيق الحفظ اتنقل إلى', open: 'افتح الرابط الجديد', move: '📦 نقل بياناتي', later: 'لاحقاً',
      pwa: 'إنت فاتح النسخة القديمة المثبّتة على جهازك. ثبّت النسخة الجديدة كده:',
      pwaIos: 'آيفون وآيباد: افتح الرابط الجديد في Safari، ثم زر المشاركة ⬆️، ثم «إضافة إلى الشاشة الرئيسية». بعد كده من هنا اختار «نزّل ملف بياناتي»، وفي النسخة الجديدة المثبّتة افتح ⚙️ الإعدادات ثم «استيراد بياناتي».',
      pwaAndroid: 'أندرويد والكمبيوتر: افتح الرابط الجديد في المتصفح، ثم من القايمة ⋮ اختار «تثبيت التطبيق»، وبعدين انقل بياناتك.',
      keep: 'النسخة القديمة هتفضل شغالة وبياناتك فيها هتفضل زي ما هي، ومش هتتمسح إلا لو إنت مسحتها.',
      mvTitle: 'نقل بياناتي للرابط الجديد', mvHas: 'هيتنقل: {p} وتسجيلاتك ({r} تسجيل).', progress: 'التقدّم والإعدادات',
      direct: '➡️ انقلها مباشرة (خطوة واحدة)', file: '⬇️ نزّل ملف بياناتي', directNote: 'هتتفتح النسخة الجديدة وتسألك توافق على الاستيراد.',
      fileNote: 'وبعدين في النسخة الجديدة: ⚙️ الإعدادات ← «استيراد بياناتي» واختار الملف.',
      waiting: 'مستني النسخة الجديدة تفتح…', blocked: 'المتصفح منع فتح الصفحة الجديدة. استخدم «نزّل ملف بياناتي».',
      noAnswer: 'النسخة الجديدة ما ردّتش. استخدم «نزّل ملف بياناتي» بدلها.', sent: '✓ اتنقلت بياناتك: {u} تقدّم، {r} تسجيل. بياناتك هنا لسه موجودة زي ما هي.',
      close: 'إغلاق', mine: '💾 بياناتي', export: '⬇️ احفظ بياناتي في ملف', import: '⬆️ استيراد بياناتي',
      mineNote: 'الملف فيه تقدّمك وإعداداتك وتسجيلاتك. ينفع ترجّعه هنا أو على أي جهاز تاني.',
      inTitle: 'استيراد بياناتي', inFrom: 'بيانات جاية من {o}', inHas: 'فيها: {u} مقطع محفوظ، {d} يوم تسميع، {r} تسجيل.',
      inMerge: 'عندك هنا تقدّم محفوظ بالفعل. هنضيف البيانات الجديدة عليه ومش هنمسح حاجة.', inOk: '✓ استورد', cancel: 'إلغاء',
      inDone: '✓ تم الاستيراد: {u} مقطع، {r} تسجيل.', inSkipped: 'اتنقل {r} تسجيل، و{x} تسجيل كان فيهم مشكلة فما اتنقلوش.', reload: 'افتح التطبيق',
      inWait: 'مستني البيانات من النسخة القديمة…', inNoOpener: 'افتح «نقل بياناتي» من النسخة القديمة، أو استورد ملف بياناتك من ⚙️ الإعدادات.',
      eJson: 'الملف ده مش ملف بيانات رفيق الحفظ، أو اتلخبط وهو بيتنزّل. نزّله تاني من النسخة القديمة («نزّل ملف بياناتي») وجرّب.',
      eFormat: 'الملف ده مش من رفيق الحفظ. اختار الملف اللي اسمه بيبدأ بـ rafiq-data.',
      eNewer: 'الملف ده من نسخة أحدث من رفيق الحفظ. حدّث الصفحة وجرّب تاني.',
      eEmpty: 'الملف ده مفيهوش أي بيانات.',
      ePart: 'الملف ناقص: المفروض فيه {n} تسجيل ولقيت {k} بس. اتنقل الموجود، ونزّل الملف تاني من النسخة القديمة لو عايز الباقي.',
      eSave: 'مساحة الجهاز مش كفاية لحفظ كل البيانات. فضّي مساحة وجرّب تاني.', working: 'جارٍ التجهيز…'
    },
    en: {
      moved: 'Rafiq al-Hifz has moved to', open: 'Open the new address', move: '📦 Move my data', later: 'Later',
      pwa: 'You are using the old installed copy. Install the new one like this:',
      pwaIos: 'iPhone and iPad: open the new address in Safari, tap Share ⬆️, then “Add to Home Screen”. Then here choose “Download my data file”, and in the new installed app open ⚙️ Settings → “Import my data”.',
      pwaAndroid: 'Android and computers: open the new address in the browser, then from the ⋮ menu choose “Install app”, then move your data.',
      keep: 'The old copy keeps working and your data stays in it. Nothing is deleted unless you delete it yourself.',
      mvTitle: 'Move my data to the new address', mvHas: 'This moves: {p} and your recordings ({r}).', progress: 'progress and settings',
      direct: '➡️ Move it now (one step)', file: '⬇️ Download my data file', directNote: 'The new copy opens and asks you to accept the import.',
      fileNote: 'Then in the new copy: ⚙️ Settings → “Import my data” and choose the file.',
      waiting: 'Waiting for the new copy to open…', blocked: 'The browser blocked the new page. Use “Download my data file”.',
      noAnswer: 'The new copy did not answer. Use “Download my data file” instead.', sent: '✓ Your data was moved: {u} progress items, {r} recordings. It is still here too.',
      close: 'Close', mine: '💾 My data', export: '⬇️ Save my data to a file', import: '⬆️ Import my data',
      mineNote: 'The file has your progress, settings and recordings. You can bring it back here or on another device.',
      inTitle: 'Import my data', inFrom: 'Data from {o}', inHas: 'It has: {u} memorized parts, {d} days of practice, {r} recordings.',
      inMerge: 'You already have progress here. The new data is added to it and nothing is deleted.', inOk: '✓ Import', cancel: 'Cancel',
      inDone: '✓ Imported: {u} parts, {r} recordings.', inSkipped: '{r} recordings were moved; {x} were damaged and were not.', reload: 'Open the app',
      inWait: 'Waiting for the data from the old copy…', inNoOpener: 'Open “Move my data” in the old copy, or import your data file from ⚙️ Settings.',
      eJson: 'This is not a Rafiq al-Hifz data file, or it was damaged while downloading. Download it again from the old copy (“Download my data file”) and try again.',
      eFormat: 'This file is not from Rafiq al-Hifz. Choose the file whose name starts with rafiq-data.',
      eNewer: 'This file is from a newer version of Rafiq al-Hifz. Reload the page and try again.',
      eEmpty: 'This file has no data in it.',
      ePart: 'The file is incomplete: it should have {n} recordings and only {k} were found. What was there was imported; download the file again from the old copy for the rest.',
      eSave: 'Not enough space on this device to save all the data. Free some space and try again.', working: 'Preparing…'
    }
  };
  const T = TX[lang];
  const tx = (k, o = {}) => T[k].replace(/\{(\w+)\}/g, (_, x) => o[x] == null ? '' : typeof o[x] === 'number' && lang === 'ar' ? o[x].toLocaleString('ar-EG') : o[x]);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- reading and writing the data on this device ----------
  const recDB = () => new Promise((ok, no) => { const r = indexedDB.open('rafiq-recs', 1); r.onupgradeneeded = () => r.result.createObjectStore('recs', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const recs = async (mode, fn) => { const d = await recDB(); return new Promise((ok, no) => { const tx = d.transaction('recs', mode), r = fn(tx.objectStore('recs')); tx.oncomplete = () => { d.close(); ok(r && r.result); }; tx.onerror = () => { d.close(); no(tx.error); }; }); };
  function readLocal() { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!SKIP(k)) o[k] = localStorage.getItem(k); } } catch (e) {} return o; }
  const state = local => { try { return JSON.parse(local['rafiq.v1']) || {}; } catch (e) { return {}; } };
  const counts = st => ({ u: (st.units || []).length, d: Object.keys(st.log || {}).length });
  // the data as one object; recordings as Blobs (sent by postMessage) or base64 (in a file)
  async function collect(forFile) {
    const local = readLocal(); let list = [];
    try { list = await recs('readonly', st => st.getAll()); } catch (e) {}
    const out = [];
    for (const r of list) {
      if (!(r && r.blob instanceof Blob)) continue;
      const meta = { id: r.id, key: r.key, label: r.label, at: r.at, ref: r.ref, type: r.blob.type, size: r.blob.size };
      out.push(forFile ? { ...meta, data: await b64(r.blob) } : { ...meta, blob: r.blob });
    }
    return { format: FORMAT, v: V, at: new Date().toISOString(), from: location.origin, local, recs: out, n: { local: Object.keys(local).length, recs: out.length } };
  }
  const b64 = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(',')[1] || ''); f.onerror = () => no(f.error); f.readAsDataURL(blob); });
  function unb64(s, type) { const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type }); }
  async function saveFile() {
    const d = await collect(true);
    const blob = new Blob([JSON.stringify(d)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `rafiq-data-${d.at.slice(0, 10)}.json`;
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 60000);
    return d;
  }
  // checks a file or a message; returns { data, problems } or throws Error(<message key>)
  function check(d) {
    if (!d || typeof d !== 'object') throw new Error('eJson');
    if (d.format !== FORMAT) throw new Error('eFormat');
    if (!(d.v >= 1)) throw new Error('eFormat');
    if (d.v > V) throw new Error('eNewer');
    if (!d.local || typeof d.local !== 'object' || !Array.isArray(d.recs)) throw new Error('eJson');
    if (!Object.keys(d.local).length && !d.recs.length) throw new Error('eEmpty');
    const good = [], expected = d.n && d.n.recs >= 0 ? d.n.recs : d.recs.length; let bad = 0;
    for (const r of d.recs) {
      try {
        if (!r || typeof r.id !== 'string' || typeof r.key !== 'string') throw 0;
        const blob = r.blob instanceof Blob ? r.blob : typeof r.data === 'string' ? unb64(r.data, r.type || 'audio/webm') : null;
        if (!blob || (r.size >= 0 && blob.size !== r.size)) throw 0;
        good.push({ id: r.id, key: r.key, label: String(r.label || ''), at: +r.at || Date.now(), blob, ref: r.ref });
      } catch (e) { bad++; }
    }
    const st = state(d.local);
    return { d, st, good, bad, missing: Math.max(0, expected - d.recs.length), expected };
  }
  // adds the data to what is here; never deletes anything
  function merge(here, inc) {
    const empty = !(here.units || []).length && !Object.keys(here.log || {}).length && !Object.keys(here.stars || {}).length && !(here.checks || []).length;
    if (empty) return { ...here, ...inc }; // nothing here yet: take the old copy's data and settings as they are
    const o = { ...inc, ...here };
    const byId = new Map(); [...(inc.units || []), ...(here.units || [])].forEach(u => { const p = byId.get(u.id); if (!p || (u.reps || 0) > (p.reps || 0) || (u.last || '') > (p.last || '')) byId.set(u.id, u); });
    o.units = [...byId.values()];
    o.log = { ...(inc.log || {}) }; for (const [k, n] of Object.entries(here.log || {})) o.log[k] = Math.max(n, o.log[k] || 0);
    o.stars = { ...(inc.stars || {}), ...(here.stars || {}) }; o.badges = { ...(inc.badges || {}), ...(here.badges || {}) };
    o.slips = { ...(inc.slips || {}) }; for (const [k, v] of Object.entries(here.slips || {})) o.slips[k] = !o.slips[k] || (v && v.n) >= (o.slips[k].n || 0) ? v : o.slips[k];
    const seen = new Set(); o.checks = [...(here.checks || []), ...(inc.checks || [])].filter(c => { const k = JSON.stringify(c); if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));
    o.prefs = { ...(inc.prefs || {}), ...(here.prefs || {}) };
    return o;
  }
  async function apply(c) {
    const here = state(readLocal());
    try {
      for (const [k, v] of Object.entries(c.d.local)) if (k !== 'rafiq.v1' && !SKIP(k) && typeof v === 'string' && localStorage.getItem(k) == null) localStorage.setItem(k, v);
      localStorage.setItem('rafiq.v1', JSON.stringify(merge(here, c.st)));
    } catch (e) { throw new Error('eSave'); }
    let have = []; try { have = await recs('readonly', st => st.getAllKeys()); } catch (e) {}
    const add = c.good.filter(r => !have.includes(r.id));
    try { if (add.length) await recs('readwrite', st => { add.forEach(r => st.put(r)); }); } catch (e) { throw new Error('eSave'); }
    return { u: (c.st.units || []).length, r: c.good.length };
  }

  // ---------- small dialog ----------
  function css() {
    if (document.getElementById('mvcss')) return;
    const s = document.createElement('style'); s.id = 'mvcss';
    s.textContent = `.mvbar{position:sticky;top:0;z-index:50;background:#fff4d6;color:#4a3500;border-bottom:1px solid #e8c766;padding:8px 12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;font-size:15px}
.mvbar a,.mvbar button{font:inherit;min-height:36px;padding:4px 12px;border-radius:10px;border:1px solid #c9a227;background:#fff;color:#4a3500;text-decoration:none;cursor:pointer}
.mvbar a.go{background:#0f4c4a;color:#fff;border-color:#0f4c4a}.mvbar b{direction:ltr;unicode-bidi:isolate}
.mvpwa{flex-basis:100%;font-size:14px;margin:4px 0 0;text-align:start}.mvpwa p{margin:4px 0}
dialog.mvdlg{border:0;border-radius:18px;padding:18px;max-width:min(520px,94vw);line-height:1.6}dialog.mvdlg::backdrop{background:#0006}
dialog.mvdlg button{font:inherit;min-height:44px;padding:6px 14px;border-radius:12px;border:1px solid #bbb;background:#fff;margin:4px 0;width:100%}
dialog.mvdlg button.pri{background:#0f4c4a;color:#fff;border-color:#0f4c4a}.mvdlg .note{font-size:14px;color:#555}.mvdlg .err{color:#9b1c1c;font-weight:600}.mvdlg .ok{color:#14632d;font-weight:600}`;
    document.head.append(s);
  }
  function dialog(html) {
    css(); const d = document.createElement('dialog'); d.className = 'mvdlg'; d.dir = lang === 'ar' ? 'rtl' : 'ltr'; d.innerHTML = html; document.body.append(d);
    d.addEventListener('close', () => d.remove()); d.showModal(); return d;
  }

  // ---------- the old copy: bar and "move my data" ----------
  const installed = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  const newLink = () => NEW.href.replace(/#.*$/, '') + (location.hash && !/^#klassi=/.test(location.hash) ? location.hash : '');
  function bar() {
    css();
    const b = document.createElement('div'); b.className = 'mvbar'; b.id = 'mvbar'; b.dir = lang === 'ar' ? 'rtl' : 'ltr';
    b.innerHTML = `<span>${T.moved} <b>${esc(NEW.host)}</b></span><a class="go" id="mvgo" href="${esc(newLink())}">${T.open}</a><button type="button" id="mvmove">${T.move}</button>
      ${installed() ? `<div class="mvpwa"><p><b>${T.pwa}</b></p><p>${T.pwaIos}</p><p>${T.pwaAndroid}</p><p>${T.keep}</p></div>` : ''}`;
    document.body.prepend(b);
    b.querySelector('#mvgo').onclick = () => { b.querySelector('#mvgo').href = newLink(); };
    b.querySelector('#mvmove').onclick = moveDialog;
  }
  async function moveDialog() {
    const local = readLocal(), c = counts(state(local)); let n = 0; try { n = (await recs('readonly', st => st.getAllKeys())).length; } catch (e) {}
    const d = dialog(`<h2>${T.mvTitle}</h2><p>${tx('mvHas', { p: T.progress, r: n })}</p>
      <button class="pri" id="mvd">${T.direct}</button><p class="note">${T.directNote}</p>
      <button id="mvf">${T.file}</button><p class="note">${T.fileNote}</p><p id="mvs" role="status"></p><p class="note">${T.keep}</p><button id="mvx">${T.close}</button>`);
    const say = (h, cls = '') => { d.querySelector('#mvs').className = cls; d.querySelector('#mvs').innerHTML = h; };
    d.querySelector('#mvx').onclick = () => d.close();
    d.querySelector('#mvf').onclick = async () => { say(T.working); try { await saveFile(); say(T.fileNote, 'ok'); } catch (e) { say(T.eSave, 'err'); } };
    d.querySelector('#mvd').onclick = () => {
      const w = window.open(NEW.href.replace(/#.*$/, '') + '#move-in', '_blank');
      if (!w) { say(T.blocked, 'err'); return; }
      say(T.waiting);
      let done = false;
      const t = setTimeout(() => { if (!done) say(T.noAnswer, 'err'); }, 60000);
      const on = async e => {
        if (e.origin !== NEW.origin || e.source !== w || !e.data) return;
        if (e.data.type === 'rafiq-move-hello') { w.postMessage({ type: 'rafiq-move-data', data: await collect(false) }, NEW.origin); }
        if (e.data.type === 'rafiq-move-done') { done = true; clearTimeout(t); removeEventListener('message', on); say(e.data.ok ? tx('sent', e.data.n || {}) : esc(e.data.msg || T.noAnswer), e.data.ok ? 'ok' : 'err'); }
      };
      addEventListener('message', on);
    };
  }

  // ---------- importing (new copy, or any copy from a file) ----------
  function confirmImport(c, from) {
    return new Promise(res => {
      const here = state(readLocal()), hasHere = counts(here).u || counts(here).d;
      const k = counts(c.st);
      const d = dialog(`<h2>${T.inTitle}</h2>${from ? `<p class="note">${tx('inFrom', { o: esc(from) })}</p>` : ''}<p>${tx('inHas', { u: k.u, d: k.d, r: c.good.length })}</p>
        ${c.missing || c.bad ? `<p class="err">${c.missing ? tx('ePart', { n: c.expected, k: c.expected - c.missing }) : tx('inSkipped', { r: c.good.length, x: c.bad })}</p>` : ''}
        ${hasHere ? `<p class="note">${T.inMerge}</p>` : ''}<p id="mvs" role="status"></p><button class="pri" id="mvok">${T.inOk}</button><button id="mvx">${T.cancel}</button>`);
      d.querySelector('#mvx').onclick = () => { d.close(); res(null); };
      d.querySelector('#mvok').onclick = async () => {
        const s = d.querySelector('#mvs');
        try {
          const n = await apply(c); locked = true; // the app must not write its older copy of the progress over the import
          d.addEventListener('close', () => { location.hash = '#home'; location.reload(); });
          s.className = 'ok'; s.textContent = tx('inDone', n) + (c.bad ? ' ' + tx('inSkipped', { r: c.good.length, x: c.bad }) : '');
          const ok = d.querySelector('#mvok'), x = d.querySelector('#mvx'); x.remove();
          ok.textContent = T.reload; ok.onclick = () => { location.hash = '#home'; location.reload(); };
          res(n);
        } catch (e) { s.className = 'err'; s.textContent = T[e.message] || T.eSave; res(null); }
      };
    });
  }
  const fail = key => dialog(`<h2>${T.inTitle}</h2><p class="err">${T[key] || T.eJson}</p><button id="mvx">${T.close}</button>`).querySelector('#mvx').onclick = e => e.target.closest('dialog').close();
  function pickFile() {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
    i.onchange = async () => {
      const f = i.files && i.files[0]; if (!f) return;
      let d; try { d = JSON.parse(await f.text()); } catch (e) { return fail('eJson'); }
      let c; try { c = check(d); } catch (e) { return fail(e.message); }
      confirmImport(c, null);
    };
    i.click();
  }
  // the new copy opened by "Move it now" on an old copy
  function moveIn() {
    const d = dialog(`<h2>${T.inTitle}</h2><p id="mvw">${window.opener ? T.inWait : T.inNoOpener}</p><button id="mvx">${T.close}</button>`);
    d.querySelector('#mvx').onclick = () => d.close();
    if (!window.opener) return;
    addEventListener('message', async e => {
      if (!OLD.includes(e.origin) || e.source !== window.opener || !e.data || e.data.type !== 'rafiq-move-data') return;
      const reply = m => { try { window.opener.postMessage({ type: 'rafiq-move-done', ...m }, e.origin); } catch (x) {} };
      let c; try { c = check(e.data.data); } catch (x) { d.querySelector('#mvw').className = 'err'; d.querySelector('#mvw').textContent = T[x.message] || T.eJson; reply({ ok: false, msg: T[x.message] }); return; }
      d.close();
      const n = await confirmImport(c, e.origin);
      reply(n ? { ok: true, n } : { ok: false, msg: T.cancel });
    });
    for (const o of OLD) { try { window.opener.postMessage({ type: 'rafiq-move-hello', v: 1 }, o); } catch (e) {} }
  }

  // settings: "My data" box
  function mountSettings(view) {
    if (KLASSI || !view || view.querySelector('#mvmine')) return;
    const box = document.createElement('div');
    box.innerHTML = `<h2 id="mvmine">${T.mine}</h2><div class="set"><button id="mvexp">${T.export}</button><button id="mvimp">${T.import}</button><p class="note">${T.mineNote}</p></div>`;
    const anchor = [...view.querySelectorAll('h2')].pop();
    anchor ? anchor.before(box) : view.append(box);
    box.querySelector('#mvexp').onclick = async e => { e.target.disabled = true; try { await saveFile(); } catch (x) { fail('eSave'); } e.target.disabled = false; };
    box.querySelector('#mvimp').onclick = pickFile;
  }

  let locked = false;
  // start: the address bar is read before the app's router runs (this file is loaded before app.js)
  let wantMoveIn = false;
  if (!KLASSI && location.hash === '#move-in') { wantMoveIn = true; history.replaceState(null, '', location.pathname + location.search + '#home'); }
  const ready = fn => document.readyState === 'loading' ? addEventListener('DOMContentLoaded', fn) : fn();
  ready(() => { if (onOld) bar(); if (wantMoveIn) moveIn(); });
  window.RafiqMove = { get locked() { return locked; }, mountSettings, collect, check, merge, saveFile, pickFile, onOld };
})();

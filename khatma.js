// Khatma plan, bookmarks and notes (ختمة وعلامات وملاحظات).
// Khatma: read the whole Mushaf in a number of days; each day has its pages, marked done when read.
// Bookmarks: a page or an ayah, kept on the device. Notes: the student's own words on an ayah, kept on the device.
// Nothing here is written by Rafiq: the khatma only divides the 604 Mushaf pages.
(() => {
  if (/[?&]embed=1\b/.test(location.search)) return;
  const C = window.RafiqCore, UI = window.RafiqUI; if (!C || !UI) return;
  const { S, P, save, esc, $ } = C;
  const view = C.view, num = C.num, Q = () => C.Q, sname = C.sname, today = C.dayStr;

  const X = {
    ar: {
      title: 'الختمة والعلامات', kh: 'ختمة التلاوة', khSub: 'اقرأ المصحف كله في المدة اللي تختارها، وكل يوم يطلعلك ورده.',
      days: 'أختم في', dN: '{n} يوم', start: 'ابدأ الختمة', today: 'ورد الختمة النهارده', pages: 'من صفحة {a} لصفحة {b}',
      read: 'اقرأ', done: 'قريت ورد النهارده ✓', doneMsg: 'قريت ورد النهارده، بارك الله فيك 🌟', behind: 'عليك {n} يوم متأخر', dayOf: 'اليوم {d} من {n}',
      finished: 'مبروك! ختمت القرآن 🎉', khN: 'ختمات خلّصتها: {n}', newKh: 'ختمة جديدة', stop: 'إلغاء الختمة', sure: 'متأكد إنك عاوز تلغي الختمة دي؟',
      inPlan: 'ورد الختمة · صفحة {i} من {n}', marks: 'علاماتي', noMarks: 'لسه مفيش علامات. دوس على 🔖 في أي صفحة، أو على رقم الآية واختار «علامة».',
      bm: 'علامة', bmOn: 'متعلّم عليها', notes: 'ملاحظاتي', note: 'ملاحظتي', notePh: 'اكتب ملاحظتك على الآية دي (بتتحفظ على جهازك بس)', saveN: 'احفظ', saved: 'اتحفظت ✓',
      del: 'امسح', page: 'صفحة {p}', open: 'افتح'
    },
    en: {
      title: 'Khatma and bookmarks', kh: 'Khatma (read the whole Quran)', khSub: 'Read the whole Mushaf in the time you choose; each day shows its portion.',
      days: 'Finish in', dN: '{n} days', start: 'Start the khatma', today: "Today's khatma portion", pages: 'Pages {a} to {b}',
      read: 'Read', done: 'I read today’s portion ✓', doneMsg: 'You read today’s portion. May Allah bless you 🌟', behind: '{n} days behind', dayOf: 'Day {d} of {n}',
      finished: 'Congratulations! You completed the Quran 🎉', khN: 'Khatmas completed: {n}', newKh: 'New khatma', stop: 'Cancel khatma', sure: 'Are you sure you want to cancel this khatma?',
      inPlan: 'Khatma portion · page {i} of {n}', marks: 'My bookmarks', noMarks: 'No bookmarks yet. Tap 🔖 on any page, or tap an ayah number and choose «Bookmark».',
      bm: 'Bookmark', bmOn: 'Bookmarked', notes: 'My notes', note: 'My note', notePh: 'Write your note on this ayah (kept on your device only)', saveN: 'Save', saved: 'Saved ✓',
      del: 'Delete', page: 'Page {p}', open: 'Open'
    }
  };
  const PK = (C.PACK && C.PACK.kh) || {};
  const xs = k => PK[k] ?? (X[P.lang] || X.ar)[k] ?? X.en[k];
  const x = (k, o = {}) => String(xs(k) ?? k).replace(/\{(\w+)\}/g, (_, y) => o[y]);
  S.bm ||= [];    // bookmarks: { p } a page, or { s, a } an ayah, with the day added
  S.notes ||= {}; // "s:a" -> the student's own note

  // ---------- khatma ----------
  // S.kh = { n: days, start: day, done: { dayIndex: day read }, count: khatmas finished }
  const span = (n, i) => [1 + Math.floor(604 * i / n), Math.floor(604 * (i + 1) / n)];
  const dayIdx = () => Math.max(0, -C.daysUntil(S.kh.start));
  function current() {
    const K = S.kh; if (!K || !K.n) return null;
    let i = 0; while (i < K.n && K.done[i]) i++;   // the first portion not read yet
    if (i >= K.n) return { finished: true };
    const [a, b] = span(K.n, i), late = Math.max(0, Math.min(K.n - 1, dayIdx()) - i);
    return { i, a, b, late, readToday: Object.values(K.done).includes(today()) };
  }
  function markRead() {
    const c = current(); if (!c || c.finished) return;
    S.kh.done[c.i] = today(); C.logToday(c.b - c.a + 1);
    if (c.i === S.kh.n - 1) { S.kh.count = (S.kh.count || 0) + 1; S.kh.finished = today(); }
    save();
  }
  function card() {
    const K = S.kh, c = current();
    if (!c) return '';
    if (c.finished) return `<section class="wird ok"><div class="wh"><b>📖 ${x('kh')}</b><a class="lnk" href="#marks">${x('marks')}</a></div><p class="note">${x('finished')}</p><a class="btn pri big2 wgo" href="#marks-kh">${x('newKh')}</a></section>`;
    return `<section class="wird ${c.readToday && !c.late ? 'ok' : ''}"><div class="wh"><b>📖 ${x('today')}</b><a class="lnk" href="#marks">${x('marks')}</a></div>
      <div class="wname"><span>${x('dayOf', { d: num(c.i + 1), n: num(K.n) })}</span> · <b class="khp">${x('pages', { a: num(c.a), b: num(c.b) })}</b></div>
      <div class="prog"><i style="width:${100 * c.i / K.n}%"></i></div>
      ${c.late ? `<p class="note mjweak">${x('behind', { n: num(c.late) })}</p>` : c.readToday ? `<p class="note">${x('doneMsg')}</p>` : ''}
      ${c.readToday && !c.late ? '' : `<div class="bar"><a class="btn pri big2" href="#page-${c.a}">📖 ${x('read')}</a><button class="khdone">${x('done')}</button></div>`}</section>`;
  }
  // the button "I read today's portion" can be on the home page or under a mushaf page
  document.addEventListener('click', e => {
    const b = e.target.closest('.khdone'); if (!b) return;
    markRead(); C.toast(current() && current().finished ? x('finished') : x('doneMsg')); C.route();
  });

  // ---------- bookmarks and notes ----------
  const isBm = (o) => S.bm.some(b => o.p ? b.p === o.p : b.s === o.s && b.a === o.a);
  function toggleBm(o) {
    if (isBm(o)) S.bm = S.bm.filter(b => !(o.p ? b.p === o.p : b.s === o.s && b.a === o.a));
    else S.bm.unshift({ ...o, d: today() });
    save();
  }
  const pageBtn = p => `<button type="button" class="bmb ${isBm({ p }) ? 'on' : ''}" data-bmp="${p}" aria-label="${x('bm')}">🔖</button>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-bmp]'); if (!b) return;
    toggleBm({ p: +b.dataset.bmp }); b.classList.toggle('on', isBm({ p: +b.dataset.bmp }));
  });
  // inside the ayah sheet: bookmark this ayah and write a note on it
  const ayahTools = (s, a) => `<div class="khtools"><button type="button" class="bma ${isBm({ s, a }) ? 'on' : ''}">🔖 ${isBm({ s, a }) ? x('bmOn') : x('bm')}</button>
    <details ${S.notes[s + ':' + a] ? 'open' : ''}><summary>📝 ${x('note')}</summary><textarea rows="3" placeholder="${x('notePh')}">${esc(S.notes[s + ':' + a] || '')}</textarea><button type="button" class="pri nts">${x('saveN')}</button></details></div>`;
  function bindAyah(d, s, a) {
    const b = d.querySelector('.bma'); if (!b) return;
    b.onclick = () => { toggleBm({ s, a }); b.classList.toggle('on', isBm({ s, a })); b.textContent = '🔖 ' + (isBm({ s, a }) ? x('bmOn') : x('bm')); };
    d.querySelector('.nts').onclick = e => { const t = d.querySelector('.khtools textarea').value.trim(); if (t) S.notes[s + ':' + a] = t.slice(0, 2000); else delete S.notes[s + ':' + a]; save(); e.target.textContent = x('saved'); };
  }

  // under a mushaf page of today's portion: where you are in it, and the "done" button on its last page
  const obs = new MutationObserver(() => {
    const mp = view.querySelector('#mp'); if (!mp || view.querySelector('.khbar')) return;
    const m = location.hash.match(/^#page-(\d+)/), c = current(); if (!m || !c || c.finished) return;
    const p = +m[1]; if (p < c.a || p > c.b) return;
    const last = p === c.b;
    mp.insertAdjacentHTML('afterend', `<div class="khbar ${last ? 'last' : ''}"><span>📖 ${x('inPlan', { i: num(p - c.a + 1), n: num(c.b - c.a + 1) })}</span>${last ? `<button class="pri khdone">${x('done')}</button>` : ''}</div>`);
  });
  obs.observe(view, { childList: true });

  // ---------- the screen: khatma setup and progress, bookmarks, notes ----------
  // ayah text from uthmani.json (every mark has a glyph in the Mushaf font); quran.json until it is loaded
  let UTH = null;
  const ayahText = (s, a) => UTH ? UTH[s - 1][a - 1] : Q()[s - 1].v[a - 1][0];
  function screen(focusKh) {
    if (!UTH) fetch('uthmani.json').then(r => r.json()).then(d => { UTH = d; if (location.hash.startsWith('#marks')) screen(focusKh); }).catch(() => {});
    document.querySelectorAll('nav.tabs a').forEach((a, k) => a.classList.toggle('on', k === 1));
    const K = S.kh, c = current();
    const setup = `<div class="set"><label class="tgl"><span>${x('days')}</span><select id="khn">${[3, 7, 10, 15, 20, 30, 60].map(n => `<option value="${n}" ${n === ((K && K.n) || 30) ? 'selected' : ''}>${x('dN', { n: num(n) })}</option>`).join('')}</select></label><button class="pri big2" id="khs">${x('start')}</button></div>`;
    const marks = S.bm.map((b, k) => b.p
      ? `<div class="khrow"><a href="#page-${b.p}">🔖 ${x('page', { p: num(b.p) })}</a><button data-del="${k}" aria-label="${x('del')}">✕</button></div>`
      : `<div class="khrow"><a href="#page-${b.s}-${b.a}" data-ay="${b.s}-${b.a}">🔖 <span class="khq">${esc(ayahText(b.s, b.a).split(/\s+/).slice(0, 6).join(' '))}…</span> <small>${esc(sname(b.s))} · ${num(b.a)}</small></a><button data-del="${k}" aria-label="${x('del')}">✕</button></div>`).join('');
    const notes = Object.entries(S.notes).map(([k, t]) => { const [s, a] = k.split(':').map(Number);
      return `<div class="khrow note"><a href="#read-${s}" data-ay="${s}-${a}"><small>${esc(sname(s))} · ${num(a)}</small><span>${esc(t)}</span></a><button data-dn="${k}" aria-label="${x('del')}">✕</button></div>`; }).join('');
    view.innerHTML = `<div class="mtop"><b>📖 ${x('title')}</b></div>
      <h2>${x('kh')}</h2>
      ${c && !c.finished && !focusKh ? card() + `<p class="note">${K.count ? x('khN', { n: num(K.count) }) + ' · ' : ''}<button class="lnkbtn" id="khx">${x('stop')}</button></p>` : `<p class="note">${x('khSub')}</p>${K && K.count ? `<p class="note">${x('khN', { n: num(K.count) })}</p>` : ''}${setup}`}
      <h2>🔖 ${x('marks')}</h2>${marks || `<p class="note">${x('noMarks')}</p>`}
      ${notes ? `<h2>📝 ${x('notes')}</h2>${notes}` : ''}`;
    $('#khs') && ($('#khs').onclick = () => { S.kh = { n: +$('#khn').value, start: today(), done: {}, count: (K && K.count) || 0 }; save(); C.go('marks'); });
    $('#khx') && ($('#khx').onclick = () => { if (confirm(x('sure'))) { S.kh = { n: 0, done: {}, count: K.count || 0 }; save(); screen(); } });
    view.onclick = e => {
      const dl = e.target.closest('[data-del]'), dn = e.target.closest('[data-dn]'), ay = e.target.closest('[data-ay]');
      if (dl) { S.bm.splice(+dl.dataset.del, 1); save(); screen(focusKh); return; }
      if (dn) { delete S.notes[dn.dataset.dn]; save(); screen(focusKh); return; }
      // an ayah: open its page in the Mushaf
      if (ay) { e.preventDefault(); const [s, a] = ay.dataset.ay.split('-').map(Number); pageOf(s, a).then(p => C.go('page-' + p)); }
    };
  }
  let META = null;
  const pageOf = (s, a) => (META ? Promise.resolve(META) : fetch('data/meta.json').then(r => r.json()).then(d => (META = d))).then(m => {
    const key = s * 1000 + a; let lo = 1, hi = 604; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (m.pf[mid] <= key) lo = mid; else hi = mid - 1; } return lo;
  }).catch(() => 1);

  const inner = UI.route;
  UI.route = (v, a, n) => {
    if (v !== 'marks') return inner(v, a, n);
    inner('__none', [], []); screen(a[0] === 'kh'); return true;
  };
  window.RafiqKH = { card, pageBtn, ayahTools, bindAyah, mini: () => `<a class="u-mini" href="#marks">🔖 ${x('marks')}</a>`, setup: () => !(S.kh && S.kh.n) ? `<a class="u-cont" href="#marks-kh">📖 ${x('kh')}<b>${x('start')}</b></a>` : '' };
})();

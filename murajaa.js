// Revision of what you already know by heart (مراجعة المحفوظ القديم).
// The student says which juz or surahs they have memorized; Rafiq splits them into a daily portion of pages
// and goes round them again and again. Each page gets a mark (well / a few slips / weak): weak pages come back
// the next day, pages with slips after three days, on top of the normal round. A map of the 604 pages shows
// what is strong and what is weak. Everything here is built from the Mushaf text and page limits only
// (Tanzil, data/meta.json); no explanation or other text is written by Rafiq.
(() => {
  if (/[?&]embed=1\b/.test(location.search)) return;
  const C = window.RafiqCore, UI = window.RafiqUI; if (!C || !UI) return;
  const { S, P, save, esc, $ } = C;
  const BASMALA = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';
  const view = C.view, num = C.num, Q = () => C.Q, sname = C.sname, today = C.dayStr;

  const X = {
    ar: {
      title: 'مراجعة المحفوظ', sub: 'قول لرفيق إنت حافظ إيه، وهو يقسّمه عليك ورد مراجعة كل يوم، والصفحات اللي بتغلط فيها بترجعلك أكتر.',
      setup: 'ابدأ: اختار اللي حافظه', edit: 'تعديل', per: 'كل يوم أراجع', pages: '{n} صفحة', juzN: 'جزء ({n} صفحة)', juzs: 'الأجزاء', surahs: 'السور',
      fromStars: 'اختار اللي حفظته في رفيق', save: 'احفظ الخطة', none: 'اختار جزء أو سورة على الأقل.', chosen: 'اخترت {n} صفحة',
      today: 'مراجعة النهارده', todayN: '{d} من {n} صفحات', go: 'ابدأ المراجعة', cont: 'كمّل المراجعة', doneDay: 'خلّصت مراجعة النهارده، بارك الله فيك 🌟',
      round: 'الدورة رقم {r} · وصلت {p}٪', map: 'خريطة الحفظ', weakN: '{n} صفحة محتاجة تثبيت', page: 'صفحة {p}', juz: 'الجزء {j}',
      hide: 'إخفاء', hAll: 'مخفي', hFirst: 'أول حرف', hNone: 'ظاهر', tap: 'سمّع من حفظك، ولو نسيت كلمة دوس عليها تظهر.',
      listen: 'اسمع الصفحة', stop: 'إيقاف', recite: 'سمّع وصحّح', open: 'افتحها في المصحف', how: 'سمّعت الصفحة دي إزاي؟',
      g2: 'متقنة', g1: 'أخطاء بسيطة', g0: 'محتاجة تثبيت', again: 'هترجعلك {w}', tomorrow: 'بكرة', in3: 'بعد ٣ أيام', inRound: 'في الدورة الجاية',
      weakTag: 'تثبيت', mapSub: 'كل مربع صفحة من المصحف. دوس على أي صفحة تفتحها.', lNot: 'مش محفوظة', lNew: 'محفوظة، لسه متراجعتش', mem: 'صفحة محفوظة',
      units: 'المقاطع اللي حفظتها في رفيق', unitsN: '{n} مقطع جاي ميعاده', back: 'رجوع لمراجعة المحفوظ', recWhich: 'تسمّع أنهي جزء من الصفحة؟', noData: 'الصفحات مش متاحة دلوقتي. جرّب تاني لما يكون فيه إنترنت.', recentTag: 'حفظ قريب'
    },
    en: {
      title: 'Revise what you know', sub: 'Tell Rafiq what you have memorized. It splits it into a daily revision portion, and pages where you slip come back more often.',
      setup: 'Start: choose what you know', edit: 'Edit', per: 'Each day I revise', pages: '{n} pages', juzN: 'juz ({n} pages)', juzs: 'Juz', surahs: 'Surahs',
      fromStars: 'Choose what I memorized in Rafiq', save: 'Save plan', none: 'Choose at least one juz or surah.', chosen: '{n} pages chosen',
      today: "Today's revision", todayN: '{d} of {n} pages', go: 'Start revision', cont: 'Continue revision', doneDay: "Today's revision is done. May Allah bless you 🌟",
      round: 'Round {r} · {p}% done', map: 'Memorization map', weakN: '{n} pages need strengthening', page: 'Page {p}', juz: 'Juz {j}',
      hide: 'Hide', hAll: 'Hidden', hFirst: 'First letter', hNone: 'Shown', tap: 'Recite from memory. If you forget a word, tap it to show it.',
      listen: 'Listen to the page', stop: 'Stop', recite: 'Recite and check', open: 'Open in the Mushaf', how: 'How did you recite this page?',
      g2: 'Perfect', g1: 'A few slips', g0: 'Needs work', again: 'Comes back {w}', tomorrow: 'tomorrow', in3: 'in 3 days', inRound: 'next round',
      weakTag: 'weak', mapSub: 'Each square is a Mushaf page. Tap a page to open it.', lNot: 'Not memorized', lNew: 'Memorized, not revised yet', mem: 'pages memorized',
      units: 'Passages you memorized in Rafiq', unitsN: '{n} due', back: 'Back to revision', recWhich: 'Which part of the page will you recite?', noData: 'Pages are not available right now. Try again when you are online.', recentTag: 'recent'
    }
  };
  const PK = (C.PACK && C.PACK.mj) || {};
  const xs = k => PK[k] ?? (X[P.lang] || X.ar)[k] ?? X.en[k];
  const x = (k, o = {}) => String(xs(k) ?? k).replace(/\{(\w+)\}/g, (_, y) => o[y]);

  // ---------- pages ----------
  let META = null; const PAGES = {};
  const pad = n => String(n).padStart(3, '0');
  const getJSON = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const meta = () => META ? Promise.resolve(META) : getJSON('data/meta.json').then(d => (META = d));
  const pageData = p => PAGES[p] ||= getJSON(`data/pages/${pad(p)}.json`).catch(e => { delete PAGES[p]; throw e; });
  // first and last ayah on page p, from the page limits
  function pageRange(m, p) {
    const f = m.pf[p], s0 = Math.floor(f / 1000), a0 = f % 1000;
    let s1 = 114, a1 = 6;
    if (p < 604) { const g = m.pf[p + 1], s = Math.floor(g / 1000), a = g % 1000; if (a > 1) { s1 = s; a1 = a - 1; } else { s1 = s - 1; a1 = Q()[s1 - 1].v.length; } }
    return [s0, a0, s1, a1];
  }
  // the ayahs of a page grouped by surah: [[s, a, b], ...]
  function pageParts(m, p) {
    const [s0, a0, s1, a1] = pageRange(m, p), out = [];
    for (let s = s0; s <= s1; s++) out.push([s, s === s0 ? a0 : 1, s === s1 ? a1 : Q()[s - 1].v.length]);
    return out;
  }
  const juzPages = (m, j) => { const l = []; for (let p = 1; p <= 604; p++) if (m.pj[p] === j) l.push(p); return l; };
  const surahPages = (m, s) => { const l = []; for (let p = 1; p <= 604; p++) if (pageParts(m, p).some(z => z[0] === s)) l.push(p); return l; };

  // ---------- saved plan ----------
  // S.mj = { pages: [page numbers], per: pages a day, at: next index in pages, round, r: { page: { g, d, n } }, day: { d, list, done: { page: g } } }
  const mj = () => S.mj;
  const since = d => d ? -C.daysUntil(d) : 1e9;
  function portion() {
    const M = mj(); if (!M || !M.pages.length) return null;
    if (M.day && M.day.d === today()) return M.day;
    const per = Math.min(M.per, M.pages.length), r = M.r || {};
    // like a teacher: what was memorized in the last 30 days comes back every day (recent review, up to half the portion)
    const recent = recentPages().slice(0, Math.max(1, Math.ceil(per / 2)));
    // then weak pages (red after one day, yellow after three), at most a third of the portion
    const weak = M.pages.filter(p => !recent.includes(p) && r[p] && ((r[p].g === 0 && since(r[p].d) >= 1) || (r[p].g === 1 && since(r[p].d) >= 3)))
      .sort((a, b) => r[a].g - r[b].g || r[a].d.localeCompare(r[b].d)).slice(0, Math.ceil(per / 3));
    const list = [...recent, ...weak]; let k = (M.at || 0) % M.pages.length, guard = 0;
    while (list.length < per + recent.length && guard++ < M.pages.length) { const p = M.pages[k]; if (!list.includes(p)) list.push(p); k = (k + 1) % M.pages.length; }
    M.day = { d: today(), list, weak: [...recent, ...weak], recent, done: {} }; save();
    return M.day;
  }
  // pages memorized in Rafiq within the last 30 days, newest first
  const recentPages = () => { const A = (mj() && mj().added) || {}; return Object.keys(A).map(Number).filter(p => since(A[p]) <= 30).sort((a, b) => A[b].localeCompare(A[a]) || b - a); };
  // a star on an ayah: when every ayah of its page has a star, the page joins the revision by itself (recent review)
  async function learned(s, a) {
    let m; try { m = await meta(); } catch (e) { return; }
    let lo = 1, hi = 604; const key = s * 1000 + a;
    while (lo < hi) { const md = (lo + hi + 1) >> 1; if (m.pf[md] <= key) lo = md; else hi = md - 1; }
    const p = lo;
    const all = pageParts(m, p).every(([t, x0, x1]) => { for (let y = x0; y <= x1; y++) if (!S.stars[`${t}:${y}`]) return false; return true; });
    if (!all) return;
    S.mj ||= { pages: [], per: 5, at: 0, round: 1, r: {}, day: null };
    const M = S.mj; M.added ||= {};
    if (!M.pages.includes(p)) { M.pages.push(p); M.pages.sort((u, v) => u - v); }
    if (!M.added[p]) M.added[p] = today();
    // today's portion is rebuilt so the new page shows up at once
    if (M.day && M.day.d === today() && !M.day.list.includes(p) && !Object.keys(M.day.done).length) M.day = null;
    save();
  }
  function rate(p, g) {
    const M = mj(), D = portion(); M.r ||= {};
    const o = M.r[p] || { n: 0 }; o.g = g; o.d = today(); o.n++; M.r[p] = o;
    D.done[p] = g;
    // the round moves on only with the pages of the round itself
    if (!D.weak.includes(p)) { const i = M.pages.indexOf(p); if (i >= 0) { const nx = i + 1; if (nx >= M.pages.length) { M.round = (M.round || 1) + 1; M.at = 0; } else if (nx > (M.at || 0)) M.at = nx; } }
    meta().then(m => { C.logToday(pageParts(m, p).reduce((n, z) => n + z[2] - z[1] + 1, 0)); save(); }).catch(() => save());
    save();
  }
  const color = p => { const o = mj() && mj().r && mj().r[p]; return !o ? 'new' : ['g0', 'g1', 'g2'][o.g]; };

  // ---------- home card ----------
  function card() {
    const M = mj();
    if (!M || !M.pages || !M.pages.length) return `<a class="u-cont" href="#mj-setup">🔁 ${x('title')}<b>${x('setup')}</b></a>`;
    const D = portion(), d = D.list.filter(p => p in D.done).length, n = D.list.length, all = d >= n;
    return `<section class="wird mjc ${all ? 'ok' : ''}"><div class="wh"><b>🔁 ${x('today')}</b><a class="lnk" href="#mj">${x('map')}</a></div>
      <div class="mjchips">${D.list.map(p => `<span class="${p in D.done ? 'd' + D.done[p] : ''} ${(D.recent || []).includes(p) ? 'rc' : D.weak.includes(p) ? 'wk' : ''}">${num(p)}</span>`).join('')}</div>
      <div class="prog"><i style="width:${100 * d / Math.max(1, n)}%"></i></div>
      <p class="note">${all ? x('doneDay') : x('todayN', { d: num(d), n: num(n) })}</p>
      ${all ? '' : `<a class="btn pri big2 wgo" href="#mj-go">${d ? x('cont') : x('go')}</a>`}</section>`;
  }

  // ---------- hub ----------
  function tab() { document.querySelectorAll('nav.tabs a').forEach((a, k) => a.classList.toggle('on', k === 2)); }
  async function hub() {
    tab();
    const M = mj();
    if (!M || !M.pages || !M.pages.length) return setup();
    let m; try { m = await meta(); } catch (e) { view.innerHTML = `<p class="empty">${x('noData')}</p>`; return; }
    const r = M.r || {}, mem = new Set(M.pages), cnt = [0, 0, 0, 0];
    M.pages.forEach(p => { cnt[r[p] ? r[p].g : 3]++; });
    const pct = Math.round(100 * (M.at || 0) / M.pages.length);
    const due = C.dueUnits().length;
    let rows = '';
    for (let j = 1; j <= 30; j++) {
      const ps = juzPages(m, j);
      rows += `<div class="mjrow"><b>${num(j)}</b><div>${ps.map(p => `<a href="#page-${p}" class="${mem.has(p) ? color(p) : 'no'}" title="${x('page', { p: num(p) })}"></a>`).join('')}</div></div>`;
    }
    view.innerHTML = `<div class="mtop"><b>🔁 ${x('title')}</b><a class="btn" href="#mj-setup">${x('edit')}</a></div>
      ${card()}
      <p class="note">${x('round', { r: num(M.round || 1), p: num(pct) })} · ${num(M.pages.length)} ${x('mem')}${cnt[0] ? ` · <b class="mjweak">${x('weakN', { n: num(cnt[0]) })}</b>` : ''}</p>
      ${S.units && S.units.length ? `<a class="u-cont" href="#review">${x('units')}<b>${due ? x('unitsN', { n: num(due) }) : num(S.units.length)}</b></a>` : ''}
      <h2>🗺️ ${x('map')}</h2><p class="note">${x('mapSub')}</p>
      <div class="mjlegend"><span><i class="g2"></i>${x('g2')} ${num(cnt[2])}</span><span><i class="g1"></i>${x('g1')} ${num(cnt[1])}</span><span><i class="g0"></i>${x('g0')} ${num(cnt[0])}</span><span><i class="new"></i>${x('lNew')} ${num(cnt[3])}</span><span><i class="no"></i>${x('lNot')}</span></div>
      <div class="mjmap">${rows}</div>`;
  }

  // ---------- setup ----------
  async function setup() {
    tab();
    let m; try { m = await meta(); } catch (e) { view.innerHTML = `<p class="empty">${x('noData')}</p>`; return; }
    const M = mj(), sel = new Set(M ? M.pages : []);
    let per = M ? M.per : 20, mode = 'juz';
    const draw = () => {
      const jState = j => { const ps = juzPages(m, j), k = ps.filter(p => sel.has(p)).length; return k === ps.length ? 'on' : k ? 'part' : ''; };
      const sState = s => { const ps = surahPages(m, s), k = ps.filter(p => sel.has(p)).length; return k === ps.length ? 'on' : k ? 'part' : ''; };
      view.innerHTML = `<div class="mtop"><b>🔁 ${x('title')}</b></div><p class="note">${x('sub')}</p>
        <div class="set"><label class="tgl"><span>${x('per')}</span><select id="mper">${[2, 3, 5, 10, 20, 40, 60].map(n => `<option value="${n}" ${n === per ? 'selected' : ''}>${n === 20 ? x('juzN', { n: num(n) }) : x('pages', { n: num(n) })}</option>`).join('')}</select></label></div>
        <div class="seg"><button data-m="juz" class="${mode === 'juz' ? 'on' : ''}">${x('juzs')}</button><button data-m="surah" class="${mode === 'surah' ? 'on' : ''}">${x('surahs')}</button></div>
        ${Object.keys(S.stars || {}).length ? `<button id="mstar" class="lnkbtn">⭐ ${x('fromStars')}</button>` : ''}
        <div class="mjpick ${mode}">${mode === 'juz'
          ? Array.from({ length: 30 }, (_, k) => k + 1).map(j => `<button data-j="${j}" class="${jState(j)}">${num(j)}</button>`).join('')
          : Q().map((q, k) => `<button data-s="${k + 1}" class="${sState(k + 1)}"><small>${num(k + 1)}</small> ${esc(sname(k + 1))}</button>`).join('')}</div>
        <p class="note center" id="mcount">${x('chosen', { n: num(sel.size) })}</p>
        <div class="bar" style="justify-content:center"><button class="pri big2" id="msave">${x('save')}</button></div>`;
      $('#mper').onchange = e => { per = +e.target.value; };
      view.querySelector('.seg').onclick = e => { const z = e.target.dataset.m; if (z) { mode = z; draw(); } };
      view.querySelector('.mjpick').onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const ps = b.dataset.j ? juzPages(m, +b.dataset.j) : surahPages(m, +b.dataset.s);
        const all = ps.every(p => sel.has(p)); ps.forEach(p => all ? sel.delete(p) : sel.add(p)); draw();
      };
      $('#mstar') && ($('#mstar').onclick = () => {
        // pages where every ayah has a star
        for (let p = 1; p <= 604; p++) if (pageParts(m, p).every(([s, a, b]) => { for (let y = a; y <= b; y++) if (!S.stars[`${s}:${y}`]) return false; return true; })) sel.add(p);
        draw();
      });
      $('#msave').onclick = () => {
        if (!sel.size) return C.toast(x('none'));
        const pages = [...sel].sort((a, b) => a - b), old = mj();
        S.mj = { pages, per, at: old && old.pages.length ? Math.max(0, pages.findIndex(p => p >= old.pages[(old.at || 0) % old.pages.length])) : 0, round: old ? old.round || 1 : 1, r: old ? old.r || {} : {}, added: old ? old.added || {} : {}, day: null };
        save(); C.go('mj');
      };
    };
    draw();
  }

  // ---------- revision session ----------
  async function session(i0) {
    tab();
    const D = portion(); if (!D) return setup();
    let i = Number.isInteger(i0) && i0 >= 0 && i0 < D.list.length ? i0 : Math.max(0, D.list.findIndex(p => !(p in D.done)));
    if (i0 === undefined && D.list.every(p => p in D.done)) return hub();
    let m; try { m = await meta(); } catch (e) { view.innerHTML = `<p class="empty">${x('noData')}</p>`; return; }
    P.mjHide ??= 1;
    const p = D.list[i], parts = pageParts(m, p);
    view.innerHTML = `<p class="loading">…</p>`;
    let words;
    try { words = (await pageData(p)).w.filter(w => w[3] > 0).map(w => [w[1], w[2], w[3], w[4]]); }
    catch (e) { words = []; parts.forEach(([s, a, b]) => { for (let y = a; y <= b; y++) Q()[s - 1].v[y - 1][0].split(/\s+/).filter(Boolean).forEach((t, k) => words.push([s, y, k + 1, esc(t)])); }); }
    const first = h => { const t = document.createElement('span'); t.innerHTML = h; const s = t.textContent, z = s.match(/^[\s\S][ً-ٰٟۖ-ۭ]*/); return esc(z ? z[0] : s[0]); };
    const text = () => { let h = '', last = null; words.forEach(([s, a, w, html], k) => {
      if (last && (last[0] !== s || last[1] !== a)) h += ` <span class="mark">﴿${num(last[1])}﴾</span> `;
      if (last && last[0] !== s) h += `<div class="mjsura">${esc(sname(s))}</div>`;
      if (!last && a === 1) h += `<div class="mjsura">${esc(sname(s))}</div>`;
      if ((!last || last[0] !== s) && a === 1 && s !== 1 && s !== 9) h += `<div class="mjbas">${BASMALA}</div>`;
      const hid = P.mjHide === 2, fl = P.mjHide === 1;
      h += `<span class="mw2 ${hid ? 'hid' : ''} ${fl ? 'first' : ''}" data-k="${k}">${hid ? '＿＿' : fl ? first(html) + '…' : html}</span> `;
      last = [s, a]; });
      return h + (last ? `<span class="mark">﴿${num(last[1])}﴾</span>` : ''); };
    const done = D.list.filter(z => z in D.done).length;
    view.innerHTML = `<div class="mtop"><b>🔁 ${x('page', { p: num(p) })} · ${x('juz', { j: num(m.pj[p]) })}</b><span>${num(i + 1)} / ${num(D.list.length)}${(D.recent || []).includes(p) ? ` <b class="mjrc">${x('recentTag')}</b>` : D.weak.includes(p) ? ` <b class="mjweak">${x('weakTag')}</b>` : ''}</span></div>
      <div class="mjchips nav">${D.list.map((z, k) => `<button data-i="${k}" class="${k === i ? 'on' : ''} ${z in D.done ? 'd' + D.done[z] : ''}">${num(z)}</button>`).join('')}</div>
      <div class="prog"><i style="width:${100 * done / D.list.length}%"></i></div>
      <div class="lvl"><span class="note">${x('hide')}:</span>${[[2, 'hAll'], [1, 'hFirst'], [0, 'hNone']].map(([v, k]) => `<button data-h="${v}" class="${P.mjHide === v ? 'on' : ''}">${x(k)}</button>`).join('')}</div>
      <p class="note">${x('tap')}</p>
      <div class="mcard mjpage ${P.colors ? '' : 'nocolor'}" id="mjt">${text()}</div>
      <div class="btns"><button id="mpl">▶ ${x('listen')}</button><button id="mrc">🎙️ ${x('recite')}</button><a class="btn" href="#page-${p}">📖 ${x('open')}</a><button id="mst">⏹ ${x('stop')}</button></div>
      <h3 class="center">${x('how')}</h3>
      <div class="grade mjgrade">${[2, 1, 0].map(g => `<button class="g${g === 2 ? 3 : g === 1 ? 1 : 0} ${D.done[p] === g ? 'on' : ''}" data-g="${g}">${x('g' + g)}<small>${x('again', { w: x(g === 0 ? 'tomorrow' : g === 1 ? 'in3' : 'inRound') })}</small></button>`).join('')}</div>`;
    view.querySelector('.mjchips').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { C.stopAudio(); C.go(`mj-go-${b.dataset.i}`); } };
    view.querySelector('.lvl').onclick = e => { const b = e.target.closest('[data-h]'); if (b) { P.mjHide = +b.dataset.h; save(); session(i); } };
    $('#mjt').onclick = e => { const w = e.target.closest('.mw2'); if (!w) return; w.classList.remove('hid', 'first'); w.innerHTML = words[+w.dataset.k][3]; };
    $('#mpl').onclick = () => { const l = []; parts.forEach(([s, a, b]) => l.push(...C.repeated(s, a, b, 1))); C.playList(l, null); };
    $('#mst').onclick = () => C.stopAudio();
    $('#mrc').onclick = () => {
      C.stopAudio(); S.mjBack = i; save();
      const go = ([s, a, b]) => C.go(`check-${s}-${a}-${Math.min(b, a + 39)}`);
      if (parts.length === 1) return go(parts[0]);
      const d = document.createElement('dialog'); d.className = 'sheet';
      d.innerHTML = `<div class="sh-head"><b>🎙️ ${x('recWhich')}</b><button type="button" class="x" aria-label="close">✕</button></div>
        <div class="rchoice">${parts.map((z, k) => `<button data-k="${k}">${esc(sname(z[0]))} ${num(z[1])}–${num(z[2])}</button>`).join('')}</div>`;
      document.body.append(d);
      const close = () => { d.close(); d.remove(); };
      d.querySelector('.x').onclick = close;
      d.querySelector('.rchoice').onclick = e => { const b = e.target.closest('[data-k]'); if (b) { close(); go(parts[+b.dataset.k]); } };
      d.showModal();
    };
    view.querySelector('.mjgrade').onclick = e => {
      const b = e.target.closest('[data-g]'); if (!b) return;
      C.stopAudio(); rate(p, +b.dataset.g);
      const nx = D.list.findIndex((z, k) => k > i && !(z in D.done)), any = D.list.findIndex(z => !(z in D.done));
      if (nx >= 0 || any >= 0) C.go(`mj-go-${nx >= 0 ? nx : any}`);
      else { C.go('mj'); setTimeout(() => C.toast(x('doneDay')), 50); }
    };
  }

  // ---------- routes ----------
  const inner = UI.route;
  UI.route = (v, a, n) => {
    if (v === 'mj') {
      // after "recite and check", the back link of the check page returns here
      if (a[0] === 'setup') { inner('__none', [], []); setup(); }
      else if (a[0] === 'go') { inner('__none', [], []); session(a[1] !== undefined ? +a[1] : undefined); }
      else { inner('__none', [], []); hub(); }
      return true;
    }
    const r = inner(v, a, n);
    if (v === 'check' && Number.isInteger(S.mjBack) && S.mj && S.mj.day && S.mj.day.d === today()) {
      const i = S.mjBack; setTimeout(() => { if (!view.querySelector('.mjback')) view.insertAdjacentHTML('afterbegin', `<a class="btn mjback" href="#mj-go-${i}">🔁 ${x('back')}</a>`); }, 0);
    } else if (v !== 'check') S.mjBack = null;
    return r;
  };
  window.RafiqMJ = { card, meta, pageParts, juzPages, surahPages, learned, portion, x };
})();

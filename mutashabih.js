// Similar ayahs (المتشابهات): ayahs elsewhere in the Mushaf that share most of their words with this one.
// Found by comparing the Tanzil Uthmani text word by word (uthmani.json) on the device; nothing is written by Rafiq.
// Shown three ways: a button on the memorize screen, a list for a surah or juz with the different words colored,
// and a drill: "in surah X the ayah reads …" with the similar ayahs as choices.
(() => {
  if (/[?&]embed=1\b/.test(location.search)) return;
  const C = window.RafiqCore, UI = window.RafiqUI, MJ = window.RafiqMJ; if (!C || !UI || !MJ) return;
  const { S, P, save, esc, $ } = C;
  const view = C.view, num = C.num, Q = () => C.Q, sname = C.sname;

  const X = {
    ar: {
      title: 'المتشابهات', sub: 'آيات في المصحف شبه بعض في أغلب كلامها. الكلمات اللي بتفرق ملوّنة عشان تاخد بالك منها.',
      btn: 'متشابهات ({n})', sheet: 'آيات شبه الآية دي', here: 'الآية اللي بتحفظها', diff: 'الكلمات الملوّنة هي اللي بتختلف.',
      pick: 'اختار سورة أو جزء', juz: 'جزء', surah: 'سورة', show: 'اعرض', drill: 'تمرين المتشابهات', none: 'مفيش آيات متشابهة هنا.',
      count: '{n} آية ليها متشابهات', ask: 'في سورة {s}، الآية دي مكتوبة إزاي؟', right: 'صح، أحسنت ✅', wrong: 'الصح هو المعلّم بالأخضر',
      next: 'اللي بعده', of: '{i} من {n}', score: 'جبت {r} من {n}', again: 'تمرين تاني', listen: 'اسمع', mem: 'احفظ', loading: 'بندوّر على المتشابهات…'
    },
    en: {
      title: 'Similar ayahs', sub: 'Ayahs in the Mushaf that share most of their words. The words that differ are colored so you notice them.',
      btn: 'Similar ({n})', sheet: 'Ayahs similar to this one', here: 'The ayah you are memorizing', diff: 'Colored words are the ones that differ.',
      pick: 'Choose a surah or juz', juz: 'Juz', surah: 'Surah', show: 'Show', drill: 'Similar ayahs drill', none: 'No similar ayahs here.',
      count: '{n} ayahs have similar ones', ask: 'In Surah {s}, how does this ayah read?', right: 'Correct, well done ✅', wrong: 'The right one is marked in green',
      next: 'Next', of: '{i} of {n}', score: 'You got {r} of {n}', again: 'Another drill', listen: 'Listen', mem: 'Memorize', loading: 'Looking for similar ayahs…'
    }
  };
  const PK = (C.PACK && C.PACK.mt) || {};
  const xs = k => PK[k] ?? (X[P.lang] || X.ar)[k] ?? X.en[k];
  const x = (k, o = {}) => String(xs(k) ?? k).replace(/\{(\w+)\}/g, (_, y) => o[y]);
  const tab = () => document.querySelectorAll('nav.tabs a').forEach((a, k) => a.classList.toggle('on', k === 2));

  // ---------- finding similar ayahs ----------
  let UTH = null, N = null, IDX = null; const MEMO = new Map();
  const norm = w => w.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
  function ready() {
    if (N) return Promise.resolve(true);
    return fetch('uthmani.json').then(r => r.json()).then(d => {
      UTH = d; N = d.map(su => su.map(t => t.split(/\s+/).filter(Boolean).map(norm)));
      IDX = new Map();
      N.forEach((su, s) => su.forEach((w, a) => { for (let k = 0; k + 2 < w.length; k++) { const g = w[k] + ' ' + w[k + 1] + ' ' + w[k + 2]; let l = IDX.get(g); if (!l) IDX.set(g, l = []); if (l[l.length - 1] !== s * 1000 + a + 1001) l.push(s * 1000 + a + 1001); } }));
      return true;
    }).catch(() => false);
  }
  const W = (s, a) => N[s - 1][a - 1];
  // longest run of the same words in both ayahs
  function run(p, q) {
    let best = 0; const prev = new Array(q.length + 1).fill(0);
    for (let i = 1; i <= p.length; i++) { let diag = 0; for (let j = 1; j <= q.length; j++) { const t = prev[j]; prev[j] = p[i - 1] === q[j - 1] ? diag + 1 : 0; if (prev[j] > best) best = prev[j]; diag = t; } }
    return best;
  }
  function similar(s, a) {
    const key = s * 1000 + a; if (MEMO.has(key)) return MEMO.get(key);
    const w = W(s, a), out = [];
    if (w.length >= 3) {
      const cand = new Set();
      for (let k = 0; k + 2 < w.length; k++) (IDX.get(w[k] + ' ' + w[k + 1] + ' ' + w[k + 2]) || []).forEach(c => c !== key && cand.add(c));
      // very common phrases ("إن الله على كل شيء قدير") match hundreds of ayahs: keep only ayahs that share most of their words
      cand.forEach(c => {
        const t = Math.floor(c / 1000), y = c % 1000, v = W(t, y), r = run(w, v), m = Math.min(w.length, v.length);
        if (r >= 3 && r / m >= 0.6 && !(t === s && w.join(' ') === v.join(' ') && w.length < 6)) out.push({ s: t, a: y, r: r / Math.max(w.length, v.length) });
      });
    }
    out.sort((p, q) => q.r - p.r || p.s - q.s || p.a - q.a);
    const res = out.slice(0, 8); MEMO.set(key, res); return res;
  }
  // words of v that are not in the longest common subsequence with w get colored
  function diffHTML(s, a, ws, wa) {
    const v = W(s, a), w = W(ws, wa), raw = UTH[s - 1][a - 1].split(/\s+/).filter(Boolean);
    const L = Array.from({ length: v.length + 1 }, () => new Array(w.length + 1).fill(0));
    for (let i = v.length - 1; i >= 0; i--) for (let j = w.length - 1; j >= 0; j--) L[i][j] = v[i] === w[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const same = new Set(); let i = 0, j = 0;
    while (i < v.length && j < w.length) { if (v[i] === w[j]) { same.add(i); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    return raw.map((t, k) => same.has(k) ? esc(t) : `<b class="mtd">${esc(t)}</b>`).join(' ');
  }
  const ayahCard = (s, a, ws, wa, extra = '') => `<div class="mtc"><div class="mtt">${diffHTML(s, a, ws, wa)} <span class="mark">﴿${num(a)}﴾</span></div>
    <div class="mtf"><small>${esc(sname(s))} · ${num(a)}</small><span><button data-pl="${s}-${a}">▶ ${x('listen')}</button><a class="btn" href="#mem-${s}-${a}-${a}">🧠 ${x('mem')}</a>${extra}</span></div></div>`;

  // ---------- the sheet on the memorize screen ----------
  function sheet(s, a) {
    const list = similar(s, a);
    const d = document.createElement('dialog'); d.className = 'sheet';
    d.innerHTML = `<div class="sh-head"><b>🔀 ${x('sheet')}</b><button type="button" class="x" aria-label="close">✕</button></div>
      <p class="note">${x('diff')}</p><h4>${x('here')}</h4>${ayahCard(s, a, list[0].s, list[0].a)}<hr>${list.map(o => ayahCard(o.s, o.a, s, a)).join('')}`;
    document.body.append(d);
    const close = () => { C.stopAudio(); d.close(); d.remove(); };
    d.querySelector('.x').onclick = close; d.addEventListener('click', e => { if (e.target === d) close(); const p = e.target.closest('[data-pl]'); if (p) { const [t, y] = p.dataset.pl.split('-').map(Number); C.playList([[t, y]], null); } if (e.target.closest('a')) close(); });
    d.showModal();
  }
  // a button for the memorize screen; the screen is drawn often, so the button is added after it is drawn
  const obs = new MutationObserver(() => {
    if (!N) return;
    const chip = view.querySelector('.achips .on'), mc = view.querySelector('#mc'), btns = view.querySelector('.btns');
    if (!mc || !btns || view.querySelector('#mtb')) return;
    const m = location.hash.match(/^#mem-(\d+)-(\d+)-(\d+)/); if (!m) return;
    if (!chip && +m[3] > +m[2]) return; // linking ayahs together: no single ayah on screen
    const s = +m[1], a = chip ? +chip.dataset.y : +m[2];
    const n = similar(s, a).length; if (!n) return;
    btns.insertAdjacentHTML('beforeend', `<button id="mtb" class="mtbtn">🔀 ${x('btn', { n: num(n) })}</button>`);
    $('#mtb').onclick = () => { C.stopAudio(); sheet(s, a); };
  });
  obs.observe(view, { childList: true });

  // ---------- list for a surah or juz ----------
  async function ayahsOf(kind, v) {
    if (kind === 's') return Array.from({ length: Q()[v - 1].v.length }, (_, k) => [v, k + 1]);
    const m = await MJ.meta(), out = [];
    MJ.juzPages(m, v).forEach(p => MJ.pageParts(m, p).forEach(([s, a, b]) => { for (let y = a; y <= b; y++) out.push([s, y]); }));
    return out;
  }
  function pickScreen() {
    tab();
    const L = S.mtLast || { k: 'j', v: 30 };
    view.innerHTML = `<div class="mtop"><b>🔀 ${x('title')}</b></div><p class="note">${x('sub')}</p>
      <div class="qzfrom">
        <div class="tgl"><span>${x('juz')}</span><select id="mj">${Array.from({ length: 30 }, (_, k) => `<option value="${k + 1}" ${L.k === 'j' && L.v === k + 1 ? 'selected' : ''}>${num(k + 1)}</option>`).join('')}</select><button data-k="j">${x('show')}</button><button class="pri" data-k="j" data-x>${x('drill')}</button></div>
        <div class="tgl"><span>${x('surah')}</span><select id="ms">${Q().map((q, k) => `<option value="${k + 1}" ${L.k === 's' && L.v === k + 1 ? 'selected' : ''}>${num(k + 1)}. ${esc(sname(k + 1))}</option>`).join('')}</select><button data-k="s">${x('show')}</button><button class="pri" data-k="s" data-x>${x('drill')}</button></div>
      </div>`;
    view.querySelector('.qzfrom').onclick = e => {
      const b = e.target.closest('[data-k]'); if (!b) return;
      const k = b.dataset.k, v = k === 'j' ? $('#mj').value : $('#ms').value;
      C.go(`mt-${'x' in b.dataset ? 'x' + k : k}-${v}`);
    };
  }
  async function listScreen(kind, v) {
    tab(); view.innerHTML = `<p class="loading">${x('loading')}</p>`;
    if (!(await ready())) { view.innerHTML = `<p class="empty">${C.t('audioErr')}</p>`; return; }
    S.mtLast = { k: kind, v }; save();
    const rows = (await ayahsOf(kind, v)).map(([s, a]) => [s, a, similar(s, a)]).filter(r => r[2].length);
    const title = kind === 's' ? sname(v) : `${x('juz')} ${num(v)}`;
    view.innerHTML = `<div class="mtop"><b>🔀 ${x('title')}: ${esc(title)}</b><a class="btn pri" href="#mt-x${kind}-${v}">${x('drill')}</a></div>
      <p class="note">${rows.length ? x('count', { n: num(rows.length) }) + ' · ' + x('diff') : x('none')}</p>
      ${rows.map(([s, a, l]) => `<details class="mtg"><summary>${ayahCard(s, a, l[0].s, l[0].a)}<span class="mtn">🔀 ${num(l.length)}</span></summary>${l.map(o => ayahCard(o.s, o.a, s, a)).join('')}</details>`).join('')}
      <p class="center"><a class="btn" href="#mt">${x('pick')}</a></p>`;
    view.onclick = e => { const p = e.target.closest('[data-pl]'); if (p) { e.preventDefault(); const [t, y] = p.dataset.pl.split('-').map(Number); C.playList([[t, y]], null); } };
  }

  // ---------- drill ----------
  const shuffle = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  async function drill(kind, v) {
    tab(); view.innerHTML = `<p class="loading">${x('loading')}</p>`;
    if (!(await ready())) { view.innerHTML = `<p class="empty">${C.t('audioErr')}</p>`; return; }
    S.mtLast = { k: kind, v }; save();
    // each question: an ayah of this range, and similar ayahs from other surahs of about the same length
    // (a choice needs the surah name to decide, not the length)
    const qs = shuffle((await ayahsOf(kind, v)).map(([s, a]) => ({ s, a, o: similar(s, a).filter(o => o.s !== s && o.r >= 0.6 && UTH[o.s - 1][o.a - 1] !== UTH[s - 1][a - 1]) })).filter(q => q.o.length)).slice(0, 10);
    if (!qs.length) { view.innerHTML = `<p class="empty">${x('none')}</p><p class="center"><a class="btn" href="#mt">${x('pick')}</a></p>`; return; }
    let i = 0, right = 0;
    const ask = () => {
      const q = qs[i], seen = new Set([UTH[q.s - 1][q.a - 1]]), ch = [{ s: q.s, a: q.a, ok: 1 }];
      q.o.forEach(o => { const t = UTH[o.s - 1][o.a - 1]; if (ch.length < 4 && !seen.has(t)) { seen.add(t); ch.push(o); } });
      shuffle(ch);
      view.innerHTML = `<div class="mtop"><b>🔀 ${x('drill')}</b><span>${x('of', { i: num(i + 1), n: num(qs.length) })}</span></div>
        <div class="prog"><i style="width:${100 * i / qs.length}%"></i></div>
        <h3>${x('ask', { s: esc(sname(q.s)) })}</h3>
        <div class="qzch mtch">${ch.map((c, k) => `<button data-k="${k}">${esc(UTH[c.s - 1][c.a - 1])}</button>`).join('')}</div><div id="mtr"></div>`;
      view.querySelector('.mtch').onclick = e => {
        const b = e.target.closest('[data-k]'), box = view.querySelector('.mtch'); if (!b || box.classList.contains('done')) return;
        box.classList.add('done'); const ok = !!ch[+b.dataset.k].ok; if (ok) right++; else b.classList.add('no');
        // show every choice with its surah, the different words colored against the right one
        box.querySelectorAll('[data-k]').forEach((z, k) => { const c = ch[k]; if (c.ok) z.classList.add('ok'); z.innerHTML = `${c.ok ? esc(UTH[c.s - 1][c.a - 1]) : diffHTML(c.s, c.a, q.s, q.a)}<small>${esc(sname(c.s))} · ${num(c.a)}</small>`; });
        $('#mtr').innerHTML = `<p class="qzmsg ${ok ? 'ok' : 'no'}">${ok ? x('right') : x('wrong')}</p>
          <div class="bar" style="justify-content:center"><button id="mpl">▶ ${x('listen')}</button><button class="pri big2" id="mnx">${x('next')}</button></div>`;
        $('#mpl').onclick = () => C.playList([[q.s, q.a]], null);
        $('#mnx').onclick = () => { C.stopAudio(); i++; i < qs.length ? ask() : end(); };
      };
    };
    const end = () => {
      C.logToday(1); save();
      view.innerHTML = `<div class="mtop"><b>🔀 ${x('drill')}</b></div><div class="qzscore"><b>${num(right)} / ${num(qs.length)}</b><span>${x('score', { r: num(right), n: num(qs.length) })}</span></div>
        <div class="bar" style="justify-content:center"><button class="pri big2" id="mag">🔁 ${x('again')}</button><a class="btn" href="#mt-${kind}-${v}">${x('title')}</a></div>`;
      $('#mag').onclick = () => drill(kind, v);
    };
    ask();
  }

  const inner = UI.route;
  UI.route = (v, a, n) => {
    if (v !== 'mt') return inner(v, a, n);
    inner('__none', [], []);
    const k = a[0], z = n[1], okv = (k === 'j' || k === 'xj') ? z >= 1 && z <= 30 : z >= 1 && z <= 114;
    if ((k === 's' || k === 'j') && okv) listScreen(k, z);
    else if ((k === 'xs' || k === 'xj') && okv) drill(k[1], z);
    else pickScreen();
    return true;
  };
  // load the text while the student is busy elsewhere, so the button shows on the memorize screen
  (window.requestIdleCallback || setTimeout)(() => ready());
  window.RafiqMT = { ready, sim: (s, a) => (N ? similar(s, a) : []), text: (s, a) => (UTH ? UTH[s - 1][a - 1] : ''), diffHTML: (s, a, t, y) => diffHTML(s, a, t, y), mini: () => `<a class="u-mini" href="#mt">🔀 ${x('title')}</a>`, similar: (s, a) => ready().then(() => similar(s, a)) };
})();

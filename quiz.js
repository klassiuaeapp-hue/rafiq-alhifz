// Test your memorization (اختبر حفظك): short rounds of questions made only from the Mushaf text (Tanzil):
// complete the ayah, which ayah comes next, which ayah comes before, and which surah an ayah is in.
// The student picks what to be tested on: what they know by heart (the revision plan or their stars), a juz or a surah.
// No question or answer text is written by Rafiq: every choice is a piece of an ayah or a surah name.
(() => {
  if (/[?&]embed=1\b/.test(location.search)) return;
  const C = window.RafiqCore, UI = window.RafiqUI, MJ = window.RafiqMJ; if (!C || !UI || !MJ) return;
  const { S, P, save, esc, $ } = C;
  const view = C.view, num = C.num, Q = () => C.Q, sname = C.sname;

  const X = {
    ar: {
      title: 'اختبر حفظك', sub: 'أسئلة سريعة من نص المصحف: كمّل الآية، والآية اللي بعدها واللي قبلها، والآية دي في أنهي سورة.',
      from: 'تتختبر في إيه؟', mine: 'اللي أنا حافظه', juz: 'جزء', surah: 'سورة', start: 'ابدأ الاختبار', n: '{n} سؤال',
      qCont: 'كمّل الآية:', qNext: 'إيه الآية اللي بعد دي؟', qPrev: 'إيه الآية اللي قبل دي؟', qSurah: 'الآية دي في أنهي سورة؟',
      right: 'صح، أحسنت ✅', wrong: 'الإجابة الصح:', listen: 'اسمع الآية', next: 'السؤال اللي بعده', of: 'سؤال {i} من {n}',
      score: 'جبت {r} من {n}', again: 'اختبار تاني', review: 'راجع اللي غلطت فيه', mem: 'احفظها تاني', perfect: 'ممتاز! مفيش ولا غلطة 🌟',
      few: 'المدى ده صغير على الاختبار. اختار سورة أو جزء أكبر.', none: 'لسه مفيش محفوظ متسجل. اختار جزء أو سورة، أو ابدأ «مراجعة المحفوظ».', best: 'أحسن نتيجة: {b}٪'
    },
    en: {
      title: 'Test your memorization', sub: 'Quick questions from the Mushaf text: complete the ayah, which ayah comes next or before, and which surah an ayah is in.',
      from: 'Test me on', mine: 'What I know by heart', juz: 'Juz', surah: 'Surah', start: 'Start the test', n: '{n} questions',
      qCont: 'Complete the ayah:', qNext: 'Which ayah comes after this one?', qPrev: 'Which ayah comes before this one?', qSurah: 'Which surah is this ayah in?',
      right: 'Correct, well done ✅', wrong: 'The right answer:', listen: 'Listen to the ayah', next: 'Next question', of: 'Question {i} of {n}',
      score: 'You got {r} of {n}', again: 'Another test', review: 'Review your mistakes', mem: 'Memorize it again', perfect: 'Excellent! Not a single mistake 🌟',
      few: 'This range is too small for a test. Choose a bigger surah or a juz.', none: 'Nothing memorized is saved yet. Choose a juz or surah, or start «Revise what you know».', best: 'Best score: {b}%'
    }
  };
  const PK = (C.PACK && C.PACK.quiz) || {};
  const xs = k => PK[k] ?? (X[P.lang] || X.ar)[k] ?? X.en[k];
  const x = (k, o = {}) => String(xs(k) ?? k).replace(/\{(\w+)\}/g, (_, y) => o[y]);

  // Tanzil Uthmani text (uthmani.json, the same file the recitation check uses): every mark in it has a glyph in the Amiri Quran font
  let UTH = null;
  const loadUth = () => UTH ? Promise.resolve(UTH) : fetch('uthmani.json').then(r => r.json()).then(d => (UTH = d)).catch(() => null);
  const txt = (s, a) => (UTH ? UTH[s - 1][a - 1] : Q()[s - 1].v[a - 1][0]);
  const words = (s, a) => txt(s, a).split(/\s+/).filter(Boolean);
  const head = (s, a, k = 4) => { const w = words(s, a); return w.slice(0, k).join(' ') + (w.length > k ? ' …' : ''); };
  // an ayah whose text appears more than once in the Mushaf would make a question with two right answers
  let COUNT = null, ALL = null;
  const unique = (s, a) => { if (!COUNT) { COUNT = new Map(); Q().forEach((q, k) => q.v.forEach((v, y) => { const t = txt(k + 1, y + 1); COUNT.set(t, (COUNT.get(t) || 0) + 1); })); } return COUNT.get(txt(s, a)) === 1; };
  // fewest first words (3 or more) that only this ayah starts with
  const uniquePrefix = (s, a) => {
    ALL ||= Q().flatMap((q, k) => q.v.map((v, y) => [k + 1, y + 1, words(k + 1, y + 1)]));
    const w = words(s, a);
    for (let k = 3; k <= w.length - 3; k++) { const pre = w.slice(0, k).join(' '); if (!ALL.some(([t, y, z]) => (t !== s || y !== a) && z.slice(0, k).join(' ') === pre)) return k; }
    return 0;
  };
  const shuffle = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const pick = l => l[Math.floor(Math.random() * l.length)];
  const tab = () => document.querySelectorAll('nav.tabs a').forEach((a, k) => a.classList.toggle('on', k === 2));

  // ---------- which ayahs ----------
  async function pool(kind, v) {
    const out = [], m = await MJ.meta();
    const addPages = ps => ps.forEach(p => MJ.pageParts(m, p).forEach(([s, a, b]) => { for (let y = a; y <= b; y++) out.push([s, y]); }));
    if (kind === 's') { for (let y = 1; y <= Q()[v - 1].v.length; y++) out.push([v, y]); }
    else if (kind === 'j') addPages(MJ.juzPages(m, v));
    else {
      if (S.mj && S.mj.pages && S.mj.pages.length) addPages(S.mj.pages);
      Object.keys(S.stars || {}).forEach(k => { const [s, a] = k.split(':').map(Number); out.push([s, a]); });
    }
    const seen = new Set();
    return out.filter(([s, a]) => { const k = s * 1000 + a; if (seen.has(k)) return false; seen.add(k); return true; });
  }
  // four different choices: the right one and three others
  function choices(right, others) {
    const l = [right], seen = new Set([right.t]);
    for (const o of shuffle(others)) { if (l.length >= 4) break; if (!seen.has(o.t)) { seen.add(o.t); l.push(o); } }
    return shuffle(l);
  }
  function makeQuestions(ayahs, n) {
    const qs = [], big = ayahs.length >= 4 ? ayahs : null;
    const others = (not) => {
      // beginnings of other ayahs: from the same range, or (for a short range) from the whole Mushaf near it
      const from = big || (() => { const l = []; const [s] = not; for (let t = Math.max(1, s - 3); t <= Math.min(114, s + 3); t++) for (let y = 1; y <= Q()[t - 1].v.length; y++) l.push([t, y]); return l; })();
      return from.filter(([s, a]) => !(s === not[0] && a === not[1])).map(([s, a]) => ({ t: head(s, a), s, a }));
    };
    const types = ['cont', 'next', 'prev', 'surah'];
    let guard = 0;
    while (qs.length < n && guard++ < n * 20) {
      const [s, a] = pick(ayahs), type = types[qs.length % 4], nv = Q()[s - 1].v.length;
      if (qs.some(q => q.s === s && q.a === a)) continue;
      if (type === 'cont') {
        const w = words(s, a); if (w.length < 6) continue;
        const k = uniquePrefix(s, a); if (!k) continue;
        const rest = w.slice(k, k + 5).join(' ') + (w.length > k + 5 ? ' …' : '');
        const alt = ayahs.length >= 4 ? ayahs : others([s, a]).map(o => [o.s, o.a]);
        const oth = alt.filter(([t, y]) => !(t === s && y === a) && words(t, y).length > k + 1).map(([t, y]) => { const z = words(t, y); return { t: z.slice(k, k + 5).join(' ') + (z.length > k + 5 ? ' …' : ''), s: t, a: y }; });
        if (oth.length < 3) continue;
        qs.push({ type, s, a, ask: w.slice(0, k).join(' ') + ' …', ch: choices({ t: rest, s, a, ok: 1 }, oth), ans: [s, a] });
      } else if (type === 'next' || type === 'prev') {
        const b = type === 'next' ? a + 1 : a - 1; if (b < 1 || b > nv || !unique(s, a)) continue;
        const oth = others([s, b]).filter(o => !(o.s === s && o.a === a));
        if (oth.length < 3) continue;
        qs.push({ type, s, a, ask: txt(s, a), ch: choices({ t: head(s, b), s, a: b, ok: 1 }, oth), ans: [s, b] });
      } else {
        if (!unique(s, a)) continue;
        const near = []; for (let t = Math.max(1, s - 4); t <= Math.min(114, s + 4); t++) if (t !== s) near.push({ t: sname(t), s: t });
        const fromPool = [...new Set(ayahs.map(z => z[0]))].filter(t => t !== s).map(t => ({ t: sname(t), s: t }));
        qs.push({ type, s, a, ask: txt(s, a), ch: choices({ t: sname(s), s, ok: 1 }, fromPool.length >= 3 ? fromPool : near), ans: [s, a] });
      }
    }
    return qs;
  }

  // ---------- screens ----------
  function setupScreen() {
    tab();
    const hasMine = (S.mj && S.mj.pages && S.mj.pages.length) || Object.keys(S.stars || {}).length;
    const L = S.quizLast || {};
    view.innerHTML = `<div class="mtop"><b>📝 ${x('title')}</b></div><p class="note">${x('sub')}</p>
      <h3>${x('from')}</h3>
      <div class="qzfrom">
        ${hasMine ? `<button class="pri big2" data-go="quiz-m">⭐ ${x('mine')}</button>` : `<p class="note">${x('none')}</p>`}
        <div class="tgl"><span>${x('juz')}</span><select id="qj">${Array.from({ length: 30 }, (_, k) => `<option value="${k + 1}" ${L.k === 'j' && L.v === k + 1 ? 'selected' : k === 29 && L.k !== 'j' ? 'selected' : ''}>${num(k + 1)}</option>`).join('')}</select><button data-j>${x('start')}</button></div>
        <div class="tgl"><span>${x('surah')}</span><select id="qs">${Q().map((q, k) => `<option value="${k + 1}" ${L.k === 's' && L.v === k + 1 ? 'selected' : ''}>${num(k + 1)}. ${esc(sname(k + 1))}</option>`).join('')}</select><button data-s>${x('start')}</button></div>
      </div>${S.quizBest ? `<p class="note">${x('best', { b: num(S.quizBest) })}</p>` : ''}`;
    view.querySelector('.qzfrom').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.go) C.go(b.dataset.go);
      else if ('j' in b.dataset) C.go(`quiz-j-${$('#qj').value}`);
      else if ('s' in b.dataset) C.go(`quiz-s-${$('#qs').value}`);
    };
  }
  async function run(kind, v) {
    tab();
    view.innerHTML = `<p class="loading">…</p>`;
    await loadUth();
    let ayahs; try { ayahs = await pool(kind, v); } catch (e) { view.innerHTML = `<p class="empty">${C.t('audioErr')}</p>`; return; }
    if (kind === 'm' && !ayahs.length) { setupScreen(); return; }
    const N = Math.min(10, Math.max(4, ayahs.length));
    const qs = makeQuestions(ayahs, N);
    if (qs.length < 3) { view.innerHTML = `<p class="empty">${x('few')}</p><p class="center"><a class="btn pri" href="#quiz">${x('title')}</a></p>`; return; }
    S.quizLast = { k: kind, v }; save();
    let i = 0; const wrongs = [];
    const ask = () => {
      const q = qs[i];
      const label = { cont: 'qCont', next: 'qNext', prev: 'qPrev', surah: 'qSurah' }[q.type];
      view.innerHTML = `<div class="mtop"><b>📝 ${x('title')}</b><span>${x('of', { i: num(i + 1), n: num(qs.length) })}</span></div>
        <div class="prog"><i style="width:${100 * i / qs.length}%"></i></div>
        <h3>${x(label)}</h3>
        <div class="mcard qzask">${esc(q.ask)}${q.type !== 'cont' ? '' : ''}</div>
        <div class="qzch ${q.type === 'surah' ? 'sn' : ''}">${q.ch.map((c, k) => `<button data-k="${k}">${esc(c.t)}</button>`).join('')}</div>
        <div id="qzres"></div>`;
      view.querySelector('.qzch').onclick = e => {
        const b = e.target.closest('[data-k]'); if (!b || view.querySelector('.qzch').classList.contains('done')) return;
        const c = q.ch[+b.dataset.k], ok = !!c.ok;
        view.querySelector('.qzch').classList.add('done');
        view.querySelectorAll('.qzch [data-k]').forEach((z, k) => { if (q.ch[k].ok) z.classList.add('ok'); });
        if (!ok) { b.classList.add('no'); wrongs.push(q); }
        const [s, a] = q.ans;
        $('#qzres').innerHTML = `<p class="qzmsg ${ok ? 'ok' : 'no'}">${ok ? x('right') : x('wrong')}</p>
          ${ok ? '' : `<div class="mcard qzfull">${esc(txt(s, a))} <span class="mark">﴿${num(a)}﴾</span><small>${esc(sname(s))}</small></div>`}
          <div class="bar" style="justify-content:center"><button id="qpl">▶ ${x('listen')}</button><button class="pri big2" id="qnx">${x('next')}</button></div>`;
        $('#qpl').onclick = () => C.playList([[s, a]], null);
        $('#qnx').onclick = () => { C.stopAudio(); i++; i < qs.length ? ask() : end(); };
      };
    };
    const end = () => {
      const r = qs.length - wrongs.length, pct = Math.round(100 * r / qs.length);
      S.quizBest = Math.max(S.quizBest || 0, pct); C.logToday(1); save();
      const seen = new Set();
      view.innerHTML = `<div class="mtop"><b>📝 ${x('title')}</b></div>
        <div class="qzscore"><b>${num(r)} / ${num(qs.length)}</b><span>${x('score', { r: num(r), n: num(qs.length) })}</span></div>
        ${wrongs.length ? `<h3>${x('review')}</h3><div class="list">${wrongs.filter(q => { const k = q.ans.join(':'); if (seen.has(k)) return false; seen.add(k); return true; }).map(q => { const [s, a] = q.ans;
          return `<div class="qzw"><div class="qzt">${esc(txt(s, a))} <span class="mark">﴿${num(a)}﴾</span><small>${esc(sname(s))}</small></div><a class="btn" href="#mem-${s}-${Math.max(1, a - 1)}-${Math.min(Q()[s - 1].v.length, a + 1)}-${a}">🧠 ${x('mem')}</a></div>`; }).join('')}</div>` : `<p class="qzmsg ok">${x('perfect')}</p>`}
        <div class="bar" style="justify-content:center"><button class="pri big2" id="qag">🔁 ${x('again')}</button><a class="btn" href="#quiz">${x('from')}</a></div>`;
      $('#qag').onclick = () => run(kind, v);
    };
    ask();
  }

  const inner = UI.route;
  UI.route = (v, a, n) => {
    if (v !== 'quiz') return inner(v, a, n);
    inner('__none', [], []);
    if (a[0] === 'm') run('m');
    else if ((a[0] === 'j' && n[1] >= 1 && n[1] <= 30) || (a[0] === 's' && n[1] >= 1 && n[1] <= 114)) run(a[0], n[1]);
    else setupScreen();
    return true;
  };
  window.RafiqQuiz = {
    card: () => `<a class="u-cont" href="#quiz">📝 ${x('title')}<b>${x('start')}</b></a>`,
    mini: () => `<a class="u-mini" href="#quiz">📝 ${x('title')}</a>`
  };
})();

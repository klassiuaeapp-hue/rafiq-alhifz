// Test your memorization (اختبر حفظك): rounds of questions made only from the Mushaf text (Tanzil).
// What: what you know by heart, or any number of surahs and juz together.
// How (three ways):
//   written  – choose the answer: complete the ayah, next / previous ayah, which surah, and similar ayahs
//   audio    – for children: the ayah and every choice are heard AND shown; tap the one that comes next / before
//   voice    – recite the answer from memory; the recitation check on this device marks it
// No question or answer text is written by Rafiq: every choice is an ayah, a piece of one, or a surah name.
(() => {
  if (/[?&]embed=1\b/.test(location.search)) return;
  const C = window.RafiqCore, UI = window.RafiqUI, MJ = window.RafiqMJ; if (!C || !UI || !MJ) return;
  const { S, P, save, esc, $ } = C;
  const view = C.view, num = C.num, Q = () => C.Q, sname = C.sname;

  const X = {
    ar: {
      title: 'اختبر حفظك', sub: 'أسئلة من نص المصحف بس. تقدر تختار أكتر من سورة أو جزء، وتختار طريقة الاختبار.',
      from: 'تتختبر في إيه؟', mine: 'اللي أنا حافظه', juz: 'أجزاء', surah: 'سور', start: 'ابدأ الاختبار', n: '{n} سؤال',
      how: 'طريقة الاختبار', mWritten: 'اختيارات مكتوبة', mAudio: 'بالسماع (للأطفال)', mVoice: 'صوتي: سمّع الإجابة',
      mWrittenS: 'تقرا السؤال وتختار الإجابة', mAudioS: 'الآية والاختيارات بتتسمع وبتتكتب، وتدوس على الصح', mVoiceS: 'تسمّع الإجابة بصوتك والتطبيق يصحّحلك',
      withMt: 'أضف أسئلة المتشابهات', chosen: 'اخترت {n}', pickOne: 'اختار سورة أو جزء على الأقل.',
      qCont: 'كمّل الآية:', qNext: 'إيه الآية اللي بعد دي؟', qPrev: 'إيه الآية اللي قبل دي؟', qSurah: 'الآية دي في أنهي سورة؟', qMt: 'في سورة {s}، الآية دي مكتوبة إزاي؟',
      vCont: 'كمّل الآية دي من حفظك:', vNext: 'سمّع الآية اللي بعد دي:', vPrev: 'سمّع الآية اللي قبل دي:',
      aNext: 'اسمع الآية، وبعدين اختار الآية اللي بعدها', aPrev: 'اسمع الآية، وبعدين اختار الآية اللي قبلها', hearQ: 'اسمع الآية', pick: 'دي',
      dontKnow: 'مش عارف، وريني', right: 'صح، أحسنت ✅', wrong: 'الإجابة الصح:', listen: 'اسمع الآية', next: 'السؤال اللي بعده', of: 'سؤال {i} من {n}',
      score: 'جبت {r} من {n}', again: 'اختبار تاني', review: 'راجع اللي غلطت فيه', mem: 'احفظها تاني', perfect: 'ممتاز! مفيش ولا غلطة 🌟',
      few: 'المدى ده صغير على الاختبار. اختار سور أو أجزاء أكتر.', none: 'لسه مفيش محفوظ متسجل. اختار سور أو أجزاء، أو ابدأ «مراجعة المحفوظ».', best: 'أحسن نتيجة: {b}٪', loading: 'بنجهّز الأسئلة…'
    },
    en: {
      title: 'Test your memorization', sub: 'Questions from the Mushaf text only. Choose one or more surahs or juz, and how you want to be tested.',
      from: 'Test me on', mine: 'What I know by heart', juz: 'Juz', surah: 'Surahs', start: 'Start the test', n: '{n} questions',
      how: 'How', mWritten: 'Written choices', mAudio: 'Listening (for children)', mVoice: 'Voice: recite the answer',
      mWrittenS: 'Read the question and choose the answer', mAudioS: 'The ayah and the choices are heard and shown; tap the right one', mVoiceS: 'Recite the answer and the app checks it',
      withMt: 'Add similar-ayah questions', chosen: '{n} chosen', pickOne: 'Choose at least one surah or juz.',
      qCont: 'Complete the ayah:', qNext: 'Which ayah comes after this one?', qPrev: 'Which ayah comes before this one?', qSurah: 'Which surah is this ayah in?', qMt: 'In Surah {s}, how does this ayah read?',
      vCont: 'Complete this ayah from memory:', vNext: 'Recite the ayah after this one:', vPrev: 'Recite the ayah before this one:',
      aNext: 'Listen to the ayah, then choose the ayah that comes after it', aPrev: 'Listen to the ayah, then choose the ayah that comes before it', hearQ: 'Listen to the ayah', pick: 'This one',
      dontKnow: "I don't know, show me", right: 'Correct, well done ✅', wrong: 'The right answer:', listen: 'Listen to the ayah', next: 'Next question', of: 'Question {i} of {n}',
      score: 'You got {r} of {n}', again: 'Another test', review: 'Review your mistakes', mem: 'Memorize it again', perfect: 'Excellent! Not a single mistake 🌟',
      few: 'This range is too small for a test. Choose more surahs or juz.', none: 'Nothing memorized is saved yet. Choose surahs or juz, or start «Revise what you know».', best: 'Best score: {b}%', loading: 'Preparing the questions…'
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

  // ---------- what to test ----------
  // S.quizCfg = { mine: bool, j: [juz], s: [surahs], mode: 'written' | 'audio' | 'voice', mt: bool }
  const cfg = () => (S.quizCfg ||= { mine: false, j: [], s: [], mode: P.kid ? 'audio' : 'written', mt: true });
  async function pool(c) {
    const out = [], m = await MJ.meta();
    const addPages = ps => ps.forEach(p => MJ.pageParts(m, p).forEach(([s, a, b]) => { for (let y = a; y <= b; y++) out.push([s, y]); }));
    if (c.mine) {
      if (S.mj && S.mj.pages && S.mj.pages.length) addPages(S.mj.pages);
      Object.keys(S.stars || {}).forEach(k => { const [s, a] = k.split(':').map(Number); out.push([s, a]); });
    } else {
      c.j.forEach(j => addPages(MJ.juzPages(m, j)));
      c.s.forEach(s => { for (let y = 1; y <= Q()[s - 1].v.length; y++) out.push([s, y]); });
    }
    const seen = new Set();
    return out.filter(([s, a]) => { const k = s * 1000 + a; if (seen.has(k)) return false; seen.add(k); return true; });
  }

  // ---------- questions ----------
  function choices(right, others, n = 4) {
    const l = [right], seen = new Set([right.t]);
    for (const o of others) { if (l.length >= n) break; if (!seen.has(o.t)) { seen.add(o.t); l.push(o); } }
    return shuffle(l);
  }
  function makeQuestions(ayahs, n, c) {
    const qs = [], big = ayahs.length >= 4 ? ayahs : null;
    const near = s => { const l = []; for (let t = Math.max(1, s - 3); t <= Math.min(114, s + 3); t++) for (let y = 1; y <= Q()[t - 1].v.length; y++) l.push([t, y]); return l; };
    // wrong choices: ayahs of the same surah first (harder to tell apart), then the rest of the chosen range
    const others = not => { const l = (big || near(not[0])).filter(([s, a]) => !(s === not[0] && a === not[1])); return shuffle(l.filter(z => z[0] === not[0])).concat(shuffle(l.filter(z => z[0] !== not[0]))); };
    const MT = window.RafiqMT;
    const types = c.mode === 'written' ? ['cont', 'next', 'prev', 'surah'].concat(c.mt && MT ? ['mt', 'mt'] : []) : c.mode === 'voice' ? ['cont', 'next', 'prev'] : ['next', 'prev'];
    let guard = 0;
    while (qs.length < n && guard++ < n * 40) {
      const type = types[qs.length % types.length];
      // similar-ayah questions: only ayahs that have similar ones in other surahs
      const from = type === 'mt' ? ayahs.filter(([s, a]) => MT.sim(s, a).some(o => o.s !== s && o.r >= 0.6)) : ayahs;
      if (!from.length) { types.splice(types.indexOf('mt'), 2); continue; }
      const [s, a] = pick(from), nv = Q()[s - 1].v.length;
      if (qs.some(q => q.s === s && q.a === a)) continue;
      if (type === 'cont') {
        const w = words(s, a); if (w.length < 6) continue;
        const k = uniquePrefix(s, a); if (!k) continue;
        if (c.mode === 'voice') { qs.push({ type, s, a, ask: w.slice(0, k).join(' ') + ' …', ans: [s, a] }); continue; }
        const rest = w.slice(k, k + 5).join(' ') + (w.length > k + 5 ? ' …' : '');
        const oth = others([s, a]).filter(([t, y]) => !(t === s && y === a) && words(t, y).length > k + 1)
          .map(([t, y]) => { const z = words(t, y); return { t: z.slice(k, k + 5).join(' ') + (z.length > k + 5 ? ' …' : ''), s: t, a: y }; });
        if (oth.length < 3) continue;
        qs.push({ type, s, a, ask: w.slice(0, k).join(' ') + ' …', ch: choices({ t: rest, s, a, ok: 1 }, oth), ans: [s, a] });
      } else if (type === 'next' || type === 'prev') {
        const b = type === 'next' ? a + 1 : a - 1; if (b < 1 || b > nv || !unique(s, a)) continue;
        if (c.mode === 'voice') { qs.push({ type, s, a, ask: txt(s, a), ans: [s, b] }); continue; }
        // children hear every choice, so the choices are whole ayahs (three, shorter to listen to); written choices are beginnings
        const full = c.mode === 'audio', t = (y, z) => full ? txt(y, z) : head(y, z);
        const oth = others([s, b]).filter(([y, z]) => !(y === s && z === a)).map(([y, z]) => ({ t: t(y, z), s: y, a: z }));
        if (oth.length < 3) continue;
        qs.push({ type, s, a, ask: txt(s, a), ch: choices({ t: t(s, b), s, a: b, ok: 1 }, oth, full ? 3 : 4), ans: [s, b] });
      } else if (type === 'surah') {
        if (!unique(s, a)) continue;
        const nearS = []; for (let t = Math.max(1, s - 4); t <= Math.min(114, s + 4); t++) if (t !== s) nearS.push({ t: sname(t), s: t });
        const fromPool = [...new Set(ayahs.map(z => z[0]))].filter(t => t !== s).map(t => ({ t: sname(t), s: t }));
        qs.push({ type, s, a, ask: txt(s, a), ch: choices({ t: sname(s), s, ok: 1 }, shuffle(fromPool.length >= 3 ? fromPool : nearS)), ans: [s, a] });
      } else if (type === 'mt') {
        const sim = MT.sim(s, a).filter(o => o.s !== s && o.r >= 0.6 && txt(o.s, o.a) !== txt(s, a));
        if (!sim.length) continue;
        const ch = [{ t: txt(s, a), s, a, ok: 1 }]; const seen = new Set([txt(s, a)]);
        sim.forEach(o => { const t = txt(o.s, o.a); if (ch.length < 4 && !seen.has(t)) { seen.add(t); ch.push({ t, s: o.s, a: o.a }); } });
        qs.push({ type, s, a, ask: '', ch: shuffle(ch), ans: [s, a] });
      }
    }
    return qs;
  }

  // ---------- setup ----------
  function setupScreen() {
    tab();
    const c = cfg(), hasMine = (S.mj && S.mj.pages && S.mj.pages.length) || Object.keys(S.stars || {}).length;
    let open = c.s.length && !c.j.length ? 's' : 'j';
    const draw = () => {
      const n = c.j.length + c.s.length;
      view.innerHTML = `<div class="mtop"><b>📝 ${x('title')}</b></div><p class="note">${x('sub')}</p>
        <h3>${x('how')}</h3>
        <div class="qzmode">${[['written', '📝', 'mWritten', 'mWrittenS'], ['audio', '🎧', 'mAudio', 'mAudioS'], ['voice', '🎙️', 'mVoice', 'mVoiceS']].map(([k, i, t, sub]) => `<button data-mode="${k}" class="${c.mode === k ? 'on' : ''}"><span>${i}</span><b>${x(t)}</b><small>${x(sub)}</small></button>`).join('')}</div>
        ${c.mode === 'written' ? `<label class="tgl"><span>🔀 ${x('withMt')}</span><input type="checkbox" id="qmt" ${c.mt ? 'checked' : ''}></label>` : ''}
        <h3>${x('from')}</h3>
        ${hasMine ? `<label class="tgl"><span>⭐ ${x('mine')}</span><input type="checkbox" id="qmine" ${c.mine ? 'checked' : ''}></label>` : ''}
        ${c.mine ? '' : `<div class="seg"><button data-o="j" class="${open === 'j' ? 'on' : ''}">${x('juz')}${c.j.length ? ` (${num(c.j.length)})` : ''}</button><button data-o="s" class="${open === 's' ? 'on' : ''}">${x('surah')}${c.s.length ? ` (${num(c.s.length)})` : ''}</button></div>
        <div class="mjpick ${open === 's' ? 'surah' : ''}">${open === 'j'
          ? Array.from({ length: 30 }, (_, k) => k + 1).map(j => `<button data-j="${j}" class="${c.j.includes(j) ? 'on' : ''}">${num(j)}</button>`).join('')
          : Q().map((q, k) => `<button data-s="${k + 1}" class="${c.s.includes(k + 1) ? 'on' : ''}"><small>${num(k + 1)}</small> ${esc(sname(k + 1))}</button>`).join('')}</div>`}
        <div class="qzgo"><span class="note">${c.mine ? '' : x('chosen', { n: num(n) })}</span><button class="pri big2" id="qgo">${x('start')}</button></div>
        ${S.quizBest ? `<p class="note">${x('best', { b: num(S.quizBest) })}</p>` : ''}`;
      view.querySelector('.qzmode').onclick = e => { const b = e.target.closest('[data-mode]'); if (b) { c.mode = b.dataset.mode; save(); draw(); } };
      $('#qmt') && ($('#qmt').onchange = e => { c.mt = e.target.checked; save(); });
      $('#qmine') && ($('#qmine').onchange = e => { c.mine = e.target.checked; save(); draw(); });
      const seg = view.querySelector('.seg'); seg && (seg.onclick = e => { const b = e.target.closest('[data-o]'); if (b) { open = b.dataset.o; draw(); } });
      const pk = view.querySelector('.mjpick'); pk && (pk.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const l = b.dataset.j ? c.j : c.s, v = +(b.dataset.j || b.dataset.s), i = l.indexOf(v);
        i >= 0 ? l.splice(i, 1) : l.push(v); l.sort((p, q) => p - q); save(); draw();
      });
      $('#qgo').onclick = () => { if (!c.mine && !c.j.length && !c.s.length) return C.toast(x('pickOne')); C.go('quiz-go'); };
    };
    draw();
  }

  // ---------- a round ----------
  async function run() {
    tab();
    const c = cfg();
    view.innerHTML = `<p class="loading">${x('loading')}</p>`;
    await loadUth();
    if (c.mode === 'written' && c.mt && window.RafiqMT) await window.RafiqMT.ready();
    let ayahs; try { ayahs = await pool(c); } catch (e) { view.innerHTML = `<p class="empty">${C.t('audioErr')}</p>`; return; }
    if (c.mine && !ayahs.length) { view.innerHTML = `<p class="empty">${x('none')}</p><p class="center"><a class="btn pri" href="#quiz">${x('title')}</a></p>`; return; }
    const N = Math.min(10, Math.max(4, ayahs.length));
    const qs = makeQuestions(ayahs, N, c);
    if (qs.length < 3) { view.innerHTML = `<p class="empty">${x('few')}</p><p class="center"><a class="btn pri" href="#quiz">${x('title')}</a></p>`; return; }
    let i = 0; const wrongs = [];
    const top = () => `<div class="mtop"><b>📝 ${x('title')}</b><span>${x('of', { i: num(i + 1), n: num(qs.length) })}</span></div><div class="prog"><i style="width:${100 * i / qs.length}%"></i></div>`;
    // after any answer: right or wrong, the right ayah, listen, next
    const answered = (q, ok, showFull) => {
      if (!ok) wrongs.push(q);
      const [s, a] = q.ans;
      $('#qzres').innerHTML = `<p class="qzmsg ${ok ? 'ok' : 'no'}">${ok ? x('right') : x('wrong')}</p>
        ${showFull ? `<div class="mcard qzfull">${esc(txt(s, a))} <span class="mark">﴿${num(a)}﴾</span><small>${esc(sname(s))}</small></div>` : ''}
        <div class="bar" style="justify-content:center"><button id="qpl">▶ ${x('listen')}</button><button class="pri big2" id="qnx">${x('next')}</button></div>`;
      $('#qpl').onclick = () => C.playList([[s, a]], null);
      $('#qnx').onclick = () => { C.stopAudio(); i++; i < qs.length ? ask() : end(); };
      $('#qzres').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    const ask = () => {
      const q = qs[i];
      if (c.mode === 'voice') return askVoice(q);
      if (c.mode === 'audio') return askAudio(q);
      const label = { cont: 'qCont', next: 'qNext', prev: 'qPrev', surah: 'qSurah', mt: 'qMt' }[q.type];
      view.innerHTML = `${top()}<h3>${x(label, { s: esc(sname(q.s)) })}</h3>
        ${q.ask ? `<div class="mcard qzask">${esc(q.ask)}</div>` : ''}
        <div class="qzch ${q.type === 'surah' ? 'sn' : ''}">${q.ch.map((ch, k) => `<button data-k="${k}">${esc(ch.t)}</button>`).join('')}</div>
        <div id="qzres"></div>`;
      view.querySelector('.qzch').onclick = e => {
        const b = e.target.closest('[data-k]'), box = view.querySelector('.qzch'); if (!b || box.classList.contains('done')) return;
        const ok = !!q.ch[+b.dataset.k].ok; box.classList.add('done');
        box.querySelectorAll('[data-k]').forEach((z, k) => { const ch = q.ch[k]; if (ch.ok) z.classList.add('ok');
          // similar ayahs: every choice gets its surah, and the words that differ from the right one are colored
          if (q.type === 'mt') z.innerHTML = `${ch.ok ? esc(ch.t) : window.RafiqMT.diffHTML(ch.s, ch.a, q.s, q.a)}<small>${esc(sname(ch.s))} · ${num(ch.a)}</small>`; });
        if (!ok) b.classList.add('no');
        answered(q, ok, !ok && q.type !== 'mt');
      };
    };
    // children: the ayah plays by itself and is shown; every choice is shown with a big ▶ to hear it, and tapping its text chooses it
    const askAudio = q => {
      view.innerHTML = `${top()}<h3>🎧 ${x(q.type === 'next' ? 'aNext' : 'aPrev')}</h3>
        <div class="mcard qzask qzhear"><button class="qzp big" id="qhq" aria-label="${x('hearQ')}">🔊</button><div>${esc(q.ask)}</div></div>
        <div class="qzaud">${q.ch.map((ch, k) => `<div class="qza"><button class="qzp" data-p="${k}" aria-label="${x('listen')} ${num(k + 1)}">▶</button><button class="qzt" data-k="${k}">${esc(ch.t)}</button></div>`).join('')}</div>
        <div id="qzres"></div>`;
      const play = (s, a, el) => { view.querySelectorAll('.qzp.on').forEach(z => z.classList.remove('on')); el && el.classList.add('on'); C.playList([[s, a]], st => { if (!st && el) el.classList.remove('on'); }); };
      $('#qhq').onclick = e => play(q.s, q.a, e.currentTarget);
      view.querySelector('.qzaud').onclick = e => {
        const p = e.target.closest('[data-p]'), ch = e.target.closest('[data-k]'), box = view.querySelector('.qzaud');
        if (p) { const z = q.ch[+p.dataset.p]; play(z.s, z.a, p); return; }
        if (!ch || box.classList.contains('done')) return;
        C.stopAudio(); box.classList.add('done');
        const ok = !!q.ch[+ch.dataset.k].ok;
        box.querySelectorAll('.qza').forEach((z, k) => { if (q.ch[k].ok) z.classList.add('ok'); });
        if (!ok) ch.closest('.qza').classList.add('no');
        answered(q, ok, false);
        if (ok) { const f = document.createElement('div'); f.className = 'flash'; f.textContent = '⭐'; document.body.append(f); setTimeout(() => f.remove(), 1200); }
      };
      setTimeout(() => { const b = $('#qhq'); b && b.click(); }, 300);
    };
    // voice: recite the answer from memory; the recitation check marks it (90% of the words or more counts as right)
    const askVoice = async q => {
      const label = { cont: 'vCont', next: 'vNext', prev: 'vPrev' }[q.type];
      view.innerHTML = `${top()}<h3>🎙️ ${x(label)}</h3>
        <div class="mcard qzask">${esc(q.ask)}</div>
        <div class="bar" style="justify-content:center"><button id="qhq">🔊 ${x('hearQ')}</button><button id="qdk">🤷 ${x('dontKnow')}</button></div>
        <div id="qzrec" class="qzrec"></div><div id="qzres"></div>`;
      const [s, a] = q.ans, box = $('#qzrec');
      $('#qhq').onclick = () => C.playList([[q.s, q.a]], null);
      let done = false;
      $('#qdk').onclick = () => { if (done) return; done = true; C.stopAudio(); box.innerHTML = ''; answered(q, false, true); };
      await C.loadRecite();
      if (done || !document.body.contains(box)) return;
      await window.RafiqRecite.mount(box, {
        R: window.RafiqAPI || C, s, a, b: a, rubric: window.RafiqTajweed.parseRubric({ out_of: 10 }), lang: P.lang === 'en' ? 'en' : 'ar', assignment: '', hideText: true,
        lessonLink: id => `#lesson-${id}`,
        onResult: res => { if (done) return; done = true; answered(q, res.hifz_pct >= 90, res.hifz_pct < 90); }
      });
    };
    const end = () => {
      const r = qs.length - wrongs.length, pct = Math.round(100 * r / qs.length);
      S.quizBest = Math.max(S.quizBest || 0, pct); C.logToday(1); save();
      const seen = new Set();
      view.innerHTML = `<div class="mtop"><b>📝 ${x('title')}</b></div>
        <div class="qzscore"><b>${num(r)} / ${num(qs.length)}</b><span>${x('score', { r: num(r), n: num(qs.length) })}</span></div>
        ${wrongs.length ? `<h3>${x('review')}</h3><div class="list">${wrongs.filter(q => { const k = q.ans.join(':'); if (seen.has(k)) return false; seen.add(k); return true; }).map(q => { const [s, a] = q.ans;
          return `<div class="qzw"><div class="qzt2">${esc(txt(s, a))} <span class="mark">﴿${num(a)}﴾</span><small>${esc(sname(s))}</small></div><span class="qzwb"><button data-pl="${s}-${a}" aria-label="${x('listen')}">▶</button><a class="btn" href="#mem-${s}-${Math.max(1, a - 1)}-${Math.min(Q()[s - 1].v.length, a + 1)}-${a}">🧠 ${x('mem')}</a></span></div>`; }).join('')}</div>` : `<p class="qzmsg ok">${x('perfect')}</p>`}
        <div class="bar" style="justify-content:center"><button class="pri big2" id="qag">🔁 ${x('again')}</button><a class="btn" href="#quiz">${x('from')}</a></div>`;
      $('#qag').onclick = () => run();
      view.onclick = e => { const p = e.target.closest('[data-pl]'); if (p) { const [s, a] = p.dataset.pl.split('-').map(Number); C.playList([[s, a]], null); } };
    };
    ask();
  }

  const inner = UI.route;
  UI.route = (v, a, n) => {
    if (v !== 'quiz') return inner(v, a, n);
    inner('__none', [], []);
    const c = cfg();
    // older links: #quiz-m, #quiz-j-30, #quiz-s-18
    if (a[0] === 'm') { c.mine = true; save(); run(); }
    else if (a[0] === 'j' && n[1] >= 1 && n[1] <= 30) { Object.assign(c, { mine: false, j: [n[1]], s: [] }); save(); run(); }
    else if (a[0] === 's' && n[1] >= 1 && n[1] <= 114) { Object.assign(c, { mine: false, j: [], s: [n[1]] }); save(); run(); }
    else if (a[0] === 'go') run();
    else setupScreen();
    return true;
  };
  window.RafiqQuiz = {
    pool, loadUth, txt, uniquePrefix, shuffle,
    card: () => `<a class="u-cont" href="#quiz">📝 ${x('title')}<b>${x('start')}</b></a>`,
    mini: () => `<a class="u-mini" href="#quiz">📝 ${x('title')}</a>`
  };
})();

// The daily teacher (الشيخ اليومي), for Rafiq on its own (not inside Klassi, where the teacher sets the work):
//   1. new portion (ورد الحفظ الجديد): memorize, link, recite right (90%+), then answer tajweed questions on it
//   2. recent review (مراجعة القريب): pages memorized in the last 30 days come back every day
//   3. old review (مراجعة القديم): the round through everything memorized
// plus «اقرأ من هنا»: the teacher reads the start of an ayah and the student goes on from memory.
// Tajweed questions only use the rule marks of the cpfair/quran-tajweed data (data/pages) and the standard
// names of the rules; no explanation or other text is written by Rafiq.
(() => {
  if (/[?&]embed=1\b/.test(location.search)) return;
  const C = window.RafiqCore, UI = window.RafiqUI, MJ = window.RafiqMJ, QZ = window.RafiqQuiz; if (!C || !UI || !MJ || !QZ || C.KM) return;
  const { S, P, save, esc, $ } = C;
  const view = C.view, num = C.num, Q = () => C.Q, sname = C.sname, today = C.dayStr;

  const X = {
    ar: {
      title: 'خطة الشيخ النهارده', sub: 'زي الشيخ في الحلقة: حفظ جديد، ومراجعة القريب، ومراجعة القديم.',
      s1: 'الحفظ الجديد', s2: 'مراجعة القريب', s3: 'مراجعة القديم', pages: '{n} صفحة', none: 'مفيش النهارده', noWird: 'لسه مبدأتش ورد', noMj: 'قول لرفيق إنت حافظ إيه',
      start: 'ابدأ', cont: 'كمّل', done: 'تمام ✓', locked: 'مستني تسميع الورد صح', allDone: 'خلّصت خطة النهارده كلها، بارك الله فيك 🌟', open: 'افتح الخطة',
      exam: 'اقرأ من هنا', examSub: 'الشيخ يقرأ أول الآية وإنت تكمّل من حفظك ٣ آيات. ٣ مرات من أماكن مختلفة.', examGo: 'ابدأ الاختبار',
      exFrom: 'هتتختبر في إيه؟', mine: 'اللي أنا حافظه', juz: 'أجزاء', surah: 'سور', pickOne: 'اختار سورة أو جزء على الأقل.', chosen: 'اخترت {n}',
      exAsk: 'كمّل من هنا من حفظك (٣ آيات):', exOf: 'مرة {i} من {n}', hear: 'اسمع أول آية', dk: 'مش عارف', next: 'اللي بعده', exRight: 'أحسنت ✅', exWrong: 'محتاج تثبيت. دي الآيات الصح:',
      exPass: 'نجحت في اختبار «اقرأ من هنا» 🌟', exFail: 'جبت {r} من {n}. راجع اللي غلطت فيه وجرّب تاني', again: 'اختبار تاني', memA: 'احفظها تاني', few: 'المدى ده صغير. اختار أكتر.', noMine: 'لسه مفيش محفوظ متسجل. اختار سور أو أجزاء.', last: 'آخر نتيجة: {r} من {n}',
      tjT: 'أسئلة أحكام الورد', tjSub: 'الكلمة اللي متعلّم عليها في الآية فيها حكم من أحكام التجويد. اختار اسمه. لازم تجاوب صح على كل الأسئلة.',
      tjQ: 'إيه حكم الجزء الملوّن؟', tjOk: 'صح ✅', tjNo: 'الإجابة الصح: {r}', tjLesson: 'اعرف الحكم', tjNext: 'السؤال اللي بعده', tjPass: 'أحسنت! الورد اتحسب ✓ 🌟',
      tjFail: 'غلطت في {n}. ذاكر الأحكام دي وجرّب تاني بأسئلة جديدة', tjAgain: 'جرّب تاني', tjNone: 'الورد ده مفيهوش أحكام ملوّنة، الورد اتحسب ✓', home: 'الرئيسية', back: 'رجوع للخطة', loading: 'بنجهّز…', noData: 'الصفحات مش متاحة دلوقتي. جرّب تاني لما يكون فيه إنترنت.'
    },
    en: {
      title: "Today's teacher plan", sub: 'Like a teacher in a Quran circle: new memorization, review of the recent, review of the old.',
      s1: 'New memorization', s2: 'Recent review', s3: 'Old review', pages: '{n} pages', none: 'Nothing today', noWird: 'No daily portion yet', noMj: 'Tell Rafiq what you know',
      start: 'Start', cont: 'Continue', done: 'Done ✓', locked: 'Waiting for a right recitation of the portion', allDone: "Today's plan is all done. May Allah bless you 🌟", open: 'Open the plan',
      exam: 'Recite from here', examSub: 'The teacher reads the start of an ayah and you go on from memory for 3 ayahs. Three times, from different places.', examGo: 'Start the test',
      exFrom: 'Test me on', mine: 'What I know by heart', juz: 'Juz', surah: 'Surahs', pickOne: 'Choose at least one surah or juz.', chosen: '{n} chosen',
      exAsk: 'Go on from here from memory (3 ayahs):', exOf: 'Round {i} of {n}', hear: 'Hear the first ayah', dk: "I don't know", next: 'Next', exRight: 'Well done ✅', exWrong: 'Needs work. These are the right ayahs:',
      exPass: 'You passed «Recite from here» 🌟', exFail: 'You got {r} of {n}. Review your mistakes and try again', again: 'Another test', memA: 'Memorize it again', few: 'This range is too small. Choose more.', noMine: 'Nothing memorized is saved yet. Choose surahs or juz.', last: 'Last result: {r} of {n}',
      tjT: 'Tajweed questions on the portion', tjSub: 'The marked part of the word has a tajweed rule. Choose its name. You need every answer right.',
      tjQ: 'Which rule is the colored part?', tjOk: 'Correct ✅', tjNo: 'The right answer: {r}', tjLesson: 'Learn the rule', tjNext: 'Next question', tjPass: 'Well done! The portion counts ✓ 🌟',
      tjFail: 'You missed {n}. Study these rules and try again with new questions', tjAgain: 'Try again', tjNone: 'This portion has no colored rules. It counts ✓', home: 'Home', back: 'Back to the plan', loading: 'Preparing…', noData: 'Pages are not available right now. Try again when you are online.'
    }
  };
  const PK = (C.PACK && C.PACK.day) || {};
  const xs = k => PK[k] ?? (X[P.lang] || X.ar)[k] ?? X.en[k];
  const x = (k, o = {}) => String(xs(k) ?? k).replace(/\{(\w+)\}/g, (_, y) => o[y]);
  const tab = k => document.querySelectorAll('nav.tabs a').forEach((a, i) => a.classList.toggle('on', i === k));

  // ---------- the three steps of today ----------
  function steps() {
    const w = S.wird && S.wird.s ? UI.wirdToday() : null;
    const wDone = !!w && w.done && w.linked && w.checked && (w.tj || !UI.strict());
    const D = S.mj && S.mj.pages && S.mj.pages.length ? MJ.portion() : null;
    const rec = D ? D.recent || [] : [], old = D ? D.list.filter(p => !rec.includes(p)) : [];
    const cnt = l => [l.filter(p => D && p in D.done).length, l.length];
    return { w, wDone, D, rec, old, r: cnt(rec), o: cnt(old) };
  }
  function wirdHref(w) {
    if (!w.done) return `#mem-${w.s}-${w.a}-${w.b}`;
    if (!w.checked) return `#check-${w.s}-${w.a}-${w.b}`;
    return `#tjq-${w.s}-${w.a}-${w.b}`;
  }
  function card() {
    const t = steps(), rows = [];
    const row = (i, ok, name, info, href, btn) => rows.push(`<li class="${ok ? 'ok' : ''}"><span class="dn">${ok ? '✓' : num(i)}</span><div><b>${name}</b><small>${info}</small></div>${!ok && href ? `<a class="btn ${btn ? 'pri' : ''}" href="${href}">${btn || x('cont')}</a>` : ''}</li>`);
    let first = true; const nb = () => { const b = first ? x('start') : ''; first = false; return b; };
    // 1 new
    if (!t.w) row(1, false, x('s1'), S.wird ? x('none') : x('noWird'), '#today', nb());
    else row(1, t.wDone, x('s1'), `${esc(sname(t.w.s))} ${num(t.w.a)}–${num(t.w.b)}${t.w.day !== today() && !t.wDone ? ' · 🔒' : ''}`, t.wDone ? '' : wirdHref(t.w), nb());
    // 2 recent, 3 old
    if (!t.D) { row(2, false, x('s2'), x('noMj'), '#mj-setup', nb()); }
    else {
      const go = l => { const i = t.D.list.findIndex(p => l.includes(p) && !(p in t.D.done)); return i >= 0 ? `#mj-go-${i}` : '#mj'; };
      row(2, t.r[0] >= t.r[1], x('s2'), t.r[1] ? `${num(t.r[0])} / ${x('pages', { n: num(t.r[1]) })}` : x('none'), t.r[1] ? go(t.rec) : '', t.r[0] < t.r[1] ? nb() : '');
      row(3, t.o[0] >= t.o[1], x('s3'), `${num(t.o[0])} / ${x('pages', { n: num(t.o[1]) })}`, go(t.old), t.o[0] < t.o[1] ? nb() : '');
    }
    const all = t.wDone && t.D && t.r[0] >= t.r[1] && t.o[0] >= t.o[1];
    return `<section class="wird dayc ${all ? 'ok' : ''}"><div class="wh"><b>👳 ${x('title')}</b><a class="lnk" href="#today">${x('open')}</a></div>
      <ol class="daysteps">${rows.join('')}</ol>
      ${all ? `<p class="note">${x('allDone')}</p>` : ''}
      <a class="u-mini" href="#exam">🎯 ${x('exam')}</a></section>`;
  }

  // ---------- #today: the whole plan ----------
  function todayScreen() {
    tab(0);
    view.innerHTML = `<div class="mtop"><b>👳 ${x('title')}</b></div><p class="note">${x('sub')}</p>
      <h3>١ · ${x('s1')}</h3>${UI.wirdCard()}
      <h3>٢ + ٣ · ${x('s2')} / ${x('s3')}</h3>${MJ.card()}
      <h3>🎯 ${x('exam')}</h3><p class="note">${x('examSub')}</p><a class="btn pri big2" href="#exam">${x('examGo')}</a>
      ${S.exams && S.exams.length ? `<p class="note">${x('last', { r: num(S.exams[0].r), n: num(S.exams[0].n) })}</p>` : ''}`;
    UI.wirdBind(view);
  }

  // ---------- tajweed questions on the daily portion ----------
  // cpfair classes and their standard names (the same as the mushaf legend); the rubric key gives the lesson link
  const TJ = [['madda_necessary', 'مد لازم', 'Necessary madd', 'madd_lazim'], ['madda_obligatory_mottasel', 'مد واجب متصل', 'Connected madd', 'madd_muttasil'],
    ['madda_obligatory_monfasel', 'مد جائز منفصل', 'Separated madd', 'madd_munfasil'], ['madda_permissible', 'مد عارض للسكون', 'Madd before a stop', 'madd_aarid'],
    ['madda_normal', 'مد طبيعي', 'Natural madd', 'madd_tabii'], ['ghunnah', 'غنة', 'Ghunnah', 'ghunnah_mushaddad'], ['ikhafa', 'إخفاء حقيقي', 'Ikhfa', 'ikhfa_haqiqi'],
    ['ikhafa_shafawi', 'إخفاء شفوي', 'Labial ikhfa', 'ikhfa_shafawi'], ['iqlab', 'إقلاب', 'Iqlab', 'iqlab'], ['idgham_ghunnah', 'إدغام بغنة', 'Idgham with ghunnah', 'idgham_ghunnah'],
    ['idgham_shafawi', 'إدغام شفوي', 'Labial idgham', 'idgham_shafawi'], ['idgham_wo_ghunnah', 'إدغام بغير غنة', 'Idgham without ghunnah', 'idgham_no_ghunnah'],
    ['idgham_mutajanisayn', 'إدغام متجانسين', 'Idgham (similar letters)', ''], ['idgham_mutaqaribayn', 'إدغام متقاربين', 'Idgham (close letters)', ''],
    ['qalaqah', 'قلقلة', 'Qalqalah', 'qalqalah'], ['laam_shamsiyah', 'لام شمسية', 'Sun lam', 'lam_shamsiyya']];
  const TJM = Object.fromEntries(TJ.map(r => [r[0], r]));
  const rname = k => { const r = TJM[k]; return P.lang === 'ar' ? r[1] : `${r[1]} (${r[2]})`; };
  const plain = h => { const t = document.createElement('span'); t.innerHTML = h; return t.textContent; };
  // the word with only one rule marked (the other marks are taken off)
  const markOnly = (h, k) => { const t = document.createElement('span'); t.innerHTML = h;
    t.querySelectorAll('b[class^="t-"]').forEach(b => { if (b.className === 't-' + k) b.className = 'tjhl'; else b.replaceWith(...b.childNodes); });
    t.querySelectorAll('span.wq').forEach(z => z.remove());
    return t.innerHTML.replace(/[ۖ-ۜ]/g, ''); }; // pause marks are plain text on the word now (tools/fix_joins.py)
  async function wordsOf(s, a, b) {
    const m = await MJ.meta(), pages = new Set();
    for (let p = 1; p <= 604; p++) if (MJ.pageParts(m, p).some(([t, x0, x1]) => t === s && x1 >= a && x0 <= b)) pages.add(p);
    const out = [];
    for (const p of pages) { const d = await fetch(`data/pages/${String(p).padStart(3, '0')}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
      d.w.forEach(w => { if (w[1] === s && w[2] >= a && w[2] <= b && w[3] > 0) out.push(w); }); }
    return out;
  }
  async function tajweedQuiz(s, a, b) {
    tab(1);
    view.innerHTML = `<p class="loading">${x('loading')}</p>`;
    C.loadRecite().catch(() => {}); // tajweed.js, for the lesson links
    let ws; try { ws = await wordsOf(s, a, b); } catch (e) { view.innerHTML = `<p class="empty">${x('noData')}</p>`; return; }
    const isW = UI.isWird(s, a, b);
    // one question per rule found in the portion (up to 3), each on a random word that has it
    const by = {};
    // only marks on a whole letter, so the colored part is big enough to see (not a small sign alone)
    ws.forEach((w, i) => { for (const [, k, t] of w[4].matchAll(/<b class="t-(\w+)">(.*?)<\/b>/g)) if (TJM[k] && /[ء-يٱ]/.test(t) && !(by[k] || []).includes(i)) (by[k] ||= []).push(i); });
    const keys = QZ.shuffle(Object.keys(by)).slice(0, 3);
    const pass = () => { if (isW) { UI.wirdMark('tj'); } };
    if (!keys.length) { pass(); view.innerHTML = `<div class="mtop"><b>🧩 ${x('tjT')}</b></div><p class="qzmsg ok">${x('tjNone')}</p><p class="center"><a class="btn pri" href="#home">${x('home')}</a></p>`; return; }
    const pool = Object.keys(TJM);
    const qs = keys.map(k => {
      const i = by[k][Math.floor(Math.random() * by[k].length)], w = ws[i];
      // the other choices: rules from the same portion first, then any
      const others = QZ.shuffle(Object.keys(by).filter(z => z !== k)).concat(QZ.shuffle(pool.filter(z => z !== k && !by[z])));
      return { k, w, ch: QZ.shuffle([k, ...others.slice(0, 2)]) };
    });
    let i = 0, wrong = [];
    const ask = () => {
      const q = qs[i], ay = ws.filter(w => w[2] === q.w[2]);
      view.innerHTML = `<div class="mtop"><b>🧩 ${x('tjT')}</b><span>${num(i + 1)} / ${num(qs.length)}</span></div><div class="prog"><i style="width:${100 * i / qs.length}%"></i></div>
        ${i ? '' : `<p class="note">${x('tjSub')}</p>`}
        <div class="mcard tjay">${ay.map(w => w === q.w ? `<span class="tjw">${markOnly(w[4], q.k)}</span>` : esc(plain(w[4]).replace(/[ۖ-ۛ]/g, ''))).join(' ')} <span class="mark">﴿${num(q.w[2])}﴾</span></div>
        <h3>${x('tjQ')}</h3>
        <div class="qzch sn">${q.ch.map((k, j) => `<button data-k="${j}">${esc(rname(k))}</button>`).join('')}</div><div id="qzres"></div>`;
      view.querySelector('.qzch').onclick = e => {
        const bt = e.target.closest('[data-k]'), box = view.querySelector('.qzch'); if (!bt || box.classList.contains('done')) return;
        box.classList.add('done'); const ok = q.ch[+bt.dataset.k] === q.k;
        box.querySelectorAll('[data-k]').forEach((z, j) => { if (q.ch[j] === q.k) z.classList.add('ok'); });
        if (!ok) { bt.classList.add('no'); wrong.push(q.k); }
        const R = TJM[q.k][3] && window.RafiqTajweed && window.RafiqTajweed.RULES[TJM[q.k][3]];
        $('#qzres').innerHTML = `<p class="qzmsg ${ok ? 'ok' : 'no'}">${ok ? x('tjOk') : x('tjNo', { r: esc(rname(q.k)) })}</p>
          <div class="bar" style="justify-content:center">${!ok && R ? `<a class="btn" href="#lesson-${R[2]}" target="_blank" rel="noopener">📘 ${x('tjLesson')}</a>` : ''}<button class="pri big2" id="tjn">${x('tjNext')}</button></div>`;
        $('#tjn').onclick = () => { i++; i < qs.length ? ask() : end(); };
      };
    };
    const end = () => {
      const ok = !wrong.length;
      if (ok) { pass(); C.logToday(1); }
      view.innerHTML = `<div class="mtop"><b>🧩 ${x('tjT')}</b></div>
        <div class="qzscore"><b>${num(qs.length - wrong.length)} / ${num(qs.length)}</b></div>
        <p class="qzmsg ${ok ? 'ok' : 'no'}">${ok ? x('tjPass') : x('tjFail', { n: num(wrong.length) })}</p>
        ${ok ? '' : `<div class="list">${wrong.map(k => `<div class="qzw"><b>${esc(rname(k))}</b></div>`).join('')}</div>`}
        <div class="bar" style="justify-content:center">${ok ? `<a class="btn pri big2" href="#home">${x('home')}</a>` : `<button class="pri big2" id="tja">🔁 ${x('tjAgain')}</button>`}</div>`;
      if (ok && UI.celebrate) UI.celebrate(x('tjPass'), '🌟');
      $('#tja') && ($('#tja').onclick = () => tajweedQuiz(s, a, b));
    };
    ask();
  }

  // ---------- «اقرأ من هنا» ----------
  // S.examCfg = { mine, j: [], s: [] }; S.exams = [{ d, r, n }]
  const ecfg = () => (S.examCfg ||= { mine: true, j: [], s: [] });
  function examSetup() {
    tab(2);
    const c = ecfg(), hasMine = (S.mj && S.mj.pages && S.mj.pages.length) || Object.keys(S.stars || {}).length;
    if (!hasMine) c.mine = false;
    let open = c.s.length && !c.j.length ? 's' : 'j';
    const draw = () => {
      view.innerHTML = `<div class="mtop"><b>🎯 ${x('exam')}</b></div><p class="note">${x('examSub')}</p>
        <h3>${x('exFrom')}</h3>
        ${hasMine ? `<label class="tgl"><span>⭐ ${x('mine')}</span><input type="checkbox" id="emine" ${c.mine ? 'checked' : ''}></label>` : ''}
        ${c.mine ? '' : `<div class="seg"><button data-o="j" class="${open === 'j' ? 'on' : ''}">${x('juz')}</button><button data-o="s" class="${open === 's' ? 'on' : ''}">${x('surah')}</button></div>
        <div class="mjpick ${open === 's' ? 'surah' : ''}">${open === 'j'
          ? Array.from({ length: 30 }, (_, k) => k + 1).map(j => `<button data-j="${j}" class="${c.j.includes(j) ? 'on' : ''}">${num(j)}</button>`).join('')
          : Q().map((q, k) => `<button data-s="${k + 1}" class="${c.s.includes(k + 1) ? 'on' : ''}"><small>${num(k + 1)}</small> ${esc(sname(k + 1))}</button>`).join('')}</div>`}
        <div class="qzgo"><span class="note">${c.mine ? '' : x('chosen', { n: num(c.j.length + c.s.length) })}</span><button class="pri big2" id="ego">${x('examGo')}</button></div>`;
      $('#emine') && ($('#emine').onchange = e => { c.mine = e.target.checked; save(); draw(); });
      const seg = view.querySelector('.seg'); seg && (seg.onclick = e => { const b = e.target.closest('[data-o]'); if (b) { open = b.dataset.o; draw(); } });
      const pk = view.querySelector('.mjpick'); pk && (pk.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        const l = b.dataset.j ? c.j : c.s, v = +(b.dataset.j || b.dataset.s), i = l.indexOf(v);
        i >= 0 ? l.splice(i, 1) : l.push(v); l.sort((p, q) => p - q); save(); draw();
      });
      $('#ego').onclick = () => { if (!c.mine && !c.j.length && !c.s.length) return C.toast(x('pickOne')); C.go('exam-go'); };
    };
    draw();
  }
  async function exam() {
    tab(2);
    const c = ecfg();
    view.innerHTML = `<p class="loading">${x('loading')}</p>`;
    await QZ.loadUth();
    let ay; try { ay = await QZ.pool(c); } catch (e) { view.innerHTML = `<p class="empty">${x('noData')}</p>`; return; }
    if (c.mine && !ay.length) { view.innerHTML = `<p class="empty">${x('noMine')}</p><p class="center"><a class="btn pri" href="#exam">${x('exam')}</a></p>`; return; }
    const have = new Set(ay.map(([s, a]) => s * 1000 + a));
    // a start: an ayah whose first words point to it alone, with the next two ayahs also in the range when they exist
    const starts = QZ.shuffle(ay.slice()).filter(([s, a]) => QZ.uniquePrefix(s, a) > 0);
    const rounds = [], used = new Set();
    for (const [s, a] of starts) {
      if (rounds.length >= 3) break;
      let b = a; while (b < a + 2 && b < Q()[s - 1].v.length && have.has(s * 1000 + b + 1)) b++;
      if ([...used].some(k => Math.floor(k / 1000) === s && Math.abs(k % 1000 - a) < 4)) continue;
      used.add(s * 1000 + a); rounds.push({ s, a, b, k: QZ.uniquePrefix(s, a) });
    }
    if (rounds.length < (ay.length >= 6 ? 3 : 1)) { view.innerHTML = `<p class="empty">${x('few')}</p><p class="center"><a class="btn pri" href="#exam">${x('exam')}</a></p>`; return; }
    let i = 0; const res = [];
    const next = () => { C.stopAudio(); i++; i < rounds.length ? ask() : end(); };
    const ask = async () => {
      const q = rounds[i], w = QZ.txt(q.s, q.a).split(/\s+/).filter(Boolean);
      view.innerHTML = `<div class="mtop"><b>🎯 ${x('exam')}</b><span>${x('exOf', { i: num(i + 1), n: num(rounds.length) })}</span></div><div class="prog"><i style="width:${100 * i / rounds.length}%"></i></div>
        <h3>🎙️ ${x('exAsk')}</h3>
        <div class="mcard qzask">${esc(w.slice(0, q.k).join(' '))} …<small>${esc(sname(q.s))}</small></div>
        <div class="bar" style="justify-content:center"><button id="ehq">🔊 ${x('hear')}</button><button id="edk">🤷 ${x('dk')}</button></div>
        <div id="qzrec" class="qzrec"></div><div id="qzres"></div>`;
      const box = $('#qzrec'); let done = false;
      const answered = (ok, pct) => {
        res.push({ ...q, ok, pct });
        box.querySelectorAll('button').forEach(z => z.disabled = true);
        $('#qzres').innerHTML = `<p class="qzmsg ${ok ? 'ok' : 'no'}">${ok ? x('exRight') : x('exWrong')}</p>
          ${ok ? '' : `<div class="mcard qzfull">${Array.from({ length: q.b - q.a + 1 }, (_, k) => `${esc(QZ.txt(q.s, q.a + k))} <span class="mark">﴿${num(q.a + k)}﴾</span>`).join(' ')}</div>`}
          <div class="bar" style="justify-content:center"><button id="epl">▶</button><button class="pri big2" id="enx">${x('next')}</button></div>`;
        $('#epl').onclick = () => C.playList(Array.from({ length: q.b - q.a + 1 }, (_, k) => [q.s, q.a + k]), null);
        $('#enx').onclick = next;
        $('#qzres').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      // the teacher's voice: the start of the ayah (the whole first ayah; the student goes on with it)
      $('#ehq').onclick = () => C.playList([[q.s, q.a]], null);
      $('#edk').onclick = () => { if (done) return; done = true; answered(false, 0); };
      await C.loadRecite();
      if (done || !document.body.contains(box)) return;
      await window.RafiqRecite.mount(box, {
        R: window.RafiqAPI || C, s: q.s, a: q.a, b: q.b, rubric: window.RafiqTajweed.parseRubric({ out_of: 10 }), lang: P.lang === 'en' ? 'en' : 'ar', assignment: '', hideText: true,
        lessonLink: id => `#lesson-${id}`,
        onResult: r => { if (done) return; done = true; answered(r.hifz_pct >= 90, r.hifz_pct); }
      });
    };
    const end = () => {
      const r = res.filter(z => z.ok).length, n = res.length, ok = r === n;
      S.exams = [{ d: today(), r, n }, ...(S.exams || [])].slice(0, 30); C.logToday(1); save();
      view.innerHTML = `<div class="mtop"><b>🎯 ${x('exam')}</b></div>
        <div class="qzscore"><b>${num(r)} / ${num(n)}</b></div>
        <p class="qzmsg ${ok ? 'ok' : 'no'}">${ok ? x('exPass') : x('exFail', { r: num(r), n: num(n) })}</p>
        ${res.filter(z => !z.ok).map(z => `<div class="qzw"><div class="qzt2">${esc(sname(z.s))} ${num(z.a)}–${num(z.b)}</div><span class="qzwb"><a class="btn" href="#mem-${z.s}-${z.a}-${z.b}">🧠 ${x('memA')}</a></span></div>`).join('')}
        <div class="bar" style="justify-content:center"><button class="pri big2" id="eag">🔁 ${x('again')}</button><a class="btn" href="#today">${x('back')}</a></div>`;
      if (ok && UI.celebrate) UI.celebrate(x('exPass'), '🎯');
      $('#eag').onclick = () => exam();
    };
    ask();
  }

  // ---------- routes ----------
  const inner = UI.route;
  UI.route = (v, a, n) => {
    if (v === 'today') { inner('__none', [], []); todayScreen(); return true; }
    if (v === 'exam') { inner('__none', [], []); a[0] === 'go' ? exam() : examSetup(); return true; }
    if (v === 'tjq' && n[0] >= 1 && n[0] <= 114 && n[1] >= 1 && n[2] >= n[1]) { inner('__none', [], []); tajweedQuiz(n[0], n[1], Math.min(n[2], Q()[n[0] - 1].v.length)); return true; }
    return inner(v, a, n);
  };
  window.RafiqDay = { card, x };
})();

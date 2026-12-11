{
// ---------- text ----------
const T = {
  ar: {
    app: 'رفيق الحفظ', navHome: 'الرئيسية', navSurahs: 'السور', navReview: 'المراجعة',
    credit: 'نص المصحف: موسوعة القرآن الكريم (quranenc.com) · الترجمة والنطق اللاتيني: tanzil.net · التلاوات: everyayah.com',
    dueToday: 'آية للمراجعة اليوم', memorized: 'آية محفوظة', units: 'مقطع', streak: 'أيام متتالية',
    startReview: 'ابدأ المراجعة', continueMem: 'أكمل الحفظ', pickSurah: 'اختر سورة للحفظ',
    search: 'ابحث باسم السورة أو رقمها', verses: 'آية', meccan: 'مكية', medinan: 'مدنية',
    reciter: 'القارئ', repeat: 'التكرار', showEn: 'الترجمة', showTr: 'النطق اللاتيني',
    play: 'استمع', stop: 'إيقاف', playAll: 'استمع للسورة', memFrom: 'احفظ من هنا',
    chooseEnd: 'احفظ من الآية {a} إلى الآية:', start: 'ابدأ', cancel: 'إلغاء',
    step: 'الآية {i} من {n}', hide: 'درجة الإخفاء', lv0: 'ظاهر', lv1: 'نصف', lv2: 'أوائل', lv3: 'مخفي',
    tapHint: 'اضغط على أي كلمة مخفية لتظهرها.', next: 'الآية التالية', prev: 'السابقة', connect: 'اربط من البداية',
    finish: 'حفظتها، أضفها للمراجعة', added: 'أُضيف المقطع إلى جدول المراجعة. ستظهر لك مراجعته غداً.',
    reviewTitle: 'المراجعة', noDue: 'لا توجد مراجعة مستحقة الآن. أحسنت!', noUnits: 'لم تحفظ أي مقطع بعد. ابدأ من صفحة السور.',
    allUnits: 'كل ما حفظته', dueOn: 'المراجعة {d}', today: 'اليوم', inDays: 'بعد {n} يوم', overdue: 'متأخرة',
    reciteNow: 'اقرأ المقطع من حفظك، ثم اكشف وقيّم نفسك.', reveal: 'اكشف الكل', hint: 'تلميح',
    g0: 'نسيت', g1: 'صعب', g2: 'جيد', g3: 'سهل', remove: 'حذف', doneReview: 'انتهت مراجعة اليوم. بارك الله فيك!',
    back: 'رجوع', audioErr: 'تعذّر تشغيل الصوت. تأكد من الاتصال بالإنترنت.', of: 'من', review: 'راجع',
    soon: 'قريباً في هذا التطبيق: تسجيل صوتك وتصحيح التلاوة والأحكام والمخارج آلياً، ودروس التجويد والمتشابهات.'
  },
  en: {
    app: 'Hifz Companion', navHome: 'Home', navSurahs: 'Surahs', navReview: 'Review',
    credit: 'Quran text: The Noble Qur\'an Encyclopedia (quranenc.com) · Translation & transliteration: tanzil.net · Recitations: everyayah.com',
    dueToday: 'verses due today', memorized: 'verses memorized', units: 'passages', streak: 'day streak',
    startReview: 'Start review', continueMem: 'Continue memorizing', pickSurah: 'Pick a surah to memorize',
    search: 'Search by surah name or number', verses: 'verses', meccan: 'Meccan', medinan: 'Medinan',
    reciter: 'Reciter', repeat: 'Repeat', showEn: 'Translation', showTr: 'Transliteration',
    play: 'Listen', stop: 'Stop', playAll: 'Play surah', memFrom: 'Memorize from here',
    chooseEnd: 'Memorize from verse {a} to verse:', start: 'Start', cancel: 'Cancel',
    step: 'Verse {i} of {n}', hide: 'Hide level', lv0: 'Shown', lv1: 'Half', lv2: 'Initials', lv3: 'Hidden',
    tapHint: 'Tap any hidden word to reveal it.', next: 'Next verse', prev: 'Previous', connect: 'Link from start',
    finish: 'Memorized, add to review', added: 'Passage added to your review schedule. It will come up tomorrow.',
    reviewTitle: 'Review', noDue: 'Nothing due right now. Well done!', noUnits: 'You have not memorized a passage yet. Start from Surahs.',
    allUnits: 'Everything you memorized', dueOn: 'Review {d}', today: 'today', inDays: 'in {n} days', overdue: 'overdue',
    reciteNow: 'Recite the passage from memory, then reveal and rate yourself.', reveal: 'Reveal all', hint: 'Hint',
    g0: 'Forgot', g1: 'Hard', g2: 'Good', g3: 'Easy', remove: 'Remove', doneReview: 'Today\'s review is done. May Allah bless you!',
    back: 'Back', audioErr: 'Could not play audio. Check your internet connection.', of: 'of', review: 'Review',
    soon: 'Coming next: record yourself and get automatic correction of recitation, tajweed rules and makharij, plus tajweed and similar-verse lessons.'
  }
};
const RECITERS = [
  ['Husary_Muallim_128kbps', 'الحصري (المعلّم)', 'Al-Husary (teaching)'],
  ['Husary_128kbps', 'الحصري', 'Al-Husary'],
  ['Minshawy_Murattal_128kbps', 'المنشاوي', 'Al-Minshawi'],
  ['Alafasy_128kbps', 'العفاسي', 'Alafasy'],
  ['Abdul_Basit_Murattal_192kbps', 'عبد الباسط', 'Abdul Basit']
];

// ---------- state ----------
const KEY = 'rafiq.v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.units ||= []; S.prefs ||= {}; S.log ||= {};
const P = S.prefs;
P.lang ||= 'ar'; P.reciter ||= RECITERS[0][0]; P.rep ||= 3;
if (P.en === undefined) P.en = P.lang === 'en'; if (P.tr === undefined) P.tr = P.lang === 'en';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

let Q = null;
const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = (k, o = {}) => (T[P.lang][k] || k).replace(/\{(\w+)\}/g, (_, x) => o[x]);
const num = n => P.lang === 'ar' ? Number(n).toLocaleString('ar-EG') : String(n);
const dayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dayStr(d); };
const daysUntil = (ds) => { const [y, m, d] = ds.split('-').map(Number); const a = new Date(y, m - 1, d); const b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((a - b) / 864e5); };
const sname = s => P.lang === 'ar' ? Q[s - 1].n : Q[s - 1].t;
const unitName = u => `${sname(u.s)} ${num(u.a)}–${num(u.b)}`;

// ---------- audio ----------
const audio = new Audio();
let queue = [], onStep = null;
const url = (s, a) => `https://everyayah.com/data/${P.reciter}/${String(s).padStart(3, '0')}${String(a).padStart(3, '0')}.mp3`;
function playList(list, cb) { stopAudio(); queue = list.slice(); onStep = cb; nextAudio(); }
function nextAudio() {
  if (!queue.length) { onStep && onStep(null); return; }
  const [s, a] = queue.shift();
  onStep && onStep([s, a]);
  audio.src = url(s, a);
  audio.play().catch(() => { toast(t('audioErr')); stopAudio(); });
}
audio.onended = nextAudio;
audio.onerror = () => { if (audio.src) { toast(t('audioErr')); stopAudio(); } };
function stopAudio() { queue = []; audio.pause(); audio.removeAttribute('src'); const f = onStep; onStep = null; f && f(null); }
const repeated = (s, from, to, n) => { const l = []; for (let a = from; a <= to; a++) for (let i = 0; i < n; i++) l.push([s, a]); return l; };

function toast(msg) {
  let d = $('#toast');
  if (!d) { d = document.createElement('dialog'); d.id = 'toast'; document.body.append(d); }
  d.innerHTML = `<p>${esc(msg)}</p><button class="pri" type="button">OK</button>`;
  d.querySelector('button').onclick = () => d.close();
  if (!d.open) d.showModal();
}

// ---------- spaced repetition ----------
function nextInt(u, g) {
  let int = u.int, ease = u.ease;
  if (g === 0) { int = 1; ease = Math.max(1.3, ease - 0.2); }
  else if (g === 1) { int = Math.max(1, Math.round(int * 1.2)); ease = Math.max(1.3, ease - 0.15); }
  else if (g === 2) { int = Math.max(2, Math.round(int * ease)); }
  else { int = Math.max(3, Math.round(int * ease * 1.3)); ease += 0.15; }
  return [int, ease];
}
function grade(u, g) {
  [u.int, u.ease] = nextInt(u, g);
  u.reps = (u.reps || 0) + 1; if (g === 0) u.lapses = (u.lapses || 0) + 1;
  u.due = addDays(u.int); u.last = dayStr();
  logToday(u.b - u.a + 1); save();
}
function logToday(n) { const d = dayStr(); S.log[d] = (S.log[d] || 0) + n; }
const dueUnits = () => S.units.filter(u => daysUntil(u.due) <= 0).sort((x, y) => x.due.localeCompare(y.due));
function streak() { let n = 0; const d = new Date(); if (!S.log[dayStr(d)]) d.setDate(d.getDate() - 1); while (S.log[dayStr(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }

// ---------- word hiding ----------
function wordsHTML(text, lvl, key) {
  return text.split(' ').map((w, i) => {
    let cls = '', shown = w;
    if (lvl === 1 && i % 2 === 1) cls = 'h';
    if (lvl === 2) { cls = 'f'; shown = initial(w) + '…'; }
    if (lvl === 3) cls = 'h';
    return `<span class="w ${cls}" data-w="${esc(w)}" data-k="${key}">${esc(shown)}</span>`;
  }).join(' ');
}
function initial(w) { const m = w.match(/^[\s\S][ً-ٰٟۖ-ۭ]*/); return m ? m[0] : w[0]; }
view.addEventListener('click', e => {
  const del = e.target.closest('[data-del]');
  if (del) { S.units = S.units.filter(u => u.id !== del.dataset.del); save(); route(); return; }
  const w = e.target.closest('.w');
  if (w && (w.classList.contains('h') || w.classList.contains('f'))) { w.classList.remove('h', 'f'); w.textContent = w.dataset.w; }
});

// ---------- views ----------
function home() {
  const due = dueUnits(); const dueV = due.reduce((n, u) => n + u.b - u.a + 1, 0);
  const memV = S.units.reduce((n, u) => n + u.b - u.a + 1, 0);
  const last = P.last;
  view.innerHTML = `
  <section class="hero">
    <div class="row">
      <div><span class="big">${num(dueV)}</span><small>${t('dueToday')}</small></div>
      <div><span class="big">${num(memV)}</span><small>${t('memorized')}</small></div>
      <div><span class="big">${num(streak())}</span><small>${t('streak')}</small></div>
    </div>
    <div class="ayah">وَلَقَدۡ يَسَّرۡنَا ٱلۡقُرۡءَانَ لِلذِّكۡرِ فَهَلۡ مِن مُّدَّكِرٖ</div>
    <div class="bar">
      ${due.length ? `<a class="btn pri" href="#rev">${t('startReview')}</a>` : ''}
      ${last ? `<a class="btn" href="#read-${last}">${t('continueMem')}: ${esc(sname(last))}</a>` : `<a class="btn pri" href="#surahs">${t('pickSurah')}</a>`}
    </div>
  </section>
  ${due.length ? `<h2>${t('reviewTitle')}</h2><div class="list">${due.slice(0, 5).map(unitRow).join('')}</div>` : ''}
  <h2>${t('pickSurah')}</h2>
  <div class="cards">${[1, 67, 78, 36, 18, 2].map(surahCard).join('')}</div>
  <p class="note">${t('soon')}</p>`;
}
function surahCard(s) {
  const q = Q[s - 1];
  return `<a class="card" href="#read-${s}"><span class="ar">${esc(q.n)}</span><b><span class="num">${num(s)}</span>${esc(q.t)}</b><small>${esc(q.e)} · ${num(q.v.length)} ${t('verses')} · ${t(q.m === 'm' ? 'meccan' : 'medinan')}</small></a>`;
}
function surahs() {
  view.innerHTML = `<h1>${t('navSurahs')}</h1><input type="search" id="q" placeholder="${t('search')}"><div class="cards" id="sl" style="margin-top:12px"></div>`;
  const draw = () => {
    const q = $('#q').value.trim().toLowerCase();
    const norm = s => s.replace(/[ً-ٰٟۖ-ۭ]/g, '').replace(/[أإآٱ]/g, 'ا');
    $('#sl').innerHTML = Q.map((x, i) => i + 1).filter(s => !q || String(s) === q || norm(Q[s - 1].n).includes(norm(q)) || Q[s - 1].t.toLowerCase().replace(/[-']/g, '').includes(q.replace(/[-' ]/g, '')) || Q[s - 1].e.toLowerCase().includes(q)).map(surahCard).join('');
  };
  $('#q').oninput = draw; draw();
}
function toolbar() {
  return `<div class="bar">
    <label>${t('reciter')} <select id="rc">${RECITERS.map(r => `<option value="${r[0]}" ${r[0] === P.reciter ? 'selected' : ''}>${P.lang === 'ar' ? r[1] : r[2]}</option>`).join('')}</select></label>
    <label>${t('repeat')} <select id="rp">${[1, 3, 5, 7, 10].map(n => `<option ${n == P.rep ? 'selected' : ''} value="${n}">${num(n)}×</option>`).join('')}</select></label>
    <label><input type="checkbox" id="ten" ${P.en ? 'checked' : ''}> ${t('showEn')}</label>
    <label><input type="checkbox" id="ttr" ${P.tr ? 'checked' : ''}> ${t('showTr')}</label>
  </div>`;
}
function bindToolbar(redraw) {
  $('#rc').onchange = e => { P.reciter = e.target.value; save(); };
  $('#rp').onchange = e => { P.rep = +e.target.value; save(); };
  $('#ten').onchange = e => { P.en = e.target.checked; save(); redraw(); };
  $('#ttr').onchange = e => { P.tr = e.target.checked; save(); redraw(); };
}
function verseExtras(v) { return (P.tr ? `<div class="tr">${esc(v[2])}</div>` : '') + (P.en ? `<div class="en">${esc(v[1])}</div>` : ''); }

function read(s) {
  if (!(s >= 1 && s <= 114)) return go('surahs');
  P.last = s; save();
  const q = Q[s - 1];
  view.innerHTML = `<h1>${esc(q.n)} <small class="note">${esc(q.t)} · ${esc(q.e)}</small></h1>
    ${toolbar()}
    <div class="bar"><button class="deep" id="pa">${t('playAll')}</button><button id="st">${t('stop')}</button></div>
    <div id="vs"></div>`;
  const draw = () => {
    $('#vs').innerHTML = q.v.map((v, i) => `<div class="verse" id="v${i + 1}">
      <div class="q">${esc(v[0])} <span class="mark">﴿${num(i + 1)}﴾</span></div>${verseExtras(v)}
      <div class="acts"><button data-p="${i + 1}">${t('play')}</button><button data-m="${i + 1}">${t('memFrom')}</button></div></div>`).join('');
  };
  draw(); bindToolbar(draw);
  const mark = cur => { document.querySelectorAll('.verse.playing').forEach(e => e.classList.remove('playing')); if (cur) { const el = $('#v' + cur[1]); el && el.classList.add('playing'); el && el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } };
  $('#pa').onclick = () => playList(repeated(s, 1, q.v.length, 1), mark);
  $('#st').onclick = stopAudio;
  $('#vs').onclick = e => {
    const p = e.target.dataset.p, m = e.target.dataset.m;
    if (p) playList(repeated(s, +p, +p, P.rep), mark);
    if (m) chooseRange(s, +m);
  };
}
function chooseRange(s, a) {
  const n = Q[s - 1].v.length;
  const d = document.createElement('dialog');
  const opts = []; for (let b = a; b <= n; b++) opts.push(`<option value="${b}" ${b === Math.min(n, a + 4) ? 'selected' : ''}>${num(b)}</option>`);
  d.innerHTML = `<form><p>${t('chooseEnd', { a: num(a) })}</p><select id="eb">${opts.join('')}</select>
    <div class="bar"><button class="pri" value="ok">${t('start')}</button><button type="button" id="cx">${t('cancel')}</button></div></form>`;
  document.body.append(d);
  d.querySelector('form').onsubmit = e => { e.preventDefault(); const b = d.querySelector('#eb').value; d.close(); d.remove(); go(`mem-${s}-${a}-${b}`); };
  d.querySelector('#cx').onclick = () => { d.close(); d.remove(); };
  d.showModal();
}

function memorize(s, a, b) {
  const q = Q[s - 1];
  if (!q || !(a >= 1 && b >= a && b <= q.v.length)) return go('surahs');
  let i = a, lvl = 0, linking = false;
  const draw = () => {
    const n = b - a + 1, k = i - a + 1;
    const from = linking ? a : i;
    let html = ''; for (let x = from; x <= i; x++) html += wordsHTML(q.v[x - 1][0], lvl, x) + ` <span class="mark">﴿${num(x)}﴾</span> `;
    view.innerHTML = `<a href="#read-${s}" class="note">${P.lang === 'ar' ? '→' : '←'} ${esc(sname(s))}</a>
      <h1>${esc(sname(s))} ${num(a)}–${num(b)}</h1>
      <div class="prog"><i style="width:${(k / n) * 100}%"></i></div>
      <div class="note">${t('step', { i: num(k), n: num(n) })}</div>
      <div class="stage"><div class="q">${html}</div>${linking ? '' : verseExtras(q.v[i - 1])}</div>
      <div class="bar" style="justify-content:center"><button class="deep" id="pl">${t('play')} ${num(P.rep)}×</button><button id="st">${t('stop')}</button></div>
      <div class="note" style="text-align:center">${t('hide')}</div>
      <div class="lvl">${[0, 1, 2, 3].map(l => `<button data-l="${l}" class="${l === lvl ? 'on' : ''}">${t('lv' + l)}</button>`).join('')}</div>
      ${lvl ? `<p class="note" style="text-align:center">${t('tapHint')}</p>` : ''}
      ${toolbar()}
      <div class="bar" style="justify-content:space-between">
        <button id="pv" ${i === a && !linking ? 'disabled' : ''}>${t('prev')}</button>
        ${i > a ? `<button id="ln">${t('connect')}</button>` : ''}
        ${i < b ? `<button class="pri" id="nx">${t('next')}</button>` : `<button class="pri" id="fin">${t('finish')}</button>`}
      </div>`;
    bindToolbar(draw);
    $('#pl').onclick = () => playList(linking ? repeated(s, a, i, 1) : repeated(s, i, i, P.rep), null);
    $('#st').onclick = stopAudio;
    view.querySelector('.lvl').onclick = e => { if (e.target.dataset.l) { lvl = +e.target.dataset.l; draw(); } };
    $('#pv') && ($('#pv').onclick = () => { stopAudio(); if (linking) linking = false; else i--; lvl = 0; draw(); });
    $('#ln') && ($('#ln').onclick = () => { stopAudio(); linking = true; lvl = 2; draw(); });
    $('#nx') && ($('#nx').onclick = () => { stopAudio(); linking = false; i++; lvl = 0; draw(); });
    $('#fin') && ($('#fin').onclick = () => {
      stopAudio();
      S.units = S.units.filter(u => !(u.s === s && u.a === a && u.b === b));
      S.units.push({ id: Date.now().toString(36), s, a, b, ease: 2.5, int: 1, due: addDays(1), reps: 0, added: dayStr() });
      logToday(b - a + 1); save(); toast(t('added'));
      if (b < q.v.length) P.last = s;
      go('review');
    });
  };
  draw();
}

function unitRow(u) {
  const d = daysUntil(u.due);
  const when = d < 0 ? t('overdue') : d === 0 ? t('today') : t('inDays', { n: num(d) });
  return `<div class="item"><div class="grow"><b>${esc(unitName(u))}</b><small class="${d <= 0 ? 'due' : ''}">${t('dueOn', { d: when })}</small></div>
    <a class="btn" href="#rev-${u.id}">${t('review')}</a><button data-del="${u.id}" aria-label="${t('remove')}">✕</button></div>`;
}
function review() {
  const due = dueUnits();
  const rest = S.units.filter(u => !due.includes(u)).sort((x, y) => x.due.localeCompare(y.due));
  view.innerHTML = `<h1>${t('reviewTitle')}</h1>
    ${!S.units.length ? `<p class="empty">${t('noUnits')}</p><p style="text-align:center"><a class="btn pri" href="#surahs">${t('pickSurah')}</a></p>` :
      `${due.length ? `<div class="bar"><a class="btn pri" href="#rev">${t('startReview')} (${num(due.length)})</a></div><div class="list">${due.map(unitRow).join('')}</div>` : `<p class="empty">${t('noDue')}</p>`}
      ${rest.length ? `<h2>${t('allUnits')}</h2><div class="list">${rest.map(unitRow).join('')}</div>` : ''}`}`;
}
function reviewSession(id) {
  const queue = id ? S.units.filter(u => u.id === id) : dueUnits();
  if (!queue.length) { view.innerHTML = `<p class="empty">${t(id ? 'noUnits' : 'doneReview')}</p><p style="text-align:center"><a class="btn" href="#home">${t('navHome')}</a></p>`; return; }
  let k = 0;
  const draw = () => {
    const u = queue[k]; const q = Q[u.s - 1];
    let html = ''; for (let x = u.a; x <= u.b; x++) html += wordsHTML(q.v[x - 1][0], 3, x) + ` <span class="mark">﴿${num(x)}﴾</span> `;
    const prev = g => t('inDays', { n: num(nextInt(u, g)[0]) });
    view.innerHTML = `<h1>${esc(unitName(u))}</h1>
      <div class="prog"><i style="width:${(k / queue.length) * 100}%"></i></div>
      <p class="note">${t('reciteNow')}</p>
      <div class="stage"><div class="q">${html}</div></div>
      <div class="bar" style="justify-content:center"><button id="hn">${t('hint')}</button><button class="deep" id="rv">${t('reveal')}</button><button id="pl">${t('play')}</button><button id="st">${t('stop')}</button></div>
      <div class="grade">${[0, 1, 2, 3].map(g => `<button class="g${g}" data-g="${g}">${t('g' + g)}<small>${prev(g)}</small></button>`).join('')}</div>`;
    $('#rv').onclick = () => view.querySelectorAll('.w.h').forEach(w => { w.classList.remove('h'); w.textContent = w.dataset.w; });
    $('#hn').onclick = () => { const w = view.querySelector('.w.h'); if (w) { w.classList.remove('h'); w.textContent = w.dataset.w; } };
    $('#pl').onclick = () => playList(repeated(u.s, u.a, u.b, 1), null);
    $('#st').onclick = stopAudio;
    view.querySelector('.grade').onclick = e => {
      const b = e.target.closest('[data-g]'); if (!b) return;
      stopAudio(); grade(u, +b.dataset.g);
      if (++k < queue.length) draw(); else { view.innerHTML = `<p class="empty">${t('doneReview')}</p><p style="text-align:center"><a class="btn pri" href="#home">${t('navHome')}</a></p>`; }
    };
  };
  draw();
}

// ---------- router ----------
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
function applyLang() {
  document.documentElement.lang = P.lang; document.documentElement.dir = P.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('app');
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('#lang').textContent = P.lang === 'ar' ? 'EN' : 'عربي';
}
function route() {
  if (!Q) return;
  stopAudio();
  const h = location.hash.slice(1) || 'home';
  const [v, ...a] = h.split('-'); const n = a.map(Number);
  document.querySelectorAll('nav a').forEach(x => x.classList.toggle('on', x.getAttribute('href') === '#' + (v === 'read' || v === 'mem' ? 'surahs' : v === 'rev' ? 'review' : v)));
  if (v === 'surahs') surahs();
  else if (v === 'read') read(n[0]);
  else if (v === 'mem') memorize(n[0], n[1], n[2]);
  else if (v === 'review') review();
  else if (v === 'rev') reviewSession(a[0]);
  else home();
  scrollTo(0, 0);
}
$('#lang').onclick = () => { P.lang = P.lang === 'ar' ? 'en' : 'ar'; save(); applyLang(); route(); };
addEventListener('hashchange', route);
applyLang();

fetch('quran.json').then(r => r.json()).then(d => { Q = d; route(); })
  .catch(() => { view.innerHTML = '<p class="empty">تعذّر تحميل المصحف · Could not load the Quran text.</p>'; });

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}

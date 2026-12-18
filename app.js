{
// ---------- text ----------
const T = {
  ar: {
    app: 'رفيق الحفظ', navHome: 'الرئيسية', navSurahs: 'السور', navReview: 'المراجعة',
    credit: 'نص المصحف: موسوعة القرآن الكريم (quranenc.com) · الترجمة الإنجليزية: مركز روّاد للترجمة، الإصدار 1.0.22 (QuranEnc.com) · النطق اللاتيني: tanzil.net · التلاوات: everyayah.com',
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
    back: 'رجوع', audioErr: 'تعذّر تشغيل الصوت. تأكد من الاتصال بالإنترنت.', audioTap: 'اضغط زر التشغيل مرة تانية لتشغيل الصوت.', of: 'من', review: 'راجع',
    soon: 'قريباً: التصحيح الآلي للتلاوة والأحكام والمخارج، وتدريب المتشابهات.',
    navLearn: 'الأحكام والمخارج', learnTitle: 'تعلّم التجويد', tajweed: 'أحكام التجويد', makharij: 'مخارج الحروف',
    listenExpl: 'استمع للشرح', stopExpl: 'أوقف الشرح', noVoice: 'جهازك لا يحتوي على صوت عربي للقراءة الآلية. الشرح المكتوب متاح دائماً.',
    examples: 'أمثلة من المصحف', listenVerse: 'استمع للآية', ttsNote: 'الشرح الصوتي بصوت آلي، والأمثلة بصوت القارئ.',
    tafsir: 'التفسير', tafsirSrc: 'التفسير الميسّر', tafsirErr: 'تعذّر تحميل التفسير. يحتاج اتصالاً بالإنترنت أول مرة.',
    record: 'سجّل', stopRec: 'أوقف التسجيل', myRecs: 'تسجيلاتي', noMic: 'لا يمكن الوصول للميكروفون. اسمح للتطبيق باستخدامه من إعدادات المتصفح.',
    save: 'تنزيل', del: 'حذف', compare: 'سجّل تلاوتك وقارنها بالقارئ', recsAll: 'كل التسجيلات', noRecs: 'لا توجد تسجيلات بعد.',
    dlSurah: 'تحميل التلاوة للاستماع بدون نت', dlDone: 'تم تحميل {n} آية. الاستماع لهذه السورة يعمل الآن بدون إنترنت.', dlProg: 'جارٍ التحميل {i} من {n}…',
    practice: 'تدريب: انطق الحرف ساكناً',
    check: 'صحّح تلاوتي', analyzing: 'جارٍ تحليل تلاوتك…', modelDl: 'تحميل نموذج التصحيح أول مرة فقط ({p}). بعدها يعمل بدون إنترنت.',
    asrErr: 'تعذّر تحليل التسجيل. جرّب تسجيلاً أوضح، أو تأكد من الاتصال أول مرة.', perfect: 'ممتاز! تلاوة مطابقة', score: 'نسبة المطابقة',
    stOk: 'صحيح', stWrong: 'خطأ في الكلمة', stVowel: 'تنبيه في الحركات', stMissing: 'كلمة ناقصة', stExtra: 'كلمة زائدة',
    mMissing: 'لم تُقرأ كلمة «{w}».', mExtra: 'قرأت كلمة زائدة: «{s}».', mVowel: 'راجع حركات «{w}»، سُمعت: «{s}».', mWrong: 'الكلمة «{w}» سُمعت: «{s}».',
    heard: 'ما سمعه التطبيق', asrNote: 'التصحيح الآلي يكشف الكلمات الناقصة والزائدة والخطأ في الكلمات والحركات. تصحيح أحكام التجويد والمخارج آلياً قيد التطوير. قد يخطئ النموذج أحياناً، فاستمع للقارئ وقارن.',
    sifatTitle: 'صفات الحروف', sifatIntro: 'لكل حرف صفات تميّزه عن غيره حتى لو اشترك معه في المخرج. اضغط على أي حرف في صفحة المخارج لترى صفاته.',
    makhraj: 'المخرج', tipTitle: 'كيف تنطقه وما الأخطاء الشائعة', letters: 'الحروف حرفاً حرفاً',
    mutun: 'متون التجويد', mutunIntro: 'المنظومتان الأشهر في تعليم التجويد كاملتين، مع شرح مبسّط لكل باب بالعربية والإنجليزية، وإمكانية الحفظ بإخفاء الكلمات والتسجيل.', lines: 'بيتاً',
    readPoem: '▶ استمع للأبيات بصوت الشيخ', tapBayt: 'المس أي بيت لتسمعه وحده.', stopPoem: '■ أوقف', poemAudioSoon: 'تسجيل الأبيات بصوت شيخ سيُضاف قريبًا.', explain: 'الشرح المبسّط', openLesson: 'افتح الدرس التطبيقي',
    matnSrc: 'نص المتون منقول من ويكي مصدر. نص الجزرية غير مشكول حالياً، ويُستحسن مراجعته مع شيخ أو نسخة مطبوعة محققة.', zone: 'المنطقة', offline: 'أنت غير متصل. الحفظ والمراجعة والدروس والتسجيل تعمل بدون إنترنت.'
  },
  en: {
    app: 'Hifz Companion', navHome: 'Home', navSurahs: 'Surahs', navReview: 'Review',
    credit: 'Quran text: The Noble Qur\'an Encyclopedia (quranenc.com) · English translation: Rowwad Translation Center, version 1.0.22 (QuranEnc.com) · Transliteration: tanzil.net · Recitations: everyayah.com',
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
    back: 'Back', audioErr: 'Could not play audio. Check your internet connection.', audioTap: 'Tap play again to start the audio.', of: 'of', review: 'Review',
    soon: 'Coming next: automatic correction of recitation, tajweed and makharij, plus similar-verse training.',
    navLearn: 'Tajweed & makharij', learnTitle: 'Learn tajweed', tajweed: 'Tajweed rules', makharij: 'Articulation points',
    listenExpl: 'Listen to explanation', stopExpl: 'Stop explanation', noVoice: 'Your device has no voice for this language. The written explanation is always available.',
    examples: 'Examples from the Quran', listenVerse: 'Listen to verse', ttsNote: 'The explanation is read by a synthetic voice; examples use a real reciter.',
    tafsir: 'Tafsir', tafsirSrc: 'Tafsir al-Muyassar (Arabic)', tafsirErr: 'Could not load the tafsir. It needs internet the first time.',
    record: 'Record', stopRec: 'Stop recording', myRecs: 'My recordings', noMic: 'Cannot access the microphone. Allow it in your browser settings.',
    save: 'Download', del: 'Delete', compare: 'Record yourself and compare with the reciter', recsAll: 'All recordings', noRecs: 'No recordings yet.',
    dlSurah: 'Download recitation for offline listening', dlDone: 'Downloaded {n} verses. This surah now plays without internet.', dlProg: 'Downloading {i} of {n}…',
    practice: 'Practice: say the letter with sukun',
    check: 'Check my recitation', analyzing: 'Analyzing your recitation…', modelDl: 'Downloading the checking model, first time only ({p}). It works offline after that.',
    asrErr: 'Could not analyze the recording. Try a clearer recording, or check your connection the first time.', perfect: 'Excellent! Matches the text', score: 'Match',
    stOk: 'Correct', stWrong: 'Wrong word', stVowel: 'Check vowels', stMissing: 'Missing word', stExtra: 'Extra word',
    mMissing: 'You skipped «{w}».', mExtra: 'You added «{s}».', mVowel: 'Check the vowels of «{w}»; heard «{s}».', mWrong: '«{w}» was heard as «{s}».',
    heard: 'What the app heard', asrNote: 'Automatic checking finds skipped, added and wrong words, and vowel mistakes. Automatic tajweed and makharij checking is in development. The model can make mistakes, so listen to the reciter and compare.',
    sifatTitle: 'Letter qualities', sifatIntro: 'Each letter has qualities that set it apart, even from letters with the same point. Tap a letter on the makharij page to see its qualities.',
    makhraj: 'Point of articulation', tipTitle: 'How to say it and common mistakes', letters: 'Letter by letter',
    mutun: 'Tajweed poems', mutunIntro: 'The two classic poems used to teach tajweed, in full, with a simple explanation of each chapter in Arabic and English. Memorize them by hiding words and recording yourself.', lines: 'lines',
    readPoem: '▶ Listen to the lines (sheikh)', tapBayt: 'Touch any line to hear it alone.', stopPoem: '■ Stop', poemAudioSoon: 'A sheikh\'s recording of the lines will be added soon.', explain: 'Simple explanation', openLesson: 'Open the practice lesson',
    matnSrc: 'Poem text taken from Arabic Wikisource. The Jazariyyah text has no vowel marks yet; check it with a teacher or a printed edition.', zone: 'Area', offline: 'You are offline. Memorizing, review, lessons and recording all work without internet.'
  }
};
const MATN_AUDIO = (window.RAFIQ_CONFIG && window.RAFIQ_CONFIG.MATN_AUDIO) || null;
// Inside Klassi only sources that allow commercial use are shown (config KLASSI_MODE, LICENSES.md): the reciters whose
// recordings come from mp3quran.net (with real timing); the others play as the reciter named in their in_klassi.
const KM = !!(window.RAFIQ_CONFIG && window.RAFIQ_CONFIG.KLASSI_MODE);
const RECITERS_ALL = window.RAFIQ_RECITERS || [{ key: 'husary_muallim', folder: 'Husary_Muallim_128kbps', ar: 'الحصري (المعلّم)', en: 'Al-Husary (teaching)' }];
const RECITERS = RECITERS_ALL.filter(r => !KM || !r.in_klassi).map(r => [r.folder, r.ar, r.en, r.key]);

// ---------- state ----------
const KEY = 'rafiq.v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.units ||= []; S.prefs ||= {}; S.log ||= {};
const P = S.prefs;
const STANDALONE_RECITER = P.reciter; // inside Klassi the reciter may be swapped; the standalone choice is saved unchanged
P.lang ||= 'ar'; P.reciter ||= RECITERS[0][0]; P.rep ||= 3;
{ const l = new URLSearchParams(location.search).get('lang'); if (l === 'ar' || l === 'en') P.lang = l; }
// Standalone: the interface can be in any language of i18n.js; texts that exist only in Arabic and English
// (lessons, rules, tafsir notes) use English for every language except Arabic.
const LG = window.RAFIQ_LANG || null;
if (LG) { P.ui = LG.code; P.lang = LG.code === 'ar' ? 'ar' : 'en'; }
const PACK = LG && window.RAFIQ_I18N && window.RAFIQ_I18N.lang === LG.code ? window.RAFIQ_I18N : null;
{ // ?reciter=<key> from Klassi chooses the reciter (see reciters.json)
  let rk = new URLSearchParams(location.search).get('reciter');
  if (KM) { const o = RECITERS_ALL.find(x => x.key === rk) || (!rk && RECITERS_ALL.find(x => x.folder === P.reciter)); if (o && o.in_klassi) rk = o.in_klassi; }
  const r = rk && RECITERS.find(x => x[3] === rk);
  if (r) P.reciter = r[0];
  else if (!RECITERS.some(x => x[0] === P.reciter)) P.reciter = (KM && RECITERS.find(x => x[3] === window.RAFIQ_KLASSI_DEFAULT) || RECITERS[0])[0];
}
if (P.en === undefined) P.en = P.lang === 'en'; if (P.tr === undefined) P.tr = P.lang === 'en';
const save = () => { if (/[?&]embed=1\b/.test(location.search)) return; try { localStorage.setItem(KEY, JSON.stringify(KM ? { ...S, prefs: { ...P, reciter: STANDALONE_RECITER || P.reciter } } : S)); } catch (e) {} }; // nothing is stored in embed mode

let Q = null;
const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = (k, o = {}) => String((PACK && PACK.app && PACK.app[k]) || T[P.lang][k] || k).replace(/\{(\w+)\}/g, (_, x) => o[x]);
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
function playList(list, cb) {
  // inside Klassi: from the mp3quran.net recording by its real timing (never everyayah.com)
  if (KM && window.RafiqSync) { stopAudio(); window.RafiqSync.play(list, { onAyah: cb || null }); return; }
  stopAudio(); queue = list.slice(); onStep = cb; nextAudio();
}
function nextAudio() {
  if (!queue.length) { onStep && onStep(null); return; }
  const [s, a] = queue.shift();
  onStep && onStep([s, a]);
  audio.src = url(s, a);
  audio.play().catch(e => { if (e && e.name === 'AbortError') return; toast(t(e && e.name === 'NotAllowedError' ? 'audioTap' : 'audioErr')); stopAudio(); });
}
audio.onended = nextAudio;
// If a file fails (a bad cached copy or a dropped connection), try it once more straight from the server.
audio.onerror = () => {
  if (!audio.src) return;
  if (!/[?&]r=1$/.test(audio.src)) { audio.src = audio.src.split('?')[0] + '?r=1'; audio.play().catch(() => {}); return; }
  toast(t('audioErr')); stopAudio();
};
function stopAudio() { window.RafiqSync && window.RafiqSync.stop(); queue = []; audio.pause(); audio.removeAttribute('src'); const f = onStep; onStep = null; f && f(null); }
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
  <div id="klassiHome"></div>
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
  <div class="cards"><a class="card feature" href="#learn"><b>${t('tajweed')}</b><small>${t('navLearn')}</small></a><a class="card feature" href="#makharij"><b>${t('makharij')}</b><small>${t('listenExpl')}</small></a></div>
  <h2>${t('pickSurah')}</h2>
  <div class="cards">${[1, 67, 78, 36, 18, 2].map(surahCard).join('')}</div>
  <p class="note">${t('soon')}</p>`;
  if (window.RafiqKlassi) RafiqKlassi.home($('#klassiHome'));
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
  if ($('#ttr')) $('#ttr').onchange = e => { P.tr = e.target.checked; save(); redraw(); };
}
// English: Rowwad Translation Center (QuranEnc.com) with its footnotes, exactly as published
// v[4], v[5]: the translation (and its notes) in the user's language when it is not Arabic or English (data/tr/)
const enHTML = v => v[4] ? `<span dir="auto">${esc(v[4])}</span>${v[5] ? `<small class="fn" dir="auto">${esc(v[5])}</small>` : ''}` : `${esc(v[1])}${v[3] ? `<small class="fn">${esc(v[3])}</small>` : ''}`;
function verseExtras(v) { return (P.tr && v[2] ? `<div class="tr">${esc(v[2])}</div>` : '') + (P.en ? `<div class="en">${enHTML(v)}</div>` : ''); }

function read(s) {
  if (!(s >= 1 && s <= 114)) return go('surahs');
  P.last = s; save();
  const q = Q[s - 1];
  view.innerHTML = `<h1>${esc(q.n)} <small class="note">${esc(q.t)} · ${esc(q.e)}</small></h1>
    ${toolbar()}
    <div class="bar"><button class="deep" id="pa">${t('playAll')}</button><button id="st">${t('stop')}</button><button id="dl">${t('dlSurah')}</button></div>
    <div id="vs"></div>`;
  $('#dl').onclick = () => downloadSurah(s, $('#dl'));
  const draw = () => {
    $('#vs').innerHTML = q.v.map((v, i) => `<div class="verse" id="v${i + 1}">
      <div class="q">${esc(v[0])} <span class="mark">﴿${num(i + 1)}﴾</span></div>${verseExtras(v)}
      <div class="acts"><button data-p="${i + 1}">${t('play')}</button><button data-m="${i + 1}">${t('memFrom')}</button><button data-tf="${i + 1}">${t('tafsir')}</button><button data-rc="${i + 1}">${t('record')}</button></div><div class="tf" id="tf${i + 1}"></div><div id="rc${i + 1}"></div></div>`).join('');
  };
  draw(); bindToolbar(draw);
  const mark = cur => { document.querySelectorAll('.verse.playing').forEach(e => e.classList.remove('playing')); if (cur) { const el = $('#v' + cur[1]); el && el.classList.add('playing'); el && el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } };
  $('#pa').onclick = () => playList(repeated(s, 1, q.v.length, 1), mark);
  $('#st').onclick = stopAudio;
  $('#vs').onclick = e => {
    const p = e.target.dataset.p, m = e.target.dataset.m;
    if (p) playList(repeated(s, +p, +p, P.rep), mark);
    if (m) chooseRange(s, +m);
    const tf = e.target.dataset.tf, rc = e.target.dataset.rc;
    if (tf) showTafsir(s, +tf, $('#tf' + tf));
    if (rc) { const box = $('#rc' + rc); if (!box.innerHTML) recorder(box, `v-${s}-${rc}`, unitLabel(s, +rc), { s, a: +rc, b: +rc }); }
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
      <div id="mrec"></div>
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
    recorder($('#mrec'), linking ? `r-${s}-${a}-${i}` : `v-${s}-${i}`, linking ? `${sname(s)} ${num(a)}–${num(i)}` : unitLabel(s, i), { s, a: linking ? a : i, b: i });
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
      <div id="rvrec"></div>
      <div class="grade">${[0, 1, 2, 3].map(g => `<button class="g${g}" data-g="${g}">${t('g' + g)}<small>${prev(g)}</small></button>`).join('')}</div>`;
    $('#rv').onclick = () => view.querySelectorAll('.w.h').forEach(w => { w.classList.remove('h'); w.textContent = w.dataset.w; });
    $('#hn').onclick = () => { const w = view.querySelector('.w.h'); if (w) { w.classList.remove('h'); w.textContent = w.dataset.w; } };
    $('#pl').onclick = () => playList(repeated(u.s, u.a, u.b, 1), null);
    recorder($('#rvrec'), `r-${u.s}-${u.a}-${u.b}`, unitName(u), { s: u.s, a: u.a, b: u.b });
    $('#st').onclick = stopAudio;
    view.querySelector('.grade').onclick = e => {
      const b = e.target.closest('[data-g]'); if (!b) return;
      stopAudio(); grade(u, +b.dataset.g);
      if (++k < queue.length) draw(); else { view.innerHTML = `<p class="empty">${t('doneReview')}</p><p style="text-align:center"><a class="btn pri" href="#home">${t('navHome')}</a></p>`; }
    };
  };
  draw();
}

// ---------- speech (explanations) ----------
function speak(text, lang, btn) {
  const ss = window.speechSynthesis;
  if (!ss) return toast(t('noVoice'));
  if (ss.speaking) { stopSpeak(); return; }
  const code = lang === 'ar' ? 'ar' : 'en';
  const v = ss.getVoices().find(x => x.lang && x.lang.toLowerCase().startsWith(code));
  if (!v && code === 'ar') return toast(t('noVoice'));
  const u = new SpeechSynthesisUtterance(text);
  u.lang = code === 'ar' ? 'ar-SA' : 'en-US'; if (v) u.voice = v; u.rate = 0.9;
  if (btn) { btn.textContent = t('stopExpl'); u.onend = u.onerror = () => { btn.textContent = t('listenExpl'); }; }
  ss.speak(u);
}
function stopSpeak() { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} }

// ---------- recordings (stored on the device, work offline) ----------
let DB = null;
function db() {
  if (DB) return DB;
  DB = new Promise((ok, no) => {
    const r = indexedDB.open('rafiq-recs', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('recs', { keyPath: 'id' });
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
  return DB;
}
async function recOp(mode, fn) { const d = await db(); return new Promise((ok, no) => { const tx = d.transaction('recs', mode); const st = tx.objectStore('recs'); const r = fn(st); tx.oncomplete = () => ok(r && r.result); tx.onerror = () => no(tx.error); }); }
const recAll = () => recOp('readonly', st => st.getAll());
const recPut = r => recOp('readwrite', st => st.put(r));
const recDel = id => recOp('readwrite', st => st.delete(id));
const unitLabel = (s, a) => `${sname(s)} ${num(a)}`;

let mr = null;
function stopRec() { if (mr && mr.state === 'recording') mr.stop(); }
function recorder(box, key, label, ref) {
  box.innerHTML = `<div class="rec"><div class="bar"><button class="pri" data-r>${t('record')}</button><span class="note">${t('compare')}</span></div><div class="list" data-l></div></div>`;
  const btn = box.querySelector('[data-r]'), list = box.querySelector('[data-l]');
  const draw = async () => {
    let rs = []; try { rs = (await recAll()).filter(r => r.key === key).sort((a, b) => b.at - a.at); } catch (e) {}
    list.innerHTML = rs.map(r => recRow(r, ref)).join('');
    bindRecRows(list, draw, rs, ref);
  };
  btn.onclick = async () => {
    if (mr && mr.state === 'recording') { stopRec(); return; }
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return toast(t('noMic')); }
    stopAudio();
    const chunks = []; mr = new MediaRecorder(stream);
    mr.ondataavailable = e => e.data.size && chunks.push(e.data);
    mr.onstop = async () => {
      stream.getTracks().forEach(x => x.stop());
      btn.textContent = t('record'); btn.classList.remove('live');
      const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
      const rec = { id: Date.now().toString(36), key, label, at: Date.now(), blob, ref };
      try { await recPut(rec); } catch (e) {}
      await draw();
      if (ref) { const b = list.querySelector(`[data-cr="${rec.id}"]`); b && b.click(); }
    };
    mr.start(); btn.textContent = t('stopRec'); btn.classList.add('live');
  };
  draw();
}
const urls = [];
function recRow(r, ref) {
  ref = ref || r.ref;
  const u = URL.createObjectURL(r.blob); urls.push(u);
  const ext = (r.blob.type.includes('mp4') ? 'm4a' : r.blob.type.includes('ogg') ? 'ogg' : 'webm');
  const when = new Date(r.at).toLocaleString(P.lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });
  return `<div class="item"><div class="grow"><b>${esc(r.label)}</b><small>${esc(when)}</small><audio controls preload="metadata" src="${u}"></audio></div>
    ${ref ? `<button class="deep" data-cr="${r.id}">${t('check')}</button>` : ''}<a class="btn" href="${u}" download="rafiq-${esc(r.key)}-${r.id}.${ext}">${t('save')}</a><button data-rd="${r.id}">${t('del')}</button><div class="cbox" data-cb="${r.id}"></div></div>`;
}
function bindRecRows(el, redraw, rs, ref) {
  el.querySelectorAll('[data-rd]').forEach(b => b.onclick = async () => { await recDel(b.dataset.rd); redraw(); });
  el.querySelectorAll('[data-cr]').forEach(b => b.onclick = () => { const r = rs.find(x => x.id === b.dataset.cr); if (r) correct(r.blob, ref || r.ref, el.querySelector(`[data-cb="${r.id}"]`)); });
}
async function recsPage() {
  view.innerHTML = `<h1>${t('myRecs')}</h1><div class="list" id="rl"></div>`;
  const draw = async () => {
    let rs = []; try { rs = (await recAll()).sort((a, b) => b.at - a.at); } catch (e) {}
    $('#rl').innerHTML = rs.length ? rs.map(r => recRow(r)).join('') : `<p class="empty">${t('noRecs')}</p>`;
    bindRecRows($('#rl'), draw, rs);
  };
  draw();
}

// ---------- tafsir ----------
async function showTafsir(s, a, box) {
  if (box.innerHTML) { box.innerHTML = ''; return; }
  const k = `${KM ? 'tk' : 'tf'}:${s}:${a}`;
  let txt = null;
  try { txt = localStorage.getItem(k); } catch (e) {}
  if (!txt) {
    try {
      if (KM) { const r = await fetch(`data/tafsir/${String(s).padStart(3, '0')}.json`); const j = await r.json(); txt = j && j.k && j.k[a - 1]; } // al-Mukhtasar (QuranEnc)
      else { const r = await fetch(`https://api.alquran.cloud/v1/ayah/${s}:${a}/ar.muyassar`); const j = await r.json(); txt = j && j.data && j.data.text; }
      if (txt) try { localStorage.setItem(k, txt); } catch (e) {}
    } catch (e) {}
  }
  box.innerHTML = txt ? `<div class="tfbox"><b>${KM ? (P.lang === 'ar' ? 'المختصر في تفسير القرآن الكريم (مركز تفسير، QuranEnc.com)' : 'Al-Mukhtasar (Markaz Tafsir, QuranEnc.com)') : t('tafsirSrc')}</b><p dir="rtl">${esc(txt)}</p>${P.lang === 'en' ? `<p dir="ltr">${enHTML(Q[s - 1].v[a - 1])}</p>` : ''}</div>` : `<p class="note">${t('tafsirErr')}</p>`;
}

// ---------- offline audio download ----------
async function downloadSurah(s, btn) {
  if (!('caches' in window)) return toast(t('audioErr'));
  const n = Q[s - 1].v.length; const c = await caches.open('rafiq-audio');
  // with the service worker, it keeps the file (and counts it in the size limit); without it, keep it here
  const sw = navigator.serviceWorker && navigator.serviceWorker.controller;
  const keepFile = async u => { if (await c.match(u)) return true; const r = await fetch(u); if (!r.ok) return false; if (sw) await r.blob(); else await c.put(u, r); return true; };
  let ok = 0; btn.disabled = true;
  if (KM && window.RafiqSync) { // inside Klassi: the whole-surah recording from mp3quran.net
    btn.textContent = t('dlProg', { i: num(1), n: num(1) });
    try { const T = await window.RafiqSync.timing(s); if (T && await keepFile(T.src)) ok = n; } catch (e) {}
  } else for (let a = 1; a <= n; a++) {
    btn.textContent = t('dlProg', { i: num(a), n: num(n) });
    try { if (await keepFile(url(s, a))) ok++; } catch (e) {}
  }
  btn.disabled = false; btn.textContent = t('dlSurah');
  toast(ok ? t('dlDone', { n: num(ok) }) : t('audioErr'));
}

// ---------- lessons ----------
function learn() {
  view.innerHTML = `<h1>${t('learnTitle')}</h1>
    <a class="card feature" href="#makharij"><b>${t('makharij')}</b><small>${P.lang === 'ar' ? '١٧ مخرجاً في ٥ مناطق، مع رسم توضيحي وتدريب على كل حرف.' : '17 points in 5 areas, with a diagram and practice for every letter.'}</small></a>
    <a class="card feature" href="#sifat"><b>${t('sifatTitle')}</b><small>${P.lang === 'ar' ? '١٩ صفة: الجهر والهمس والشدة والاستعلاء والإطباق والقلقلة وغيرها.' : '19 qualities: voiced, whispered, strong, raised, closed, echo and more.'}</small></a>
    <a class="card feature" href="#matn"><b>${t('mutun')}</b><small>${P.lang === 'ar' ? 'تحفة الأطفال والمقدمة الجزرية كاملتين مع الشرح.' : 'Tuhfat al-Atfal and al-Jazariyyah in full, with explanations.'}</small></a>
    <h2>${t('tajweed')}</h2>
    ${LESSONS.map(g => `<h3>${esc(g[P.lang])}</h3><div class="cards">${g.items.map(it => `<a class="card" href="#lesson-${it.id}"><b>${esc(it[P.lang])}</b><small>${esc(P.lang === 'ar' ? it.en : it.ar)}</small></a>`).join('')}</div>`).join('')}
    <p class="note">${t('ttsNote')}</p>`;
}
function findLesson(id) { for (const g of LESSONS) for (const it of g.items) if (it.id === id) return [g, it]; const g = LESSONS.find(x => x.id === id); return g ? [g, g.items[0]] : []; }
function lesson(id) {
  const [g, it] = findLesson(id); if (!it) return go('learn');
  const flat = LESSONS.flatMap(x => x.items); const k = flat.indexOf(it);
  const body = P.lang === 'ar' ? it.tar : it.ten;
  view.innerHTML = `<a href="#learn" class="note">${P.lang === 'ar' ? '→' : '←'} ${esc(g[P.lang])}</a>
    <h1>${esc(it[P.lang])}</h1>
    <div class="stage expl"><p>${esc(body)}</p>${P.lang === 'en' ? `<p dir="rtl" class="note">${esc(it.tar)}</p>` : ''}
    <button class="deep" id="sp">${t('listenExpl')}</button></div>
    <h2>${t('examples')}</h2>
    <div class="list">${it.ex.map(([w, s, a], i) => `<div class="ex"><div class="q">${esc(w)}</div>
      <div class="note">${esc(sname(s))} ${num(a)}</div>
      <div class="bar"><button data-ep="${i}">${t('listenVerse')}</button></div><div data-er="${i}"></div></div>`).join('')}</div>
    <div class="bar" style="justify-content:space-between;margin-top:20px">
      ${k > 0 ? `<a class="btn" href="#lesson-${flat[k - 1].id}">${esc(flat[k - 1][P.lang])}</a>` : '<span></span>'}
      ${k < flat.length - 1 ? `<a class="btn pri" href="#lesson-${flat[k + 1].id}">${esc(flat[k + 1][P.lang])}</a>` : ''}
    </div>
    <p class="note">${t('ttsNote')}</p>`;
  $('#sp').onclick = e => speak(body, P.lang, e.target);
  view.querySelectorAll('[data-ep]').forEach(b => { const [, s, a] = it.ex[+b.dataset.ep]; b.onclick = () => playList([[s, a]], null); });
  view.querySelectorAll('[data-er]').forEach(b => { const [, s, a] = it.ex[+b.dataset.er]; recorder(b, `x-${it.id}-${b.dataset.er}`, `${it.ar}: ${it.ex[+b.dataset.er][0]}`, { text: it.ex[+b.dataset.er][0] }); });
}
const ZONES = { jawf: [150, 130], halq: [205, 175], lisan: [130, 150], shafatan: [42, 150], khayshum: [95, 70] };
function mouthSVG(on) {
  const dot = (z, x, y) => `<g class="z ${z === on ? 'on' : ''}" data-z="${z}"><circle cx="${x}" cy="${y}" r="16"/><text x="${x}" y="${y + 5}">${num(MAKHARIJ.findIndex(m => m.zone === z) + 1)}</text></g>`;
  return `<svg viewBox="0 0 260 260" class="mouth" role="img" aria-label="${t('makharij')}">
    <path class="head" d="M40 60 Q60 20 130 20 Q230 25 235 110 L235 250 L180 250 L180 200 Q120 210 70 195 Q45 190 40 175 Q22 170 28 150 Q22 135 35 125 Q25 100 40 60Z"/>
    <path class="cav" d="M55 135 Q100 110 170 118 Q205 125 215 160 L215 250 M195 160 L195 250"/>
    <path class="tng" d="M55 152 Q90 135 150 140 Q190 148 200 185"/>
    <path class="cav" d="M60 85 Q110 75 160 95"/>
    ${Object.entries(ZONES).map(([z, [x, y]]) => dot(z, x, y)).join('')}
  </svg>`;
}
function makharij(sel) {
  const zi = sel || 'halq';
  const m = MAKHARIJ.find(x => x.zone === zi);
  view.innerHTML = `<a href="#learn" class="note">${P.lang === 'ar' ? '→' : '←'} ${t('learnTitle')}</a>
    <h1>${t('makharij')}</h1>
    <div class="mk"><div>${mouthSVG(zi)}</div>
      <div><div class="lvl">${MAKHARIJ.map((x, i) => `<button data-z="${x.zone}" class="${x.zone === zi ? 'on' : ''}">${num(i + 1)}. ${esc(x[P.lang])}</button>`).join('')}</div></div></div>
    <h2>${t('letters')}</h2>${lettersGrid()}
    <h2>${esc(m[P.lang])}</h2>
    <div class="list">${m.pts.map((p, i) => `<div class="ex"><div class="q">${esc(p.l)}</div><p>${esc(p[P.lang])}</p>
      <div class="bar"><button data-sp="${i}">${t('listenExpl')}</button>${/^[ء-ي ]+$/.test(p.l) && p.l.length < 8 ? `<button data-pr="${i}">${t('practice')}</button>` : ''}</div>
      <div data-rr="${i}"></div></div>`).join('')}</div>
    <p class="note">${t('ttsNote')}</p>`;
  view.querySelectorAll('[data-z]').forEach(b => b.onclick = () => makharij(b.dataset.z));
  view.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => { const p = m.pts[+b.dataset.sp]; speak(P.lang === 'ar' ? `${p.l}. ${p.ar}` : p.en, P.lang, b); });
  view.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => { const p = m.pts[+b.dataset.pr]; speak(p.l.split(' ').map(l => 'أَ' + l + 'ْ').join('، '), 'ar', null); });
  view.querySelectorAll('[data-rr]').forEach(b => recorder(b, `m-${zi}-${b.dataset.rr}`, `${t('makharij')}: ${m.pts[+b.dataset.rr].l}`));
}
function EXTRA() {
  const nav = document.querySelector('nav');
  if (!nav.querySelector('[href="#learn"]')) {
    nav.insertAdjacentHTML('beforeend', `<a href="#learn" data-t="navLearn">${t('navLearn')}</a><a href="#recs" data-t="myRecs">${t('myRecs')}</a>`);
  }
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  const off = () => { if (!navigator.onLine) toast(t('offline')); };
  addEventListener('offline', off);
}

// ---------- classical tajweed poems (mutun) ----------
const POEMS = { tuhfah: ['تحفة الأطفال', 'Tuhfat al-Atfal', 'سليمان الجمزوري (١١٩٨هـ)', 'Sulayman al-Jamzuri (1198 AH)'], jazariyyah: ['المقدمة الجزرية', 'Al-Muqaddimah al-Jazariyyah', 'ابن الجزري (ت ٨٣٣هـ)', 'Ibn al-Jazari (d. 833 AH)'] };
function lessonHref(k) { if (k === 'makharij') return '#makharij'; const g = LESSONS.find(x => x.id === k); return g ? '#lesson-' + g.items[0].id : ''; }
function matnHome() {
  view.innerHTML = `<h1>${t('mutun')}</h1><p class="note">${t('mutunIntro')}</p>
    <div class="cards">${Object.entries(POEMS).map(([k, p]) => `<a class="card feature" href="#poem-${k}"><b>${P.lang === 'ar' ? p[0] : p[1]}</b><small>${P.lang === 'ar' ? p[2] : p[3]} · ${num(MATN[k].reduce((n, s) => n + s.l.length, 0))} ${t('lines')}</small></a>`).join('')}</div>`;
}
function poem(k, si = 0) {
  const secs = MATN[k]; if (!secs) return go('matn');
  si = Math.max(0, Math.min(secs.length - 1, si | 0));
  const sec = secs[si], p = POEMS[k];
  let lvl = 0;
  const draw = () => {
    const href = lessonHref(sec.k);
    view.innerHTML = `<a href="#matn" class="note">${P.lang === 'ar' ? '→' : '←'} ${t('mutun')}</a>
      <h1>${P.lang === 'ar' ? p[0] : p[1]}</h1>
      <label class="bar"><select id="sec">${secs.map((s, i) => `<option value="${i}" ${i === si ? 'selected' : ''}>${num(i + 1)}. ${esc(P.lang === 'ar' ? s.t : s.en)}</option>`).join('')}</select></label>
      <div class="stage poem">${sec.l.map(l => `<div class="bayt"><span class="bn">${num(l[0])}</span><span>${wordsHTML(l[1], lvl, 'a' + l[0])}</span><span>${wordsHTML(l[2] || '', lvl, 'b' + l[0])}</span></div>`).join('')}</div>
      ${MATN_AUDIO ? `<div class="bar" style="justify-content:center"><button class="deep" id="rd">${t('readPoem')}</button></div><p class="note" style="text-align:center">${t('tapBayt')}</p>` : `<p class="note" style="text-align:center">${t('poemAudioSoon')}</p>`}
      <div class="note" style="text-align:center">${t('hide')}</div>
      <div class="lvl">${[0, 1, 2, 3].map(l => `<button data-l="${l}" class="${l === lvl ? 'on' : ''}">${t('lv' + l)}</button>`).join('')}</div>
      <h2>${t('explain')}</h2>
      <div class="stage expl"><p dir="rtl">${esc(sec.xa)}</p><p dir="ltr" lang="en">${esc(sec.xe)}</p>
        <div class="bar"><button id="sx">${t('listenExpl')}</button>${href ? `<a class="btn" href="${href}">${t('openLesson')}</a>` : ''}</div></div>
      <div id="prec"></div>
      <div class="bar" style="justify-content:space-between;margin-top:16px">
        ${si > 0 ? `<a class="btn" href="#poem-${k}-${si - 1}">${esc(P.lang === 'ar' ? secs[si - 1].t : secs[si - 1].en)}</a>` : '<span></span>'}
        ${si < secs.length - 1 ? `<a class="btn pri" href="#poem-${k}-${si + 1}">${esc(P.lang === 'ar' ? secs[si + 1].t : secs[si + 1].en)}</a>` : ''}
      </div>
      <p class="note">${t('matnSrc')}</p>`;
    $('#sec').onchange = e => go(`poem-${k}-${e.target.value}`);
    view.querySelector('.lvl').onclick = e => { if (e.target.dataset.l) { lvl = +e.target.dataset.l; draw(); } };
    // a sheikh's recording, one file per bayt (config MATN_AUDIO); no synthetic voice for the poems
    if (MATN_AUDIO) {
      const fileOf = n => MATN_AUDIO.replace('{poem}', k).replace('{n}', String(n).padStart(3, '0'));
      const baytEls = [...view.querySelectorAll('.bayt')];
      const mark = i => baytEls.forEach((b, j) => b.classList.toggle('on', j === i));
      let pq = [], pa = new Audio();
      const stopP = () => { pq = []; pa.pause(); mark(-1); const r = $('#rd'); if (r) r.textContent = t('readPoem'); };
      const nextP = () => { if (!pq.length) return stopP(); const i = pq.shift(); mark(i); pa.src = fileOf(sec.l[i][0]); pa.play().catch(() => { toast(t('audioErr')); stopP(); }); };
      pa.onended = nextP; pa.onerror = () => { toast(t('audioErr')); stopP(); };
      $('#rd').onclick = () => { if (pq.length || !pa.paused) return stopP(); pq = sec.l.map((_, i) => i); $('#rd').textContent = t('stopPoem'); nextP(); };
      baytEls.forEach((b, i) => { b.style.cursor = 'pointer'; b.onclick = () => { pq = []; mark(i); pa.src = fileOf(sec.l[i][0]); pa.onended = () => { mark(-1); pa.onended = nextP; }; pa.play().catch(() => {}); }; });
      const leave = () => { stopP(); removeEventListener('hashchange', leave); }; addEventListener('hashchange', leave);
    }
    $('#sx').onclick = e => speak(P.lang === 'ar' ? sec.xa : sec.xe, P.lang, e.target);
    recorder($('#prec'), `p-${k}-${si}`, `${p[0]}: ${sec.t}`);
  };
  draw();
}

// ---------- automatic correction ----------
let SIMPLE = null;
const loadSimple = () => SIMPLE ? Promise.resolve(SIMPLE) : fetch('simple.json').then(r => r.json()).then(d => (SIMPLE = d));
function refText(ref) { return ref.text || SIMPLE[ref.s - 1].slice(ref.a - 1, ref.b).join(' '); }
// One speech engine for the whole page (this screen and recite.js): the model takes ~550 MB of memory once loaded,
// so it is never loaded twice. It also asks the browser to keep the model (~99 MB) instead of clearing it when space
// runs low or after days without use (Safari). On a LOW_END device the engine is let go after a few idle minutes.
window.RafiqASR = (() => {
  const CFG = window.RAFIQ_CONFIG, IDLE_MS = 3 * 60 * 1000, waits = {};
  let w = null, seq = 0, idle = 0, onprog = null, asked = false;
  const busy = () => Object.keys(waits).length > 0;
  function get() {
    if (w) return w;
    w = new Worker('asr-worker.js', { type: 'module' });
    w.onmessage = e => {
      const m = e.data;
      if (m.type === 'warm') { if (!m.error) keep(); return; }
      if (m.type === 'progress' || m.type === 'ready') { if (m.type === 'ready') keep(); onprog && onprog(m); return; }
      const x = waits[m.id]; if (!x) return; delete waits[m.id];
      m.type === 'result' ? x[0](m) : x[1](new Error(m.message));
    };
    return w;
  }
  function keep() {
    if (asked || window.top !== window) return; asked = true; // inside Klassi's frame the parent page decides
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => p || navigator.storage.persist()).catch(() => {}); } catch (e) {}
  }
  function release() { if (w && !busy()) { w.terminate(); w = null; } }
  function run(pcm, o = {}) {
    clearTimeout(idle); onprog = o.onProg || null;
    const id = ++seq, worker = get();
    return new Promise((ok, no) => {
      waits[id] = [ok, no];
      worker.postMessage({ id, audio: pcm, model: CFG.MODEL_ID, dtype: CFG.MODEL_DTYPE, revision: CFG.MODEL_REVISION, live: !!o.live }, [pcm.buffer]);
    }).finally(() => { if (CFG.LOW_END && !busy()) idle = setTimeout(release, IDLE_MS); });
  }
  // Load the model (and run it once) while the student is still reciting, so the check starts at once when they stop.
  // Called when a recording starts, never just on opening a page: the first time it downloads ~99 MB.
  function warm() {
    clearTimeout(idle);
    get().postMessage({ warm: true, model: CFG.MODEL_ID, dtype: CFG.MODEL_DTYPE, revision: CFG.MODEL_REVISION });
  }
  // Listen again to doubtful words of the last recording: items [{ seg, words }] -> per item, a score per word (or null)
  function verify(items) {
    clearTimeout(idle);
    const id = ++seq, worker = get();
    return new Promise((ok, no) => {
      waits[id] = [ok, no];
      worker.postMessage({ id, verify: items, model: CFG.MODEL_ID, dtype: CFG.MODEL_DTYPE, revision: CFG.MODEL_REVISION });
    }).then(m => m.scores).finally(() => { if (CFG.LOW_END && !busy()) idle = setTimeout(release, IDLE_MS); });
  }
  return { run, release, warm, verify };
})();
async function toPCM(blob) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx({ sampleRate: 16000 });
  const buf = await ctx.decodeAudioData(await blob.arrayBuffer());
  const out = buf.getChannelData(0).slice(); ctx.close && ctx.close();
  return out;
}
async function correct(blob, ref, box) {
  const files = {};
  box.innerHTML = `<p class="note">${t('analyzing')}</p>`;
  try {
    await loadSimple();
    const pcm = await toPCM(blob);
    const { text } = await window.RafiqASR.run(pcm, { onProg: p => {
      if (p.type === 'ready') { box.innerHTML = `<p class="note">${t('analyzing')}</p>`; return; }
      files[p.file] = [p.loaded, p.total];
      const l = Object.values(files).reduce((a, x) => a + x[0], 0), tt = Object.values(files).reduce((a, x) => a + x[1], 0);
      const pct = tt > l ? Math.round(100 * l / tt) : null;
      box.innerHTML = `<p class="note">${t('modelDl', { p: pct === null ? num(Math.round(l / 1e6)) + ' MB' : num(pct) + '%' })}</p>${pct === null ? '' : `<div class="prog"><i style="width:${pct}%"></i></div>`}`;
    } });
    const r = compareRecitation(refText(ref), text);
    showCorrection(r, text, box); box._result = { r, text };
  } catch (e) { box.innerHTML = `<p class="note">${t('asrErr')}</p>`; }
}
function showCorrection(r, said, box) {
  const issues = r.words.filter(w => w.st !== 'ok');
  box.innerHTML = `<div class="cmp">
    <div class="score"><b>${num(r.score)}٪</b><span>${t(r.score === 100 && !issues.length ? 'perfect' : 'score')}</span></div>
    <div class="q">${r.words.map(w => `<span class="cw ${w.st}">${esc(w.w || w.said)}</span>`).join(' ')}</div>
    <div class="legend"><span class="cw ok">${t('stOk')}</span> <span class="cw wrong">${t('stWrong')}</span> <span class="cw vowel">${t('stVowel')}</span> <span class="cw missing">${t('stMissing')}</span> <span class="cw extra">${t('stExtra')}</span></div>
    ${issues.length ? `<ul>${issues.map(w => `<li>${w.st === 'missing' ? t('mMissing', { w: esc(w.w) }) : w.st === 'extra' ? t('mExtra', { s: esc(w.said) }) : w.st === 'vowel' ? t('mVowel', { w: esc(w.w), s: esc(w.said) }) : t('mWrong', { w: esc(w.w), s: esc(w.said) })}</li>`).join('')}</ul>` : ''}
    <p class="note">${t('heard')}: <span dir="rtl">${esc(said)}</span></p>
    <p class="note">${t('asrNote')}</p></div>`;
}

// ---------- embed mode (for school apps such as Klassi) ----------
// The focused recite-and-check screen lives in embed.js and embed.css, loaded only with ?embed=1.
const QS = new URLSearchParams(location.search);
const EMBED = QS.get('embed') === '1';
function loadScripts(list) {
  return list.reduce((p, src) => p.then(() => new Promise((ok, no) => {
    if (document.querySelector(`script[src="${src}"]`)) return ok();
    const sc = document.createElement('script'); sc.src = src; sc.onload = ok; sc.onerror = no; document.body.append(sc);
  })), Promise.resolve());
}
function loadRecite() {
  if (!document.querySelector('link[href="recite.css"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'recite.css'; document.head.append(l); }
  return loadScripts(['hifz.js', 'tajweed.js', 'recite.js']);
}
let embedLoading = null, embedStarted = false;
function loadEmbed() {
  embedLoading ||= loadRecite().then(() => loadScripts(['embed.js']));
  return embedLoading;
}
// what embed.js may use from the app
// what ui.js (the new screens) may use from the core
window.RafiqCore = { KM, LG, PACK, get Q() { return Q; }, S, P, save, t, esc, num, sname, playList, repeated, stopAudio, audio, toast, go, view, $, recorder, showTafsir,
  loadRecite, loadScripts, enHTML, dueUnits, streak, logToday, addDays, dayStr, daysUntil, unitName, RECITERS, url, nextInt, grade, chooseRange, downloadSurah, wordsHTML, stopRec, route: () => route(), T };
const API = { get Q() { return Q; }, P, t, esc, num, sname, playList, repeated, stopAudio, correct, toast, getMr: () => mr, setMr: m => { mr = m; }, stopRec, loadRecite, loadScripts, RECITERS };
// ---------- letters and their qualities ----------
const SIFA = k => SIFAT.find(x => x.k === k);
const mkPoint = m => { const z = MAKHARIJ[m[0]]; return [z, z.pts[m[1]]]; };
function lettersGrid() {
  return `<div class="letters">${LETTERS.map((x, i) => `<a class="lt" href="#letter-${i}">${esc(x.l)}</a>`).join('')}</div>`;
}
function sifatPage() {
  view.innerHTML = `<a href="#learn" class="note">${P.lang === 'ar' ? '→' : '←'} ${t('learnTitle')}</a>
    <h1>${t('sifatTitle')}</h1><p class="note">${t('sifatIntro')}</p>
    <div class="list">${SIFAT.map(s => {
      const ls = LETTERS.filter(x => x.s.includes(s.k)).map(x => x.l).join(' ');
      return `<div class="ex" id="s-${s.k}"><b>${esc(s[P.lang])}</b>${P.lang === 'en' ? ` <span class="note">${esc(s.ar)}</span>` : ''}<p>${esc(s.d[P.lang === 'ar' ? 0 : 1])}</p><div class="q small">${esc(ls)}</div></div>`;
    }).join('')}</div>`;
}
function letterPage(i) {
  const x = LETTERS[i]; if (!x) return go('makharij');
  const [z, pt] = mkPoint(x.m);
  view.innerHTML = `<a href="#makharij" class="note">${P.lang === 'ar' ? '→' : '←'} ${t('makharij')}</a>
    <div class="lhead"><span class="big">${esc(x.l)}</span><div>${mouthSVG(z.zone)}</div></div>
    <h2>${t('makhraj')}</h2>
    <div class="ex"><b>${esc(z[P.lang])}</b><p>${esc(pt[P.lang])}</p></div>
    <h2>${t('sifatTitle')}</h2>
    <div class="chips">${x.s.map(k => `<a class="chip" href="#sifat">${esc(SIFA(k)[P.lang])}</a>`).join('')}</div>
    <h2>${t('tipTitle')}</h2>
    <div class="ex"><p>${esc(x.tip[P.lang === 'ar' ? 0 : 1])}</p>${P.lang === 'en' ? `<p dir="rtl" class="note">${esc(x.tip[0])}</p>` : ''}
      <div class="bar"><button id="pr">${t('practice')}</button><button id="sp">${t('listenExpl')}</button></div></div>
    <div id="lrec"></div>
    <div class="bar" style="justify-content:space-between;margin-top:16px">
      ${i > 0 ? `<a class="btn" href="#letter-${i - 1}">${esc(LETTERS[i - 1].l)}</a>` : '<span></span>'}
      ${i < LETTERS.length - 1 ? `<a class="btn pri" href="#letter-${i + 1}">${esc(LETTERS[i + 1].l)}</a>` : ''}
    </div>
    <p class="note">${t('ttsNote')}</p>`;
  $('#pr').onclick = () => speak(['أَ' + x.l + 'ْ', 'إِ' + x.l + 'ْ', 'أُ' + x.l + 'ْ'].join('، '), 'ar', null);
  $('#sp').onclick = e => speak(x.tip[P.lang === 'ar' ? 0 : 1], P.lang, e.target);
  recorder($('#lrec'), `l-${i}`, `${t('makharij')}: ${x.l}`);
}

// ---------- router ----------
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
function applyLang() {
  document.documentElement.lang = LG && !EMBED ? LG.code : P.lang; document.documentElement.dir = LG && !EMBED ? LG.dir : P.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('app');
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('#lang').textContent = LG && !EMBED ? LG.code.toUpperCase() : P.lang === 'ar' ? 'EN' : 'عربي';
}
function route() {
  if (!Q) return;
  stopAudio(); stopSpeak(); stopRec();
  const h = location.hash.slice(1) || 'home';
  const [v, ...a] = h.split('-'); const n = a.map(Number);
  document.querySelectorAll('nav a').forEach(x => x.classList.toggle('on', x.getAttribute('href') === '#' + (v === 'read' || v === 'mem' ? 'surahs' : v === 'rev' ? 'review' : v === 'lesson' || v === 'makharij' || v === 'matn' || v === 'poem' || v === 'sifat' || v === 'letter' ? 'learn' : v)));
  if (EMBED) { if (!embedStarted) { embedStarted = true; loadEmbed().then(() => window.RafiqEmbed.start(API)); } return; }
  if (window.RafiqUI && window.RafiqUI.route(v, a, n)) { scrollTo(0, 0); return; }
  else if (v === 'surahs') surahs();
  else if (v === 'read') read(n[0]);
  else if (v === 'mem') memorize(n[0], n[1], n[2]);
  else if (v === 'review') review();
  else if (v === 'rev') reviewSession(a[0]);
  else if (v === 'learn') learn();
  else if (v === 'lesson') lesson(a.join('-'));
  else if (v === 'makharij') makharij();
  else if (v === 'recs') recsPage();
  else if (v === 'matn') matnHome();
  else if (v === 'poem') poem(a[0], n[1]);
  else if (v === 'sifat') sifatPage();
  else if (v === 'letter') letterPage(n[0]);
  else if (v === 'task' && window.RafiqKlassi) RafiqKlassi.task(view, decodeURIComponent(a.join('-')));
  else if (window.RafiqUI) { location.replace('#home'); return; }
  else home();
  scrollTo(0, 0);
}
$('#lang').onclick = () => { if (LG && window.RafiqUI) { go('lang'); return; } P.lang = P.lang === 'ar' ? 'en' : 'ar'; save(); applyLang(); route(); updateBack(); };
// Back button: goes to the previous step. If the app was opened straight on this screen, it goes to the screen above it.
let navDepth = 0;
const PARENT = { page: 'mushaf', read: 'mushaf', mem: 'mem', check: 'check', poem: 'matn', lesson: 'learn', makharij: 'learn', matn: 'learn', sifat: 'learn', letter: 'makharij', rev: 'review', recs: 'settings', task: 'home' };
function parentOf(h) { const [v, ...a] = h.split('-'); if ((v === 'mem' || v === 'check') && !a.length) return 'home'; return PARENT[v] || 'home'; }
function updateBack() {
  const h = location.hash.slice(1) || 'home', b = $('#back'); if (!b) return;
  b.hidden = h === 'home'; b.textContent = document.documentElement.dir === 'rtl' ? '→' : '←'; b.setAttribute('aria-label', t('back'));
}
$('#back').onclick = () => { if (navDepth > 0) { navDepth -= 2; history.back(); } else { navDepth--; location.replace('#' + parentOf(location.hash.slice(1) || 'home')); } };
addEventListener('hashchange', () => { navDepth++; route(); updateBack(); });
updateBack();
EXTRA();
if (!EMBED && window.RafiqKlassi) RafiqKlassi.init(API);
if (EMBED) { const l = QS.get('lang'); P.lang = l === 'en' ? 'en' : 'ar'; document.body.classList.add('embed'); loadEmbed(); }
applyLang();

// The Latin transliteration (Tanzil, non-commercial) is shown everywhere, inside Klassi too: Rafiq is free there (hussein, 2026-12-17).
// the meaning in the user's language (not Arabic or English) goes into v[4] (and its notes into v[5]); if it fails, English is shown
const trFile = LG && LG.trSrc && !EMBED ? fetch(`data/tr/${LG.code}.json`).then(r => r.ok ? r.json() : null).catch(() => null) : Promise.resolve(null);
Promise.all([fetch('quran.json').then(r => r.json()), trFile]).then(([d, tr]) => {
  if (tr) d.forEach((su, i) => su.v.forEach((v, j) => { const x = tr[i] && tr[i][j]; if (!x) return; v[4] = x[0]; v[5] = x[1] || ''; }));
  Q = d; route();
})
  .catch(() => { view.innerHTML = '<p class="empty">تعذّر تحميل المصحف · Could not load the Quran text.</p>'; });

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}

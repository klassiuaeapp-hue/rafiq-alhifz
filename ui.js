// The new simple screens: home, mushaf pages with tajweed colors, memorizing ayah by ayah or word by word,
// "correct my recitation", tafsir / explanation / word meanings (optional), and the children's features
// (stars and badges, journey map, kid mode, daily portion and reminder, parent page).
(() => {
  if (/[?&]embed=1\b/.test(location.search)) return;
  const C = window.RafiqCore; if (!C) return;
  const { S, P, save, esc, $ } = C;
  const view = C.view;

  // ---------- settings and saved progress ----------
  const def = (k, v) => { if (P[k] === undefined) P[k] = v; };
  def('tafsir', true); def('sharh', true); def('meanings', true); def('colors', true); def('kid', false);
  def('goal', 3); def('remindAt', '17:00'); def('memMode', 'ayah'); def('rep', 3);
  S.stars ||= {};   // "s:a" -> day memorized
  S.badges ||= {};  // s -> day the whole surah was memorized
  S.slips ||= {};   // "s:a:w" -> { n, text } words the automatic check marked wrong
  S.checks ||= [];  // last results of "correct my recitation"
  S.pg ||= 1;       // last mushaf page

  const X = {
    ar: {
      repT: 'التكرار', repOff: 'بدون تكرار', repAyah: 'كرر كل آية', repPage: 'كرر الصفحة', repRange: 'كرر من آية لآية', repN: 'كام مرة؟', repWhich: 'الآيات', repGo: 'ابدأ الاستماع',
      rdSet: 'إعدادات القراءة', rdTapRec: 'اضغط هنا لتغيير القارئ', rdRecQ: 'ابحث عن قارئ', rdView: 'طريقة العرض', vPage: 'صفحة بصفحة', vPageS: 'تقلّب بالسحب للجنب', vScroll: 'صفحات تحت بعض', vScrollS: 'تنزل بالتمرير', vAyat: 'آيات كبيرة', vAyatS: 'آية آية بعرض الشاشة',
      rdSize: 'حجم الخط', rdPinch: 'تقدر تكبّر وتصغّر بإصبعين على الصفحة', rdTheme: 'لون الصفحة', thCream: 'ورقي', thWhite: 'أبيض', thNight: 'ليلي', rdCont: 'استماع متواصل', rdContS: 'لما الصفحة تخلص الشيخ يكمّل الصفحة اللي بعدها، والصفحة تتقلب لوحدها',
      hello: 'السلام عليكم', read: 'اقرأ المصحف', readSub: 'صفحات المصحف ملوّنة بالأحكام', mem: 'احفظ', memSub: 'آية آية أو كلمة كلمة',
      check: 'صحّح تلاوتك', checkSub: 'سمّع والمصحح الآلي يطلعلك أخطاءك', cont: 'كمّل من حيث وقفت', page: 'صفحة', juz: 'الجزء',
      due: 'مراجعة النهارده', dueN: '{n} مقطع', streak: 'يوم متتالي', stars: 'نجمة', goal: 'هدف النهارده', goalTxt: '{d} من {g} آيات',
      goalDone: 'خلصت ورد النهارده، بارك الله فيك! 🎉', journey: 'رحلتي مع القرآن', journeySub: 'كل سورة تحفظها تقرّبك خطوة',
      parent: 'صفحة ولي الأمر', settings: 'الإعدادات', tabs: ['الرئيسية', 'المصحف', 'الحفظ', 'التصحيح', 'تعلّم'],
      surahs: 'السور', juzs: 'الأجزاء', search: 'ابحث باسم السورة أو رقمها', goPage: 'روح لصفحة', prevP: 'السابقة', nextP: 'التالية',
      playPage: 'استمع للصفحة', stop: 'إيقاف', legend: 'ألوان الأحكام', tapWord: 'اضغط على أي كلمة تسمعها، وعلى رقم الآية للتفسير والحفظ.',
      ayah: 'آية', listen: 'استمع', times: 'مرات', memHere: 'احفظ من هنا', checkHere: 'صحّح تلاوتي للآية دي', tafsir: 'التفسير الميسّر',
      sharh: 'شرح الآية (السعدي)', meanings: 'معاني الكلمات', meaningsSrc: 'السراج في بيان غريب القرآن', noMeanings: 'مفيش كلمات غريبة في الآية دي.',
      seeAyah: 'الشرح مع الآية {a}', loading: 'جارٍ التحميل…', netErr: 'تعذّر التحميل. يحتاج إنترنت أول مرة.', noData: 'صفحات المصحف غير متاحة في هذه النسخة حاليًا. يمكنك الحفظ والتسميع من «احفظ» و«صحّح تلاوتك».', noDataT: 'التفسير والمعاني غير متاحة في هذه النسخة حاليًا.', optional: 'تقدر تقفل أو تفتح التفسير والشرح والمعاني من الإعدادات.',
      srch: 'البحث في القرآن', srchPh: 'اكتب كلمة أو أكتر، مثلاً: الصابرين', srchN: '{n} آية', srchNone: 'مفيش آيات فيها الكلمات دي.', srchMore: 'اعرض أكتر', srchHint: 'البحث في نص المصحف بالكلمات، من غير التشكيل.', srchShow: 'اعرض', srchTafsir: 'التفسير', srchSrc: 'نص المصحف: Tanzil · التفسير الميسّر: مجمع الملك فهد',
      pickSurah: 'اختار سورة', kidsFirst: 'جزء عمّ (مناسب للأطفال)', juz: 'الجزء', juzCont: 'يبدأ من {s} آية {a}', jumpJuz: 'روح لجزء', allSurahs: 'كل السور', from: 'من آية', to: 'إلى آية', start: 'ابدأ',
      byAyah: 'آية آية', byWord: 'كلمة كلمة', repeat: 'كرر', hearWord: 'اسمع الكلمة', reveal: 'اكشف الكلمة', hidden: 'الكلمة الجاية مخفية: قولها الأول وبعدين اكشفها', wTap: 'اضغط على أي كلمة تسمعها بصوت الشيخ، وقولها وراه', wPlay: 'اسمع كلمة كلمة', wQuiz: 'اختبر نفسك', wShow: 'اظهر الكلمات', wNoTiming: 'القارئ ده مفيش له توقيت كلمات. اختار قارئ زي الحصري أو العفاسي من الإعدادات.',
      levels: ['ظاهرة', 'نصها', 'أوائل الكلمات', 'مخفية'], hideLvl: 'إخفاء', recite: 'سمّع الآية', gotIt: 'حفظتها ⭐', prevA: 'السابقة', link: 'اربط من الأول',
      ayahOf: '{i} من {n}', range: 'الآيات {a}–{b}', recRange: 'سمّع الآيات {a}–{b}', nextA: 'التالية', recWhat: 'تسمّع إيه؟', recOne: 'الآية دي بس ({a})', recLink: 'من أول الورد لحد هنا ({a}–{b})', recAll: 'الورد كله ({a}–{b})',
      wird: 'ورد الحفظ التدريجي', wirdSub: 'كل يوم آيات قليلة: تحفظها آية آية، تربطها، وبعدين تسمّعها', wirdStart: 'ابدأ ورد يومي', wirdToday: 'ورد النهارده', wirdGo: 'ابدأ ورد النهارده', wirdCont: 'كمّل ورد النهارده',
      wirdDone: 'خلصت ورد النهارده ✓ الورد الجاي بكره', wirdEdit: 'غيّر الورد', wirdPer: 'كام آية كل يوم؟', wirdFrom: 'ابدأ من آية', wirdNext: 'بعده: {s} {a}', wirdLast: 'ختمت السور المختارة 🎉',
      gateMsg: 'الورد الجديد بيفتح لما تسمّع الورد ده صح (٩٠٪ أو أكتر) وتجاوب أسئلة أحكامه، زي الشيخ بالظبط', gateFail: 'لازم ٩٠٪ أو أكتر عشان الورد يتحسب. اسمع الشيخ وجرّب تاني', gateSet: 'شيخ حازم', gateSetSub: 'مفيش ورد جديد غير بعد تسميع صح وأسئلة أحكام الورد', stTj: 'أسئلة أحكام الورد', tjNext: 'أحسنت! فاضل أسئلة أحكام الورد',
      st1: 'احفظ آية آية', st2: 'اربط الآيات', st3: 'سمّع الورد كله', st4: 'راجع القديم', linkNow: 'دلوقتي اربط الآيات مع بعض، وبعدين سمّع الورد كله',
      ckPrev: 'السابقة', ckNext: 'التالية', ckBack: 'رجوع للحفظ', ckRange: 'بتسمّع', star: 'أخدت نجمة ⭐', badge: 'مبروك! حفظت سورة {s} كاملة 🏅', finish: 'خلصت! ضفتها للمراجعة',
      checkTitle: 'صحّح تلاوتك', checkPick: 'اختار اللي هتسمّعه', checkGo: 'ابدأ التسميع',
      kid: 'وضع الأطفال', kidSub: 'خط كبير وألوان هادية وزراير أقل', colors: 'ألوان الأحكام في المصحف', showTafsir: 'زرار التفسير الميسّر',
      showSharh: 'زرار شرح الآية', showMeanings: 'زرار معاني الكلمات', lang: 'اللغة', reciter: 'القارئ', goalSet: 'ورد كل يوم (آيات)',
      remind: 'تذكير يومي', remindAt: 'الساعة', addCal: 'أضف التذكير لتقويم الموبايل', notif: 'فعّل التنبيه وإنت فاتح التطبيق', notifOn: 'التنبيه مفعّل ✓',
      remindNote: 'التقويم بيفكّرك كل يوم حتى لو التطبيق مقفول. تنبيه التطبيق بيشتغل بس لو مفتوح.', offline: 'استخدام بدون نت',
      dlAll: 'نزّل المصحف كله والتفاسير (حوالي ٢٠ ميجا)', dlProg: 'جارٍ التنزيل {i} من {n}…', dlDone: 'تم. المصحف والتفاسير شغالين بدون نت.',
      remindTitle: 'ورد رفيق الحفظ', remindBody: 'يلا نحفظ {g} آيات النهارده 🌟',
      pTitle: 'صفحة ولي الأمر', pMem: 'آية محفوظة', pSurahs: 'سورة كاملة', pStreak: 'يوم متتالي', pDays: 'آخر ١٤ يوم',
      pProgress: 'الحفظ في كل سورة', pSlips: 'كلمات اتلخبط فيها', pLapses: 'مقاطع نسيها في المراجعة', pChecks: 'آخر تسميعات',
      pNone: 'لسه مفيش بيانات. هتظهر هنا لما يبدأ يحفظ ويسمّع.', times2: 'مرة', score: 'الدرجة', recs: 'تسجيلاتي',
      sources: 'المصادر',
      howT: 'هتحفظ إزاي؟', howRec: 'الشيخ', howTimed: '✨ الكلمة بتنوّر وهو بيقرا', howNoTimed: 'مع الشيخ ده الآية كلها بتنوّر، مش كلمة كلمة. لو عاوز الكلمة تنوّر اختار شيخ عليه ✨.', mEcho: 'ردّد ورا الشيخ', mEchoS: 'الشيخ يقرا الآية والكلمات بتنوّر، وبعدين يسكت عشان تعيدها وراه', mWord: 'كلمة بكلمة', mWordS: 'الشيخ يقول كل كلمة لوحدها وتعيدها وراه', mSelf: 'احفظ بنفسك', mSelfS: 'تقرا وتحفظ لوحدك من غير صوت الشيخ. ولو مش عارف كلمة دوس عليها تسمعها لوحدها', howGo: 'يلا نبدأ', howBtn: 'طريقة الحفظ', tapAny: '👆 دوس على أي كلمة تسمعها لوحدها', howStart: '▶ ابدأ',
      enNotes: 'English: translation and notes (Rowwad Translation Center, QuranEnc.com v1.0.22)', mukhtasar: 'المختصر في التفسير', mukhtasarSrc: 'المختصر في تفسير القرآن الكريم: مركز تفسير للدراسات القرآنية، عبر QuranEnc.com', hl: 'التلوين', hlWord: 'كلمة كلمة', hlAyah: 'الآية كلها', hlOff: 'من غير تلوين', echo: 'ردّد خلف الشيخ', echoS: 'ردّد', echoNow: '🔁 ردّد الآن', echoU: 'الشيخ يقف فين', echoWaqf: 'عند علامات الوقف', echoAyah: 'آخر الآية', echoFb: 'الشيخ ده مفيش له توقيت كلمات، فالتقسيم عند الوقف بيكون بصوت الحصري (مرتّل).', rules: 'أحكام الآية', rulesNone: 'مفيش أحكام ملوّنة في الآية دي.', fromMatn: 'من المتن', rulesNote: 'الأبيات من المتن كما هي. الشرح هيتضاف بعد مراجعة شيخ.', ruleVerses: 'أبيات الحكم', syncNote: 'الكلمة بتنوّر مع الشيخ (توقيت حقيقي)',
      welcome: 'أهلاً بيك في رفيق الحفظ', welcomeSub: 'تطبيق مجاني لحفظ القرآن: اقرأ، احفظ، وسمّع والتطبيق يصحّحلك. اختار لغتك:', go: 'ابدأ', trNote: 'المعنى بلغتك ترجمة وليس القرآن نفسه.', uiNote: 'الأزرار مترجمة، ودروس التجويد بالعربي والإنجليزي.',
    },
    en: {
      repT: 'Repeat', repOff: 'No repeat', repAyah: 'Repeat each ayah', repPage: 'Repeat the page', repRange: 'Repeat ayahs from… to…', repN: 'How many times?', repWhich: 'Ayahs', repGo: 'Start listening',
      rdSet: 'Reading settings', rdTapRec: 'Tap to change the reciter', rdRecQ: 'Find a reciter', rdView: 'Layout', vPage: 'Page by page', vPageS: 'Swipe sideways', vScroll: 'Pages in a column', vScrollS: 'Scroll down', vAyat: 'Big ayahs', vAyatS: 'One ayah per block, full width',
      rdSize: 'Text size', rdPinch: 'Pinch the page with two fingers to zoom', rdTheme: 'Page color', thCream: 'Paper', thWhite: 'White', thNight: 'Night', rdCont: 'Keep listening', rdContS: 'When a page ends the reciter goes on to the next one and the page turns by itself',
      hello: 'Assalamu alaikum', read: 'Read the Mushaf', readSub: 'Mushaf pages colored by tajweed', mem: 'Memorize', memSub: 'Ayah by ayah or word by word',
      check: 'Check my recitation', checkSub: 'Recite and the auto-checker shows your mistakes', cont: 'Continue where you stopped', page: 'Page', juz: 'Juz',
      due: 'Review today', dueN: '{n} passages', streak: 'day streak', stars: 'stars', goal: "Today's goal", goalTxt: '{d} of {g} ayahs',
      goalDone: "Today's portion is done. Well done! 🎉", journey: 'My Quran journey', journeySub: 'Every surah you memorize moves you forward',
      parent: 'Parent page', settings: 'Settings', tabs: ['Home', 'Mushaf', 'Memorize', 'Check', 'Learn'],
      surahs: 'Surahs', juzs: 'Juz', search: 'Search by surah name or number', goPage: 'Go to page', prevP: 'Previous', nextP: 'Next',
      playPage: 'Play page', stop: 'Stop', legend: 'Tajweed colors', tapWord: 'Tap any word to hear it, and the ayah number for tafsir and memorizing.',
      ayah: 'Ayah', listen: 'Listen', times: 'times', memHere: 'Memorize from here', checkHere: 'Check my recitation of this ayah', tafsir: 'Tafsir al-Muyassar (Arabic)',
      sharh: "Explanation (as-Sa'di, Arabic)", meanings: 'Word meanings', meaningsSrc: 'As-Siraj fi Bayan Gharib al-Quran (Arabic)', noMeanings: 'No word meanings for this ayah.',
      seeAyah: 'Explained with ayah {a}', loading: 'Loading…', netErr: 'Could not load. It needs internet the first time.', noData: 'The Mushaf pages are not available in this version yet. You can memorize and recite from «Memorize» and «Check your recitation».', noDataT: 'Tafsir and meanings are not available in this version yet.', optional: 'You can turn tafsir, explanation and meanings on or off in Settings.',
      srch: 'Search the Quran', srchPh: 'Type Arabic words, e.g. الصابرين', srchN: '{n} ayahs', srchNone: 'No ayah has these words.', srchMore: 'Show more', srchHint: 'Searches the Arabic text of the Mushaf by words, without vowel marks.', srchShow: 'Open', srchTafsir: 'Tafsir', srchSrc: 'Quran text: Tanzil · Tafsir al-Muyassar: King Fahd Complex',
      pickSurah: 'Pick a surah', kidsFirst: 'Juz Amma (good for children)', juz: 'Juz', juzCont: 'starts at {s} ayah {a}', jumpJuz: 'Jump to juz', allSurahs: 'All surahs', from: 'From ayah', to: 'To ayah', start: 'Start',
      byAyah: 'Ayah by ayah', byWord: 'Word by word', repeat: 'Repeat', hearWord: 'Hear the word', reveal: 'Reveal word', hidden: 'The next word is hidden: say it first, then reveal it', wTap: 'Tap any word to hear the reciter say it, then say it after him', wPlay: 'Hear word by word', wQuiz: 'Test yourself', wShow: 'Show the words', wNoTiming: 'This reciter has no word timing. Choose a reciter like Al-Husary or Alafasy in Settings.',
      levels: ['Shown', 'Half', 'First letters', 'Hidden'], hideLvl: 'Hide', recite: 'Recite the ayah', gotIt: 'I know it ⭐', prevA: 'Previous', link: 'Link from start',
      ayahOf: '{i} of {n}', range: 'Ayahs {a}–{b}', recRange: 'Recite ayahs {a}–{b}', nextA: 'Next', recWhat: 'What will you recite?', recOne: 'This ayah only ({a})', recLink: 'From the start to here ({a}–{b})', recAll: 'The whole portion ({a}–{b})',
      wird: 'Step-by-step daily portion', wirdSub: 'A few ayahs a day: memorize each, link them, then recite them all', wirdStart: 'Start a daily portion', wirdToday: "Today's portion", wirdGo: "Start today's portion", wirdCont: "Continue today's portion",
      wirdDone: "Today's portion is done ✓ The next one comes tomorrow", wirdEdit: 'Change', wirdPer: 'Ayahs per day?', wirdFrom: 'Start from ayah', wirdNext: 'Next: {s} {a}', wirdLast: 'You finished the chosen surahs 🎉',
      gateMsg: 'The new portion opens once you recite this one right (90% or more) and answer its tajweed questions, just like a teacher', gateFail: 'You need 90% or more for the portion to count. Listen to the reciter and try again', gateSet: 'Strict teacher', gateSetSub: 'No new portion before a right recitation and the tajweed questions of the portion', stTj: 'Tajweed questions on the portion', tjNext: 'Well done! The tajweed questions of the portion are left',
      st1: 'Memorize ayah by ayah', st2: 'Link the ayahs', st3: 'Recite the whole portion', st4: 'Review older ones', linkNow: 'Now link the ayahs together, then recite the whole portion',
      ckPrev: 'Previous', ckNext: 'Next', ckBack: 'Back to memorizing', ckRange: 'Reciting', star: 'You earned a star ⭐', badge: 'Congratulations! You memorized Surah {s} 🏅', finish: 'Done! Added to your review',
      checkTitle: 'Check my recitation', checkPick: 'Choose what to recite', checkGo: 'Start reciting',
      kid: 'Kid mode', kidSub: 'Big text, calm colors, fewer buttons', colors: 'Tajweed colors in the Mushaf', showTafsir: 'Tafsir button',
      showSharh: 'Explanation button', showMeanings: 'Word meanings button', lang: 'Language', reciter: 'Reciter', goalSet: 'Daily portion (ayahs)',
      remind: 'Daily reminder', remindAt: 'Time', addCal: 'Add the reminder to your phone calendar', notif: 'Turn on alerts while the app is open', notifOn: 'Alerts on ✓',
      remindNote: 'The calendar reminds you every day even when the app is closed. App alerts only work while it is open.', offline: 'Offline use',
      dlAll: 'Download the whole Mushaf and tafsir (about 20 MB)', dlProg: 'Downloading {i} of {n}…', dlDone: 'Done. The Mushaf and tafsir work offline.',
      remindTitle: 'Rafiq al-Hifz portion', remindBody: "Let's memorize {g} ayahs today 🌟",
      pTitle: 'Parent page', pMem: 'ayahs memorized', pSurahs: 'full surahs', pStreak: 'day streak', pDays: 'Last 14 days',
      pProgress: 'Progress in each surah', pSlips: 'Words they stumbled on', pLapses: 'Passages forgotten in review', pChecks: 'Recent recitations',
      pNone: 'No data yet. It shows up here once they start memorizing and reciting.', times2: 'times', score: 'Score', recs: 'My recordings',
      sources: 'Sources',
      howT: 'How will you memorize?', howRec: 'Reciter', howTimed: '✨ each word lights up as he reads', howNoTimed: 'With this reciter the whole ayah lights up, not word by word. For word by word choose a reciter marked ✨.', mEcho: 'Repeat after the reciter', mEchoS: 'The reciter reads the ayah with each word lit, then pauses for you to repeat it', mWord: 'Word by word', mWordS: 'The reciter says each word alone and you repeat it', mSelf: 'By myself', mSelfS: 'No sound. If you do not know a word, tap it to hear it alone', howGo: "Let's start", howBtn: 'How to memorize', tapAny: '👆 Tap any word to hear it alone', howStart: '▶ Start',
      enNotes: 'English: translation and notes (Rowwad Translation Center, QuranEnc.com v1.0.22)', mukhtasar: 'Al-Mukhtasar (Arabic)', mukhtasarSrc: 'Al-Mukhtasar fi Tafsir al-Quran: Markaz Tafsir, via QuranEnc.com', hl: 'Highlight', hlWord: 'Word by word', hlAyah: 'Whole ayah', hlOff: 'No highlight', echo: 'Repeat after the reciter', echoS: 'Echo', echoNow: '🔁 Your turn', echoU: 'Where the reciter pauses', echoWaqf: 'At the pause marks (ۖ ۗ ۚ ۘ)', echoAyah: 'End of the ayah', echoFb: 'This reciter has no word timing, so the parts at the pause marks are read by al-Husary (murattal).', rules: 'Rules in this ayah', rulesNone: 'No colored rules in this ayah.', fromMatn: 'From the poem', rulesNote: 'Verses quoted from the poems as they are. Explanations will be added after a sheikh reviews them.', ruleVerses: 'Verses of this rule', syncNote: 'Words light up with the reciter (real timing)', welcome: 'Welcome to Rafiq al-Hifz', welcomeSub: 'Free Quran memorization: read, memorize, and get your recitation checked. Choose your language:', go: 'Start', trNote: 'The meaning in your language is a translation, not the Quran itself.', uiNote: 'Buttons are translated. Tajweed lessons are in Arabic and English.'
    }
  };
  const PK = (C.PACK && C.PACK.ui) || {};
  const xs = k => PK[k] ?? (X[P.lang] || X.ar)[k];
  const x = (k, o = {}) => String(xs(k) ?? k).replace(/\{(\w+)\}/g, (_, y) => o[y]);
  const num = C.num, Q = () => C.Q, sname = C.sname;
  const pad = n => String(n).padStart(3, '0');
  const today = C.dayStr;

  // ---------- data ----------
  let META = null; const PAGES = {}, TAFSIR = {};
  const getJSON = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const meta = () => META ? Promise.resolve(META) : getJSON('data/meta.json').then(d => (META = d));
  const page = p => PAGES[p] ||= getJSON(`data/pages/${pad(p)}.json`).catch(e => { delete PAGES[p]; throw e; });
  // a missing data/ folder answers 404: say so kindly instead of blaming the internet
  const errMsg = (e, k = 'noData') => `<div class="empty"><p>${x(e && e.message === '404' ? k : 'netErr')}</p>${e && e.message === '404' && k === 'noData' ? `<p><a class="btn pri" href="#mem">🧠 ${x('mem')}</a> <a class="btn" href="#check">🎙️ ${x('check')}</a></p>` : ''}</div>`;
  const tafsir = s => TAFSIR[s] ||= getJSON(`data/tafsir/${pad(s)}.json`).catch(e => { delete TAFSIR[s]; throw e; });
  // page that holds ayah s:a
  async function pageOf(s, a) {
    const m = await meta(); const key = s * 1000 + a;
    let lo = 1, hi = 604;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (m.pf[mid] <= key) lo = mid; else hi = mid - 1; }
    return lo;
  }
  async function ayahWordsPaged(s, a) {
    let p = await pageOf(s, a); const out = [];
    for (let k = 0; k < 2 && p <= 604; k++, p++) {
      const d = await page(p); const ws = d.w.filter(w => w[1] === s && w[2] === a);
      out.push(...ws); if (ws.some(w => w[3] === 0)) break;
    }
    return out.filter(w => w[3] > 0);
  }
  // without data/pages, split the ayah from quran.json (no tajweed colors, no word meanings)
  const ayahWords = (s, a) => ayahWordsPaged(s, a).catch(e => { if (!e || e.message !== '404') throw e; return Q()[s - 1].v[a - 1][0].split(/\s+/).filter(Boolean).map((t, k) => [0, s, a, k + 1, C.esc(t), '', '']); });

  // ---------- word audio ----------
  const wa = new Audio();
  function playWord(s, a, w, el) {
    if (!(window.RAFIQ_CONFIG && window.RAFIQ_CONFIG.WORD_AUDIO)) { return window.RafiqSync ? window.RafiqSync.word(s, a, w, el).then(ok => { if (!ok) C.toast(x('wNoTiming')); return ok; }) : Promise.resolve(false); } // the reciter's own word, cut by real timing
    C.stopAudio();
    wa.src = `https://audio.qurancdn.com/wbw/${pad(s)}_${pad(a)}_${pad(w)}.mp3`;
    wa.play().catch(e => { if (e && e.name !== 'AbortError') C.toast(C.t('audioErr')); });
    if (el) { document.querySelectorAll('.wplay').forEach(e => e.classList.remove('wplay')); el.classList.add('wplay'); wa.onended = () => el.classList.remove('wplay'); }
  }
  const stopAll = () => { C.stopAudio(); wa.pause(); };
  const SY = window.RafiqSync, RU = window.RafiqRules;
  def('echo', 0); def('hl', 'word'); def('echoU', 'waqf');
  // highlight while playing: word by word (only reciters with real timing), the whole ayah, or none
  let SYNC = false; const syncNow = () => SY ? SY.synced().then(v => { SYNC = v; const o = $('#hlm [value=word]'); if (o) { o.disabled = o.hidden = !v; $('#hlm').value = hlMode(); } }) : 0;
  const hlMode = () => P.hl === 'word' && !SYNC ? 'ayah' : P.hl;
  const hlSel = () => `<select id="hlm" aria-label="${x('hl')}" title="${x('hl')}">${[['word', 'hlWord'], ['ayah', 'hlAyah'], ['off', 'hlOff']].map(([v, k]) => `<option value="${v}" ${hlMode() === v ? 'selected' : ''}>🖍 ${x(k)}</option>`).join('')}</select>`;
  const hlBind = () => { $('#hlm').onchange = e => { P.hl = e.target.value; save(); }; syncNow(); };
  // "repeat after the reciter": a pause after each ayah with a shrinking bar
  function echoBar(ms) {
    let e = $('#echo');
    if (!ms) { e && e.remove(); return; }
    if (!e) { e = document.createElement('div'); e.id = 'echo'; e.className = 'echo'; document.body.append(e); }
    e.innerHTML = `<b>${x('echoNow')}</b><i style="animation-duration:${ms}ms"></i>`;
  }
  const echoSel = () => `<select id="ech" aria-label="${x('echo')}" title="${x('echo')}"><option value="0">🔁 ${x('echoS')} ✕</option>${[1, 1.5, 2].map(v => `<option value="${v}" ${P.echo === v ? 'selected' : ''}>🔁 ${x('echoS')} ×${num(v)}</option>`).join('')}</select>`;
  // repeat after each ayah, or after each part of it at the pause marks (صلى قلى ج م), then the whole ayah
  const echoUSel = () => `<select id="echu" aria-label="${x('echoU')}" title="${x('echoU')}">${[['waqf', 'echoWaqf'], ['ayah', 'echoAyah']].map(([v, k]) => `<option value="${v}" ${(P.echoU || 'waqf') === v ? 'selected' : ''}>${x(k)}</option>`).join('')}</select>`;
  // the part the reciter is reading now is underlined
  const partOn = (box, sel, f) => { if (!box) return; box.querySelectorAll(sel).forEach(e => e.classList.toggle('pon', f(e))); };
  const waqf = () => P.echoU === 'ayah' ? null : (s, a) => ayahWords(s, a).then(ws => ws.map(w => w[4]));
  // the rules of one ayah, each with the poem verses that state it (from matn.js, quoted as they are)
  function rulesHTML(html, only) {
    const used = RU.used(html), lang = P.lang;
    const list = TJ.filter(r => used.has(r[0]) && (!only || r[0] === only));
    if (!list.length) return `<p class="note">${x('rulesNone')}</p>`;
    return list.map(r => `<section class="rl"><h4><b class="t-${r[0]}">●</b> ${lang === 'ar' ? r[1] : r[2]}</h4>${RU.sections(r[0]).map(o => `<p class="note">${x('fromMatn')}: ${o.name[lang === 'ar' ? 0 : 1]} · ${esc(o.sec.t)}</p>
      <div class="matnv" dir="rtl">${o.sec.l.map(l => `<p><i>${num(l[0])}</i><span>${esc(l[1])}</span><span>${esc(l[2])}</span></p>`).join('')}</div>`).join('')}</section>`).join('') + `<p class="note">${x('rulesNote')}</p>`;
  }
  function ruleSheet(cls) {
    const d = document.createElement('dialog'); d.className = 'sheet';
    d.innerHTML = `<div class="sh-head"><b>${x('ruleVerses')}</b><button type="button" class="x" aria-label="close">✕</button></div>${rulesHTML(`<span class="t-${cls}">.</span>`, cls)}`;
    document.body.append(d); const close = () => { d.close(); d.remove(); };
    d.querySelector('.x').onclick = close; d.addEventListener('click', e => { if (e.target === d) close(); }); d.showModal();
  }

  // ---------- small helpers ----------
  const starsCount = () => Object.keys(S.stars).length;
  const todayStars = () => Object.values(S.stars).filter(d => d === today()).length;
  const surahStars = s => { let n = 0; const v = Q()[s - 1].v.length; for (let a = 1; a <= v; a++) if (S.stars[`${s}:${a}`]) n++; return n; };
  function giveStar(s, a) {
    if (S.stars[`${s}:${a}`]) return false;
    S.stars[`${s}:${a}`] = today(); C.logToday(1);
    if (window.RafiqMJ && window.RafiqMJ.learned) window.RafiqMJ.learned(s, a); // a fully memorized page joins the revision
    if (surahStars(s) === Q()[s - 1].v.length && !S.badges[s]) { S.badges[s] = today(); save(); celebrate(x('badge', { s: sname(s) }), '🏅'); return true; }
    save(); return true;
  }
  function celebrate(msg, icon) {
    let d = document.createElement('dialog'); d.className = 'celebrate';
    d.innerHTML = `<div class="cb-icon">${icon}</div><p>${esc(msg)}</p><button class="pri" type="button">👍</button>`;
    document.body.append(d); d.querySelector('button').onclick = () => { d.close(); d.remove(); }; d.showModal();
  }
  function setTab(i) { document.querySelectorAll('nav.tabs a').forEach((a, k) => a.classList.toggle('on', k === i)); }
  // juz where each surah starts (index = surah), and the first ayah [surah, ayah] of each juz (Madani mushaf)
  const SJ = [0,1,1,3,4,6,7,8,9,10,11,11,12,13,13,14,14,15,15,16,16,17,17,18,18,18,19,19,20,20,21,21,21,21,22,22,22,23,23,23,24,24,25,25,25,25,25,26,26,26,26,26,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30];
  const JS = [null,[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
  const juzOf = s => SJ[s];
  const juzHead = (j, extra) => `<h3 class="jh" id="j${j}"><span>${x('juz')} ${num(j)}</span>${extra || ''}</h3>`;
  const contRow = j => { const [s, a] = JS[j]; return a > 1 ? `<small class="jcont">${x('juzCont', { s: sname(s), a: num(a) })}</small>` : ''; };
  const juzAmma = () => { const l = [1]; for (let s = 114; s >= 78; s--) l.push(s); return l; };
  function surahPicker(onPick, title) {
    const kids = juzAmma(), rest = []; for (let s = 2; s <= 77; s++) rest.push(s);
    view.innerHTML = `<h1>${esc(title)}</h1><input type="search" id="uq" placeholder="${x('search')}">
      <h2>${x('kidsFirst')}</h2><div class="sgrid" id="sg1"></div><h2>${x('allSurahs')}</h2><div id="sg2"></div>`;
    const card = s => { const st = surahStars(s), n = Q()[s - 1].v.length;
      return `<button class="scard ${S.badges[s] ? 'done' : ''}" data-s="${s}"><span class="sn">${num(s)}</span><b>${esc(sname(s))}</b><small>${num(n)} ${C.t('verses')}${st ? ` · ⭐ ${num(st)}` : ''}</small>${st ? `<i style="width:${100 * st / n}%"></i>` : ''}</button>`; };
    const draw = () => {
      const q = $('#uq').value.trim().toLowerCase(), norm = v => v.replace(/[ً-ٰٟۖ-ۭ]/g, '').replace(/[أإآٱ]/g, 'ا');
      const f = s => !q || String(s) === q || norm(Q()[s - 1].n).includes(norm(q)) || Q()[s - 1].t.toLowerCase().includes(q) || Q()[s - 1].e.toLowerCase().includes(q);
      $('#sg1').innerHTML = kids.filter(f).map(card).join(''); let h = '';
      for (let j = 1; j <= 29; j++) { const l = rest.filter(t => juzOf(t) === j && f(t)); if (l.length || !q) h += juzHead(j, q ? '' : contRow(j)) + `<div class="sgrid">${l.map(card).join('')}</div>`; }
      $('#sg2').innerHTML = h;
    };
    $('#uq').oninput = draw; draw();
    view.onclick = e => { const b = e.target.closest('[data-s]'); if (b) { view.onclick = null; onPick(+b.dataset.s); } };
  }
  function rangeDialog(s, a0, onOk) {
    const n = Q()[s - 1].v.length, opts = (sel, from) => { let o = ''; for (let k = from; k <= n; k++) o += `<option value="${k}" ${k === sel ? 'selected' : ''}>${num(k)}</option>`; return o; };
    const d = document.createElement('dialog');
    d.innerHTML = `<form><h3>${esc(sname(s))}</h3><div class="rg"><label>${x('from')} <select id="ra">${opts(a0, 1)}</select></label>
      <label>${x('to')} <select id="rb">${opts(Math.min(n, a0 + (P.kid ? 2 : 4)), 1)}</select></label></div>
      <div class="bar"><button class="pri" value="ok">${x('start')}</button><button type="button" id="rx">${C.t('cancel')}</button></div></form>`;
    document.body.append(d);
    d.querySelector('#ra').onchange = e => { const rb = d.querySelector('#rb'); if (+rb.value < +e.target.value) rb.value = e.target.value; };
    d.querySelector('form').onsubmit = e => { e.preventDefault(); let a = +d.querySelector('#ra').value, b = +d.querySelector('#rb').value; if (b < a) [a, b] = [b, a]; d.close(); d.remove(); onOk(a, b); };
    d.querySelector('#rx').onclick = () => { d.close(); d.remove(); };
    d.showModal();
  }

  // ---------- step-by-step daily portion (wird) ----------
  // S.wird = { s, at, n, dir, cur: { s, a, b, day, done, linked, checked } }: a few ayahs every day, in order,
  // through the surah and on to the next one (backwards through Juz Amma for children, forwards otherwise).
  // inside Klassi the teacher sets the work, so Rafiq only corrects; on its own Rafiq is a strict teacher unless the student turns it off
  const strict = () => !C.KM && P.gate !== false;
  const passed = c => !strict() || (c.checked && c.tj);
  const nextSurah = (s, dir) => { const t = s + dir; return t >= 1 && t <= 114 ? t : 0; };
  function wirdToday() {
    const w = S.wird; if (!w || !w.s) return null;
    // strict teacher (outside Klassi): the next portion comes only after this one was recited right and its tajweed questions answered
    if (w.cur && !(w.cur.done && passed(w.cur) && w.cur.day !== today())) return w.cur;
    let s = w.s, at = w.at;
    if (at > Q()[s - 1].v.length) { s = nextSurah(s, w.dir || 1); at = 1; if (!s) return null; w.s = s; w.at = 1; }
    w.cur = { s, a: at, b: Math.min(Q()[s - 1].v.length, at + w.n - 1), day: today(), done: false };
    save(); return w.cur;
  }
  const isWird = (s, a, b) => { const c = S.wird && S.wird.cur; return !!c && c.s === s && c.a === a && c.b === b; };
  function wirdMark(k) {
    const c = S.wird && S.wird.cur; if (!c) return;
    c[k] = true;
    if (k === 'done') { S.wird.at = c.b + 1; if (c.a === c.b) c.linked = true; }
    save();
  }
  function wirdCard() {
    const c = wirdToday();
    if (!c) return `<section class="wird"><div class="wh"><b>📅 ${x('wird')}</b></div><p class="note">${S.wird ? x('wirdLast') : x('wirdSub')}</p><button class="pri" id="wset">${x('wirdStart')}</button></section>`;
    const st = [true, c.linked, c.checked, c.tj], doneAll = c.done && c.linked && c.checked && passed(c);
    const nx = c.b < Q()[c.s - 1].v.length ? [c.s, c.b + 1] : nextSurah(c.s, S.wird.dir || 1) ? [nextSurah(c.s, S.wird.dir || 1), 1] : null;
    return `<section class="wird ${c.done ? 'ok' : ''}"><div class="wh"><b>📅 ${x('wirdToday')}</b><button class="lnk" id="wset">${x('wirdEdit')}</button></div>
      <div class="wname"><b>${esc(sname(c.s))}</b> <span>${x('range', { a: num(c.a), b: num(c.b) })}</span></div>
      <ol class="steps">${[x('st1'), x('st2'), x('st3'), ...(strict() ? [x('stTj')] : [])].map((t, k) => `<li class="${(k ? st[k] : c.done) ? 'ok' : ''}">${t}</li>`).join('')}</ol>
      ${strict() && c.day !== today() && !doneAll ? `<p class="note gate">🔒 ${x('gateMsg')}</p>` : ''}
      ${c.done ? `<p class="note">${x('wirdDone')}${nx ? ' · ' + x('wirdNext', { s: esc(sname(nx[0])), a: num(nx[1]) }) : ''}</p>` : ''}
      ${doneAll ? '' : c.done && c.checked && strict() && !c.tj ? `<a class="btn pri big2 wgo" href="#tjq-${c.s}-${c.a}-${c.b}">🧩 ${x('stTj')}</a>` : c.done && !c.checked ? `<a class="btn pri big2 wgo" href="#check-${c.s}-${c.a}-${c.b}">🎙️ ${x('st3')}</a>` : `<a class="btn ${c.done ? '' : 'pri'} big2 wgo" href="#mem-${c.s}-${c.a}-${c.b}">${c.done ? x('wirdCont') : x('wirdGo')}</a>`}</section>`;
  }
  function wirdBind(root) { const b = root.querySelector('#wset'); if (b) b.onclick = wirdSetup; }
  function wirdSetup() {
    surahPicker(s => {
      const n = Q()[s - 1].v.length; let a0 = 1; while (a0 < n && S.stars[`${s}:${a0}`]) a0++;
      const o = (from, to, sel) => { let h = ''; for (let k = from; k <= to; k++) h += `<option value="${k}" ${k === sel ? 'selected' : ''}>${num(k)}</option>`; return h; };
      const d = document.createElement('dialog');
      d.innerHTML = `<form><h3>📅 ${esc(sname(s))}</h3><div class="rg"><label>${x('wirdFrom')} <select id="wa">${o(1, n, a0)}</select></label>
        <label>${x('wirdPer')} <select id="wn">${[1, 2, 3, 4, 5, 7, 10].map(k => `<option value="${k}" ${k === (P.goal || 3) ? 'selected' : ''}>${num(k)}</option>`).join('')}</select></label></div>
        <div class="bar"><button class="pri" value="ok">${x('start')}</button><button type="button" id="rx">${C.t('cancel')}</button></div></form>`;
      document.body.append(d);
      d.querySelector('form').onsubmit = e => {
        e.preventDefault(); const at = +d.querySelector('#wa').value, k = +d.querySelector('#wn').value; d.close(); d.remove();
        S.wird = { s, at, n: k, dir: s >= 78 ? -1 : 1, cur: null }; P.goal = k; save();
        const c = wirdToday(); C.go(`mem-${c.s}-${c.a}-${c.b}`);
      };
      d.querySelector('#rx').onclick = () => { d.close(); d.remove(); };
      d.showModal();
    }, x('wird'));
  }

  // ---------- home ----------
  // ---------- language: chosen on the first visit, changed from the header button or settings ----------
  function langScreen(first) {
    setTab(-1);
    const LG = C.LG; if (!LG) { C.go('settings'); return; }
    view.innerHTML = `<section class="u-hero welcome"><img src="icon.svg" alt="" width="64" height="64"><h1>${x('welcome')}</h1><p>${x('welcomeSub')}</p></section>
      <div class="langs">${LG.list.map(l => `<button type="button" data-l="${l[0]}" lang="${l[0]}" dir="${l[2]}" class="${l[0] === LG.code ? 'on' : ''}">${l[1]}</button>`).join('')}</div>
      ${first ? `<p><button type="button" class="pri big1" id="lgo">${x('go')} ›</button></p>` : ''}
      <p class="note">${x('uiNote')}</p>`;
    view.querySelectorAll('.langs button').forEach(b => b.onclick = () => {
      if (b.dataset.l === LG.code) { P.ui = LG.code; save(); C.go('home'); if (first) home(); return; }
      P.ui = b.dataset.l; P.lang = P.ui === 'ar' ? 'ar' : 'en'; P.en = P.ui !== 'ar'; save();
      location.replace(location.pathname + location.search.replace(/([?&])lang=[^&]*&?/, '$1').replace(/[?&]$/, '') + '#home'); location.reload();
    });
    const g = $('#lgo'); if (g) g.onclick = () => { P.ui = LG.code; save(); home(); };
  }

  function home() {
    // first visit only (and never for a student who came from a Klassi link: Klassi already set the language)
    let linked = false; try { linked = !!localStorage.getItem('rafiq-klassi'); } catch (e) {}
    if (C.LG && !C.LG.chosen && !P.welcomed && !linked) { P.welcomed = 1; save(); langScreen(true); return; }
    setTab(0);
    const due = C.dueUnits(), dToday = todayStars(), g = P.goal;
    const last = S.pg || 1;
    view.innerHTML = `<div id="klassiHome"></div>
      <section class="u-hero"><div class="u-hi">${x('hello')} 👋</div>
        <div class="u-stats"><span>⭐ <b>${num(starsCount())}</b> ${x('stars')}</span><span>🔥 <b>${num(C.streak())}</b> ${x('streak')}</span><span>🏅 <b>${num(Object.keys(S.badges).length)}</b></span></div>
        <div class="u-goal"><span>${x('goal')}: ${dToday >= g ? x('goalDone') : x('goalTxt', { d: num(dToday), g: num(g) })}</span><div class="prog"><i style="width:${Math.min(100, 100 * dToday / g)}%"></i></div></div>
      </section>
      ${window.RafiqDay ? window.RafiqDay.card() : wirdCard() + (window.RafiqMJ ? window.RafiqMJ.card() : '')}
      ${window.RafiqKH ? window.RafiqKH.card() || window.RafiqKH.setup() : ''}
      <div class="u-acts">
      <a class="big main" href="#page-${last}"><span>📖</span><div>${x('read')}<small>${x('readSub')}</small></div></a>
      <a class="big" href="#mem"><span>🧠</span><div>${x('mem')}<small>${x('memSub')}</small></div></a>
      <a class="big" href="#check"><span>🎙️</span><div>${x('check')}<small>${x('checkSub')}</small></div></a></div>
      ${S.memLast ? `<a class="u-cont" href="#mem-${S.memLast.join('-')}">${x('cont')}<b>${esc(sname(S.memLast[0]))} ${num(S.memLast[1])}–${num(S.memLast[2])}</b></a>` : ''}
      ${due.length ? `<a class="u-cont" href="#rev">${x('due')}<b>${x('dueN', { n: num(due.length) })}</b></a>` : ''}
      <div class="u-row"><a class="u-mini" href="#journey">🗺️ ${x('journey')}</a><a class="u-mini" href="#parent">👨‍👩‍👧 ${x('parent')}</a>${window.RafiqQuiz ? window.RafiqQuiz.mini() : ''}${window.RafiqMT ? window.RafiqMT.mini() : ''}${window.RafiqKH ? window.RafiqKH.mini() : ''}</div>`;
    wirdBind(view);
    if (window.RafiqKlassi) window.RafiqKlassi.home($('#klassiHome'));
  }

  // ---------- mushaf ----------
  const TJ = [['madda_necessary', 'مد لازم ٦ حركات', 'Necessary madd (6)'], ['madda_obligatory_mottasel', 'مد واجب متصل ٤–٥', 'Connected madd (4–5)'],
    ['madda_obligatory_monfasel', 'مد جائز منفصل ٢–٥', 'Separated madd (2–5)'], ['madda_permissible', 'مد عارض ٢–٦', 'Madd before a stop (2–6)'], ['madda_normal', 'مد طبيعي ٢', 'Natural madd (2)'],
    ['ghunnah', 'غنة', 'Ghunnah'], ['ikhafa', 'إخفاء', 'Ikhfa'], ['iqlab', 'إقلاب', 'Iqlab'], ['idgham_ghunnah', 'إدغام بغنة', 'Idgham with ghunnah'],
    ['idgham_wo_ghunnah', 'إدغام بغير غنة', 'Idgham without ghunnah'], ['qalaqah', 'قلقلة', 'Qalqalah'], ['ham_wasl', 'لا يُنطق (همزة وصل، لام شمسية)', 'Not pronounced']];

  function mushafIndex() {
    setTab(1);
    meta().then(m => {
      view.innerHTML = `<h1>${x('read')}</h1>
        <div class="bar"><a class="btn pri" href="#page-${S.pg || 1}">${x('cont')}: ${x('page')} ${num(S.pg || 1)}</a>
          <label>${x('goPage')} <input type="number" id="gp" min="1" max="604" inputmode="numeric" style="width:90px"></label></div>
        <h2>${x('jumpJuz')}</h2><div class="jgrid">${Array.from({ length: 30 }, (_, i) => `<button type="button" class="btn" data-j="${i + 1}">${num(i + 1)}</button>`).join('')}</div>
        <h2>${x('surahs')}</h2><input type="search" id="uq" placeholder="${x('search')}"><div class="slist" id="sl"></div>`;
      $('#gp').onchange = e => { const p = +e.target.value; if (p >= 1 && p <= 604) C.go('page-' + p); };
      const draw = () => {
        const q = $('#uq').value.trim().toLowerCase(), norm = v => v.replace(/[ً-ٰٟۖ-ۭ]/g, '').replace(/[أإآٱ]/g, 'ا');
        const ok = s => !q || String(s) === q || norm(Q()[s - 1].n).includes(norm(q)) || Q()[s - 1].t.toLowerCase().includes(q);
        const row = s => `<a class="srow" href="#page-${m.sp[s]}"><span class="sn">${num(s)}</span><b>${esc(Q()[s - 1].n)}</b><small>${esc(Q()[s - 1].t)} · ${num(Q()[s - 1].v.length)} ${C.t('verses')}</small><span class="pg">${num(m.sp[s])}</span></a>`;
        let h = '';
        for (let j = 1; j <= 30; j++) {
          const l = Q().map((_, i) => i + 1).filter(s => juzOf(s) === j && ok(s)), key = JS[j][0] * 1000 + JS[j][1];
          let jp = 1; for (let p = 1; p <= 604; p++) if (m.pf[p] <= key) jp = p;
          if (q && !l.length) continue;
          h += juzHead(j, `<a class="jpg" href="#page-${jp}">${x('page')} ${num(jp)}</a>`) + (q ? '' : contRow(j)) + l.map(row).join('');
        }
        $('#sl').innerHTML = h;
      };
      view.querySelector('.jgrid').onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; $('#uq').value = ''; draw(); const t = document.getElementById('j' + b.dataset.j); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      $('#uq').oninput = draw; draw();
    }).catch(e => { view.innerHTML = errMsg(e); });
  }

  const BASMALA = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';
  // Lines with no words are surah headers and the basmala (Madani 15-line layout):
  // two free lines before ayah 1 = header + basmala; one free line before ayah 1 = basmala (header was on the previous page),
  // or the header alone for at-Tawbah; one free line at the end of a page = header of the next surah.
  function pageLines(d) {
    // open-source pages have no line layout (line 0): the words flow, with a surah header and basmala where a surah starts
    if (d.w.every(w => !w[0])) {
      const out = []; let cur = null;
      d.w.forEach(w => {
        if (w[2] === 1 && w[3] === 1) { out.push({ head: w[1] }); if (w[1] !== 1 && w[1] !== 9) out.push({ bas: true }); cur = null; }
        if (!cur) { cur = { flow: true, words: [] }; out.push(cur); }
        cur.words.push(w);
      });
      return out;
    }
    const by = {}; d.w.forEach(w => (by[w[0]] ||= []).push(w));
    const present = Object.keys(by).map(Number).sort((a, b) => a - b);
    const maxL = d.p <= 2 ? present[present.length - 1] : 15;
    const lines = [];
    for (let L = 1; L <= maxL; L++) {
      if (by[L]) { lines.push({ L, words: by[L] }); continue; }
      let k = L; while (k <= maxL && !by[k]) k++;
      const nextW = by[k] && by[k][0], gap = k - L;
      if (!nextW) { const s = d.w[d.w.length - 1][1] + 1; if (s <= 114) lines.push({ head: s }); for (let j = 1; j < gap; j++) lines.push(s !== 9 && s <= 114 && j === 1 ? { bas: true } : { blank: true }); }
      else if (gap >= 2) { lines.push({ head: nextW[1] }); lines.push(nextW[1] === 9 ? { blank: true } : { bas: true }); for (let j = 2; j < gap; j++) lines.push({ blank: true }); }
      else lines.push(nextW[1] === 9 || nextW[1] === 1 ? { head: nextW[1] } : { bas: true });
      L = k - 1;
    }
    return lines;
  }
  // ---------- mushaf reader: read or listen ----------
  // three ways to read: a page at a time turned sideways (like a printed mushaf), pages one under the other,
  // or big ayahs one under the other across the phone's width. Text size by pinching or A−/A+, three page colors,
  // a reciter bar that keeps reading page after page and turns the pages by itself.
  def('mview', 'page'); def('mz', 1); def('mtheme', 'cream'); def('mcont', true); def('mrep', { m: 'off', n: 3 });
  const AD = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); // the ayah mark always takes Arabic digits
  const clampP = p => Math.max(1, Math.min(604, p | 0 || 1));
  const ZMIN = .7, ZMAX = 2.6, clampZ = z => Math.round(Math.max(ZMIN, Math.min(ZMAX, z)) * 100) / 100;
  const RD = { p: 1, gen: 0, playing: false, touched: 0, io: null, lo: 1, hi: 1, busy: false, cur: null };
  const IC = {
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    aa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19 8.5 5h1L15 19M5.2 14h7.6"/><path d="M16 19l2.8-7h.6L22 19M17 16.6h4.2"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="6" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="13.4" y="6" width="3.6" height="12" rx="1" fill="currentColor"/></svg>',
    page: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/><path d="M2 12l1.5-1.5M2 12l1.5 1.5M22 12l-1.5-1.5M22 12l-1.5 1.5"/></svg>',
    scroll: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="9" rx="1.5"/><rect x="5" y="13" width="14" height="9" rx="1.5"/><path d="M8 6h8M8 17h8"/></svg>',
    ayat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h12"/><circle cx="19" cy="18" r="2"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
    rep: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>'
  };

  const wordHTML = w => w[3] ? `<span class="mw" data-k="${w[1]}:${w[2]}:${w[3]}">${w[4]}</span>` : `<span class="ae" data-a="${w[1]}:${w[2]}">۝${AD(w[2])}</span>`;
  const surahHead = s => `<div class="rd-sh"><span>سورة ${esc(Q()[s - 1].n)}</span></div>`;
  function pageBody(d) {
    return pageLines(d).map(l => {
      if (l.head) return surahHead(l.head);
      if (l.bas) return `<div class="mbas">${BASMALA}</div>`;
      if (l.blank) return '';
      if (l.flow && P.mview === 'ayat') { // one block per ayah
        const out = []; let cur = [];
        l.words.forEach(w => { cur.push(w); if (!w[3]) { out.push(`<p class="rd-ay" data-ay="${w[1]}:${w[2]}">${cur.map(wordHTML).join(' ')}</p>`); cur = []; } });
        if (cur.length) out.push(`<p class="rd-ay">${cur.map(wordHTML).join(' ')}</p>`);
        return out.join('');
      }
      return `<div class="${l.flow ? 'mflow' : 'ml'}">${l.words.map(wordHTML).join(l.flow ? ' ' : '')}</div>`;
    }).join('');
  }
  function pageSection(p, d, m) {
    return `<section class="rd-pg ${p <= 2 ? 'opening' : ''}" data-p="${p}">
      <div class="rd-ph"><span>${esc(sname(m.ps[p] || d.w[0][1]))}</span><span>${x('juz')} ${m.pj[p]}</span></div>
      <div class="rd-txt">${pageBody(d)}</div>
      <div class="rd-pn"><span>${p}</span></div></section>`;
  }

  async function mushafPage(p0) {
    setTab(1);
    const p = clampP(p0); S.pg = p; save();
    let m; try { m = await meta(); await page(p); } catch (e) { view.innerHTML = errMsg(e); return; }
    document.body.classList.add('reading'); document.body.dataset.rt = P.mtheme;
    RD.p = p; RD.gen++; RD.playing = false;
    view.innerHTML = `<div class="rd v-${P.mview}" id="rd" style="--z:${P.mz}">
      <div class="rd-top"><a class="rd-b" href="#mushaf" aria-label="${x('surahs')}">${IC.menu}</a>
        <a class="rd-title" href="#mushaf"><b id="rdS"></b><small id="rdJ"></small></a>
        <button type="button" class="rd-b" id="rdSet" aria-label="${x('rdSet')}">${IC.aa}</button></div>
      <button type="button" class="rd-side rd-next" id="rdNx" aria-label="${x('nextP')}">${IC.next}</button>
      <button type="button" class="rd-side rd-prev" id="rdPv" aria-label="${x('prevP')}">${IC.prev}</button>
      <div id="rdp" class="rd-pages ${P.colors ? '' : 'nocolor'}"></div>
      <div id="tip" class="wtip" hidden></div>
      <div class="rd-bot">
        <div class="rd-player"><button type="button" class="rd-play" id="pp" aria-label="${x('playPage')}">${IC.play}</button>
          <button type="button" class="rd-rec" id="rdRec"><b id="rdRecN"></b><small id="rdNow">${x('rdTapRec')}</small></button>
          <button type="button" class="rd-rep" id="rdRep" aria-label="${x('repT')}">${IC.rep}<i id="rdRepN"></i></button></div>
        <div class="rd-nav"><a class="rd-b" href="#search" aria-label="${x('srch')}">${IC.search}</a>
          <div class="rd-sl"><input type="range" id="rdR" min="1" max="604" step="1" dir="rtl" value="${p}" aria-label="${x('page')}"><output id="rdO"></output><span id="rdTipS" class="rd-sltip" hidden></span></div>
          <span class="rd-bm" id="rdBm"></span></div>
      </div></div>`;
    const rd = $('#rd'), rdp = $('#rdp');
    const recName = () => { const r = C.RECITERS.find(r => r[0] === P.reciter) || C.RECITERS[0]; return P.lang === 'ar' ? r[1] : r[2]; };
    $('#rdRecN').textContent = recName();
    syncNow();

    // ----- which page is showing: title, slider, bookmark, address -----
    const sliderPos = v => { const o = $('#rdO'), pct = (v - 1) / 603; o.textContent = v; o.style.insetInlineStart = `calc(${pct} * (100% - 84px))`; };
    function setPage(q) {
      RD.p = q; S.pg = q; save();
      $('#rdS').textContent = sname(m.ps[q]); $('#rdJ').textContent = `${x('juz')} ${m.pj[q]} · ${x('page')} ${q}`;
      $('#rdR').value = q; sliderPos(q);
      $('#rdBm').innerHTML = window.RafiqKH ? window.RafiqKH.pageBtn(q) : '';
      if (location.hash !== '#page-' + q) history.replaceState(null, '', '#page-' + q);
      if (q < 604) page(q + 1).catch(() => {});
    }

    // ----- page at a time, turned sideways -----
    async function showSingle(q, dir) {
      q = clampP(q); const d = await page(q);
      const old = rdp.firstElementChild, anim = dir && old && !matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (anim) { old.style.transition = 'transform .2s ease-in, opacity .2s'; old.style.transform = `translateX(${dir > 0 ? 110 : -110}%)`; old.style.opacity = '0'; await new Promise(r => setTimeout(r, 190)); }
      rdp.innerHTML = pageSection(q, d, m); scrollTo(0, 0);
      const sec = rdp.firstElementChild;
      if (anim) { sec.style.transform = `translateX(${dir > 0 ? -40 : 40}%)`; sec.style.opacity = '0'; sec.offsetWidth; sec.style.transition = 'transform .24s ease-out, opacity .24s'; sec.style.transform = ''; sec.style.opacity = ''; }
      setPage(q);
    }
    // ----- pages one under the other (and big ayahs): more pages load as you scroll, both ways -----
    async function buildScroll(q) {
      RD.io && RD.io.disconnect();
      rdp.innerHTML = '<div class="rd-sent" id="rdTopS"></div><div class="rd-sent" id="rdEndS"></div>';
      RD.lo = RD.hi = q;
      $('#rdEndS').insertAdjacentHTML('beforebegin', pageSection(q, await page(q), m));
      const sec = rdp.querySelector(`[data-p="${q}"]`);
      scrollTo(0, q === 1 ? 0 : sec.getBoundingClientRect().top + scrollY - 70);
      setPage(q);
      RD.io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; if (e.target.id === 'rdEndS') more(1); else if (scrollY > 0 || RD.lo > 1) more(-1); }), { rootMargin: '1400px 0px' });
      setTimeout(() => { if (RD.io) { RD.io.observe($('#rdEndS')); RD.io.observe($('#rdTopS')); } }, 400);
    }
    async function more(dir) {
      if (RD.busy || !document.body.contains(rdp)) return;
      const q = dir > 0 ? RD.hi + 1 : RD.lo - 1; if (q < 1 || q > 604) return;
      RD.busy = true;
      try {
        const html = pageSection(q, await page(q), m);
        if (dir > 0) { $('#rdEndS').insertAdjacentHTML('beforebegin', html); RD.hi = q; }
        else { const h0 = document.documentElement.scrollHeight, y0 = scrollY; $('#rdTopS').insertAdjacentHTML('afterend', html); RD.lo = q; scrollTo(0, y0 + document.documentElement.scrollHeight - h0); } // keep the reader's place (Safari has no scroll anchoring)
      } catch (e) {}
      RD.busy = false;
      // keep filling while the sentinel is still in view
      const s = $(dir > 0 ? '#rdEndS' : '#rdTopS'); if (s) { const r = s.getBoundingClientRect(); if (r.top < innerHeight + 1400 && r.bottom > -1400) more(dir); }
    }
    async function ensure(q) { if (P.mview === 'page') return; while (RD.hi < q && RD.hi < 604) { const before = RD.hi; await more(1); if (RD.hi === before) break; } }
    RD.onScroll = () => {
      if (P.mview === 'page') return;
      const line = innerHeight * .35;
      for (const s of rdp.querySelectorAll('.rd-pg')) { const r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) { const q = +s.dataset.p; if (q !== RD.p) setPage(q); break; } }
    };
    const goPage = (q, dir = 0) => { q = clampP(q); if (q === RD.p && P.mview === 'page') return; if (RD.playing) stopPlay(); P.mview === 'page' ? showSingle(q, dir) : buildScroll(q); };
    RD.go = goPage;

    // ----- listen: page after page, the page turns by itself -----
    const setIcon = () => { const b = $('#pp'); if (!b) return; b.innerHTML = RD.playing ? IC.stop : IC.play; b.classList.toggle('on', RD.playing); rd.classList.toggle('playing', RD.playing); };
    const visible = el => { const r = el.getBoundingClientRect(); return r.top > 80 && r.bottom < innerHeight - 170; };
    const follow = el => { if (el && !visible(el) && Date.now() - RD.touched > 3500) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
    const mark = cur => {
      RD.cur = cur || RD.cur;
      rdp.querySelectorAll('.cur').forEach(e => e.classList.remove('cur'));
      if (!cur) return;
      $('#rdNow').textContent = `${sname(cur[0])} · ${x('ayah')} ${num(cur[1])}`;
      const ws = rdp.querySelectorAll(`[data-k^="${cur[0]}:${cur[1]}:"]`);
      if (!ws.length && P.mview === 'page') pageOf(cur[0], cur[1]).then(q => { if (RD.playing && q !== RD.p) showSingle(q, q > RD.p ? 1 : -1).then(() => mark(cur)); });
      if (hlMode() === 'ayah') ws.forEach(e => e.classList.add('cur'));
      follow(ws[0]);
    };
    const lightW = (s, a, j) => { rdp.querySelectorAll('.won').forEach(e => e.classList.remove('won')); if (j >= 0 && hlMode() === 'word') { const e = rdp.querySelector(`[data-k="${s}:${a}:${j + 1}"]`); if (e) { e.classList.add('won'); follow(e); } } };
    // repeat (P.mrep): off, each ayah n times, the page n times, or ayahs a–b of a surah n times; n = 0 is without end
    const repLabel = () => { const r = P.mrep; $('#rdRepN').textContent = r.m === 'off' ? '' : r.n ? '×' + r.n : '∞'; $('#rdRep').classList.toggle('on', r.m !== 'off'); };
    repLabel();
    async function playFrom(q, from) {
      const g = ++RD.gen; RD.playing = true; setIcon();
      const rp = P.mrep, N = rp.m === 'off' ? 1 : rp.n || Infinity;
      const live = () => RD.playing && g === RD.gen;
      const play = list => SY ? SY.play(list, { onAyah: mark, onWord: lightW, echo: P.echo, waqf: waqf(), onPart: (y, z, w0, w1) => partOn(rdp, '.mw', e => { const k = (e.dataset.k || '').split(':'); return +k[0] === y && +k[1] === z && +k[2] >= w0 && +k[2] <= w1; }), onEcho: echoBar }) : new Promise(r => C.playList(list, c => { mark(c); if (!c) r(false); }));
      if (rp.m === 'range') {
        const list = C.repeated(rp.s, rp.a, rp.b, 1);
        for (let k = 0; k < N && live(); k++) if (!(await play(list))) break;
      } else while (live()) {
        const d = await page(q);
        if (g !== RD.gen) return;
        if (P.mview === 'page' && RD.p !== q) await showSingle(q, q > RD.p ? 1 : -1); else await ensure(q);
        let list = d.w.filter(w => !w[3]).map(w => [w[1], w[2]]);
        if (from) { const i = list.findIndex(z => z[0] === from[0] && z[1] === from[1]); if (i > 0) list = list.slice(i); from = null; }
        let done = true;
        if (rp.m === 'ayah') {
          for (const z of list) { for (let k = 0; k < N && live(); k++) if (!(done = await play([z]))) break; if (!done || !live()) break; }
        } else if (rp.m === 'page') {
          for (let k = 0; k < N && live(); k++) { if (!(done = await play(list))) break; list = d.w.filter(w => !w[3]).map(w => [w[1], w[2]]); }
        } else done = await play(list);
        if (!done || g !== RD.gen || !P.mcont || q >= 604 || N === Infinity) break;
        q++;
      }
      if (g === RD.gen) { RD.playing = false; setIcon(); $('#rdNow').textContent = x('rdTapRec'); }
    }
    function stopPlay() { RD.gen++; RD.playing = false; C.stopAudio(); setIcon(); mark(null); lightW(0, 0, -1); $('#rdNow').textContent = x('rdTapRec'); }
    $('#pp').onclick = () => { if (RD.playing) { stopPlay(); return; } playFrom(RD.p); };
    $('#rdRep').onclick = () => repeatSheet(RD.cur || (() => { const w = rdp.querySelector(`[data-p="${RD.p}"] .mw`); return w ? w.dataset.k.split(':').map(Number) : [m.ps[RD.p], 1]; })(), go => { repLabel(); if (go || RD.playing) { const c = RD.cur; if (RD.playing) stopPlay(); playFrom(RD.p, go ? null : c); } });
    $('#rdRec').onclick = () => reciterSheet(() => { $('#rdRecN').textContent = recName(); syncNow(); if (RD.playing) { const c = RD.cur; stopPlay(); playFrom(RD.p, c); } });
    $('#rdSet').onclick = () => readerSettings(changed => {
      rd.style.setProperty('--z', P.mz); document.body.dataset.rt = P.mtheme; rdp.classList.toggle('nocolor', !P.colors);
      if (changed === 'view') { rd.className = `rd v-${P.mview}`; stopPlay(); P.mview === 'page' ? showSingle(RD.p, 0) : buildScroll(RD.p); }
    });

    // ----- slider -----
    const rr = $('#rdR'), tipS = $('#rdTipS');
    rr.oninput = () => { const v = +rr.value; sliderPos(v); tipS.hidden = false; tipS.textContent = `${sname(m.ps[v])} · ${x('juz')} ${m.pj[v]}`; };
    rr.onchange = () => { tipS.hidden = true; goPage(+rr.value); };
    $('#rdNx').onclick = () => goPage(RD.p + 1, 1); $('#rdPv').onclick = () => goPage(RD.p - 1, -1);

    // ----- taps: a word plays alone, the ayah number opens the ayah, anywhere else shows or hides the bars -----
    rdp.onclick = e => {
      const w = e.target.closest('.mw'), ae = e.target.closest('.ae'), tip = $('#tip');
      if (!w && !ae) { if (!tip.hidden) { tip.hidden = true; return; } rd.classList.toggle('rd-min'); return; }
      if (w) {
        const [s, a, k] = w.dataset.k.split(':').map(Number);
        if (RD.playing) stopPlay();
        playWord(s, a, k, w);
        const tc = P.colors && e.target.closest('[class^="t-"]'), cls = tc && tc.className.slice(2), r = cls && TJ.find(z => z[0] === cls);
        const tipH = r ? `<button type="button" class="tiprule" data-r="${cls}"><b class="t-${cls}">●</b> ${P.lang === 'ar' ? r[1] : r[2]}${RU && RU.sections(cls).length ? ' · 📜 ' + x('ruleVerses') : ''}</button>` : '';
        tip.innerHTML = tipH; tip.hidden = !tipH;
        const tb = tip.querySelector('.tiprule'); if (tb && RU && RU.sections(cls).length) tb.onclick = () => ruleSheet(tb.dataset.r);
      }
      if (ae) { const [s, a] = ae.dataset.a.split(':').map(Number); ayahSheet(s, a); }
    };

    // ----- fingers: swipe sideways to turn the page (page mode), pinch to change the text size (every mode) -----
    let t0 = null, pinch = null, raf = 0;
    const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    rdp.addEventListener('touchstart', e => {
      RD.touched = Date.now();
      if (e.touches.length === 2) { pinch = { d0: dist(e.touches), z0: P.mz }; t0 = null; resetDrag(); return; }
      if (e.touches.length === 1 && !pinch) t0 = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now(), h: null };
    }, { passive: true });
    const resetDrag = () => { const s = rdp.firstElementChild; if (s && P.mview === 'page') { s.style.transition = 'transform .2s'; s.style.transform = ''; } };
    rdp.addEventListener('touchmove', e => {
      RD.touched = Date.now();
      if (pinch && e.touches.length === 2) {
        e.preventDefault();
        const z = clampZ(pinch.z0 * dist(e.touches) / pinch.d0);
        cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { P.mz = z; rd.style.setProperty('--z', z); });
        return;
      }
      if (!t0 || P.mview !== 'page') return;
      const dx = e.touches[0].clientX - t0.x, dy = e.touches[0].clientY - t0.y;
      if (t0.h === null && (Math.abs(dx) > 12 || Math.abs(dy) > 12)) t0.h = Math.abs(dx) > Math.abs(dy) * 1.2;
      if (t0.h) { const s = rdp.firstElementChild; if (s) { s.style.transition = 'none'; s.style.transform = `translateX(${dx}px)`; } }
    }, { passive: false });
    rdp.addEventListener('touchend', e => {
      if (pinch) { if (e.touches.length < 2) { pinch = null; save(); } return; }
      if (!t0) return;
      const dx = e.changedTouches[0].clientX - t0.x, fast = Math.abs(dx) / Math.max(1, Date.now() - t0.t) > .45, h = t0.h; t0 = null;
      if (!h) return;
      // in an Arabic mushaf the next page lies on the left: pulling the page to the right shows it
      const q = RD.p + (dx > 0 ? 1 : -1);
      if ((Math.abs(dx) > 70 || (fast && Math.abs(dx) > 30)) && q >= 1 && q <= 604) goPage(q, dx > 0 ? 1 : -1); else resetDrag();
    });

    P.mview === 'page' ? await showSingle(p, 0) : await buildScroll(p);
  }
  // one listener for the whole app: page keys, scroll position, and the reader's state when leaving it
  addEventListener('keydown', e => {
    if (!document.body.classList.contains('reading') || !RD.go || e.target.closest('input,select,textarea,dialog')) return;
    if (e.key === 'ArrowLeft') RD.go(RD.p + 1, 1); if (e.key === 'ArrowRight') RD.go(RD.p - 1, -1);
  });
  let scT = 0;
  addEventListener('scroll', () => { if (!document.body.classList.contains('reading') || !RD.onScroll) return; cancelAnimationFrame(scT); scT = requestAnimationFrame(RD.onScroll); }, { passive: true });
  addEventListener('wheel', () => { RD.touched = Date.now(); }, { passive: true });
  function leaveReader() { RD.gen++; RD.playing = false; RD.go = RD.onScroll = null; RD.io && RD.io.disconnect(); RD.io = null; document.body.classList.remove('reading'); delete document.body.dataset.rt; }

  // ----- the reciter list -----
  function reciterSheet(done) {
    const d = document.createElement('dialog'); d.className = 'sheet rd-sheet';
    d.innerHTML = `<div class="sh-head"><b>🎧 ${x('reciter')}</b><button type="button" class="x" aria-label="close">✕</button></div>
      <input type="search" id="rq" placeholder="${x('rdRecQ')}"><p class="note">✨ ${x('howTimed')}</p><div class="rd-recs" id="rl"></div>`;
    document.body.append(d);
    const close = () => { d.close(); d.remove(); };
    d.querySelector('.x').onclick = close; d.addEventListener('click', e => { if (e.target === d) close(); });
    const draw = () => {
      const q = d.querySelector('#rq').value.trim().toLowerCase();
      const list = [...C.RECITERS].sort((p, r) => (TIMED && TIMED.has(r[3]) ? 1 : 0) - (TIMED && TIMED.has(p[3]) ? 1 : 0)).filter(r => !q || r[1].includes(q) || r[2].toLowerCase().includes(q));
      d.querySelector('#rl').innerHTML = list.map(r => { const nm = P.lang === 'ar' ? r[1] : r[2], on = r[0] === P.reciter;
        return `<button type="button" data-r="${esc(r[0])}" class="${on ? 'on' : ''}"><span class="av">${esc([...nm.replace(/^(ال|Al-|Ash-|As-|Ar-)/, '')][0] || '•')}</span><b>${esc(nm)}</b>${TIMED && TIMED.has(r[3]) ? '<i>✨</i>' : ''}${on ? '<em>✓</em>' : ''}</button>`; }).join('');
    };
    d.querySelector('#rq').oninput = draw;
    d.querySelector('#rl').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; P.reciter = b.dataset.r; save(); close(); done(); };
    timedKeys().then(draw); draw(); d.showModal();
    const on = d.querySelector('.on'); on && on.scrollIntoView({ block: 'center' });
  }

  // ----- repeat: each ayah, the page, or a range of ayahs, a number of times or without end -----
  function repeatSheet(cur, done) {
    const d = document.createElement('dialog'); d.className = 'sheet rd-sheet';
    const r = { ...P.mrep }; if (!r.s) { r.s = cur[0]; r.a = cur[1]; r.b = Math.min(Q()[cur[0] - 1].v.length, cur[1] + 4); }
    const M = [['off', 'repOff'], ['ayah', 'repAyah'], ['page', 'repPage'], ['range', 'repRange']];
    const opts = (n, v) => Array.from({ length: n }, (_, i) => `<option value="${i + 1}" ${i + 1 === v ? 'selected' : ''}>${num(i + 1)}</option>`).join('');
    const draw = () => {
      const nv = Q()[r.s - 1].v.length; r.a = Math.min(r.a, nv); r.b = Math.max(r.a, Math.min(r.b, nv));
      d.innerHTML = `<div class="sh-head"><b>🔁 ${x('repT')}</b><button type="button" class="x" aria-label="close">✕</button></div>
        <div class="rd-repm">${M.map(z => `<button type="button" data-m="${z[0]}" class="${r.m === z[0] ? 'on' : ''}">${x(z[1])}</button>`).join('')}</div>
        ${r.m === 'off' ? '' : `<h4>${x('repN')}</h4><div class="rd-repn">${[2, 3, 5, 7, 10, 0].map(n => `<button type="button" data-n="${n}" class="${(r.n || 0) === n ? 'on' : ''}">${n ? '×' + num(n) : '∞'}</button>`).join('')}</div>`}
        ${r.m === 'range' ? `<h4>${x('repWhich')}</h4><div class="rd-repr"><select id="rs">${Q().map((q, i) => `<option value="${i + 1}" ${i + 1 === r.s ? 'selected' : ''}>${num(i + 1)}. ${esc(sname(i + 1))}</option>`).join('')}</select>
          <label>${x('from')} <select id="ra">${opts(nv, r.a)}</select></label><label>${x('to')} <select id="rb">${opts(nv, r.b)}</select></label></div>` : ''}
        <button type="button" class="pri rd-repgo" id="rgo">▶ ${x('repGo')}</button>`;
      d.querySelector('.x').onclick = () => { save1(); close(); done(false); };
      d.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { r.m = b.dataset.m; draw(); });
      d.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { r.n = +b.dataset.n; draw(); });
      const rs = d.querySelector('#rs'); if (rs) { rs.onchange = () => { r.s = +rs.value; r.a = 1; r.b = Q()[r.s - 1].v.length; draw(); }; d.querySelector('#ra').onchange = e => { r.a = +e.target.value; if (r.b < r.a) r.b = r.a; draw(); }; d.querySelector('#rb').onchange = e => { r.b = +e.target.value; if (r.a > r.b) r.a = r.b; draw(); }; }
      d.querySelector('#rgo').onclick = () => { save1(); close(); done(true); };
    };
    const save1 = () => { P.mrep = r; save(); };
    const close = () => { if (d.open) { d.close(); d.remove(); } };
    d.addEventListener('click', e => { if (e.target === d) { save1(); close(); done(false); } });
    d.addEventListener('cancel', () => { save1(); done(false); });
    document.body.append(d); draw(); d.showModal();
  }

  // ----- reading settings: layout, text size, page color, tajweed colors, listening -----
  function readerSettings(apply) {
    const d = document.createElement('dialog'); d.className = 'sheet rd-sheet';
    const V = [['page', IC.page, 'vPage', 'vPageS'], ['scroll', IC.scroll, 'vScroll', 'vScrollS'], ['ayat', IC.ayat, 'vAyat', 'vAyatS']];
    const T = [['cream', 'thCream'], ['white', 'thWhite'], ['night', 'thNight']];
    d.innerHTML = `<div class="sh-head"><b>${x('rdSet')}</b><button type="button" class="x" aria-label="close">✕</button></div>
      <h4>${x('rdView')}</h4><div class="rd-views">${V.map(v => `<button type="button" data-v="${v[0]}" class="${P.mview === v[0] ? 'on' : ''}">${v[1]}<b>${x(v[2])}</b><small>${x(v[3])}</small></button>`).join('')}</div>
      <h4>${x('rdSize')}</h4><div class="rd-zoom"><button type="button" data-z="-1" aria-label="A−">A<sub>−</sub></button><input type="range" id="rdZ" min="${ZMIN * 100}" max="${ZMAX * 100}" step="5" value="${Math.round(P.mz * 100)}" dir="rtl"><button type="button" data-z="1" aria-label="A+">A<sup>+</sup></button><output id="rdZo">${num(Math.round(P.mz * 100))}٪</output></div>
      <p class="note">🤏 ${x('rdPinch')}</p>
      <h4>${x('rdTheme')}</h4><div class="rd-themes">${T.map(t => `<button type="button" data-t="${t[0]}" class="th-${t[0]} ${P.mtheme === t[0] ? 'on' : ''}"><i></i>${x(t[1])}</button>`).join('')}</div>
      <div class="set">
        <label class="tgl"><span>🎨 ${x('colors')}</span><input type="checkbox" id="rdC" ${P.colors ? 'checked' : ''}></label>
        <label class="tgl"><span>🎧 ${x('rdCont')}<small>${x('rdContS')}</small></span><input type="checkbox" id="rdK" ${P.mcont ? 'checked' : ''}></label>
        <label class="tgl"><span>${x('hl')}</span>${hlSel()}</label>
        <label class="tgl"><span>${x('echo')}</span>${echoSel()}</label>
        <label class="tgl"><span>${x('echoU')}</span>${echoUSel()}</label>
      </div>
      <details class="legend"><summary>${x('legend')}</summary><div>${TJ.map(r => `<span><b class="t-${r[0]}">●</b> ${P.lang === 'ar' ? r[1] : r[2]}</span>`).join('')}</div></details>`;
    document.body.append(d);
    const close = () => { d.close(); d.remove(); };
    d.querySelector('.x').onclick = close; d.addEventListener('click', e => { if (e.target === d) close(); });
    const zo = d.querySelector('#rdZo'), zr = d.querySelector('#rdZ');
    const setZ = z => { P.mz = clampZ(z); zr.value = Math.round(P.mz * 100); zo.textContent = num(Math.round(P.mz * 100)) + '٪'; save(); apply(); };
    zr.oninput = () => setZ(zr.value / 100);
    d.querySelectorAll('[data-z]').forEach(b => b.onclick = () => setZ(P.mz + .1 * b.dataset.z));
    d.querySelector('.rd-views').onclick = e => { const b = e.target.closest('[data-v]'); if (!b || P.mview === b.dataset.v) return; P.mview = b.dataset.v; save(); d.querySelectorAll('[data-v]').forEach(z => z.classList.toggle('on', z === b)); apply('view'); };
    d.querySelector('.rd-themes').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; P.mtheme = b.dataset.t; save(); d.querySelectorAll('[data-t]').forEach(z => z.classList.toggle('on', z === b)); apply(); };
    d.querySelector('#rdC').onchange = e => { P.colors = e.target.checked; save(); apply(); };
    d.querySelector('#rdK').onchange = e => { P.mcont = e.target.checked; save(); };
    d.querySelector('#ech').onchange = e => { P.echo = +e.target.value; save(); }; d.querySelector('#echu').onchange = e => { P.echoU = e.target.value; save(); }; hlBind();
    d.showModal();
  }

  // ---------- search: real ayahs only, with al-Muyassar under each (nothing is written by the app) ----------
  function searchScreen(q0) {
    setTab(-1);
    view.innerHTML = `<h1>🔍 ${x('srch')}</h1><input type="search" id="sq" placeholder="${x('srchPh')}" dir="rtl" value="${esc(q0 || S.lastSearch || '')}">
      <p class="note">${x('srchHint')}</p><div id="sres"></div><p class="note">${C.KM ? (P.lang === 'ar' ? 'نص المصحف: Tanzil · المختصر في التفسير: مركز تفسير (QuranEnc.com)' : 'Quran text: Tanzil · Al-Mukhtasar: Markaz Tafsir (QuranEnc.com)') : x('srchSrc')}</p>`;
    const box = $('#sres'); let res = null, shown = 0, seq = 0;
    const more = async () => {
      const part = res.hits.slice(shown, shown + 30); shown += part.length;
      const html = part.map(([s, a]) => `<div class="sr" data-s="${s}" data-a="${a}"><div class="sr-h"><b>${esc(sname(s))} · ${num(a)}</b>
          <span><button type="button" data-k="play" aria-label="${x('listen')}">▶</button><button type="button" data-k="show">📖 ${x('srchShow')}</button><button type="button" data-k="tf">📚 ${x('srchTafsir')}</button></span></div>
        <p class="q sr-q">${RafiqSearch.mark(s, a, res.terms, esc)}</p><p class="sr-tf" data-tf="${s}:${a}"></p></div>`).join('');
      box.querySelector('.sr-more')?.remove();
      box.insertAdjacentHTML('beforeend', html + (shown < res.hits.length ? `<button type="button" class="sr-more">${x('srchMore')}</button>` : ''));
      if (!P.tafsir) return;
      for (const s of [...new Set(part.map(h => h[0]))]) {
        try { const T = await tafsir(s); part.filter(h => h[0] === s).forEach(([, a]) => { const el = box.querySelector(`[data-tf="${s}:${a}"]`); if (el) el.textContent = (C.KM ? T.k : T.m)[a - 1] || ''; }); } catch (e) {}
      }
    };
    const run = async () => {
      const q = $('#sq').value.trim(), my = ++seq; S.lastSearch = q; save();
      if (!q) { box.innerHTML = ''; return; }
      box.innerHTML = `<p class="note">${x('loading')}</p>`;
      try { res = await RafiqSearch.find(q); } catch (e) { box.innerHTML = `<p class="note">${x('netErr')}</p>`; return; }
      if (my !== seq) return;
      shown = 0;
      box.innerHTML = res.hits.length ? `<p class="sr-n">${x('srchN', { n: num(res.hits.length) })}</p>` : `<p class="note">${x('srchNone')}</p>`;
      if (res.hits.length) more();
    };
    let t = null; $('#sq').oninput = () => { clearTimeout(t); t = setTimeout(run, 300); };
    view.onclick = async e => {
      if (e.target.closest('.sr-more')) { more(); return; }
      const b = e.target.closest('[data-k]'), r = e.target.closest('.sr'); if (!b || !r) return;
      const s = +r.dataset.s, a = +r.dataset.a;
      if (b.dataset.k === 'play') C.playList(C.repeated(s, a, a, 1), null);
      if (b.dataset.k === 'tf') ayahSheet(s, a);
      if (b.dataset.k === 'show') { try { C.go('page-' + await pageOf(s, a)); } catch (e) { C.go(`mem-${s}-${a}-${a}`); } }
    };
    if ($('#sq').value) run(); $('#sq').focus();
  }

  // ---------- ayah sheet: listen, memorize, check, tafsir, explanation, meanings ----------
  async function ayahSheet(s, a) {
    const d = document.createElement('dialog'); d.className = 'sheet';
    const tabs = [P.tafsir && !C.KM && ['tf', x('tafsir')], P.tafsir && ['mk', x('mukhtasar')], P.meanings && ['mn', x('meanings')], RU && ['rl', '📜 ' + x('rules')]].filter(Boolean);
    d.innerHTML = `<div class="sh-head"><b>${esc(sname(s))} · ${x('ayah')} ${num(a)}</b><button type="button" class="x" aria-label="close">✕</button></div>
      <p class="q sh-q">${esc(Q()[s - 1].v[a - 1][0])}</p>
      ${P.lang === 'en' ? `${Q()[s - 1].v[a - 1][2] ? `<p class="sh-tr" dir="ltr">${esc(Q()[s - 1].v[a - 1][2])}</p>` : ''}<p class="sh-en">${C.enHTML(Q()[s - 1].v[a - 1])}</p>${Q()[s - 1].v[a - 1][4] && C.LG ? `<p class="note">${esc(C.LG.trSrc)} · ${x('trNote')}</p>` : ''}` : ''}
      <div class="bar"><button class="deep" id="shp">▶ ${x('listen')}</button><select id="shr">${[1, 3, 5, 10].map(n => `<option value="${n}" ${n === P.rep ? 'selected' : ''}>${num(n)} ${x('times')}</option>`).join('')}</select>
        <button id="shm">🧠 ${x('memHere')}</button><button id="shc">🎙️ ${x('checkHere')}</button></div>
      ${tabs.length ? `<div class="seg" id="sht">${tabs.map((t, i) => `<button data-t="${t[0]}" class="${i ? '' : 'on'}">${t[1]}</button>`).join('')}</div><div id="shb" class="sh-body"></div>` : ''}
      ${window.RafiqKH ? window.RafiqKH.ayahTools(s, a) : ''}
      <p class="note">${x('optional')}</p>`;
    document.body.append(d);
    if (window.RafiqKH) window.RafiqKH.bindAyah(d, s, a);
    const close = () => { d.close(); d.remove(); };
    d.querySelector('.x').onclick = close; d.addEventListener('click', e => { if (e.target === d) close(); });
    d.querySelector('#shp').onclick = () => { const n = +d.querySelector('#shr').value; P.rep = n; save(); C.playList(C.repeated(s, a, a, n), null); };
    d.querySelector('#shm').onclick = () => { close(); rangeDialog(s, a, (a2, b2) => C.go(`mem-${s}-${a2}-${b2}`)); };
    d.querySelector('#shc').onclick = () => { close(); C.go(`check-${s}-${a}-${a}`); };
    const body = d.querySelector('#shb');
    const show = async k => {
      d.querySelectorAll('#sht button').forEach(b => b.classList.toggle('on', b.dataset.t === k));
      body.innerHTML = `<p class="note">${x('loading')}</p>`;
      try {
        if (k === 'rl') { const ws = await ayahWordsPaged(s, a); body.innerHTML = rulesHTML(ws.map(w => w[4]).join(' ')); return; }
        const T = await tafsir(s);
        const enN = () => { const v = Q()[s - 1].v[a - 1]; return v && v[1] && !v[4] ? `<div class="sh-ennote" dir="ltr" lang="en"><b>${x('enNotes')}</b><p>${C.enHTML(v)}</p></div>` : ''; }; // another language: its translation is already at the top
        if (k === 'tf') body.innerHTML = `<p dir="rtl">${esc(T.m[a - 1])}</p>${enN()}`;
        if (k === 'mk') body.innerHTML = T.k ? `<p dir="rtl">${esc(T.k[a - 1])}</p><p class="note">${x('mukhtasarSrc')}</p>${enN()}` : `<p class="note">${x('noDataT')}</p>`;
        if (k === 'sh') { const v = T.x[a - 1] || ''; body.innerHTML = v.startsWith('@') ? `<p class="note">${x('seeAyah', { a: num(v.slice(1)) })}</p><p dir="rtl">${esc(T.x[+v.slice(1) - 1])}</p>` : `<p dir="rtl">${esc(v)}</p>`; }
        if (k === 'mn') {
          const g = (T.g[a - 1] || '').split('\n').map(l => l.trim()).filter(Boolean);
          body.innerHTML = g.length ? `<dl class="mean">${g.map(l => { const i = l.indexOf(':'); return i > 0 ? `<dt>${esc(l.slice(0, i))}</dt><dd>${esc(l.slice(i + 1))}</dd>` : `<dd>${esc(l)}</dd>`; }).join('')}</dl><p class="note">${x('meaningsSrc')}</p>` : `<p class="note">${x('noMeanings')}</p>`;
        }
      } catch (e) { body.innerHTML = `<p class="note">${x(e && e.message === '404' ? 'noDataT' : 'netErr')}</p>`; }
    };
    if (tabs.length) { d.querySelector('#sht').onclick = e => { const b = e.target.closest('[data-t]'); if (b) show(b.dataset.t); }; show(tabs[0][0]); }
    d.showModal();
  }

  // ---------- memorize ----------
  function memPick() {
    setTab(2);
    surahPicker(s => rangeDialog(s, 1, (a, b) => C.go(`mem-${s}-${a}-${b}`)), x('mem'));
    if (S.memLast) view.insertAdjacentHTML('afterbegin', `<a class="u-cont" href="#mem-${S.memLast.join('-')}">${x('cont')}<b>${esc(sname(S.memLast[0]))} ${num(S.memLast[1])}–${num(S.memLast[2])}</b></a>`);
    if (window.RafiqQuiz) view.insertAdjacentHTML('afterbegin', window.RafiqQuiz.card());
    if (window.RafiqMJ) view.insertAdjacentHTML('afterbegin', window.RafiqMJ.card());
    view.insertAdjacentHTML('afterbegin', wirdCard()); wirdBind(view);
  }
  async function memorize(s, a, b, at) {
    setTab(2);
    const q = Q()[s - 1];
    if (!q || !(a >= 1 && b >= a && b <= q.v.length)) return memPick();
    S.memLast = [s, a, b]; save();
    let i = at >= a && at <= b ? at : a, lvl = 0, wi = 0, linking = false, quiz = false, wseq = 0;
    view.innerHTML = `<p class="loading">${x('loading')}</p>`;
    const W = {};
    try { for (let k = a; k <= b; k++) W[k] = await ayahWords(s, k); } catch (e) { view.innerHTML = errMsg(e); return; }
    const wird = () => isWird(s, a, b) ? S.wird.cur : null;
    const goAyah = y => { stopAll(); i = y; wi = 0; lvl = 0; linking = false; draw(); };
    // what to recite: this ayah, from the start to here, or the whole portion; the check page can then move on
    function reciteChoice() {
      stopAll();
      const opts = [[i, i, x('recOne', { a: num(i) })]];
      if (i > a) opts.push([a, i, x('recLink', { a: num(a), b: num(i) })]);
      if (b > a && i !== b) opts.push([a, b, x('recAll', { a: num(a), b: num(b) })]);
      else if (b > a) opts[opts.length - 1][2] = x('recAll', { a: num(a), b: num(b) });
      if (opts.length === 1) return C.go(`check-${s}-${i}-${i}`);
      const d = document.createElement('dialog'); d.className = 'sheet';
      d.innerHTML = `<div class="sh-head"><b>🎙️ ${x('recWhat')}</b><button type="button" class="x" aria-label="close">✕</button></div>
        <div class="rchoice">${opts.map((o, k) => `<button class="${k === opts.length - 1 ? 'pri' : ''}" data-k="${k}">${o[2]}</button>`).join('')}</div>`;
      document.body.append(d);
      const close = () => { d.close(); d.remove(); };
      d.querySelector('.x').onclick = close; d.addEventListener('click', e => { if (e.target === d) close(); });
      d.querySelector('.rchoice').onclick = e => { const t = e.target.closest('[data-k]'); if (!t) return; const o = opts[+t.dataset.k]; close(); C.go(`check-${s}-${o[0]}-${o[1]}`); };
      d.showModal();
    }
    const draw = () => {
      wseq++; SY && SY.stop();
      const n = b - a + 1, k = i - a + 1, word = P.memMode === 'word' && !linking;
      const ws = W[i], wc = wird();
      let text;
      if (word && !quiz) text = ws.map(w => `<span class="mw2 wtap" data-a="${i}" data-w="${w[3]}">${w[4]}</span>`).join(' ') + ` <span class="mark">﴿${num(i)}﴾</span>`;
      else if (word) {
        text = ws.map((w, j) => j < wi ? `<span class="mw2" data-w="${w[3]}">${w[4]}</span>` : j === wi ? `<span class="mw2 nextw" data-w="${w[3]}">${'＿'.repeat(3)}</span>` : `<span class="mw2 hid">${'＿'.repeat(2)}</span>`).join(' ');
        if (wi >= ws.length) text = ws.map(w => `<span class="mw2" data-w="${w[3]}">${w[4]}</span>`).join(' ');
      } else {
        const from = linking ? a : i; text = '';
        for (let y = from; y <= i; y++) text += W[y].map((w, j) => {
          const h = lvl === 3 || (lvl === 1 && j % 2 === 1), f = lvl === 2;
          return `<span class="mw2 ${h ? 'hid' : ''} ${f ? 'first' : ''}" data-a="${y}" data-w="${w[3]}">${h ? '＿＿' : f ? esc(firstLetter(w[4])) + '…' : w[4]}</span>`;
        }).join(' ') + ` <span class="mark">﴿${num(y)}﴾</span> `;
      }
      const done = word && quiz ? wi >= ws.length : true;
      const allStar = () => { for (let y = a; y <= b; y++) if (!S.stars[`${s}:${y}`]) return false; return true; };
      const step = !wc ? 0 : linking ? 2 : 1;
      const how = curHow(), rc = C.RECITERS.find(r => r[0] === P.reciter) || C.RECITERS[0], timed = TIMED && TIMED.has(rc[3]);
      view.innerHTML = `<div class="mtop"><b>${x('mem')}: ${esc(sname(s))}</b><span><bdi>${x('range', { a: num(a), b: num(b) })}</bdi></span></div>

        ${wc ? `<ol class="steps wsteps">${[x('st1'), x('st2'), x('st3')].map((t, z) => `<li data-st="${z + 1}" class="${(z === 0 ? wc.done || allStar() : z === 1 ? wc.linked : wc.checked) ? 'ok' : ''} ${step === z + 1 ? 'cur' : ''}">${t}</li>`).join('')}</ol>` : ''}
        ${n > 1 ? `<div class="achips" role="tablist">${Array.from({ length: n }, (_, z) => a + z).map(y => `<button data-y="${y}" class="${y === i && !linking ? 'on' : ''} ${linking && y <= i ? 'lk' : ''} ${S.stars[`${s}:${y}`] ? 'got' : ''}" aria-label="${x('ayah')} ${num(y)}">${num(y)}</button>`).join('')}</div>` : ''}
        <div class="howbar">${[['word', '🗣️', 'mWord'], ['echo', '🔁', 'mEcho'], ['self', '📖', 'mSelf']].map(([k, ic, t]) => `<button data-how="${k}" class="${how === k ? 'on' : ''}"><span>${ic}</span>${x(t)}</button>`).join('')}</div>
        <div class="howopts">
          ${how !== 'self' ? `<label class="tgl"><span>🎧 ${x('howRec')}</span><select id="mrec">${recOpts()}</select></label><p class="note">${timed ? x('howTimed') : x('howNoTimed')}</p>` : `<p class="note">${x('mSelfS')}</p>`}
          ${how === 'echo' ? `<label class="tgl"><span>✂️ ${x('echoU')}</span>${echoUSel()}</label><div class="howrow">${echoSel()}<select id="rn" aria-label="${x('repeat')}">${[1, 3, 5, 10].map(m => `<option value="${m}" ${m === P.rep ? 'selected' : ''}>${num(m)} ${x('times')}</option>`).join('')}</select>${hlSel()}</div>${P.echoU !== 'ayah' && !timed ? `<p class="note">${x('echoFb')}</p>` : ''}` : ''}
        </div>
        <div class="mcard ${P.colors ? '' : 'nocolor'}" id="mc">${text}${S.stars[`${s}:${i}`] && !linking ? '<span class="gotstar">⭐</span>' : ''}</div>
        ${P.lang !== 'ar' && P.en !== false && !linking && q.v[i - 1] ? `<p class="mmean" dir="auto">${esc(q.v[i - 1][4] || q.v[i - 1][1] || '')}</p>` : ''}
        <p class="mpos note center">${linking ? x('range', { a: num(a), b: num(i) }) : `${x('ayah')} ${num(i)} <small>(${x('ayahOf', { i: num(k), n: num(n) })})</small>`}</p>
        <div class="prog"><i style="width:${100 * (done ? k : k - 1 + wi / Math.max(1, ws.length)) / n}%"></i></div>
        ${word && !done ? `<p class="note center">${x('hidden')}</p>` : word ? `<p class="note center">👆 ${x('wTap')}</p>` : !linking && lvl === 0 ? `<p class="note center">${x('tapAny')}</p>` : ''}
        <div class="btns">
          ${word && !done ? `<button class="pri" id="hw">▶ ${x('hearWord')}</button><button id="rw">👁 ${x('reveal')}</button>` : ''}
          ${word && !quiz ? `<button class="pri" id="wp">▶ ${x('wPlay')}</button>` : ''}${word ? `<button id="wq">${quiz ? '👁 ' + x('wShow') : '🙈 ' + x('wQuiz')}</button>` : ''}
          ${how === 'echo' ? `<button class="pri" id="rp">▶ ${linking ? x('listen') : x('mEcho') + ' ×' + num(P.rep)}</button>` : `<button id="rp">▶ ${x('listen')}</button>`}
          <button id="rc" class="${how === 'self' ? 'pri' : ''}">🎙️ ${linking ? x('recRange', { a: num(a), b: num(i) }) : x('recite')}</button>
          ${!word && b > a ? `<button id="ln" class="${linking ? 'on' : ''}">🔗 ${x('link')}</button>` : ''}
        </div>
        ${!word ? `<div class="lvl"><span class="note">${x('hideLvl')}:</span>${[0, 1, 2, 3].map(l => `<button data-l="${l}" class="${l === lvl ? 'on' : ''}">${xs('levels')[l]}</button>`).join('')}</div>` : ''}
        <div class="bar mfoot">
          <button id="pv" ${i === a && !linking ? 'disabled' : ''}>${x('prevA')}</button>
          ${done && !linking ? `<button class="pri big2" id="ok">${i < b ? x('gotIt') : x('finish') + ' ⭐'}</button>` : ''}
          <button id="nx" ${i === b || linking ? 'disabled' : ''}>${x('nextA')}</button>
        </div>`;
      if (document.body.classList.contains('practice')) view.insertAdjacentHTML('afterbegin', `<div class="bar"><a class="btn" href="#mem">📖 ${P.lang === 'ar' ? 'اختر سورة أخرى' : 'Choose another surah'}</a></div>`);
      view.querySelector('.howbar').onclick = e => { const t = e.target.closest('[data-how]'); if (!t) return; stopAll(); P.memHow = t.dataset.how; applyHow(); wi = 0; quiz = false; if (P.memHow === 'word') linking = false; draw(); };
      $('#mrec') && ($('#mrec').onchange = e => { stopAll(); P.reciter = e.target.value; save(); syncNow(); draw(); });
      const chips = view.querySelector('.achips'); chips && (chips.onclick = e => { const t = e.target.closest('[data-y]'); if (t) goAyah(+t.dataset.y); });
      const steps = view.querySelector('.wsteps'); steps && (steps.onclick = e => {
        const t = e.target.closest('[data-st]'); if (!t) return; const z = +t.dataset.st;
        if (z === 1) goAyah(a); if (z === 2) { stopAll(); i = b; linking = true; lvl = 2; wirdMark('linked'); draw(); } if (z === 3) { stopAll(); C.go(`check-${s}-${a}-${b}`); }
      });
      const on = view.querySelector('.achips .on'); on && on.scrollIntoView({ block: 'nearest', inline: 'center' });
      $('#mc').onclick = e => { wseq++; const el = e.target.closest('.mw2'); if (!el || el.classList.contains('hid') || el.classList.contains('nextw')) { if (el && !word) { el.classList.remove('hid', 'first'); const w = W[+el.dataset.a].find(z => z[3] === +el.dataset.w); el.innerHTML = w[4]; } return; }
        if (el.classList.contains('first')) { el.classList.remove('first'); const w = W[+el.dataset.a].find(z => z[3] === +el.dataset.w); el.innerHTML = w[4]; return; }
        playWord(s, +(el.dataset.a || i), +el.dataset.w, el); };
      $('#rn') && ($('#rn').onchange = e => { P.rep = +e.target.value; save(); draw(); });
      $('#ech') && ($('#ech').onchange = e => { P.echo = +e.target.value; save(); });
      $('#echu') && ($('#echu').onchange = e => { stopAll(); P.echoU = e.target.value; save(); draw(); });
      $('#hlm') && hlBind();
      const lightM = (y, z, j) => { $('#mc').querySelectorAll('.won').forEach(e => e.classList.remove('won')); if (j >= 0 && hlMode() === 'word') { const e = $('#mc').querySelector(word ? `.mw2[data-w="${j + 1}"]` : `.mw2[data-a="${z}"][data-w="${j + 1}"]`); e && e.classList.add('won'); } };
      $('#rp').onclick = () => { const l = linking || curHow() !== 'echo' ? C.repeated(s, linking ? a : i, i, 1) : C.repeated(s, i, i, P.rep); SY ? SY.play(l, { onAyah: c => { const mc = $('#mc'); if (mc) mc.classList.toggle('aon', !!c && hlMode() === 'ayah'); }, onWord: lightM, echo: curHow() === 'echo' ? P.echo : 0, waqf: linking ? null : waqf(), onPart: (y, z, w0, w1) => partOn($('#mc'), '.mw2', e => +(e.dataset.a || i) === z && +e.dataset.w >= w0 && +e.dataset.w <= w1), onEcho: echoBar }) : C.playList(l, null); };
      $('#rc').onclick = () => { if (linking) { stopAll(); C.go(`check-${s}-${a}-${i}`); } else reciteChoice(); };
      $('#wq') && ($('#wq').onclick = () => { stopAll(); wseq++; quiz = !quiz; wi = 0; draw(); });
      // word by word: the reciter says each word (cut by real timing), then a pause as long as the word to say it after him
      $('#wp') && ($('#wp').onclick = async () => {
        const my = ++wseq, els = [...$('#mc').querySelectorAll('.wtap')];
        for (const el of els) {
          if (my !== wseq || !document.body.contains(el)) return;
          const t0 = performance.now(), ok = await playWord(s, i, +el.dataset.w, el);
          if (!ok || my !== wseq) return;
          el.classList.add('wsaid');
          await new Promise(r => setTimeout(r, Math.max(700, (performance.now() - t0) * (P.echo || 1))));
        }
      });
      $('#hw') && ($('#hw').onclick = () => playWord(s, i, ws[wi][3], $('#mc .nextw')));
      $('#rw') && ($('#rw').onclick = () => { wi++; draw(); const prevW = ws[wi - 1]; playWord(s, i, prevW[3], null); });
      $('#ln') && ($('#ln').onclick = () => { stopAll(); linking = !linking; lvl = linking ? 2 : 0; if (linking && i === b && wird()) wirdMark('linked'); draw(); });
      view.querySelector('.lvl') && (view.querySelector('.lvl').onclick = e => { if (e.target.dataset.l) { lvl = +e.target.dataset.l; draw(); } });
      $('#pv').onclick = () => { stopAll(); if (linking) linking = false; else if (i > a) i--; wi = 0; lvl = 0; draw(); };
      $('#nx').onclick = () => { if (i < b) goAyah(i + 1); };
      $('#ok') && ($('#ok').onclick = () => {
        stopAll();
        const got = giveStar(s, i);
        if (i < b) { i++; wi = 0; lvl = 0; linking = false; draw(); if (got) flash(x('star')); return; }
        // whole passage done: add it to spaced review
        S.units = S.units.filter(u => !(u.s === s && u.a === a && u.b === b));
        S.units.push({ id: Date.now().toString(36), s, a, b, ease: 2.5, int: 1, due: C.addDays(1), reps: 0, added: today() });
        S.memLast = b < q.v.length ? [s, b + 1, Math.min(q.v.length, b + 1 + (b - a))] : null;
        // the daily portion goes on to step 2: link the ayahs, then recite them all
        if (wird()) { wirdMark('done'); if (b > a) { i = b; linking = true; lvl = 2; wirdMark('linked'); save(); draw(); flash(x('linkNow')); return; } }
        save();
        if (!S.badges[s] || S.badges[s] !== today()) celebrate(x('finish'), '🌟');
        C.go('home');
      });
    };
    await timedKeys();
    if (curHow() === 'echo' && P.echo === undefined) { P.echo = 1; save(); } // repeat after the reciter: a pause as long as the ayah
    draw();
  }
  // ---------- how to memorize: three fixed choices on the memorize screen (word by word / repeat after the reciter / by myself) ----------
  let TIMED = null;
  const timedKeys = () => TIMED ? Promise.resolve(TIMED) : getJSON('data/timing/index.json').then(d => (TIMED = new Set(Object.keys(d)))).catch(() => (TIMED = new Set()));
  const curHow = () => P.memHow || (P.memMode === 'word' ? 'word' : 'echo');
  // reciters whose words light up (real timing) first, marked ✨
  const recOpts = () => [...C.RECITERS].sort((p, q) => (TIMED && TIMED.has(q[3]) ? 1 : 0) - (TIMED && TIMED.has(p[3]) ? 1 : 0))
    .map(r => `<option value="${r[0]}" ${r[0] === P.reciter ? 'selected' : ''}>${esc(P.lang === 'ar' ? r[1] : r[2])}${TIMED && TIMED.has(r[3]) ? ' ✨' : ''}</option>`).join('');
  // the chosen way sets the screen up: echo on and words lit / word mode / no sound
  function applyHow() {
    const h = P.memHow || 'echo';
    if (h === 'echo') { P.memMode = 'ayah'; if (!P.echo) P.echo = 1; if (P.hl === 'off' || !P.hl) P.hl = 'word'; }
    if (h === 'word') P.memMode = 'word';
    if (h === 'self') { P.memMode = 'ayah'; P.echo = 0; }
    save();
  }
  function firstLetter(h) { const tmp = document.createElement('span'); tmp.innerHTML = h; const t = tmp.textContent; const m = t.match(/^[\s\S][ً-ٰٟۖ-ۭ]*/); return m ? m[0] : t[0]; }
  function flash(msg) { const f = document.createElement('div'); f.className = 'flash'; f.textContent = msg; document.body.append(f); setTimeout(() => f.remove(), 1600); }

  // ---------- correct my recitation ----------
  function checkPick() {
    setTab(3);
    surahPicker(s => rangeDialog(s, 1, (a, b) => C.go(`check-${s}-${a}-${b}`)), x('checkPick'));
  }
  async function check(s, a, b) {
    setTab(3);
    const q = Q()[s - 1];
    if (!q || !(a >= 1 && b >= a && b <= q.v.length && b - a < 40)) return checkPick();
    // move to the ayah (or passage of the same length) before or after, or change the range, without leaving the page
    const n = q.v.length, len = b - a + 1, ml = S.memLast && S.memLast[0] === s && a >= S.memLast[1] && b <= S.memLast[2] ? S.memLast : null;
    const opt = (from, to, sel) => { let h = ''; for (let y = from; y <= to; y++) h += `<option value="${y}" ${y === sel ? 'selected' : ''}>${num(y)}</option>`; return h; };
    const nav = `<div class="cknav">
        <button data-go="${Math.max(1, a - len)}-${a - 1}" ${a === 1 ? 'disabled' : ''}>${x('ckPrev')}</button>
        <div class="ckr"><span>${esc(sname(s))}</span><label>${x('from')} <select id="cka">${opt(Math.max(1, b - 39), b, a)}</select></label><label>${x('to')} <select id="ckb">${opt(a, Math.min(n, a + 39), b)}</select></label></div>
        <button data-go="${b + 1}-${Math.min(n, b + len)}" ${b === n ? 'disabled' : ''}>${x('ckNext')}</button>
      </div>${ml ? `<a class="btn ckback" href="#mem-${ml[0]}-${ml[1]}-${ml[2]}-${a}">🧠 ${x('ckBack')}</a>` : ''}`;
    view.innerHTML = `${document.body.classList.contains('practice') ? `<div class="bar"><a class="btn" href="#mem-${s}-${a}-${b}">🧠 ${x('mem')}</a><a class="btn" href="#mem">📖 ${P.lang === 'ar' ? 'اختر سورة أخرى' : 'Choose another surah'}</a></div>` : ''}<p class="note">🎙️ ${x('checkTitle')}</p>${nav}<div id="rcw"></div>`;
    view.querySelectorAll('[data-go]').forEach(t => t.onclick = () => C.go(`check-${s}-${t.dataset.go}`));
    $('#cka').onchange = e => C.go(`check-${s}-${e.target.value}-${b}`);
    $('#ckb').onchange = e => C.go(`check-${s}-${a}-${e.target.value}`);
    await C.loadRecite();
    const rubric = window.RafiqTajweed.parseRubric({ out_of: 10 });
    await window.RafiqRecite.mount($('#rcw'), {
      R: window.RafiqAPI || C, s, a, b, rubric, lang: P.lang === 'en' ? 'en' : 'ar', assignment: '',
      lessonLink: id => `#lesson-${id}`,
      onResult: res => {
        S.checks.unshift({ s, a, b, score: res.score, out_of: res.out_of, pct: res.hifz_pct, at: today() }); S.checks = S.checks.slice(0, 40);
        res.errors.forEach(e => { if (e.ayah && e.word && e.kind !== 'word_added') { const k = `${s}:${e.ayah}:${e.word}`; const o = S.slips[k] || { n: 0, text: e.text }; o.n++; S.slips[k] = o; } });
        // the daily portion counts as recited only with 90% of the words right
        if (isWird(s, a, b)) { if (!strict()) wirdMark('checked'); else if (res.hifz_pct >= 90) { wirdMark('checked'); if (!S.wird.cur.tj) setTimeout(() => flash(x('tjNext')), 400); } else setTimeout(() => flash(x('gateFail')), 400); }
        if (res.hifz_pct === 100 && res.confidence >= 0.6) { let got = 0; for (let y = a; y <= b; y++) got += giveStar(s, y) ? 1 : 0; if (got) flash(x('star')); }
        save();
        setTimeout(() => { const sc = document.querySelector('.rc-score'); sc && sc.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 100);
      }
    });
  }

  // ---------- journey map ----------
  function journey() {
    setTab(0);
    const order = juzAmma(); for (let s = 77; s >= 2; s--) order.push(s);
    const cur = order.find(s => !S.badges[s]) || order[order.length - 1];
    const pos = ['10%', '38%', '62%', '38%'];
    view.innerHTML = `<h1>🗺️ ${x('journey')}</h1><p class="note">${x('journeySub')}</p>
      <div class="jmap">${order.map((s, k) => {
        const n = Q()[s - 1].v.length, st = surahStars(s), done = !!S.badges[s], here = s === cur;
        return `<a class="jnode ${done ? 'done' : st ? 'some' : ''} ${here ? 'here' : ''}" href="#mem-${s}-1-${Math.min(n, P.kid ? 3 : 5)}" style="margin-inline-start:${pos[k % 4]}">
          <span class="jc" style="--p:${100 * st / n}%">${done ? '🏅' : here ? '🚶' : num(s)}</span><small>${esc(sname(s))}${st && !done ? ` · ${num(st)}/${num(n)}` : ''}</small></a>`;
      }).join('')}</div>`;
    const h = view.querySelector('.jnode.here'); h && h.scrollIntoView({ block: 'center' });
  }

  // ---------- parent page ----------
  function parent() {
    setTab(0);
    const days = []; for (let k = 13; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); const ds = today(d); days.push([ds, S.log[ds] || 0]); }
    const mx = Math.max(1, ...days.map(d => d[1]));
    const surahs = Object.keys(S.stars).reduce((m, k) => { const s = +k.split(':')[0]; m[s] = (m[s] || 0) + 1; return m; }, {});
    const slips = Object.entries(S.slips).sort((p, q) => q[1].n - p[1].n).slice(0, 15);
    const lapses = S.units.filter(u => u.lapses).sort((p, q) => q.lapses - p.lapses).slice(0, 10);
    const empty = !starsCount() && !S.checks.length && !S.units.length;
    view.innerHTML = `<h1>👨‍👩‍👧 ${x('pTitle')}</h1>
      ${empty ? `<p class="empty">${x('pNone')}</p>` : ''}
      <div class="pcards"><div><b>${num(starsCount())}</b><small>${x('pMem')}</small></div><div><b>${num(Object.keys(S.badges).length)}</b><small>${x('pSurahs')}</small></div><div><b>${num(C.streak())}</b><small>${x('pStreak')}</small></div></div>
      <h2>${x('pDays')}</h2><div class="pbars">${days.map(d => `<div title="${d[0]}"><i style="height:${100 * d[1] / mx}%"></i><small>${num(+d[0].slice(8))}</small></div>`).join('')}</div>
      ${Object.keys(surahs).length ? `<h2>${x('pProgress')}</h2><div class="list">${Object.entries(surahs).sort((p, q) => p[0] - q[0]).map(([s, n]) => `<div class="prow"><b>${esc(sname(+s))}</b><div class="prog"><i style="width:${100 * n / Q()[s - 1].v.length}%"></i></div><small>${num(n)}/${num(Q()[s - 1].v.length)} ${S.badges[s] ? '🏅' : ''}</small></div>`).join('')}</div>` : ''}
      ${slips.length ? `<h2>${x('pSlips')}</h2><div class="list">${slips.map(([k, o]) => { const [s, a] = k.split(':'); return `<div class="prow"><b class="q">${esc(o.text)}</b><small>${esc(sname(+s))} ${num(a)} · ${num(o.n)} ${x('times2')}</small><button data-pa="${s}:${a}">▶</button></div>`; }).join('')}</div>` : ''}
      ${lapses.length ? `<h2>${x('pLapses')}</h2><div class="list">${lapses.map(u => `<div class="prow"><b>${esc(C.unitName(u))}</b><small>${num(u.lapses)} ${x('times2')}</small></div>`).join('')}</div>` : ''}
      ${S.checks.length ? `<h2>${x('pChecks')}</h2><div class="list">${S.checks.slice(0, 10).map(c => `<div class="prow"><b>${esc(sname(c.s))} ${num(c.a)}–${num(c.b)}</b><small>${x('score')} ${num(c.score)}/${num(c.out_of)} · ${esc(c.at)}</small></div>`).join('')}</div>` : ''}`;
    view.onclick = e => { const b = e.target.closest('[data-pa]'); if (b) { const [s, a] = b.dataset.pa.split(':').map(Number); C.playList([[s, a]], null); } };
  }

  // ---------- settings ----------
  function settings() {
    setTab(-1);
    const tg = (k, label, sub) => `<label class="tgl"><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" data-p="${k}" ${P[k] ? 'checked' : ''}></label>`;
    view.innerHTML = `<h1>⚙️ ${x('settings')}</h1>
      <div class="set">
        <label class="tgl"><span>🌐 ${x('lang')}</span><select id="slang">${(C.LG ? C.LG.list : [['ar', 'العربية'], ['en', 'English']]).map(l => `<option value="${l[0]}" ${l[0] === (P.ui || P.lang) ? 'selected' : ''}>${l[1]}</option>`).join('')}</select></label>
        <label class="tgl"><span>${x('reciter')}</span><select id="srec">${C.RECITERS.map(r => `<option value="${r[0]}" ${r[0] === P.reciter ? 'selected' : ''}>${P.lang === 'ar' ? r[1] : r[2]}</option>`).join('')}</select></label>
        ${tg('kid', '🧒 ' + x('kid'), x('kidSub'))}
        ${C.KM ? '' : `<label class="tgl"><span>🔒 ${x('gateSet')}<small>${x('gateSetSub')}</small></span><input type="checkbox" id="sgate" ${P.gate !== false ? 'checked' : ''}></label>`}
        ${tg('colors', '🎨 ' + x('colors'))}
        ${tg('tafsir', '📘 ' + x('showTafsir'))}${tg('meanings', '📙 ' + x('showMeanings'))}
      </div>
      <h2>⏰ ${x('remind')}</h2>
      <div class="set">
        <label class="tgl"><span>${x('goalSet')}</span><select id="sgoal">${[1, 2, 3, 5, 10].map(n => `<option ${n === P.goal ? 'selected' : ''} value="${n}">${num(n)}</option>`).join('')}</select></label>
        <label class="tgl"><span>${x('remindAt')}</span><input type="time" id="stime" value="${esc(P.remindAt)}"></label>
        <button class="pri" id="ics">📅 ${x('addCal')}</button>
        <button id="ntf">${P.notify && 'Notification' in window && Notification.permission === 'granted' ? x('notifOn') : '🔔 ' + x('notif')}</button>
        <p class="note">${x('remindNote')}</p>
      </div>
      <h2>📶 ${x('offline')}</h2><div class="set"><button id="dla">⬇️ ${x('dlAll')}</button></div>
      <div class="bar"><a class="btn" href="#recs">🎧 ${x('recs')}</a><a class="btn" href="#parent">👨‍👩‍👧 ${x('parent')}</a></div>
      <p class="note">${x('sources')}: Tanzil.net (النص وحدود الصفحات) · cpfair/quran-tajweed CC BY 4.0 (تلوين الأحكام) · quranenc.com (السراج في بيان غريب القرآن، والمختصر في التفسير، والترجمة الإنجليزية لمركز روّاد الإصدار 1.0.22) ${C.KM ? '· tanzil.net (النطق اللاتيني) · mp3quran.net (التلاوات)' : '· alquran.cloud (التفسير الميسر) · tanzil.net (النطق اللاتيني، لغير التجاري) · everyayah.com و mp3quran.net (التلاوات)'} · Voltaro Studio CC BY 4.0 (توقيت الكلمات)</p>`;
    view.querySelectorAll('[data-p]').forEach(i => i.onchange = () => { P[i.dataset.p] = i.checked; save(); applyKid(); });
    $('#slang').onchange = e => { P.ui = e.target.value; P.lang = P.ui === 'ar' ? 'ar' : 'en'; P.en = P.ui !== 'ar'; save(); location.replace(location.pathname + '#settings'); location.reload(); };
    $('#srec').onchange = e => { P.reciter = e.target.value; save(); };
    $('#sgate') && ($('#sgate').onchange = e => { P.gate = e.target.checked; save(); });
    $('#sgoal').onchange = e => { P.goal = +e.target.value; save(); };
    $('#stime').onchange = e => { P.remindAt = e.target.value || '17:00'; save(); scheduleNotify(); };
    $('#ics').onclick = downloadICS;
    $('#ntf').onclick = async () => { if (!('Notification' in window)) return C.toast('—'); const r = await Notification.requestPermission(); P.notify = r === 'granted'; save(); scheduleNotify(); settings(); };
    $('#dla').onclick = () => downloadAll($('#dla'));
  }
  function downloadICS() {
    const [h, m] = (P.remindAt || '17:00').split(':'), d = today().replace(/-/g, '');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rafiq al-Hifz//EN', 'BEGIN:VEVENT', `UID:rafiq-daily-${Date.now()}@rafiq`, `DTSTAMP:${d}T000000Z`,
      `DTSTART:${d}T${h}${m}00`, 'DURATION:PT15M', 'RRULE:FREQ=DAILY', `SUMMARY:${x('remindTitle')}`, `DESCRIPTION:${x('remindBody', { g: P.goal })}`,
      `URL:${location.origin + location.pathname}`, 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', `DESCRIPTION:${x('remindTitle')}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'rafiq-reminder.ics'; a.click();
  }
  let ntTimer = null;
  function scheduleNotify() {
    clearTimeout(ntTimer);
    if (!P.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
    const [h, m] = (P.remindAt || '17:00').split(':').map(Number), at = new Date(); at.setHours(h, m, 0, 0);
    if (at <= new Date()) at.setDate(at.getDate() + 1);
    ntTimer = setTimeout(() => { if (todayStars() < P.goal) { try { new Notification(x('remindTitle'), { body: x('remindBody', { g: P.goal }), icon: 'icon.svg' }); } catch (e) {} } scheduleNotify(); }, at - new Date());
  }
  async function downloadAll(btn) {
    const files = ['data/meta.json']; for (let p = 1; p <= 604; p++) files.push(`data/pages/${pad(p)}.json`); for (let s = 1; s <= 114; s++) files.push(`data/tafsir/${pad(s)}.json`);
    btn.disabled = true; let ok = 0;
    for (let k = 0; k < files.length; k += 8) {
      btn.textContent = x('dlProg', { i: num(k), n: num(files.length) });
      const r = await Promise.all(files.slice(k, k + 8).map(f => fetch(f).then(r => r.ok).catch(() => false))); ok += r.filter(Boolean).length;
    }
    btn.disabled = false; btn.textContent = '⬇️ ' + x('dlAll');
    C.toast(ok === files.length ? x('dlDone') : x('netErr'));
  }
  function applyKid() { document.body.classList.toggle('kid', !!P.kid); }

  // ---------- router hook ----------
  function route(v, a, n) {
    if (v === 'home' || v === '') { home(); return true; }
    if (v === 'mushaf' || v === 'surahs') { mushafIndex(); return true; }
    if (v === 'page') { mushafPage(n[0]); return true; }
    if (v === 'read') { meta().then(m => C.go('page-' + (m.sp[n[0]] || 1))).catch(() => C.go('mushaf')); return true; }
    if (v === 'mem') { if (n.length >= 3) memorize(n[0], n[1], n[2], n[3]); else memPick(); return true; }
    if (v === 'check') { if (n.length === 3) check(n[0], n[1], n[2]); else checkPick(); return true; }
    if (v === 'journey') { journey(); return true; }
    if (v === 'parent') { parent(); return true; }
    if (v === 'settings') { settings(); return true; }
    if (v === 'lang') { langScreen(false); return true; }
    if (v === 'search') { searchScreen(decodeURIComponent(location.hash.split('/')[1] || '')); return true; }
    if (v === 'learn' || v === 'lesson' || v === 'makharij' || v === 'matn' || v === 'poem' || v === 'sifat' || v === 'letter') setTab(4);
    else setTab(-1);
    view.onclick = null;
    return false;
  }
  const origRoute = route;
  window.RafiqUI = { route: (v, a, n) => { view.onclick = null; wa.pause(); leaveReader(); document.querySelectorAll('dialog.sheet').forEach(d => { d.close(); d.remove(); }); return origRoute(v, a, n); }, ayahSheet, playWord, wirdCard, wirdBind, wirdToday, wirdMark, isWird, strict, flash, celebrate };

  // tabs text + kid mode + reminders
  document.querySelectorAll('nav.tabs a span').forEach((sp, i) => { sp.textContent = xs('tabs')[i]; });
  applyKid(); scheduleNotify();
  meta().catch(() => {});
})();

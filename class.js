// mode=class: the teacher shows Rafiq on the classroom board inside Klassi's lesson viewer.
// No recording, no checking, no camera, no results. Only rafiq-ready goes out, and only klassi-cmd comes in (from Klassi's origin).
(() => {
  const TX = {
    ar: { play: 'تشغيل', pause: 'إيقاف مؤقت', next: 'التالية', prev: 'السابقة', again: 'أعد', times: 'مرات', speed: 'السرعة',
      byAyah: 'آية آية', byWord: 'كلمة كلمة', hide: 'إخفاء', levels: ['ظاهرة', 'نصف الكلمات', 'أوائل الكلمات', 'مخفية'], change: 'غيّر السورة',
      pick: 'اختر السورة والآيات', surah: 'السورة', from: 'من آية', to: 'إلى آية', show: 'اعرض', loading: 'جارٍ التحميل…', netErr: 'تعذّر التحميل، تأكد من الإنترنت.',
      ayah: 'آية', of: 'من', reciter: 'الشيخ', tapHint: 'المس الشاشة لإظهار الأزرار',
      wordHl: 'تلوين الكلمات', hlWord: 'كلمة كلمة', hlAyah: 'الآية كلها', hlOff: 'من غير تلوين', echo: 'ردّد خلف الشيخ', echoNow: 'ردّدوا الآن', afterAyah: 'بعد كل آية', afterSeg: 'بعد كل مقطع',
      echoTimes: n => n === 1 ? 'مرة' : 'مرات', tajweed: 'ألوان التجويد', allRules: 'كل الأحكام', lessonRules: 'أحكام الدرس بس', legend: 'مفتاح الألوان',
      trans: 'الترجمة', words: 'كلمة كلمة', thenAyah: 'ثم الآية كاملة', synced: 'توقيت كلمات حقيقي', settings: 'الإعدادات', tafsir: 'التفسير', search: 'بحث', muyassar: 'التفسير الميسّر', mukhtasar: 'المختصر في التفسير', enNotes: 'English: translation and notes (Rowwad Translation Center, QuranEnc.com)', meanings: 'معاني الكلمات (السراج)', noMeanings: 'مفيش كلمات غريبة في الآية دي.', close: 'إغلاق', srchPh: 'اكتب كلمة أو أكتر', srchN: n => `${n} آية`, srchNone: 'مفيش آيات فيها الكلمات دي.', show: '📖 اعرض', more: 'اعرض أكتر', tafSrc: 'التفسير الميسّر: مجمع الملك فهد · المختصر: مركز تفسير، QuranEnc · السراج: QuranEnc', rules: 'الأحكام', rulesIn: 'أحكام الآية', noRules: 'مفيش أحكام ملوّنة في الآية دي.', fromMatn: 'من المتن', tuhfah: 'تحفة الأطفال (الجمزوري)', jazariyyah: 'المقدمة الجزرية (ابن الجزري)', rulesNote: 'الأبيات من المتن كما هي. الشرح هيتضاف بعد مراجعة شيخ.' },
    en: { play: 'Play', pause: 'Pause', next: 'Next', prev: 'Previous', again: 'Again', times: 'times', speed: 'Speed',
      byAyah: 'Ayah by ayah', byWord: 'Word by word', hide: 'Hide', levels: ['Shown', 'Half the words', 'First letters', 'Hidden'], change: 'Change surah',
      pick: 'Choose the surah and ayahs', surah: 'Surah', from: 'From ayah', to: 'To ayah', show: 'Show', loading: 'Loading…', netErr: 'Could not load. Check the internet.',
      ayah: 'Ayah', of: 'of', reciter: 'Reciter', tapHint: 'Touch the screen to show the buttons',
      wordHl: 'Highlight words', hlWord: 'Word by word', hlAyah: 'Whole ayah', hlOff: 'No highlight', echo: 'Repeat after the reciter', echoNow: 'Repeat now', afterAyah: 'after each ayah', afterSeg: 'after each phrase',
      echoTimes: n => n === 1 ? 'time' : 'times', tajweed: 'Tajweed colors', allRules: 'All rules', lessonRules: 'Lesson rules only', legend: 'Color key',
      trans: 'Translation', words: 'Word by word', thenAyah: 'then the whole ayah', synced: 'real word timing', settings: 'Settings', tafsir: 'Tafsir', search: 'Search', muyassar: 'Tafsir al-Muyassar (Arabic)', mukhtasar: 'Al-Mukhtasar fi at-Tafsir (Arabic)', enNotes: 'English: translation and notes (Rowwad Translation Center, QuranEnc.com)', meanings: 'Word meanings (as-Siraj, Arabic)', noMeanings: 'No difficult words in this ayah.', close: 'Close', srchPh: 'Type Arabic words', srchN: n => `${n} ayahs`, srchNone: 'No ayah has these words.', show: '📖 Show', more: 'Show more', tafSrc: 'Tafsir al-Muyassar: King Fahd Complex · al-Mukhtasar: Markaz Tafsir, QuranEnc · as-Siraj: QuranEnc', rules: 'Rules', rulesIn: 'Rules in this ayah', noRules: 'No colored rules in this ayah.', fromMatn: 'From the poem', tuhfah: 'Tuhfat al-Atfal (al-Jamzuri)', jazariyyah: 'al-Muqaddimah al-Jazariyyah (Ibn al-Jazari)', rulesNote: 'Verses quoted from the poems as they are. Explanations will be added after a sheikh reviews them.' }
  };
  const pad = n => String(n).padStart(3, '0');
  const getJSON = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  // The words come from quran.json (already loaded by the app), split on spaces, so this mode does not need data/pages.
  let QREF = null;
  const ayahWords = async (s, a) => (QREF[s - 1].v[a - 1][0] || '').split(/\s+/).filter(Boolean).map((t, k) => [0, s, a, k + 1, t]);
  // Word-by-word audio stays off until there is permission to use it (config WORD_AUDIO).
  // Class mode is always inside Klassi: only sources that allow commercial use (config KLASSI_MODE, LICENSES.md).
  const KM = !!(window.RAFIQ_CONFIG && window.RAFIQ_CONFIG.KLASSI_MODE);
  const WORD_AUDIO = !KM && !!(window.RAFIQ_CONFIG && window.RAFIQ_CONFIG.WORD_AUDIO);
  const plain = h => { const t = document.createElement('span'); t.innerHTML = h; return t.textContent; };
  // cpfair tajweed classes in data/pages, with the same colors as the mushaf (ui.css), and the rubric rules that each one shows
  const TJ = [['madda_necessary', 'مد لازم', 'Necessary madd', ['madd_lazim']], ['madda_obligatory_mottasel', 'مد واجب متصل', 'Connected madd', ['madd_muttasil']],
    ['madda_obligatory_monfasel', 'مد جائز منفصل', 'Separated madd', ['madd_munfasil']], ['madda_permissible', 'مد عارض', 'Madd before a stop', ['madd_aarid']],
    ['madda_normal', 'مد طبيعي', 'Natural madd', ['madd_tabii']], ['ghunnah', 'غنة', 'Ghunnah', ['ghunnah_mushaddad']], ['ikhafa', 'إخفاء', 'Ikhfa', ['ikhfa_haqiqi']],
    ['ikhafa_shafawi', 'إخفاء شفوي', 'Labial ikhfa', ['ikhfa_shafawi']], ['iqlab', 'إقلاب', 'Iqlab', ['iqlab']], ['idgham_ghunnah', 'إدغام بغنة', 'Idgham with ghunnah', ['idgham_ghunnah']],
    ['idgham_shafawi', 'إدغام شفوي', 'Labial idgham', ['idgham_shafawi']], ['idgham_wo_ghunnah', 'إدغام بغير غنة', 'Idgham without ghunnah', ['idgham_no_ghunnah']],
    ['idgham_mutajanisayn', 'إدغام متجانسين', 'Idgham (similar letters)', []], ['idgham_mutaqaribayn', 'إدغام متقاربين', 'Idgham (close letters)', []],
    ['qalaqah', 'قلقلة', 'Qalqalah', ['qalqalah']], ['laam_shamsiyah', 'لام شمسية', 'Sun lam', ['lam_shamsiyya']], ['ham_wasl', 'همزة وصل', 'Connecting hamza', []], ['slnt', 'لا يُنطق', 'Not pronounced', []]];
  const RULE_MATN = (window.RafiqRules || {}).MAP || {}; // rules.js
  const WAQF = /[ۖ-ۛ]/;
  const firstLetter = h => { const t = plain(h); const m = t.match(/^[\s\S][ً-ٰٟۖ-ۭ]*/); return m ? m[0] : t[0]; };

  function start(R, qs, io) {
    const lang = R.P.lang === 'en' ? 'en' : 'ar', T = TX[lang], num = R.num, esc = R.esc;
    const RECS = R.RECITERS || []; QREF = R.Q;
    document.body.classList.add('klass');
    if (!document.querySelector('link[href="class.css"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'class.css'; document.head.append(l); }
    document.title = 'Rafiq · Class';
    const view = document.getElementById('view');
    const on = k => qs.get(k) === '1';
    const st = { s: 0, a: 0, b: 0, i: 0, wi: -1, rep: 1, done: 0, speed: 1, lvl: 0, playing: false, wasPlaying: false,
      hl: ['word', 'ayah', 'off'].includes(qs.get('hl')) ? qs.get('hl') : qs.get('wordhl') === '0' ? 'ayah' : 'word', panel: qs.get('panel') === '1',
      echo: on('echo'), echoUnit: qs.get('echo_unit') === 'seg' ? 'seg' : 'ayah', echoX: [1, 1.2, 1.5, 2].includes(+qs.get('echo_x')) ? +qs.get('echo_x') : 1.2,
      echoN: Math.max(1, Math.min(5, +qs.get('echo_n') || 1)),
      tafLang: ['ar', 'en', 'both'].includes(qs.get('tafsir_lang')) ? qs.get('tafsir_lang') : 'both', tr: on('translation') || on('translit'), tl: qs.get('translit') !== '0', tj: on('tajweed'), tjOnly: qs.get('tajweed_rules') === 'lesson' ? 'lesson' : 'all', legend: false,
      words: on('words'), thenAyah: on('words_then_ayah') };
    const W = {}, TJW = {}, TIM = {};
    let TIDX = {}, META = null, hasPages = false, hasTafsir = false, lessonCls = null;
    const TAF = {}; const tafsirOf = s => TAF[s] ||= getJSON(`data/tafsir/${pad(s)}.json`).catch(e => { delete TAF[s]; throw e; });
    const side = { mode: null, rule: null, at: null, q: qs.get('q') || '', res: null, shown: 0 };
    // the rules of the lesson (rubric=… as in task mode), as cpfair classes
    try {
      const rb = qs.get('rubric') && window.RafiqTajweed ? window.RafiqTajweed.parseRubric(qs.get('rubric')) : null;
      if (rb && rb.rules && rb.rules.length) lessonCls = new Set(TJ.filter(t => t[3].some(k => rb.rules.includes(k))).map(t => t[0]));
    } catch (e) {}
    const au = new Audio(); au.preload = 'auto';
    const recKey = () => (RECS.find(r => r[0] === R.P.reciter) || [])[3];
    const wordAudio = (s, a, w) => `https://audio.qurancdn.com/wbw/${pad(s)}_${pad(a)}_${pad(w)}.mp3`;
    const ayahAudio = (s, a) => `https://everyayah.com/data/${R.P.reciter}/${pad(s)}${pad(a)}.mp3`;
    // real word timing for this reciter and ayah: [start_ms, end_ms, [word, ms, word, ms, …]] in the reciter's whole-surah recording
    const timing = (i = st.i) => { const k = recKey(); return TIDX[k] && TIM[k + st.s] && TIM[k + st.s].a[i] || null; };
    const synced = () => !!TIDX[recKey()];
    // highlight while playing: word by word (real timing only), the whole ayah, or none
    const hlMode = () => st.hl === 'word' && !synced() ? 'ayah' : st.hl;
    const wordTimes = i => { const t = timing(i); return t && t[2].length ? t[2] : null; };

    view.innerHTML = `<div class="kl" id="kl">
      <div class="kl-bar" id="klBar">
        <div class="kl-title" id="klTitle"></div>
        <div class="kl-ctl">
          <button id="kPrev" aria-label="${T.prev}">⏮</button>
          <button id="kPlay" class="kl-main" aria-label="${T.play}">▶</button>
          <button id="kNext" aria-label="${T.next}">⏭</button>
          <button id="kAgain" aria-label="${T.again}">🔁</button>
        </div>
        <button class="kl-set" id="kTaf" hidden>📚 ${T.tafsir}</button><button class="kl-set" id="kSrch">🔍 ${T.search}</button><button class="kl-set" id="kRules" hidden>📜 ${T.rules}</button><button class="kl-set" id="kTr">🌐 ${T.trans}</button>
        <button class="kl-set" id="kSet" aria-expanded="false">⚙ ${T.settings}</button>
        <div class="kl-panel" id="klPanel">
        <div class="kl-opt">
          <label>🔁 <select id="kRep">${[1, 2, 3, 5, 10].map(n => `<option value="${n}">${num(n)} ${T.times}</option>`).join('')}</select></label>
          <label>⏱ <select id="kSpeed">${[0.75, 1, 1.25].map(n => `<option value="${n}" ${n === 1 ? 'selected' : ''}>${num(n)}×</option>`).join('')}</select></label>
          <label>👁 <select id="kHide">${T.levels.map((l, i) => `<option value="${i}">${l}</option>`).join('')}</select></label>
          <label>🎙️ <select id="kRec"></select></label>
          <button id="kPick">📖 ${T.change}</button>
        </div>
        <div class="kl-opt">
          <label title="${T.wordHl}">🖍 <select id="kHl"><option value="word">${T.hlWord}</option><option value="ayah">${T.hlAyah}</option><option value="off">${T.hlOff}</option></select></label>
          <button class="kl-tg" id="kEcho">🗣 ${T.echo}</button>
          <span class="kl-sub" id="kEchoOpt">
            <select id="kEchoU"><option value="ayah">${T.afterAyah}</option><option value="seg">${T.afterSeg}</option></select>
            <select id="kEchoX">${[1, 1.2, 1.5, 2].map(n => `<option value="${n}">⏳ ×${num(n)}</option>`).join('')}</select>
            <select id="kEchoN">${[1, 2, 3, 5].map(n => `<option value="${n}">${num(n)} ${T.echoTimes(n)}</option>`).join('')}</select>
          </span>
          <button class="kl-tg" id="kWords" hidden>🔤 ${T.words}</button>
          <label class="kl-sub" id="kThenL"><input type="checkbox" id="kThen"> ${T.thenAyah}</label>
          <button class="kl-tg" id="kTj" hidden>🎨 ${T.tajweed}</button>
          <span class="kl-sub" id="kTjOpt">${lessonCls ? `<select id="kTjOnly"><option value="all">${T.allRules}</option><option value="lesson">${T.lessonRules}</option></select>` : ''}
            <button id="kLeg">${T.legend}</button></span>
        </div>
        </div>
      </div>
      <button class="kl-tog" id="klTog" aria-label="${T.settings}">⌄</button>
      <div class="kl-stage" id="klStage"><div class="kl-text" id="klText"></div>
        <div class="kl-echo" id="klEcho" hidden><b>🔁 ${T.echoNow}</b><small id="klEchoN"></small><div class="kl-eb"><i id="klEchoBar"></i></div></div>
        <div class="kl-leg" id="klLeg" hidden></div></div>
      <div class="kl-tr" id="klTr" dir="ltr" lang="en" hidden></div>
      <aside class="kl-side" id="klSide" hidden><div class="ks-h"><b id="ksT"></b><button type="button" id="ksX" aria-label="${T.close}">✕</button></div><div class="ks-b" id="ksB"></div></aside>
      <div class="kl-foot" id="klFoot"></div>
    </div>`;
    const $ = id => document.getElementById(id);
    const stage = $('klStage'), text = $('klText'), kl = $('kl');
    const fillRec = () => { $('kRec').innerHTML = RECS.map(r => `<option value="${r[0]}" ${r[0] === R.P.reciter ? 'selected' : ''}>${esc(lang === 'ar' ? r[1] : r[2])}${TIDX[r[3]] ? ' ⏱' : ''}</option>`).join(''); $('kRec').title = '⏱ = ' + T.synced; };
    fillRec();

    // ---------- layout: the text grows or shrinks to fill whatever space Klassi gives ----------
    function fit() {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      // a short ayah may fill the board; on a phone-sized frame a word is kept to about a sixth of the width
      let lo = 12, hi = Math.min(360, h / 1.45, w < 700 ? w / 6 : Infinity);
      for (let k = 0; k < 14; k++) {
        const mid = (lo + hi) / 2; text.style.fontSize = mid + 'px';
        if (text.scrollHeight <= h && text.scrollWidth <= w) lo = mid; else hi = mid;
      }
      text.style.fontSize = lo + 'px';
      kl.style.setProperty('--ui', Math.max(12, Math.min(18, Math.min(kl.clientWidth / 72, kl.clientHeight / 34))) + 'px');
    }
    // fit() changes sizes, so it runs in the next frame: no "ResizeObserver loop" error (seen in Safari)
    let roFrame = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(roFrame);
      roFrame = requestAnimationFrame(() => {
        if (!document.documentElement.clientWidth || !document.documentElement.clientHeight) { hidden(); return; }
        fit();
      });
    });
    ro.observe(document.documentElement); ro.observe(stage);
    document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' ? hidden() : shown());
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(en => en.isIntersecting ? shown() : hidden())).observe(kl);
    function hidden() { if (st.playing) { st.wasPlaying = true; pause(); } }
    function shown() { if (st.wasPlaying) { st.wasPlaying = false; play(); } fit(); }

    // ---------- the control bar: it never appears by itself (new ayah, play, pause or Klassi's commands).
    // It floats over the top of the board (the ayah does not move), and shows only when the teacher touches the screen,
    // brings the mouse near the top, or presses the small ⌄ button; it hides 4 s after the last touch or move,
    // or with a second touch, and stays while the settings are open. bar=pin keeps it shown, in its own row.
    const pin = qs.get('bar') === 'pin';
    if (pin) kl.classList.add('pin');
    let barT = null;
    const barShown = () => !kl.classList.contains('bare');
    const hideBar = () => { clearTimeout(barT); if (pin || st.panel) return; kl.classList.add('bare'); };
    const showBar = () => { kl.classList.remove('bare'); clearTimeout(barT); if (!pin) barT = setTimeout(() => { if (!st.panel) kl.classList.add('bare'); }, 4000); };
    kl.addEventListener('pointerdown', e => {
      if (pin) return;
      if (e.target.closest('#klTog')) return;
      if (e.target.closest('#klBar, dialog, .kl-side')) { showBar(); return; }
      if (barShown()) hideBar(); else showBar();
    });
    kl.addEventListener('pointermove', e => {
      if (pin || e.pointerType === 'touch') return;
      if (e.clientY < 60 || (barShown() && e.target.closest('#klBar'))) showBar();
    });
    $('klTog').onclick = e => { e.stopPropagation(); if (barShown()) hideBar(); else showBar(); };

    // ---------- tajweed colors: the words of data/pages (open cpfair data), filtered to the lesson's rules when asked ----------
    const tjHTML = (s, a, pos) => {
      const h = TJW[`${s}:${a}:${pos}`]; if (!h) return null;
      if (st.tjOnly !== 'lesson' || !lessonCls) return h;
      const t = document.createElement('span'); t.innerHTML = h;
      t.querySelectorAll('[class^="t-"]').forEach(b => { if (!lessonCls.has(b.className.slice(2))) b.replaceWith(b.textContent); });
      return t.innerHTML;
    };
    async function loadTajweed(s, a, b) {
      if (!META) return;
      const key = s * 1000, pages = new Set();
      for (let k = a; k <= b; k++) { let p = 1; for (let q = 1; q <= 604; q++) if (META.pf[q] <= key + k) p = q; pages.add(p); }
      for (const p of pages) {
        try { const d = await getJSON(`data/pages/${pad(p)}.json`); d.w.forEach(w => { if (w[3]) TJW[`${w[1]}:${w[2]}:${w[3]}`] = w[4]; }); } catch (e) {}
      }
    }
    function drawLegend() {
      const used = new Set(); text.querySelectorAll('[class^="t-"]').forEach(b => used.add(b.className.slice(2)));
      $('klLeg').innerHTML = TJ.filter(t => used.has(t[0])).map(t => `<span><b class="t-${t[0]}">●</b> ${lang === 'ar' ? t[1] : t[2]}</span>`).join('');
      $('klLeg').hidden = !(st.tj && st.legend && used.size);
    }

    // ---------- drawing ----------
    function draw() {
      if (!st.s) return;
      const ws = W[st.i] || [];
      const sy = !!wordTimes(st.i);
      $('klTitle').textContent = `${R.sname(st.s)} · ${T.ayah} ${num(st.i)} (${num(st.a)}–${num(st.b)})`;
      text.innerHTML = ws.map((w, j) => {
        const hid = st.lvl === 3 || (st.lvl === 1 && j % 2 === 1);
        const lit = j === st.wi;
        const cls = ['kw', lit ? 'on' : '', hid ? 'hid' : ''].join(' ');
        const tj = st.tj ? tjHTML(st.s, st.i, j + 1) : null;
        const inner = hid && !lit ? '<span class="kmask">ــــ</span>' : st.lvl === 2 && !lit ? esc(firstLetter(w[4])) + '…' : (tj || esc(w[4]));
        return `<span class="${cls}" data-j="${j}">${inner}</span>`;
      }).join(' ') + ` <span class="kae">${num(st.i)}</span>`;
      // without real word timing, or with word coloring off, the whole ayah is lit while it plays
      text.classList.toggle('aon', st.playing && st.wi < 0 && st.lit);
      $('klFoot').innerHTML = `<div class="kl-prog"><i style="width:${100 * (st.i - st.a + 1) / (st.b - st.a + 1)}%"></i></div>`;
      $('kPlay').textContent = st.playing ? '⏸' : '▶'; $('kPlay').setAttribute('aria-label', st.playing ? T.pause : T.play);
      $('kHide').value = st.lvl; $('kRep').value = st.rep;
      // option buttons: word coloring and word by word only with real timing (or licensed word audio); tajweed only with data/
      const canWords = synced() || WORD_AUDIO;
      $('kHl').querySelector('[value=word]').hidden = $('kHl').querySelector('[value=word]').disabled = !synced(); $('kHl').value = hlMode();
      $('kEcho').classList.toggle('on', st.echo); $('kEchoOpt').hidden = !st.echo;
      $('kEchoU').value = st.echoUnit; $('kEchoU').querySelector('[value=seg]').disabled = !sy; $('kEchoX').value = st.echoX; $('kEchoN').value = st.echoN;
      $('kWords').hidden = !canWords; $('kWords').classList.toggle('on', st.words && canWords); $('kThenL').hidden = !(st.words && canWords); $('kThen').checked = st.thenAyah;
      $('kTj').hidden = !hasPages; $('kTj').classList.toggle('on', st.tj); $('kTjOpt').hidden = !(st.tj && hasPages);
      if ($('kTjOnly')) $('kTjOnly').value = st.tjOnly;
      $('kLeg').classList.toggle('on', st.legend);
      $('kTaf').hidden = !hasTafsir; $('kTaf').classList.toggle('on', side.mode === 'tafsir'); $('kSrch').classList.toggle('on', side.mode === 'search');
      if (side.mode === 'tafsir' && !side.at && $('ksT').dataset.at !== st.s + ':' + st.i) { $('ksT').dataset.at = st.s + ':' + st.i; drawSide(); }
      $('kRules').hidden = !hasPages; $('kRules').classList.toggle('on', side.mode === 'rules');
      // English under the ayah: Rowwad Translation Center (QuranEnc.com) with its footnotes, exactly as published
      const v = R.Q[st.s - 1].v[st.i - 1] || []; $('kTr').classList.toggle('on', st.tr);
      $('klTr').hidden = !(st.tr && v[1]);
      if (st.tr && v[1]) $('klTr').innerHTML = `${st.tl && v[2] ? `<p class="kl-tl">${esc(v[2])}</p>` : ''}<p>${esc(v[1])}</p>${v[3] ? `<small>${esc(v[3])}</small>` : ''}<i>Rowwad Translation Center · QuranEnc.com v1.0.22${st.tl ? ' · Transliteration: tanzil.net' : ''}</i>`;
      if (side.mode === 'rules' && $('ksT').dataset.at !== 'r' + st.s + ':' + st.i) { $('ksT').dataset.at = 'r' + st.s + ':' + st.i; drawSide(); }
      $('klPanel').hidden = !st.panel; $('kSet').classList.toggle('on', st.panel); $('kSet').setAttribute('aria-expanded', String(st.panel));
      drawLegend();
      fit();
    }
    const mark = j => { st.wi = j; text.classList.toggle('aon', j < 0 && st.playing && st.lit); text.querySelectorAll('.kw').forEach((e, k) => e.classList.toggle('on', k === j)); };

    // ---------- playback ----------
    // An ayah is played as steps: the whole ayah, its phrases (echo after each phrase) or its words (word by word).
    // Each step is played, then (echo on) the audio waits while the students repeat, echoN times, then the next step.
    let gen = 0, raf = null, timer = null;
    function stopAudio() { gen++; au.onended = null; au.pause(); cancelAnimationFrame(raf); clearTimeout(timer); $('klEcho').hidden = true; }
    function pause() { st.playing = false; stopAudio(); st.wi = -1; draw(); }
    function steps() {
      const t = timing(), wt = wordTimes(st.i), n = (W[st.i] || []).length;
      if (!t) return st.words && WORD_AUDIO ? [...Array(n).keys()].map(j => ({ word: j })).concat(st.thenAyah ? [{ ayah: true }] : []) : [{ ayah: true }];
      const at = j => { for (let k = 0; k < wt.length; k += 2) if (wt[k] === j + 1) return wt[k + 1]; return null; };
      const span = (j0, j1) => { const a0 = j0 === 0 ? t[0] : at(j0), a1 = j1 >= n ? t[1] : at(j1); return a0 != null && a1 != null && a1 > a0 ? [a0, a1] : null; };
      if (st.words && wt) {
        const out = []; for (let j = 0; j < n; j++) { const sp = span(j, j + 1); if (sp) out.push({ t0: sp[0], t1: sp[1], word: j }); }
        if (st.thenAyah) out.push({ t0: t[0], t1: t[1] });
        return out;
      }
      if (st.echo && st.echoUnit === 'seg' && wt) {
        // phrases end at the pause marks of the mushaf; a long ayah without marks is cut every 8 words
        const ws = W[st.i] || [], cuts = [0];
        ws.forEach((w, j) => { if (j < n - 1 && (WAQF.test(w[4]) || j + 1 - cuts[cuts.length - 1] >= 8)) cuts.push(j + 1); });
        const out = []; for (let k = 0; k < cuts.length; k++) { const sp = span(cuts[k], k + 1 < cuts.length ? cuts[k + 1] : n); if (sp) out.push({ t0: sp[0], t1: sp[1] }); }
        if (out.length) return out;
      }
      return [{ t0: t[0], t1: t[1] }];
    }
    function play() {
      if (!st.s) return;
      st.playing = true;
      const g = ++gen; st.plan = steps(); st.k = st.k && st.k < st.plan.length ? st.k : 0; st.cycle = 0;
      draw(); runStep(g);
    }
    function runStep(g) {
      if (g !== gen || !st.playing) return;
      const step = st.plan[st.k]; if (!step) return afterAyah();
      const t0real = performance.now();
      const done = () => { if (g !== gen) return; cancelAnimationFrame(raf); au.pause(); afterStep(g, step, (performance.now() - t0real) / 1000); };
      st.lit = !step.word && (hlMode() === 'ayah' || (hlMode() === 'word' && !wordTimes(st.i)));
      if (step.word != null) mark(step.word); else mark(-1);
      if (step.t0 != null) {
        // a stretch of the reciter's whole-surah recording, with the words lit from the real timing
        const k = recKey(), src = TIDX[k] + pad(st.s) + '.mp3';
        if (!au.src.endsWith(src)) au.src = src;
        au.playbackRate = st.speed; au.preservesPitch = true;
        const wt = wordTimes(st.i), go = () => {
          au.currentTime = step.t0 / 1000;
          au.play().then(() => {
            const tick = () => {
              if (g !== gen) return;
              const ms = au.currentTime * 1000;
              if (ms >= step.t1 - 15 || au.ended) return done();
              if (step.word == null && hlMode() === 'word' && wt) { let j = -1; for (let q = 0; q < wt.length; q += 2) { if (wt[q + 1] <= ms + 40) j = wt[q] - 1; else break; } if (j !== st.wi) mark(j); }
              raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
          }).catch(() => { if (g === gen) { st.playing = false; draw(); } });
        };
        if (au.readyState >= 1) go(); else { au.onloadedmetadata = () => { au.onloadedmetadata = null; if (g === gen) go(); }; au.load(); }
        return;
      }
      // no timing: the ayah file of everyayah (whole ayah lit) or a licensed word file; inside Klassi never everyayah
      if (KM && step.word == null) { draw(); return done(); }
      au.onended = done;
      au.src = step.word != null ? wordAudio(st.s, st.i, step.word + 1) : ayahAudio(st.s, st.i);
      au.playbackRate = st.speed; au.preservesPitch = true;
      draw();
      au.play().catch(() => { if (g === gen) { st.playing = false; draw(); } });
    }
    function afterStep(g, step, secs) {
      const next = () => {
        if (g !== gen) return;
        st.cycle++;
        if (st.cycle < (st.echo ? st.echoN : 1)) return runStep(g);
        st.cycle = 0; st.k++;
        if (st.k < st.plan.length) return runStep(g);
        st.k = 0; afterAyah();
      };
      if (st.echo) {
        // students repeat: a clear sign and a bar that runs out, as long as the reciter took × the chosen factor
        const dur = Math.max(1.2, secs * st.echoX);
        mark(-1); text.classList.remove('aon');
        $('klEchoN').textContent = st.echoN > 1 ? `${num(st.cycle + 1)} / ${num(st.echoN)}` : '';
        $('klEcho').hidden = false; const bar = $('klEchoBar');
        bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth;
        bar.style.transition = `width ${dur}s linear`; bar.style.width = '0%';
        timer = setTimeout(() => { $('klEcho').hidden = true; next(); }, dur * 1000);
        return;
      }
      if (step.word != null) { timer = setTimeout(next, 300 / st.speed); return; }
      next();
    }
    function afterAyah() {
      if (!st.playing) return;
      st.done++;
      if (st.done < st.rep) { st.k = 0; st.wi = -1; return play(); }
      st.done = 0;
      if (st.i < st.b) { go(st.i + 1, true); } else { st.playing = false; st.wi = -1; stopAudio(); draw(); }
    }
    function go(i, keepPlaying) {
      const was = st.playing;
      stopAudio(); st.i = Math.max(st.a, Math.min(st.b, i)); st.wi = -1; st.done = 0; st.k = 0;
      st.playing = keepPlaying && was;
      draw(); if (st.playing) play();
    }
    // restart the current ayah with new settings, keeping play or pause
    const replan = () => { const p = st.playing; stopAudio(); st.playing = false; st.k = 0; st.wi = -1; draw(); if (p) play(); };

    // ---------- side panel: tafsir of the ayah on the board, or search (the board keeps its ayah) ----------
    function openSide(mode, at) {
      side.mode = mode; side.at = at || null; $('ksT').dataset.at = '';
      kl.classList.add('side'); $('klSide').hidden = false; drawSide(); fit();
    }
    function closeSide() { side.mode = null; kl.classList.remove('side'); $('klSide').hidden = true; fit(); }
    async function drawSide() {
      const b = $('ksB');
      if (side.mode === 'tafsir') {
        const [s, a] = side.at || [st.s, st.i]; if (!s) return;
        $('ksT').textContent = `📚 ${R.sname(s)} · ${T.ayah} ${num(a)}`;
        b.innerHTML = `<p class="kl-note">${T.loading}</p>`;
        try {
          const t = await tafsirOf(s);
          const g = (t.g[a - 1] || '').split('\n').map(l => l.trim()).filter(Boolean);
          const ar = st.tafLang !== 'en', en = st.tafLang !== 'ar', v = R.Q[s - 1].v[a - 1] || [];
          // inside Klassi: al-Mukhtasar (QuranEnc) only; al-Muyassar's commercial terms are not clear yet
          b.innerHTML = (ar ? `${KM ? '' : `<h4>${T.muyassar}</h4><p class="ks-tf">${esc(t.m[a - 1] || '')}</p>`}${t.k ? `<h4>${T.mukhtasar}</h4><p class="ks-tf">${esc(t.k[a - 1] || '')}</p>` : ''}<h4>${T.meanings}</h4>
            ${g.length ? `<dl class="ks-mn">${g.map(l => { const i = l.indexOf(':'); return i > 0 ? `<dt>${esc(l.slice(0, i))}</dt><dd>${esc(l.slice(i + 1))}</dd>` : `<dd>${esc(l)}</dd>`; }).join('')}</dl>` : `<p class="kl-small">${T.noMeanings}</p>`}
            <p class="kl-small">${KM ? T.tafSrc.replace(/^[^·]*· /, '') : T.tafSrc}</p>` : '') +
            (en && v[1] ? `<div class="ks-en" dir="ltr" lang="en"><h4>${T.enNotes}</h4><p class="ks-tf">${esc(v[1])}</p>${v[3] ? `<p class="ks-fn">${esc(v[3])}</p>` : ''}<p class="kl-small">Rowwad Translation Center · QuranEnc.com v1.0.22</p></div>` : '');
        } catch (e) { b.innerHTML = `<p class="kl-note">${T.netErr}</p>`; }
        return;
      }
      if (side.mode === 'rules') {
        $('ksT').textContent = `📜 ${T.rulesIn} · ${R.sname(st.s)} ${num(st.i)}`;
        const used = new Set(), t = document.createElement('span');
        (W[st.i] || []).forEach((w, j) => { t.innerHTML = TJW[`${st.s}:${st.i}:${j + 1}`] || ''; t.querySelectorAll('[class^="t-"]').forEach(x => used.add(x.className.slice(2))); });
        const M = window.MATN || {}, rules = TJ.filter(r => used.has(r[0]));
        b.innerHTML = rules.length ? rules.map(r => {
          const secs = (RULE_MATN[r[0]] || []).map(([m, title]) => { const sec = (M[m] || []).find(x => x.t === title); return sec ? { m, sec } : null; }).filter(Boolean);
          return `<section class="ks-rule${side.rule === r[0] ? ' on' : ''}" data-r="${r[0]}"><h4><b class="t-${r[0]}">●</b> ${lang === 'ar' ? r[1] : r[2]}</h4>
            ${secs.map(({ m, sec }) => `<p class="kl-small">${T.fromMatn}: ${T[m]} · ${esc(sec.t)}</p><div class="ks-matn" dir="rtl">${sec.l.map(l => `<p><span>${esc(l[1])}</span><span>${esc(l[2])}</span><i>${num(l[0])}</i></p>`).join('')}</div>`).join('')}</section>`;
        }).join('') + `<p class="kl-small">${T.rulesNote}</p>` : `<p class="kl-note">${T.noRules}</p>`;
        const on = b.querySelector('.ks-rule.on'); if (on) on.scrollIntoView({ block: 'start' });
        return;
      }
      if (side.mode === 'search') {
        $('ksT').textContent = `🔍 ${T.search}`;
        if (!b.querySelector('#ksQ')) {
          b.innerHTML = `<input type="search" id="ksQ" dir="rtl" placeholder="${T.srchPh}"><div id="ksR"></div>`;
          let tm = null; $('ksQ').oninput = () => { clearTimeout(tm); tm = setTimeout(() => runSearch($('ksQ').value), 300); };
        }
        if ($('ksQ').value !== side.q) { $('ksQ').value = side.q; runSearch(side.q); }
        $('ksQ').focus();
      }
    }
    let sseq = 0;
    async function runSearch(q) {
      side.q = q = (q || '').trim(); const my = ++sseq, box = $('ksR'); if (!box) return;
      if (!q) { box.innerHTML = ''; return; }
      box.innerHTML = `<p class="kl-small">${T.loading}</p>`;
      try { side.res = await window.RafiqSearch.find(q); } catch (e) { box.innerHTML = `<p class="kl-small">${T.netErr}</p>`; return; }
      if (my !== sseq) return;
      side.shown = 0;
      box.innerHTML = side.res.hits.length ? `<p class="ks-n">${T.srchN(num(side.res.hits.length))}</p>` : `<p class="kl-small">${T.srchNone}</p>`;
      moreResults();
    }
    async function moreResults() {
      const box = $('ksR'), r = side.res, part = r.hits.slice(side.shown, side.shown + 20); side.shown += part.length;
      box.querySelector('.ks-more')?.remove();
      box.insertAdjacentHTML('beforeend', part.map(([s, a]) => `<div class="ks-r" data-s="${s}" data-a="${a}"><div class="ks-rh"><b>${esc(R.sname(s))} · ${num(a)}</b>
          <span><button type="button" data-k="play">▶</button><button type="button" data-k="show">${T.show}</button><button type="button" data-k="tf">📚</button></span></div>
        <p class="ks-q">${window.RafiqSearch.mark(s, a, r.terms, esc)}</p><p class="ks-rt" data-tf="${s}:${a}"></p></div>`).join('')
        + (side.shown < r.hits.length ? `<button type="button" class="ks-more">${T.more}</button>` : ''));
      if (!hasTafsir) return;
      for (const s of [...new Set(part.map(h => h[0]))]) {
        try { const t = await tafsirOf(s); part.filter(h => h[0] === s).forEach(([, a]) => { const el = box.querySelector(`[data-tf="${s}:${a}"]`); if (el) el.textContent = (KM ? t.k : t.m)[a - 1] || ''; }); } catch (e) {}
      }
    }
    $('ksX').onclick = closeSide;
    $('klSide').onclick = async e => {
      if (e.target.closest('.ks-more')) { moreResults(); return; }
      const k = e.target.closest('[data-k]'), r = e.target.closest('.ks-r'); if (!k || !r) return;
      const s = +r.dataset.s, a = +r.dataset.a;
      if (k.dataset.k === 'tf') { openSide('tafsir', [s, a]); return; }
      // show (and play) the ayah on the board; the search stays open beside it
      await load(s, a, a); if (k.dataset.k === 'play') play();
    };

    // ---------- choose a surah and range inside the screen ----------
    function picker() {
      pause();
      const Q = R.Q;
      const d = document.createElement('dialog'); d.className = 'kl-pick';
      const sOpts = Q.map((q, k) => `<option value="${k + 1}" ${k + 1 === (st.s || 1) ? 'selected' : ''}>${num(k + 1)}. ${esc(lang === 'ar' ? q.n : q.t)}</option>`).join('');
      d.innerHTML = `<form><h2>${T.pick}</h2><label>${T.surah} <select id="pS">${sOpts}</select></label>
        <div class="kl-row"><label>${T.from} <select id="pA"></select></label><label>${T.to} <select id="pB"></select></label></div>
        <button class="kl-main" value="ok">${T.show}</button></form>`;
      document.body.append(d);
      const fill = (keep) => {
        const n = Q[+d.querySelector('#pS').value - 1].v.length;
        const o = sel => Array.from({ length: n }, (_, k) => `<option value="${k + 1}" ${k + 1 === sel ? 'selected' : ''}>${num(k + 1)}</option>`).join('');
        d.querySelector('#pA').innerHTML = o(keep ? st.a : 1); d.querySelector('#pB').innerHTML = o(keep ? st.b : Math.min(n, 5));
      };
      fill(!!st.s);
      d.querySelector('#pS').onchange = () => fill(false);
      d.querySelector('form').onsubmit = e => {
        e.preventDefault();
        const s = +d.querySelector('#pS').value; let a = +d.querySelector('#pA').value, b = +d.querySelector('#pB').value; if (b < a) [a, b] = [b, a];
        if (b - a + 1 > 40) b = a + 39;
        d.close(); d.remove(); load(s, a, b);
      };
      d.showModal();
    }
    async function loadTiming(s) {
      const k = recKey(); if (!TIDX[k] || TIM[k + s]) return;
      try { TIM[k + s] = await getJSON(`data/timing/${k}/${pad(s)}.json`); } catch (e) { TIM[k + s] = null; }
    }
    async function load(s, a, b) {
      stopAudio(); st.playing = false;
      text.innerHTML = `<span class="kl-note">${T.loading}</span>`;
      try { for (let k = a; k <= b; k++) W[k] = await ayahWords(s, k); }
      catch (e) { text.innerHTML = `<span class="kl-note">${T.netErr}</span>`; return; }
      Object.assign(st, { s, a, b, i: a, wi: -1, done: 0, k: 0 });
      await Promise.all([loadTiming(s), hasPages ? loadTajweed(s, a, b) : null]);
      draw();
    }

    // ---------- controls ----------
    $('kPlay').onclick = () => st.playing ? pause() : play();
    $('kNext').onclick = () => go(st.i + 1, true);
    $('kPrev').onclick = () => go(st.i - 1, true);
    $('kAgain').onclick = () => { st.done = 0; st.k = 0; go(st.i, false); play(); };
    $('kRep').onchange = e => { st.rep = +e.target.value; };
    $('kSpeed').onchange = e => { st.speed = +e.target.value; au.playbackRate = st.speed; };
    $('kHide').onchange = e => { st.lvl = +e.target.value; draw(); };
    $('kRec').onchange = async e => { R.P.reciter = e.target.value; const p = st.playing; pause(); au.removeAttribute('src'); await loadTiming(st.s); draw(); if (p) play(); };
    $('kPick').onclick = picker;
    $('kTaf').onclick = () => CMDS[side.mode === 'tafsir' ? 'tafsir_off' : 'tafsir_on']();
    $('kTr').onclick = () => CMDS[st.tr ? 'translation_off' : 'translation_on']();
    $('kRules').onclick = () => CMDS[side.mode === 'rules' ? 'rules_off' : 'rules_on']();
    $('kSrch').onclick = () => CMDS[side.mode === 'search' ? 'search_close' : 'search_open']();
    $('kSet').onclick = () => { st.panel = !st.panel; draw(); showBar(); };
    $('kHl').onchange = e => CMDS['hl_' + e.target.value]();
    $('kEcho').onclick = () => CMDS[st.echo ? 'echo_off' : 'echo_on']();
    $('kEchoU').onchange = e => { st.echoUnit = e.target.value; replan(); };
    $('kEchoX').onchange = e => { st.echoX = +e.target.value; };
    $('kEchoN').onchange = e => { st.echoN = +e.target.value; };
    $('kWords').onclick = () => CMDS[st.words ? 'word_off' : 'word_on']();
    $('kThen').onchange = e => { st.thenAyah = e.target.checked; replan(); };
    $('kTj').onclick = () => CMDS[st.tj ? 'tajweed_off' : 'tajweed_on']();
    if ($('kTjOnly')) $('kTjOnly').onchange = e => { st.tjOnly = e.target.value; draw(); };
    $('kLeg').onclick = () => { st.legend = !st.legend; draw(); };
    text.onclick = e => {
      if (side.mode === 'rules') { const c = e.target.closest('[class^="t-"]'); if (c) { side.rule = c.className.slice(2); drawSide(); } }
      const w = e.target.closest('.kw'); if (!w || st.playing) return;
      const j = +w.dataset.j; mark(j);
      const wt = wordTimes(st.i);
      if (wt) { // the word alone, cut from the recording by its real timing
        st.words = true; const step = steps().find(x => x.word === j); st.words = false;
        if (!step) return;
        stopAudio(); const g = gen, src = TIDX[recKey()] + pad(st.s) + '.mp3';
        if (!au.src.endsWith(src)) au.src = src;
        au.playbackRate = st.speed;
        const go = () => { au.currentTime = step.t0 / 1000; mark(j); au.play().then(() => { const tick = () => { if (g !== gen) return; if (au.currentTime * 1000 >= step.t1 - 15 || au.ended) { au.pause(); mark(-1); return; } raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); }).catch(() => {}); };
        if (au.readyState >= 1) go(); else { au.onloadedmetadata = () => { au.onloadedmetadata = null; if (g === gen) go(); }; au.load(); }
        return;
      }
      if (!WORD_AUDIO) return;
      au.src = wordAudio(st.s, st.i, W[st.i][j][3]); au.playbackRate = st.speed; au.onended = null; au.play().catch(() => {});
    };
    addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); $('kPlay').click(); } if (e.key === 'ArrowLeft') (lang === 'ar' ? $('kNext') : $('kPrev')).click(); if (e.key === 'ArrowRight') (lang === 'ar' ? $('kPrev') : $('kNext')).click(); });

    // ---------- commands from Klassi (this mode only, Klassi's origin only) ----------
    const CMDS = {
      play: () => play(), pause: () => pause(), next: () => go(st.i + 1, true), prev: () => go(st.i - 1, true),
      repeat: () => { st.done = 0; st.k = 0; go(st.i, false); play(); },
      hide_words: () => { st.lvl = Math.min(3, st.lvl + 1); draw(); }, show_words: () => { st.lvl = 0; draw(); },
      echo_on: () => { st.echo = true; replan(); }, echo_off: () => { st.echo = false; replan(); },
      tajweed_on: () => { if (!hasPages) return; st.tj = true; draw(); }, tajweed_off: () => { st.tj = false; draw(); },
      tafsir_ar: () => { st.tafLang = 'ar'; drawSide(); }, tafsir_en: () => { st.tafLang = 'en'; drawSide(); }, tafsir_both: () => { st.tafLang = 'both'; drawSide(); },
      tafsir_on: () => { if (hasTafsir) { openSide('tafsir'); draw(); } }, tafsir_off: () => { if (side.mode === 'tafsir') closeSide(); draw(); },
      translit_on: () => { st.tl = true; st.tr = true; draw(); }, translit_off: () => { st.tl = false; draw(); },
      hl_word: () => { st.hl = 'word'; replan(); }, hl_ayah: () => { st.hl = 'ayah'; replan(); }, hl_off: () => { st.hl = 'off'; mark(st.wi); replan(); },
      translation_on: () => { st.tr = true; draw(); }, translation_off: () => { st.tr = false; draw(); },
      rules_on: () => { if (!hasPages) return; st.tj = true; side.rule = null; openSide('rules'); draw(); }, rules_off: () => { if (side.mode === 'rules') closeSide(); draw(); },
      search_open: m => { if (m && typeof m.q === 'string') side.q = m.q; openSide('search'); draw(); }, search_close: () => { if (side.mode === 'search') closeSide(); draw(); },
      word_on: () => { if (!(synced() || WORD_AUDIO)) return; st.words = true; replan(); }, word_off: () => { st.words = false; replan(); }
    };
    // Display commands only: from Klassi's site, or from Klassi.html opened as a file on the teacher's computer
    // (file:// pages have origin "null"). A sandboxed page also has origin "null", so "null" is taken only when the
    // browser says the parent really is a file (location.ancestorOrigins, Chrome and Safari); Firefox cannot tell.
    const ANC = location.ancestorOrigins;
    const fileParent = !ANC || !ANC.length || ANC[0] === 'file://';
    addEventListener('message', e => {
      if (!(io.ORIGINS.includes(e.origin) || (e.origin === 'null' && fileParent)) || e.source !== window.parent) return;
      const m = e.data;
      if (!m || m.type !== 'klassi-cmd' || m.v !== 1 || !Object.prototype.hasOwnProperty.call(CMDS, m.cmd)) return;
      CMDS[m.cmd](m);
    });

    // ---------- start: timing index and pages are optional (data/ may be missing) ----------
    (async () => {
      [TIDX, META] = await Promise.all([getJSON('data/timing/index.json').catch(() => ({})), getJSON('data/meta.json').catch(() => null)]);
      [hasPages, hasTafsir] = await Promise.all(['data/pages/001.json', 'data/tafsir/001.json'].map(u => fetch(u, { method: 'HEAD' }).then(r => r.ok).catch(() => false)));
      hasPages = hasPages && !!META;
      fillRec();
      const v = io.validate(R.Q, qs);
      if (qs.get('surah') && !v.err) await load(v.s, v.a, v.b); else { text.innerHTML = `<span class="kl-note">${T.pick}</span>`; draw(); picker(); }
      if (qs.get('tafsir') === '1') CMDS.tafsir_on(); else if (qs.has('q')) CMDS.search_open(); else if (qs.get('rules_panel') === '1') CMDS.rules_on();
      if (!pin) kl.classList.add('bare'); // starts hidden: the ⌄ button, a touch or the mouse at the top shows it
    })();
    io.post({ type: 'rafiq-ready', v: 1, mode: 'class' });
    window.RafiqClass.state = st; window.RafiqClass.cmd = c => CMDS[c] && CMDS[c](); // for tests
  }
  window.RafiqClass = { start };
})();

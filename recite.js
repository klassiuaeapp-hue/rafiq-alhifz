// The recite-and-check screen, shared by embed mode (Klassi iframe) and linked assignments (#klassi=).
// Listen → recite (text hidden or shown) → automatic check on this device → retry → send.
(function () {
  const C = window.RAFIQ_CONFIG;
  const TX = {
    ar: {
      listen: '🔊 استمع للقارئ', stop: '⏹ إيقاف', times: 'مرات', showText: '👁 إظهار النص', hideText: '🙈 إخفاء النص', help: '💡 مساعدة في القراءة', hideHelp: '💡 إخفاء المساعدة',
      step1: '١. استمع', step2: '٢. سمّع من حفظك', step3: '٣. النتيجة',
      record: '🎙️ ابدأ التسجيل', checkBtn: '✅ صحّح الآيات اللي قرأتها', checkHint: 'تقدر تسمع تسجيلك الأول، وبعدين اضغط «صحّح» عشان تشوف أخطاءك.', noFormat: 'متصفحك لا يدعم التسجيل، استخدم Chrome أو Safari', practice: '🎯 تمرّن (مش هيتبعت)', final: '✅ التسميع النهائي', finalNote: 'تمرّن براحتك. التسميع النهائي بس هو اللي بيتقيّم ويتبعت للمعلم.', practiceDone: 'ده تمرين ومش هيتبعت. لما تبقى جاهز اضغط «التسميع النهائي».', stopRec: '⏹ أنهِ التسجيل', again: '🔁 سجّل مرة أخرى', send: '📤 أرسل للمعلم', resend: '📤 أعد الإرسال', cancel: 'إلغاء',
      graded: 'سيُقيَّم: ', hifz: 'الحفظ', notPresent: 'غير موجود في هذه الآيات: ', maxTime: 'الحد الأقصى {m} دقائق.',
      preparing: 'بيتم تجهيز المصحّح… مرة واحدة بس ({p})', analyzing: 'جارٍ تصحيح تلاوتك على جهازك…',
      asrErr: 'تعذّر تصحيح التسجيل. حاول مرة أخرى، وتأكد من الاتصال بالإنترنت أول مرة.',
      noMic: 'لا يمكن الوصول إلى الميكروفون. اسمح للصفحة باستخدامه ثم حاول مرة أخرى.', noMicEn: 'Cannot access the microphone. Allow it for this page, then try again.',
      score: 'الدرجة', hifzPct: 'الحفظ', tajweedPct: 'التجويد', needsTeacher: 'يحتاج مراجعة المعلم', notAuto: 'لا يُصحَّح آلياً حالياً، والمعلم يراجعه من تسجيلك',
      disclaimer: 'التصحيح الآلي للحفظ، والمعلم يراجع عند الحاجة.', lowConf: 'ثقة التصحيح منخفضة: ', yourRec: 'تسجيلك (المحاولة {n})',
      sending: 'جارٍ الإرسال…', acked: '✓ وصل للمعلم', notAcked: 'لم يتأكد الإرسال، حاول مرة أخرى', queued: 'سيُرسل عند عودة الإنترنت', sentOk: '✓ تم الإرسال',
      kinds: { word_missing: 'ناقصة', word_added: 'زائدة', word_wrong: 'خطأ', letter: 'خطأ حرف', order: 'ترتيب', skipped_ayah: 'آية متروكة', unsure: 'غير متأكد' },
      ayah: 'آية', word: 'كلمة', locations: 'موضع', noErrors: 'لا توجد أخطاء في الحفظ. أحسنت!', openLesson: 'شرح الحكم',
      reasons: { too_quiet: 'الصوت منخفض جداً', noisy: 'يوجد ضوضاء', clipping: 'الصوت مرتفع ومشوّش', too_short: 'التسجيل قصير مقارنة بالمطلوب', unclear_speech: 'كلمات كثيرة غير واضحة' },
      rs: { great: 'ممتاز! ما شاء الله', good: 'كويس، راجع الأخطاء اللي تحت', low: 'محتاج تراجع الآيات دي تاني', errs: 'عدد الأخطاء: {n}', playAll: '▶️ اسمع تسجيلك', pause: '⏸ إيقاف مؤقت', tip: 'دوس على أي كلمة عشان تسمعها من تسجيلك', ok: 'صح', list: 'أخطاؤك', expected: 'الصح:', heard: 'اللي اتسمع:', mine: '▶️ اسمع نفسي', reciter: '🔊 اسمع القارئ', unsureT: 'كلمات المصحّح مش متأكد منها', unsureNote: 'المصحّح مش متأكد من الكلمات دي، فمش محسوبة غلط. اسمعها من تسجيلك وقارنها بالقارئ، ولو التسجيل رايح للمعلم هو كمان هيسمعها.' },
      tooLong: 'وصلت للحد الأقصى، تم إيقاف التسجيل.',
      live: '⚡ صحّحني وأنا بقرأ', liveHint: 'الكلمة الصح بتنوّر أخضر، واللي غلطت فيها بتتلوّن أحمر وتحتها اللي اتسمع منك. التلوين بيتأخر ثواني ورا صوتك.', liveLoad: 'بيتجهّز التصحيح اللحظي…'
    },
    en: {
      listen: '🔊 Listen to the reciter', stop: '⏹ Stop', times: 'times', showText: '👁 Show text', hideText: '🙈 Hide text', help: '💡 Reading help', hideHelp: '💡 Hide help',
      step1: '1. Listen', step2: '2. Recite from memory', step3: '3. Result',
      record: '🎙️ Start recording', checkBtn: '✅ Check the ayahs I recited', checkHint: 'You can listen to your recording first, then press «Check» to see your mistakes.', noFormat: 'Your browser cannot record in a supported format. Please use Chrome or Safari.', practice: '🎯 Practice (not sent)', final: '✅ Final recitation', finalNote: 'Practise as much as you like. Only the final recitation is graded and sent to your teacher.', practiceDone: 'This was practice and is not sent. When you are ready, press “Final recitation”.', stopRec: '⏹ Finish recording', again: '🔁 Record again', send: '📤 Send to teacher', resend: '📤 Send again', cancel: 'Cancel',
      graded: 'Graded on: ', hifz: 'Memorization', notPresent: 'Not in these verses: ', maxTime: 'Up to {m} minutes.',
      preparing: 'Preparing the checker… first time only ({p})', analyzing: 'Checking your recitation on this device…',
      asrErr: 'Could not check the recording. Try again; the first time needs internet.',
      noMic: 'لا يمكن الوصول إلى الميكروفون. اسمح للصفحة باستخدامه ثم حاول مرة أخرى.', noMicEn: 'Cannot access the microphone. Allow it for this page, then try again.',
      score: 'Score', hifzPct: 'Memorization', tajweedPct: 'Tajweed', needsTeacher: 'Teacher will review', notAuto: 'Not checked automatically yet; your teacher reviews it from your recording',
      disclaimer: 'Automatic check of memorization; your teacher reviews when needed.', lowConf: 'Low confidence: ', yourRec: 'Your recording (attempt {n})',
      sending: 'Sending…', acked: '✓ Received by your teacher', notAcked: 'Sending not confirmed, try again', queued: 'Will be sent when you are back online', sentOk: '✓ Sent',
      kinds: { word_missing: 'missing', word_added: 'extra', word_wrong: 'wrong', letter: 'letter', order: 'order', skipped_ayah: 'skipped verse', unsure: 'not sure' },
      ayah: 'verse', word: 'word', locations: 'places', noErrors: 'No memorization mistakes. Well done!', openLesson: 'Lesson',
      reasons: { too_quiet: 'Very quiet', noisy: 'Background noise', clipping: 'Too loud and distorted', too_short: 'Recording is short for this passage', unclear_speech: 'Many words were unclear' },
      rs: { great: 'Excellent!', good: 'Good, review the mistakes below', low: 'Review these verses again', errs: 'Mistakes: {n}', playAll: '▶️ Play my recording', pause: '⏸ Pause', tip: 'Tap any word to hear it from your recording', ok: 'correct', list: 'Your mistakes', expected: 'Correct:', heard: 'Heard:', mine: '▶️ Hear myself', reciter: '🔊 Hear the reciter', unsureT: 'Words the checker is not sure about', unsureNote: 'The checker is not sure about these words, so they are not counted as mistakes. Hear them in your recording and compare with the reciter; if the recording goes to your teacher, they will listen too.' },
      tooLong: 'Time limit reached; recording stopped.',
      live: '⚡ Correct me while I read', liveHint: 'Right words turn green; a word you got wrong turns red with what was heard under it. Colors follow your voice by a few seconds.', liveLoad: 'Preparing live correction…'
    }
  };

  let SIMPLE = null, UTH = null;
  const loadJSON = (u) => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); });
  async function data() {
    if (!SIMPLE) SIMPLE = await loadJSON('simple.json');
    if (!UTH) UTH = await loadJSON('uthmani.json');
  }
  // the page's one speech engine (app.js): never a second copy of the model in memory
  const asr = (pcm, onProg, live) => window.RafiqASR.run(pcm, { onProg, live });
  async function toPCM(blob) {
    const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const ab = await blob.arrayBuffer();
    // decode at the device rate, then resample to 16 kHz mono
    const tmp = new (window.AudioContext || window.webkitAudioContext)();
    const buf = await new Promise((ok, no) => tmp.decodeAudioData(ab, ok, no));
    tmp.close && tmp.close();
    const len = Math.max(1, Math.ceil(buf.duration * 16000));
    const off = new Ctx(1, len, 16000);
    const src = off.createBufferSource(); src.buffer = buf; src.connect(off.destination); src.start();
    const out = await off.startRendering();
    return out.getChannelData(0).slice();
  }
  // 16 kHz mono PCM → 16-bit WAV (players know its length and can seek in it)
  function wav(pcm) {
    const b = new DataView(new ArrayBuffer(44 + pcm.length * 2)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); b.setUint32(4, 36 + pcm.length * 2, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, 16000, true); b.setUint32(28, 32000, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, pcm.length * 2, true);
    for (let i = 0; i < pcm.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i])) * 0x7fff, true);
    return new Blob([b], { type: 'audio/wav' });
  }
  // loudness, noise and clipping, from 20 ms frames
  function quality(pcm) {
    const f = 320, rms = [];
    let clip = 0;
    for (let i = 0; i + f <= pcm.length; i += f) { let s = 0; for (let j = i; j < i + f; j++) { const x = pcm[j]; s += x * x; if (Math.abs(x) > 0.99) clip++; } rms.push(Math.sqrt(s / f)); }
    if (!rms.length) return { level: -100, snr: 0, clip: 0, seconds: 0 };
    const sorted = rms.slice().sort((a, b) => a - b), q = p => sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))];
    const db = x => 20 * Math.log10(Math.max(x, 1e-6));
    return { level: db(q(0.9)), snr: db(q(0.9)) - db(q(0.1)), clip: clip / pcm.length, seconds: pcm.length / 16000 };
  }
  function confidence(qa, hz) {
    let c = 1; const reasons = [];
    if (qa.level < -40) { c -= 0.4; reasons.push('too_quiet'); }
    if (qa.snr < 12) { c -= 0.3; reasons.push('noisy'); }
    if (qa.clip > 0.01) { c -= 0.1; reasons.push('clipping'); }
    if (qa.seconds < 0.35 * hz.words_total * 0.6) { c -= 0.4; reasons.push('too_short'); }
    if (hz.heard_words && hz.unclear > 0.4) { c -= 0.3; reasons.push('unclear_speech'); }
    return { confidence: Math.max(0, Math.min(1, Math.round(c * 100) / 100)), reasons };
  }
  // word start times spread inside each piece the model read, by word length; and the piece of every word
  function wordTimes(chunks) {
    const times = [], segs = [];
    (chunks || []).forEach((c, k) => {
      const ws = c.text.trim().split(/\s+/).filter(Boolean);
      const s = c.start || 0, e = c.end != null ? c.end : s + ws.length * 0.6;
      const len = ws.map(w => Math.max(1, w.replace(/[\u064B-\u0652\u0670]/g, '').length)), all = len.reduce((x, y) => x + y, 0);
      let at = 0;
      ws.forEach((w, i) => { times.push(s + (e - s) * at / Math.max(1, all)); segs.push(k); at += len[i]; });
    });
    return { times, segs };
  }
  // Words marked wrong or missing are listened to again: the model is shown the expected word in that piece of the
  // recording and says how likely it sounds (asr-core.js wordScores). A word that sounds likely is "not sure"
  // (the teacher listens) instead of a mistake. Measured on 540 real recitations: real mistakes score far below
  // UNSURE_SCORE, the model's own mishearings mostly above it (README, «Accuracy»).
  async function doubtful(hz) {
    if (!window.RafiqASR.verify) return null;
    const bySeg = {}; let lastSeg = 0;
    hz.marks.forEach(m => { if (m.ayah == null) return; const g = m.seg != null ? m.seg : lastSeg; lastSeg = g; (bySeg[g] ||= []).push(m); });
    const items = Object.entries(bySeg).filter(([, ms]) => ms.some(m => m.kind !== 'ok')).map(([g, ms]) => ({ seg: +g, ms }));
    if (!items.length) return null;
    const scores = await window.RafiqASR.verify(items.map(it => ({ seg: it.seg, words: it.ms.map(m => m.text) })));
    const out = new Set(), lim = C.UNSURE_SCORE != null ? C.UNSURE_SCORE : -8;
    items.forEach((it, i) => (scores[i] || []).forEach((v, q) => { const m = it.ms[q]; if (v != null && m.kind !== 'ok' && v > lim) out.add(m.ayah + ':' + m.word); }));
    return out;
  }
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  /**
   * mount(el, opts)
   * opts: { R (app API), s, a, b, rubric, lang, assignment, onSubmit(result, blob) → Promise<'acked'|'timeout'|'queued'|'sent'>, onCancel() }
   */
  async function mount(el, o) {
    const R = o.R, lang = o.lang === 'en' ? 'en' : 'ar', T = { ...TX[lang] };
    // standalone in another interface language (i18n/<code>.js): its words over the English ones
    const PK = lang === 'en' && window.RafiqCore && window.RafiqCore.PACK && window.RafiqCore.PACK.recite;
    if (PK) for (const k in PK) T[k] = PK[k] && typeof PK[k] === 'object' && !Array.isArray(PK[k]) ? { ...T[k], ...PK[k] } : PK[k];
    const tx = (k, p = {}) => String(T[k]).replace(/\{(\w+)\}/g, (_, x) => R.num(p[x]));
    const RULES = window.RafiqTajweed.RULES;
    await data();
    const Q = R.Q, { s, a, b } = o, rubric = o.rubric;
    const disp = Q[s - 1].v.slice(a - 1, b);
    const ref = []; for (let i = a; i <= b; i++) ref.push({ ayah: i, text: SIMPLE[s - 1][i - 1] });
    const uth = []; for (let i = a; i <= b; i++) uth.push({ ayah: i, text: UTH[s - 1][i - 1] });
    const where = window.RafiqTajweed.locate(uth);
    const present = rubric.rules.filter(k => where[k].length), notPresent = rubric.rules.filter(k => !where[k].length);
    const proctorOn = !!(rubric.proctor && rubric.proctor.on);
    const task = !!o.onSubmit;
    // o.hideText: a test asks for this passage from memory (quiz.js), so the text starts hidden
    let showText = !o.hideText && (!proctorOn || task), help = false, attempts = 0, practiceCount = 0, finalRec = false, last = null, mr = null, stream = null, timer = null, proctor = null, sending = false;

    el.innerHTML = `<div class="rc"><div class="rc-colA">
      <h1>${R.esc(R.sname(s))} <span>${R.num(a)}${b > a ? '–' + R.num(b) : ''}</span></h1>
      <p class="rc-graded">${T.graded}${[T.hifz, ...present.map(k => RULES[k][lang === 'ar' ? 0 : 1])].join(' + ')}${notPresent.length ? `<br><small>${T.notPresent}${notPresent.map(k => RULES[k][lang === 'ar' ? 0 : 1]).join('، ')}</small>` : ''}</p>
      <div class="rc-text" id="rcText"></div>
      <div class="rc-row"><button class="rc-btn rc-ghost" id="rcShow"></button><button class="rc-btn rc-ghost" id="rcHelp">${T.help}</button></div>
      <label class="rc-live" id="rcLiveL"><input type="checkbox" id="rcLive"${C.LOW_END ? '' : ' checked'}> ${T.live}</label><p class="rc-note" id="rcLiveH">${T.liveHint}</p>
      </div><div class="rc-colB">
      <h2>${T.step1}</h2>
      <div class="rc-row"><button class="rc-btn" id="rcPlay">${T.listen}</button><select id="rcRep" aria-label="${T.times}">${[1, 2, 3, 5].map(n => `<option value="${n}">${R.num(n)} ${T.times}</option>`).join('')}</select><button class="rc-btn rc-ghost" id="rcStop">${T.stop}</button></div>
      <h2>${T.step2}</h2>
      <div id="rcProctor"></div>
      ${task ? `<p class="rc-note">${T.finalNote}</p><button class="rc-btn rc-prac" id="rcPrac">${T.practice}</button>` : ''}
      <button class="rc-btn rc-rec" id="rcRec">${task ? T.final : T.record}</button>
      <p class="rc-note" id="rcTimer">${tx('maxTime', { m: Math.round(C.MAX_SECONDS / 60) })}</p>
      <div id="rcMe" hidden><p class="rc-note" id="rcMeL"></p><audio controls id="rcAudio"></audio></div>
      <div id="rcRes"></div>
      <div class="rc-row"><button class="rc-btn rc-send" id="rcSend" hidden>${T.send}</button></div>
      <p class="rc-status" id="rcStatus" role="status"></p>
      ${o.onSubmit ? `<p class="rc-note">${T.disclaimer}</p>` : ''}
      ${o.onCancel ? `<div class="rc-row"><button class="rc-btn rc-ghost" id="rcCancel">${T.cancel}</button></div>` : ''}
    </div></div>`;
    const $ = id => el.querySelector('#' + id);
    const wide = () => getComputedStyle(el.querySelector('.rc')).display === 'grid'; // two columns: text beside the controls and the result
    // ---------- live correction while reciting: the words so far are checked every few seconds on this device ----------
    const WQ = /^[\u06D6-\u06DC\u06DE\u06E9]+$/, LW = [];
    disp.forEach((x, i) => { const u = x[0].split(/\s+/).filter(t => t && !WQ.test(t)), r = ref[i].text.split(/\s+/).filter(t => t && !WQ.test(t)); (u.length === r.length ? u : r).forEach((d, k) => LW.push({ d, r: r[k], ay: a + i, st: '' })); });
    let live = null, liveTimer = null;
    const liveWanted = () => !(task && finalRec) && $('rcLive') && $('rcLive').checked;
    if (!task) setTimeout(() => asr(new Float32Array(8000)).catch(() => {}), 500); // loads the model in the background
    function drawLive() {
      const hide = !showText; let nx = 0; LW.forEach((w, k) => { if (w.st === 'ok') nx = k + 1; });
      let html = '', ay = LW.length ? LW[0].ay : a;
      // the ayah number turns green with a tick once every word of it was heard right, red when it has a mistake
      const mk = n => { const ws = LW.filter(w => w.ay === n), bad = ws.some(w => w.st === 'wrong'), done = ws.every(w => w.st);
        return ` <span class="mark ${done ? (bad ? 'ay-bad' : 'ay-ok') : ''}">﴿${R.num(n)}﴾${done ? (bad ? '✗' : '✓') : ''}</span>`; };
      LW.forEach((w, k) => {
        if (w.ay !== ay) { html += `${mk(ay)}</p><p class="rc-q">`; ay = w.ay; }
        const cls = w.st === 'ok' ? 'lv-ok' : w.st === 'wrong' ? 'lv-bad' : k === nx ? 'lv-next' : '';
        const txt = hide && !w.st ? '<span class="rc-mask">•••</span>' : R.esc(w.d);
        html += `<span class="lv ${cls}">${txt}${w.st === 'wrong' && w.said ? `<small>${R.esc(w.said)}</small>` : ''}</span> `;
      });
      $('rcText').classList.remove('hidden', 'rc-marked');
      $('rcText').innerHTML = `<p class="rc-q">${html}${mk(ay)}</p>`;
      const nx2 = $('rcText').querySelector('.lv-next'); if (nx2) { const r = nx2.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 140) nx2.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    }
    function applyLive(text) {
      let lastOk = -1; LW.forEach((w, k) => { if (w.st === 'ok') lastOk = k; });
      const s0 = Math.max(0, lastOk - 6), slice = LW.slice(s0, s0 + 45);
      const res = window.compareRecitation(slice.map(w => w.r).join(' '), text).words;
      const m = []; let k = s0; for (const x of res) { if (!x.w) continue; m.push([k++, x.st, x.said]); }
      const good = st => st === 'ok' || st === 'vowel';
      const f = m.findIndex(x => good(x[1])); let l = -1; m.forEach((x, i) => { if (good(x[1])) l = i; });
      if (f < 0) return;
      // only between the first and the last word heard right: the edges of the window may be cut mid-word
      const after = i => m.slice(i + 1, l + 1).filter(x => good(x[1])).length;
      for (let i = 0; i <= l; i++) {
        const [idx, st, said] = m[i], w = LW[idx];
        if (w.st === 'ok') continue;
        // a right word counts when a neighbour is right too, or it follows the words already done (one stray match far ahead does not)
        if (good(st)) { if (i >= f && ((m[i - 1] && good(m[i - 1][1])) || (m[i + 1] && good(m[i + 1][1])) || idx === lastOk + 1)) { w.st = 'ok'; w.said = ''; } continue; }
        if (idx <= lastOk) continue;
        // skipped: missing after the words already done, and the reading went on (3 right words after it)
        if (st === 'missing') { if (lastOk >= 0 && after(i) >= 3) { w.st = 'wrong'; w.said = ''; } continue; }
        if (i > f) { w.miss = (w.miss || 0) + 1; w.said = said; if (w.miss >= 2) w.st = 'wrong'; } // a different word: red when two checks in a row agree
      }
      // words never heard between words already done, with 3 right words after them, were skipped (after two checks agree)
      let seenOk = false;
      for (let k = 0; k < LW.length; k++) {
        const w = LW[k]; if (w.st === 'ok') { seenOk = true; continue; }
        if (!seenOk || w.st) continue;
        let n = 0; for (let j = k + 1; j < LW.length && n < 3; j++) if (LW[j].st === 'ok') n++;
        if (n >= 3) { w.gap = (w.gap || 0) + 1; if (w.gap >= 2) w.st = 'wrong'; }
      }
    }
    // the microphone's samples, kept at 16 kHz while recording (the last 10 seconds: a longer window makes each check slower)
    function liveCapture(me) {
      try {
        const ac = new (window.AudioContext || window.webkitAudioContext)(), src = ac.createMediaStreamSource(stream);
        const sp = ac.createScriptProcessor(4096, 1, 1), ratio = ac.sampleRate / 16000, MAX = 16000 * 10;
        me.buf = new Float32Array(MAX); me.n = 0; me.total = 0;
        sp.onaudioprocess = e => {
          const x = e.inputBuffer.getChannelData(0), m = Math.floor(x.length / ratio);
          for (let i = 0; i < m; i++) { if (me.n === MAX) { me.buf.copyWithin(0, 4000); me.n -= 4000; } me.buf[me.n++] = x[Math.floor(i * ratio)]; }
          me.total += m;
        };
        src.connect(sp); sp.connect(ac.destination); me.ac = ac;
      } catch (e) { me.buf = null; }
    }
    async function liveTick() {
      if (!live || live.busy || !mr || mr.state !== 'recording') return;
      live.busy = true; const me = live;
      try {
        let pcm;
        if (me.buf) { if (me.total === me.last) return; me.last = me.total; pcm = me.buf.slice(0, me.n); }
        else { if (!me.chunks.length) return; pcm = await toPCM(new Blob(me.chunks, { type: me.mime })); const W = 16000 * 10; if (pcm.length > W) pcm = pcm.slice(pcm.length - W); }
        if (pcm.length < 8000) return;
        if (!me.ready) $('rcStatus').textContent = T.liveLoad;
        const t0 = performance.now(); const out = await asr(pcm, p => { if (p.type === 'ready') { me.ready = true; $('rcStatus').textContent = ''; } }, true);
        if (window.RAFIQ_DEBUG) console.log('live asr', pcm.length / 16000, Math.round(performance.now() - t0), out.text);
        me.ready = true; if ($('rcStatus').textContent === T.liveLoad) $('rcStatus').textContent = '';
        if (live !== me) return;
        applyLive(out.text); drawText();
      } catch (e) {} finally { me.busy = false; }
    }
    const liveStop = () => { clearInterval(liveTimer); if (live && live.ac) live.ac.close().catch(() => {}); live = null; };
    const drawText = (marks) => {
      if (!marks && live && mr && mr.state === 'recording') { drawLive(); return; }
      const hide = !showText || (finalRec && proctorOn && mr && mr.state === 'recording');
      $('rcShow').textContent = showText ? T.hideText : T.showText;
      $('rcShow').hidden = finalRec && proctorOn && !!(mr && mr.state === 'recording');
      $('rcText').classList.toggle('hidden', hide && !marks); $('rcText').classList.remove('rc-marked');
      if (marks) { // after checking: the plain text with each word colored
        $('rcText').innerHTML = `<p class="rc-q">${marks.map(m => `<span class="rk ${m.kind}">${R.esc(m.text)}</span>`).join(' ')}</p>`;
        return;
      }
      $('rcText').innerHTML = disp.map((x, i) => `<div class="rc-v"><p class="rc-q">${hide ? '<span class="rc-mask">••• ••• •••</span>' : R.esc(x[0])} <span class="mark">﴿${R.num(a + i)}﴾</span></p>
        ${help && !hide ? `<p class="rc-tr">${R.esc(x[2])}</p><p class="rc-en">${R.esc(x[1])}</p>` : ''}</div>`).join('');
    };
    drawText();
    $('rcShow').onclick = () => { showText = !showText; drawText(); };
    $('rcHelp').onclick = () => { help = !help; $('rcHelp').textContent = help ? T.hideHelp : T.help; drawText(); };
    $('rcPlay').onclick = () => R.playList(R.repeated(s, a, b, +$('rcRep').value), null);
    $('rcStop').onclick = R.stopAudio;
    if (o.onCancel) $('rcCancel').onclick = () => { stopAll(true); o.onCancel(); };
    if (proctorOn && window.RafiqProctor) proctor = window.RafiqProctor.create($('rcProctor'), rubric.proctor, lang, () => abortForLeave());

    function stopAll(discard) {
      clearInterval(timer); liveStop();
      if (mr && mr.state === 'recording') { mr.discard = discard; mr.stop(); }
      if (stream) stream.getTracks().forEach(t => t.stop());
    }
    function abortForLeave() {
      if (mr && mr.state === 'recording') {
        stopAll(true);
        resetBtns();
        $('rcTimer').textContent = proctor ? proctor.leftMessage() : '';
        drawText();
      }
    }
    const recBtn = () => finalRec ? $('rcRec') : ($('rcPrac') || $('rcRec'));
    const startRec = async (isFinal) => {
      if (mr && mr.state === 'recording') { stopAll(false); return; }
      finalRec = isFinal;
      if (proctor && isFinal) { const ok = await proctor.ready(); if (!ok) return; }
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
      catch (e) { R.toast(`${T.noMic}\n${T.noMicEn}`); return; }
      R.stopAudio(); stopPlay();
      if (isFinal || !task) $('rcSend').hidden = true;
      $('rcRes').innerHTML = ''; $('rcStatus').textContent = ''; $('rcMe').hidden = true;
      const chunks = []; const t0 = Date.now();
      // opus around 32 kbps: 5 minutes stay near 1.2 MB, far under Klassi's 8 MB limit
      // Klassi accepts only webm or mp4 (Firefox would otherwise record ogg)
      const want = window.MediaRecorder && MediaRecorder.isTypeSupported ? ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(t => MediaRecorder.isTypeSupported(t)) : null;
      if (!want) { stream.getTracks().forEach(t => t.stop()); R.toast(T.noFormat); return; }
      try { mr = new MediaRecorder(stream, { mimeType: want, audioBitsPerSecond: 32000 }); } catch (e) { mr = new MediaRecorder(stream, { mimeType: want }); }
      mr.ondataavailable = e => e.data.size && chunks.push(e.data);
      mr.onstop = async () => {
        clearInterval(timer); liveStop(); stream.getTracks().forEach(t => t.stop());
        if (proctor && finalRec) proctor.stopRecording();
        if (mr.discard) { resetBtns(); drawText(); return; }
        if (finalRec || !task) attempts++; else practiceCount++;
        resetBtns();
        // Klassi accepts exactly "audio/webm" or "audio/mp4" (no codecs part)
        const mime = /mp4|m4a|aac/.test(mr.mimeType || '') ? 'audio/mp4' : 'audio/webm';
        const blob = new Blob(chunks, { type: mime });
        const seconds = Math.max(1, Math.min(330, Math.round((Date.now() - t0) / 1000)));
        let pcm0 = null;
        try { pcm0 = await toPCM(blob); $('rcAudio').src = URL.createObjectURL(wav(pcm0)); } catch (e) { $('rcAudio').src = URL.createObjectURL(blob); }
        $('rcMeL').textContent = tx('yourRec', { n: finalRec || !task ? attempts : practiceCount }); $('rcMe').hidden = false;
        if (task) { await check(blob, seconds, finalRec, pcm0); return; }
        // self-study: the check starts by itself as soon as the recording ends (the result card has its own player)
        await check(blob, seconds, true, pcm0);
      };
      mr.start(1000);
      // the check follows every recording: get the speech engine ready while the student recites
      if (window.RafiqASR.warm) window.RafiqASR.warm();
      LW.forEach(w => { w.st = ''; w.said = ''; w.miss = 0; w.gap = 0; });
      if (liveWanted()) { live = { chunks, mime: want }; liveCapture(live); clearInterval(liveTimer); liveTimer = setInterval(liveTick, 300); } else live = null;
      if (proctor && finalRec) proctor.startRecording();
      recBtn().textContent = T.stopRec; recBtn().classList.add('live');
      const other = finalRec ? $('rcPrac') : (task ? $('rcRec') : null); if (other) other.disabled = true;
      drawText();
      timer = setInterval(() => {
        const t = (Date.now() - t0) / 1000;
        $('rcTimer').textContent = `${fmt(t)} / ${fmt(C.MAX_SECONDS)}`;
        if (t >= C.MAX_SECONDS) { stopAll(false); R.toast(T.tooLong); }
      }, 500);
    };
    function resetBtns() {
      $('rcRec').textContent = task ? T.final : (attempts ? T.again : T.record); $('rcRec').classList.remove('live'); $('rcRec').disabled = false;
      if ($('rcPrac')) { $('rcPrac').textContent = T.practice; $('rcPrac').classList.remove('live'); $('rcPrac').disabled = false; }
    }
    $('rcRec').onclick = () => startRec(true);
    if ($('rcPrac')) $('rcPrac').onclick = () => startRec(false);

    async function check(blob, seconds, isFinal = true, pcm0 = null) {
      const box = $('rcRes');
      box.innerHTML = `<p class="rc-note">${T.analyzing}</p>`;
      let res;
      try {
        const pcm = pcm0 ? pcm0.slice() : await toPCM(blob);
        play.pcm = pcm.slice(); // the checker takes the buffer; keep a copy to play words back
        const qa = quality(pcm);
        const files = {};
        const out = await asr(pcm, m => {
          if (m.type === 'ready') { box.innerHTML = `<p class="rc-note">${T.analyzing}</p>`; return; }
          files[m.file] = [m.loaded || 0, m.total || 0];
          const l = Object.values(files).reduce((x, y) => x + y[0], 0), t = Object.values(files).reduce((x, y) => x + y[1], 0);
          const p = t > l ? Math.round(100 * l / t) + '%' : Math.round(l / 1e6) + ' MB';
          box.innerHTML = `<p class="rc-note">${tx('preparing', { p: 0 }).replace(R.num(0), p)}</p>${t > l ? `<div class="prog"><i style="width:${100 * l / t}%"></i></div>` : ''}`;
        });
        const wt = wordTimes(out.chunks);
        let hz = window.RafiqHifz.compare(ref, out.text, wt.times, { segs: wt.segs });
        if (hz.errors.length) {
          const unsure = await doubtful(hz).catch(e => { console.warn(e); return null; });
          if (unsure && unsure.size) hz = window.RafiqHifz.compare(ref, out.text, wt.times, { segs: wt.segs, unsure });
        }
        const cf = confidence(qa, hz);
        // Tajweed: rule places are known; the audio check per rule is not automatic yet, so the teacher reviews them.
        const rules = present.map(k => ({ rule: k, total: where[k].length, checked: 0, correct: 0, confidence: 0, mistakes: [], where: where[k].slice(0, 100) }));
        const sc = window.RafiqTajweed.score(rubric, hz, rules);
        const review = [];
        if (cf.confidence < 0.6) review.push('low_confidence:hifz');
        if (hz.unsure.length) review.push('unsure_words');
        rules.forEach(r => { if (r.confidence < 0.6) review.push('low_confidence:' + r.rule); });
        if (rubric.pass != null && sc.score < rubric.pass) review.push('below_pass');
        res = {
          type: 'rafiq-result', v: 1, assignment: o.assignment, surah: s, from: a, to: b,
          score: sc.score, out_of: rubric.out_of, pct: sc.pct, hifz_pct: hz.hifz_pct, tajweed_pct: sc.tajweed_pct,
          confidence: cf.confidence, reasons: cf.reasons, engine: C.ENGINE,
          words_total: hz.words_total, words_correct: hz.words_correct, errors: hz.errors, unsure: hz.unsure.slice(0, 100),
          rubric, rules, not_present: notPresent, needs_review: false, review_reasons: review,
          mime: blob.type, seconds, attempts, practice_count: practiceCount
        };
        if (!isFinal) { // practice inside a task: show the result only
          render(res, hz.marks);
          $('rcStatus').textContent = T.practiceDone;
          if (o.onResult) try { o.onResult(res); } catch (e) {}
          return;
        }
        last = { res, blob, marks: hz.marks };
        render(res, hz.marks);
        if (o.onResult) try { o.onResult(res); } catch (e) {}
        // practice mode (no teacher): nothing to send
        if (o.onSubmit) { $('rcSend').hidden = false; $('rcSend').disabled = false; $('rcSend').textContent = T.send; }
      } catch (e) {
        console.error(e);
        box.innerHTML = `<p class="rc-note">${T.asrErr}</p>`;
      }
    }
    // playback of the student's own recording (Web Audio: exact seeking, also for webm without a duration)
    const play = { pcm: null, ctx: null, src: null, raf: 0 };
    function stopPlay() {
      if (play.src) { play.src.onended = null; try { play.src.stop(); } catch (e) {} play.src = null; }
      cancelAnimationFrame(play.raf);
      el.querySelectorAll('.rs-w.now').forEach(w => w.classList.remove('now'));
      const pa = el.querySelector('#rsPlay'); if (pa) pa.textContent = T.rs.playAll;
    }
    function playFrom(t0, dur, onDone) {
      stopPlay(); R.stopAudio();
      if (!play.pcm) { $('rcAudio').currentTime = t0; $('rcAudio').play(); return; }
      if (!play.ctx) play.ctx = new (window.AudioContext || window.webkitAudioContext)();
      const ctx = play.ctx; if (ctx.state === 'suspended') ctx.resume();
      const buf = ctx.createBuffer(1, play.pcm.length, 16000); buf.getChannelData(0).set(play.pcm);
      const src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination);
      const start = Math.max(0, t0), len = dur ? Math.min(dur, buf.duration - start) : buf.duration - start;
      src.start(0, start, Math.max(0.05, len)); play.src = src; play.at = ctx.currentTime - start;
      src.onended = () => { if (play.src === src) { stopPlay(); onDone && onDone(); } };
      return () => ctx.currentTime - play.at;
    }
    function render(r, marks) {
      drawText();
      stopPlay();
      $('rcMe').hidden = true; // the result card has its own player
      const k = T.kinds, rs = T.rs, nErr = r.errors.length;
      const lvl = r.pct >= 90 ? 'great' : r.pct >= 60 ? 'good' : 'low';
      let text = '', prevAyah = null;
      marks.forEach((m, i) => {
        if (prevAyah != null && m.ayah != null && m.ayah !== prevAyah) text += `<span class="mark">﴿${R.num(prevAyah)}﴾</span> `;
        if (m.ayah != null) prevAyah = m.ayah;
        text += `<button type="button" class="rs-w ${m.kind}" ${m.t != null ? `data-t="${m.t}"` : ''} data-i="${i}">${R.esc(m.text)}</button> `;
      });
      if (prevAyah != null) text += `<span class="mark">﴿${R.num(prevAyah)}﴾</span>`;
      const kindsSeen = [...new Set(marks.map(m => m.kind))].filter(x => x !== 'ok');
      $('rcRes').innerHTML = `<div class="rs" id="rs">
        <div class="rs-score ${lvl}"><div><b>${R.num(r.score)}</b><span>/ ${R.num(r.out_of)}</span></div>
          <p>${lvl === 'great' ? '🌟' : lvl === 'good' ? '👍' : '💪'} ${rs[lvl]}</p>
          <small>${T.hifzPct}: ${R.num(r.hifz_pct)}% · ${String(rs.errs).replace('{n}', R.num(nErr))}${r.tajweed_pct != null ? ` · ${T.tajweedPct}: ${R.num(r.tajweed_pct)}%` : ''}</small></div>
        ${r.reasons.length ? `<p class="rc-warn">${T.lowConf}${r.reasons.map(x => T.reasons[x] || x).join('، ')}</p>` : ''}
        <button type="button" class="rc-btn rs-play" id="rsPlay">${rs.playAll}</button>
        <p class="rc-note">👆 ${rs.tip}</p>
        <div class="rs-legend"><span class="rs-w ok">${rs.ok}</span>${kindsSeen.map(x => `<span class="rs-w ${x}">${k[x]}</span>`).join('')}</div>
        <div class="rs-text">${text}</div>
        ${nErr ? `<h3>${rs.list} (${R.num(nErr)})</h3><div class="rs-errs">${r.errors.map((e, i) => `<div class="rs-err ${e.kind}">
            <div class="rs-eh"><span class="rs-w ${e.kind}">${k[e.kind]}</span><span>${T.ayah} ${R.num(e.ayah)}</span></div>
            ${e.text ? `<p class="rs-ex"><small>${rs.expected}</small> <b>${R.esc(e.text)}</b></p>` : ''}
            ${e.heard ? `<p class="rs-ex"><small>${rs.heard}</small> <b class="h">${R.esc(e.heard)}</b></p>` : ''}
            <p class="rs-note">${R.esc(lang === 'ar' ? e.note_ar : e.note_en)}</p>
            <div class="rc-row">${e.t != null && e.kind !== 'skipped_ayah' && e.kind !== 'word_missing' ? `<button type="button" class="rc-btn rc-ghost" data-mine="${e.t}">${rs.mine}</button>` : ''}<button type="button" class="rc-btn rc-ghost" data-ay="${e.ayah}">${rs.reciter}</button></div></div>`).join('')}</div>`
          : `<p class="rc-ok">✅ ${T.noErrors}</p>`}
        ${r.unsure && r.unsure.length ? `<h3>${rs.unsureT} (${R.num(r.unsure.length)})</h3><p class="rc-note">${rs.unsureNote}</p><div class="rs-errs">${r.unsure.map(u => `<div class="rs-err unsure">
            <div class="rs-eh"><span class="rs-w unsure">${k.unsure}</span><span>${T.ayah} ${R.num(u.ayah)}</span></div>
            <p class="rs-ex"><small>${rs.expected}</small> <b>${R.esc(u.text)}</b></p>
            <div class="rc-row">${u.t != null ? `<button type="button" class="rc-btn rc-ghost" data-mine="${u.t}">${rs.mine}</button>` : ''}<button type="button" class="rc-btn rc-ghost" data-ay="${u.ayah}">${rs.reciter}</button></div></div>`).join('')}</div>` : ''}
        ${r.rules.length ? `<h3>${T.tajweedPct}</h3><ul class="rc-rules">${r.rules.map(x => `<li><b>${R.esc(RULES[x.rule][lang === 'ar' ? 0 : 1])}</b> (${R.num(x.total)} ${T.locations}) — ${T.needsTeacher}${o.lessonLink ? ` · <a href="${o.lessonLink(RULES[x.rule][2])}" target="_blank" rel="noopener">${T.openLesson}</a>` : ''}</li>`).join('')}</ul><p class="rc-note">${T.notAuto}</p>` : ''}
      </div>`;
      // wide screens: the colored text replaces the plain text in the first column, the score and mistakes stay beside it
      if (wide()) { $('rcText').replaceChildren(...$('rs').querySelectorAll('.rs-legend, .rs-text')); $('rcText').classList.add('rc-marked'); }
      const box = el.querySelector('.rc'), words = [...box.querySelectorAll('.rs-text .rs-w[data-t]')];
      const hl = w => { box.querySelectorAll('.rs-w.now').forEach(x => x.classList.remove('now')); if (w) w.classList.add('now'); };
      box.onclick = e => {
        const w = e.target.closest('.rs-text .rs-w');
        if (w) { if (w.dataset.t == null) return; playFrom(+w.dataset.t - 0.25, 1.8); hl(w); return; }
        const mine = e.target.closest('[data-mine]'); if (mine) { playFrom(+mine.dataset.mine - 0.6, 3); return; }
        const ay = e.target.closest('[data-ay]'); if (ay) { stopPlay(); R.playList(R.repeated(s, +ay.dataset.ay, +ay.dataset.ay, 1), null); return; }
        if (e.target.closest('#rsPlay')) {
          if (play.src) { stopPlay(); return; }
          const now = playFrom(0, 0); if (!now) return;
          $('rsPlay').textContent = rs.pause;
          const tick = () => { const t = now(); let cur = null; for (const w of words) { if (+w.dataset.t <= t) cur = w; else break; } hl(cur); play.raf = requestAnimationFrame(tick); };
          tick();
        }
      };
      if (wide()) { box.querySelector('.rc-colA').scrollTop = 0; box.scrollIntoView({ behavior: 'smooth', block: 'start' }); } else $('rs').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    $('rcSend').onclick = async () => {
      if (!last || sending) return;
      sending = true; $('rcSend').disabled = true; $('rcStatus').textContent = T.sending;
      const res = { ...last.res };
      if (proctor) res.integrity = proctor.report();
      res.needs_review = res.review_reasons.length > 0 || (res.integrity && res.integrity.flagged) || false;
      if (res.integrity && res.integrity.flagged) res.review_reasons = [...res.review_reasons, ...res.integrity.reasons];
      if (res.integrity) delete res.integrity.reasons, delete res.integrity.flagged;
      let st;
      try { st = await o.onSubmit(res, last.blob); } catch (e) { st = 'timeout'; }
      sending = false;
      $('rcStatus').textContent = st && st.msg ? st.msg : st === 'acked' ? T.acked : st === 'queued' ? T.queued : st === 'sent' ? T.sentOk : T.notAcked;
      if (st === 'acked' || st === 'sent' || st === 'queued') {
        // free the recording from memory once it has been handed over
        URL.revokeObjectURL($('rcAudio').src); $('rcAudio').removeAttribute('src'); last.blob = null; last = null;
        $('rcSend').hidden = true;
        if (proctor) proctor.close();
      } else { $('rcSend').disabled = false; $('rcSend').textContent = T.resend; }
    };
    addEventListener('pagehide', () => stopAll(true));
    return { where, present, notPresent };
  }
  window.RafiqRecite = { mount, quality, confidence, TX };
})();

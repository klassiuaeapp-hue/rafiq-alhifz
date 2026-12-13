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
      kinds: { word_missing: 'ناقصة', word_added: 'زائدة', word_wrong: 'خطأ', letter: 'خطأ حرف', order: 'ترتيب', skipped_ayah: 'آية متروكة' },
      ayah: 'آية', word: 'كلمة', locations: 'موضع', noErrors: 'لا توجد أخطاء في الحفظ. أحسنت!', openLesson: 'شرح الحكم',
      reasons: { too_quiet: 'الصوت منخفض جداً', noisy: 'يوجد ضوضاء', clipping: 'الصوت مرتفع ومشوّش', too_short: 'التسجيل قصير مقارنة بالمطلوب', unclear_speech: 'كلمات كثيرة غير واضحة' },
      tooLong: 'وصلت للحد الأقصى، تم إيقاف التسجيل.'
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
      kinds: { word_missing: 'missing', word_added: 'extra', word_wrong: 'wrong', letter: 'letter', order: 'order', skipped_ayah: 'skipped verse' },
      ayah: 'verse', word: 'word', locations: 'places', noErrors: 'No memorization mistakes. Well done!', openLesson: 'Lesson',
      reasons: { too_quiet: 'Very quiet', noisy: 'Background noise', clipping: 'Too loud and distorted', too_short: 'Recording is short for this passage', unclear_speech: 'Many words were unclear' },
      tooLong: 'Time limit reached; recording stopped.'
    }
  };

  let SIMPLE = null, UTH = null, worker = null, seq = 0;
  const waits = {};
  const loadJSON = (u) => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); });
  async function data() {
    if (!SIMPLE) SIMPLE = await loadJSON('simple.json');
    if (!UTH) UTH = await loadJSON('uthmani.json');
  }
  function asr(pcm, onProg) {
    if (!worker) {
      worker = new Worker('asr-worker.js', { type: 'module' });
      worker.onmessage = e => {
        const m = e.data;
        if (m.type === 'progress' || m.type === 'ready') { worker.onprog && worker.onprog(m); return; }
        const w = waits[m.id]; if (!w) return; delete waits[m.id];
        m.type === 'result' ? w[0](m) : w[1](new Error(m.message));
      };
    }
    worker.onprog = onProg;
    const id = ++seq;
    return new Promise((ok, no) => { waits[id] = [ok, no]; worker.postMessage({ id, audio: pcm, model: C.MODEL_ID, dtype: C.MODEL_DTYPE }, [pcm.buffer]); });
  }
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
  // word start times spread evenly inside each recognized segment
  function wordTimes(chunks) {
    const out = [];
    for (const c of chunks || []) {
      const ws = c.text.trim().split(/\s+/).filter(Boolean);
      const s = c.start || 0, e = c.end != null ? c.end : s + ws.length * 0.6;
      ws.forEach((w, i) => out.push(s + (e - s) * i / Math.max(1, ws.length)));
    }
    return out;
  }
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  /**
   * mount(el, opts)
   * opts: { R (app API), s, a, b, rubric, lang, assignment, onSubmit(result, blob) → Promise<'acked'|'timeout'|'queued'|'sent'>, onCancel() }
   */
  async function mount(el, o) {
    const R = o.R, lang = o.lang === 'en' ? 'en' : 'ar', T = TX[lang];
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
    let showText = !proctorOn || task, help = false, attempts = 0, practiceCount = 0, finalRec = false, last = null, mr = null, stream = null, timer = null, proctor = null, sending = false;

    el.innerHTML = `<div class="rc">
      <h1>${R.esc(R.sname(s))} <span>${R.num(a)}${b > a ? '–' + R.num(b) : ''}</span></h1>
      <p class="rc-graded">${T.graded}${[T.hifz, ...present.map(k => RULES[k][lang === 'ar' ? 0 : 1])].join(' + ')}${notPresent.length ? `<br><small>${T.notPresent}${notPresent.map(k => RULES[k][lang === 'ar' ? 0 : 1]).join('، ')}</small>` : ''}</p>
      <div class="rc-text" id="rcText"></div>
      <div class="rc-row"><button class="rc-btn rc-ghost" id="rcShow"></button><button class="rc-btn rc-ghost" id="rcHelp">${T.help}</button></div>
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
    </div>`;
    const $ = id => el.querySelector('#' + id);
    const drawText = (marks) => {
      const hide = !showText || (finalRec && proctorOn && mr && mr.state === 'recording');
      $('rcShow').textContent = showText ? T.hideText : T.showText;
      $('rcShow').hidden = finalRec && proctorOn && !!(mr && mr.state === 'recording');
      $('rcText').classList.toggle('hidden', hide && !marks);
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
      clearInterval(timer);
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
      R.stopAudio();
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
        clearInterval(timer); stream.getTracks().forEach(t => t.stop());
        if (proctor && finalRec) proctor.stopRecording();
        if (mr.discard) { resetBtns(); drawText(); return; }
        if (finalRec || !task) attempts++; else practiceCount++;
        resetBtns();
        // Klassi accepts exactly "audio/webm" or "audio/mp4" (no codecs part)
        const mime = /mp4|m4a|aac/.test(mr.mimeType || '') ? 'audio/mp4' : 'audio/webm';
        const blob = new Blob(chunks, { type: mime });
        const seconds = Math.max(1, Math.min(330, Math.round((Date.now() - t0) / 1000)));
        $('rcAudio').src = URL.createObjectURL(blob); $('rcMeL').textContent = tx('yourRec', { n: finalRec || !task ? attempts : practiceCount }); $('rcMe').hidden = false;
        if (task) { await check(blob, seconds, finalRec); return; }
        // self-study: the student decides when to correct, with a clear button (they can listen to themselves first)
        $('rcRes').innerHTML = `<button class="rc-btn rc-check" id="rcCheck">${T.checkBtn}</button><p class="rc-note">${T.checkHint}</p>`;
        $('rcCheck').onclick = () => check(blob, seconds, true);
        $('rcCheck').scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      mr.start(1000);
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

    async function check(blob, seconds, isFinal = true) {
      const box = $('rcRes');
      box.innerHTML = `<p class="rc-note">${T.analyzing}</p>`;
      let res;
      try {
        const pcm = await toPCM(blob);
        const qa = quality(pcm);
        const files = {};
        const out = await asr(pcm, m => {
          if (m.type === 'ready') { box.innerHTML = `<p class="rc-note">${T.analyzing}</p>`; return; }
          files[m.file] = [m.loaded || 0, m.total || 0];
          const l = Object.values(files).reduce((x, y) => x + y[0], 0), t = Object.values(files).reduce((x, y) => x + y[1], 0);
          const p = t > l ? Math.round(100 * l / t) + '%' : Math.round(l / 1e6) + ' MB';
          box.innerHTML = `<p class="rc-note">${tx('preparing', { p: 0 }).replace(R.num(0), p)}</p>${t > l ? `<div class="prog"><i style="width:${100 * l / t}%"></i></div>` : ''}`;
        });
        const hz = window.RafiqHifz.compare(ref, out.text, wordTimes(out.chunks));
        const cf = confidence(qa, hz);
        // Tajweed: rule places are known; the audio check per rule is not automatic yet, so the teacher reviews them.
        const rules = present.map(k => ({ rule: k, total: where[k].length, checked: 0, correct: 0, confidence: 0, mistakes: [], where: where[k].slice(0, 100) }));
        const sc = window.RafiqTajweed.score(rubric, hz, rules);
        const review = [];
        if (cf.confidence < 0.6) review.push('low_confidence:hifz');
        rules.forEach(r => { if (r.confidence < 0.6) review.push('low_confidence:' + r.rule); });
        if (rubric.pass != null && sc.score < rubric.pass) review.push('below_pass');
        res = {
          type: 'rafiq-result', v: 1, assignment: o.assignment, surah: s, from: a, to: b,
          score: sc.score, out_of: rubric.out_of, pct: sc.pct, hifz_pct: hz.hifz_pct, tajweed_pct: sc.tajweed_pct,
          confidence: cf.confidence, reasons: cf.reasons, engine: C.ENGINE,
          words_total: hz.words_total, words_correct: hz.words_correct, errors: hz.errors,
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
    function render(r, marks) {
      drawText(marks);
      const k = T.kinds;
      $('rcRes').innerHTML = `<div class="rc-score"><b>${R.num(r.score)}</b><span>/ ${R.num(r.out_of)}</span>
          <small>${T.hifzPct}: ${R.num(r.hifz_pct)}%${r.tajweed_pct != null ? ` · ${T.tajweedPct}: ${R.num(r.tajweed_pct)}%` : ''}</small></div>
        ${r.reasons.length ? `<p class="rc-warn">${T.lowConf}${r.reasons.map(x => T.reasons[x] || x).join('، ')}</p>` : ''}
        ${r.errors.length ? `<ul class="rc-errs">${r.errors.map(e => `<li><span class="rk ${e.kind}">${k[e.kind]}</span> ${T.ayah} ${R.num(e.ayah)}: ${R.esc(e.text || e.heard)} — ${R.esc(lang === 'ar' ? e.note_ar : e.note_en)}</li>`).join('')}</ul>` : `<p class="rc-ok">${T.noErrors}</p>`}
        ${r.rules.length ? `<h3>${T.tajweedPct}</h3><ul class="rc-rules">${r.rules.map(x => `<li><b>${R.esc(RULES[x.rule][lang === 'ar' ? 0 : 1])}</b> (${R.num(x.total)} ${T.locations}) — ${T.needsTeacher}${o.lessonLink ? ` · <a href="${o.lessonLink(RULES[x.rule][2])}" target="_blank" rel="noopener">${T.openLesson}</a>` : ''}</li>`).join('')}</ul><p class="rc-note">${T.notAuto}</p>` : ''}`;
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

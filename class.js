// mode=class: the teacher shows Rafiq on the classroom board inside Klassi's lesson viewer.
// No recording, no checking, no camera, no results. Only rafiq-ready goes out, and only klassi-cmd comes in (from Klassi's origin).
(() => {
  const TX = {
    ar: { play: 'تشغيل', pause: 'إيقاف مؤقت', next: 'التالية', prev: 'السابقة', again: 'أعد', times: 'مرات', speed: 'السرعة',
      byAyah: 'آية آية', byWord: 'كلمة كلمة', hide: 'إخفاء', levels: ['ظاهرة', 'نصف الكلمات', 'أوائل الكلمات', 'مخفية'], change: 'غيّر السورة',
      pick: 'اختر السورة والآيات', surah: 'السورة', from: 'من آية', to: 'إلى آية', show: 'اعرض', loading: 'جارٍ التحميل…', netErr: 'تعذّر التحميل، تأكد من الإنترنت.',
      ayah: 'آية', of: 'من', reciter: 'الشيخ', tapHint: 'المس الشاشة لإظهار الأزرار' },
    en: { play: 'Play', pause: 'Pause', next: 'Next', prev: 'Previous', again: 'Again', times: 'times', speed: 'Speed',
      byAyah: 'Ayah by ayah', byWord: 'Word by word', hide: 'Hide', levels: ['Shown', 'Half the words', 'First letters', 'Hidden'], change: 'Change surah',
      pick: 'Choose the surah and ayahs', surah: 'Surah', from: 'From ayah', to: 'To ayah', show: 'Show', loading: 'Loading…', netErr: 'Could not load. Check the internet.',
      ayah: 'Ayah', of: 'of', reciter: 'Reciter', tapHint: 'Touch the screen to show the buttons' }
  };
  const pad = n => String(n).padStart(3, '0');
  const getJSON = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  // The words come from quran.json (already loaded by the app), split on spaces, so this mode does not need data/pages.
  let QREF = null;
  const ayahWords = async (s, a) => (QREF[s - 1].v[a - 1][0] || '').split(/\s+/).filter(Boolean).map((t, k) => [0, s, a, k + 1, t]);
  // Word-by-word audio stays off until there is permission to use it (config WORD_AUDIO).
  const WORD_AUDIO = !!(window.RAFIQ_CONFIG && window.RAFIQ_CONFIG.WORD_AUDIO);
  const plain = h => { const t = document.createElement('span'); t.innerHTML = h; return t.textContent; };
  const firstLetter = h => { const t = plain(h); const m = t.match(/^[\s\S][ً-ٰٟۖ-ۭ]*/); return m ? m[0] : t[0]; };

  function start(R, qs, io) {
    const lang = R.P.lang === 'en' ? 'en' : 'ar', T = TX[lang], num = R.num, esc = R.esc;
    const RECS = R.RECITERS || []; QREF = R.Q;
    document.body.classList.add('klass');
    if (!document.querySelector('link[href="class.css"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'class.css'; document.head.append(l); }
    document.title = 'Rafiq · Class';
    const view = document.getElementById('view');
    const st = { s: 0, a: 0, b: 0, i: 0, wi: -1, mode: 'ayah', rep: 1, done: 0, speed: 1, lvl: 0, playing: false, wasPlaying: false };
    const W = {};
    const au = new Audio(); au.preload = 'auto';
    const wordAudio = (s, a, w) => `https://audio.qurancdn.com/wbw/${pad(s)}_${pad(a)}_${pad(w)}.mp3`;
    const ayahAudio = (s, a) => `https://everyayah.com/data/${R.P.reciter}/${pad(s)}${pad(a)}.mp3`;

    view.innerHTML = `<div class="kl" id="kl">
      <div class="kl-bar" id="klBar">
        <div class="kl-title" id="klTitle"></div>
        <div class="kl-ctl">
          <button id="kPrev" aria-label="${T.prev}">⏮</button>
          <button id="kPlay" class="kl-main" aria-label="${T.play}">▶</button>
          <button id="kNext" aria-label="${T.next}">⏭</button>
          <button id="kAgain" aria-label="${T.again}">🔁</button>
        </div>
        <div class="kl-opt">
          ${WORD_AUDIO ? `<div class="kl-seg"><button data-m="ayah">${T.byAyah}</button><button data-m="word">${T.byWord}</button></div>` : ''}
          <label>🔁 <select id="kRep">${[1, 2, 3, 5, 10].map(n => `<option value="${n}">${num(n)} ${T.times}</option>`).join('')}</select></label>
          <label>⏱ <select id="kSpeed">${[0.75, 1, 1.25].map(n => `<option value="${n}" ${n === 1 ? 'selected' : ''}>${num(n)}×</option>`).join('')}</select></label>
          <label>👁 <select id="kHide">${T.levels.map((l, i) => `<option value="${i}">${l}</option>`).join('')}</select></label>
          <label>🎙️ <select id="kRec">${RECS.map(r => `<option value="${r[0]}" ${r[0] === R.P.reciter ? 'selected' : ''}>${esc(lang === 'ar' ? r[1] : r[2])}</option>`).join('')}</select></label>
          <button id="kPick">📖 ${T.change}</button>
        </div>
      </div>
      <div class="kl-stage" id="klStage"><div class="kl-text" id="klText"></div></div>
      <div class="kl-foot" id="klFoot"></div>
    </div>`;
    const $ = id => document.getElementById(id);
    const stage = $('klStage'), text = $('klText'), kl = $('kl');

    // ---------- layout: the text grows or shrinks to fill whatever space Klassi gives ----------
    function fit() {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      let lo = 12, hi = Math.min(220, h / 2.2); // never taller than about two lines of the frame
      for (let k = 0; k < 14; k++) {
        const mid = (lo + hi) / 2; text.style.fontSize = mid + 'px';
        if (text.scrollHeight <= h && text.scrollWidth <= w) lo = mid; else hi = mid;
      }
      text.style.fontSize = lo + 'px';
      kl.style.setProperty('--ui', Math.max(14, Math.min(28, Math.min(kl.clientWidth / 38, kl.clientHeight / 22))) + 'px');
    }
    const ro = new ResizeObserver(() => {
      // a 0×0 frame means Klassi hid it: pause, then continue from the same place when it comes back
      if (!document.documentElement.clientWidth || !document.documentElement.clientHeight) { hidden(); return; }
      fit();
    });
    ro.observe(document.documentElement); ro.observe(stage);
    document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' ? hidden() : shown());
    // when Klassi hides the iframe (back to the slides), the frame stops intersecting the screen
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(en => en.isIntersecting ? shown() : hidden())).observe(kl);
    function hidden() { if (st.playing) { st.wasPlaying = true; pause(); } }
    function shown() { if (st.wasPlaying) { st.wasPlaying = false; play(); } fit(); }

    // ---------- buttons hide after a few seconds and come back with a touch ----------
    let barT = null;
    const showBar = () => { kl.classList.remove('bare'); clearTimeout(barT); barT = setTimeout(() => { if (st.playing) kl.classList.add('bare'); }, 4000); };
    kl.addEventListener('pointerdown', showBar);

    // ---------- drawing ----------
    function draw() {
      if (!st.s) return;
      const ws = W[st.i] || [];
      $('klTitle').textContent = `${R.sname(st.s)} · ${T.ayah} ${num(st.i)} (${num(st.a)}–${num(st.b)})`;
      text.innerHTML = ws.map((w, j) => {
        const hid = st.lvl === 3 || (st.lvl === 1 && j % 2 === 1);
        const cls = ['kw', j === st.wi ? 'on' : '', j < st.wi && st.mode === 'word' ? 'past' : '', hid ? 'hid' : ''].join(' ');
        const inner = hid && j !== st.wi ? '<span class="kmask">ــــ</span>' : st.lvl === 2 && j !== st.wi ? esc(firstLetter(w[4])) + '…' : w[4];
        return `<span class="${cls}" data-j="${j}">${inner}</span>`;
      }).join(' ') + ` <span class="kae">${num(st.i)}</span>`;
      $('klFoot').innerHTML = `<div class="kl-prog"><i style="width:${100 * (st.i - st.a + 1) / (st.b - st.a + 1)}%"></i></div>`;
      kl.querySelectorAll('.kl-seg button').forEach(b => b.classList.toggle('on', b.dataset.m === st.mode));
      $('kPlay').textContent = st.playing ? '⏸' : '▶'; $('kPlay').setAttribute('aria-label', st.playing ? T.pause : T.play);
      $('kHide').value = st.lvl; $('kRep').value = st.rep;
      fit();
    }
    const mark = j => { st.wi = j; text.querySelectorAll('.kw').forEach((e, k) => { e.classList.toggle('on', k === j); if (st.mode === 'word') e.classList.toggle('past', k < j); }); };

    // ---------- playback ----------
    let raf = null;
    function stopAudio() { au.onended = null; au.ontimeupdate = null; au.pause(); cancelAnimationFrame(raf); }
    function pause() { st.playing = false; stopAudio(); draw(); }
    function play() {
      if (!st.s) return;
      st.playing = true; draw(); showBar();
      if (st.mode === 'word') playWord(); else playAyah();
    }
    function playAyah() {
      const ws = W[st.i] || [];
      au.src = ayahAudio(st.s, st.i); au.playbackRate = st.speed; au.preservesPitch = true;
      // highlight follows the audio: each word gets a share of the time by its length (approximate)
      const weights = ws.map(w => Math.max(2, plain(w[4]).replace(/[ً-ٰٟۖ-ۭ]/g, '').length)), tot = weights.reduce((x, y) => x + y, 0) || 1;
      const tick = () => { if (!st.playing) return; if (au.duration) { let f = au.currentTime / au.duration * tot, j = 0; while (j < weights.length - 1 && f > weights[j]) { f -= weights[j]; j++; } if (j !== st.wi) mark(j); } raf = requestAnimationFrame(tick); };
      au.onended = () => { cancelAnimationFrame(raf); afterAyah(); };
      au.play().then(() => { raf = requestAnimationFrame(tick); }).catch(() => { st.playing = false; draw(); });
    }
    function playWord() {
      const ws = W[st.i] || [];
      if (st.wi < 0 || st.wi >= ws.length) st.wi = 0;
      mark(st.wi);
      au.src = wordAudio(st.s, st.i, ws[st.wi][3]); au.playbackRate = st.speed;
      au.onended = () => { if (!st.playing) return; setTimeout(() => { if (!st.playing) return; if (st.wi < ws.length - 1) { st.wi++; playWord(); } else { st.wi = ws.length; afterAyah(); } }, 350 / st.speed); };
      au.play().catch(() => { st.playing = false; draw(); });
    }
    function afterAyah() {
      if (!st.playing) return;
      st.done++;
      if (st.done < st.rep) { st.wi = -1; draw(); return play(); }
      st.done = 0;
      if (st.i < st.b) { go(st.i + 1, true); } else { st.playing = false; st.wi = -1; draw(); }
    }
    function go(i, keepPlaying) {
      stopAudio(); st.i = Math.max(st.a, Math.min(st.b, i)); st.wi = -1; st.done = 0;
      draw(); if (keepPlaying && st.playing) play();
    }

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
    async function load(s, a, b) {
      stopAudio(); st.playing = false;
      text.innerHTML = `<span class="kl-note">${T.loading}</span>`;
      try { for (let k = a; k <= b; k++) W[k] = await ayahWords(s, k); }
      catch (e) { text.innerHTML = `<span class="kl-note">${T.netErr}</span>`; return; }
      Object.assign(st, { s, a, b, i: a, wi: -1, done: 0 });
      draw();
    }

    // ---------- controls ----------
    $('kPlay').onclick = () => st.playing ? pause() : play();
    $('kNext').onclick = () => go(st.i + 1, true);
    $('kPrev').onclick = () => go(st.i - 1, true);
    $('kAgain').onclick = () => { st.done = 0; go(st.i, false); play(); };
    if (kl.querySelector('.kl-seg')) kl.querySelector('.kl-seg').onclick = e => { const m = e.target.dataset.m; if (m) { const p = st.playing; pause(); st.mode = m; st.wi = -1; draw(); if (p) play(); } };
    $('kRep').onchange = e => { st.rep = +e.target.value; };
    $('kSpeed').onchange = e => { st.speed = +e.target.value; au.playbackRate = st.speed; };
    $('kHide').onchange = e => { st.lvl = +e.target.value; draw(); };
    $('kRec').onchange = e => { R.P.reciter = e.target.value; const p = st.playing; pause(); if (p) play(); };
    $('kPick').onclick = picker;
    text.onclick = e => { const w = e.target.closest('.kw'); if (!w || st.playing) return; const j = +w.dataset.j; mark(j); if (!WORD_AUDIO) return; au.src = wordAudio(st.s, st.i, W[st.i][j][3]); au.playbackRate = st.speed; au.onended = null; au.play().catch(() => {}); };
    addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); $('kPlay').click(); } if (e.key === 'ArrowLeft') (lang === 'ar' ? $('kNext') : $('kPrev')).click(); if (e.key === 'ArrowRight') (lang === 'ar' ? $('kPrev') : $('kNext')).click(); });

    // ---------- commands from Klassi (this mode only, Klassi's origin only) ----------
    const CMDS = {
      play: () => play(), pause: () => pause(), next: () => go(st.i + 1, true), prev: () => go(st.i - 1, true),
      repeat: () => { st.done = 0; go(st.i, false); play(); },
      hide_words: () => { st.lvl = Math.min(3, st.lvl + 1); draw(); }, show_words: () => { st.lvl = 0; draw(); }
    };
    addEventListener('message', e => {
      if (!io.ORIGINS.includes(e.origin) || e.source !== window.parent) return;
      const m = e.data;
      if (!m || m.type !== 'klassi-cmd' || m.v !== 1 || !Object.prototype.hasOwnProperty.call(CMDS, m.cmd)) return;
      CMDS[m.cmd]();
    });

    // ---------- start ----------
    const v = io.validate(R.Q, qs);
    if (qs.get('surah') && !v.err) load(v.s, v.a, v.b); else { text.innerHTML = `<span class="kl-note">${T.pick}</span>`; picker(); }
    showBar();
    io.post({ type: 'rafiq-ready', v: 1, mode: 'class' });
    window.RafiqClass.state = st; // for tests
  }
  window.RafiqClass = { start };
})();

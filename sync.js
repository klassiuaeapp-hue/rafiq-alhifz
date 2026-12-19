// Playback for the main app's screens with the words lit as the reciter says them: real word timing
// (data/timing, CC BY 4.0, on the mp3quran.net recordings) where the reciter has it, else the everyayah
// file with the whole ayah lit. Also "repeat after the reciter" (a pause after each ayah) and single words
// cut from the recording. No estimated timing is ever used.
window.RafiqSync = (() => {
  const C = window.RafiqCore; if (!C) return null;
  const pad = n => String(n).padStart(3, '0');
  const getJSON = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  let IDX = null; const TM = {};
  const idx = () => IDX ||= getJSON('data/timing/index.json').catch(() => ({}));
  const key = () => { const r = C.RECITERS.find(r => r[0] === C.P.reciter); return r && r[3]; };
  async function timing(s, k0) {
    const k = k0 || key(), I = await idx(); if (!k || !I[k]) return null;
    const id = k + ':' + s; TM[id] ||= getJSON(`data/timing/${k}/${pad(s)}.json`).catch(() => null);
    const d = await TM[id]; return d ? { src: I[k] + pad(s) + '.mp3', a: d.a } : null;
  }
  const synced = async () => { const k = key(); return !!(k && (await idx())[k]); };

  const au = new Audio(); au.preload = 'auto';
  let gen = 0, raf = 0, tmo = 0, H = null;
  const sleep = (g, ms) => new Promise(r => { tmo = setTimeout(r, ms); });
  function stop() {
    gen++; cancelAnimationFrame(raf); clearTimeout(tmo); au.pause(); au.onended = null;
    const h = H; H = null; if (h) { h.onEcho && h.onEcho(0); h.onPart && h.onPart(0, 0, 0, 0); h.onAyah && h.onAyah(null); }
  }
  const ready = () => au.readyState >= 1 ? Promise.resolve() : new Promise((res, rej) => { au.onloadedmetadata = () => { au.onloadedmetadata = null; res(); }; au.onerror = () => rej(new Error('audio')); au.load(); });
  // plays [t0, t1] of the recording; onMs(ms) on every frame. Resolves with the seconds it took
  async function seg(g, src, t0, t1, onMs) {
    if (!au.src.endsWith(src)) au.src = src;
    await ready(); if (g !== gen) return 0;
    au.currentTime = t0 / 1000; const start = performance.now();
    await au.play();
    await new Promise(res => { const tick = () => { if (g !== gen) return res(); const ms = au.currentTime * 1000; if (ms >= t1 - 15 || au.ended) { au.pause(); return res(); } onMs && onMs(ms); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); });
    return (performance.now() - start) / 1000;
  }
  async function file(g, src) {
    au.src = src; const start = performance.now();
    await au.play();
    await new Promise(res => { au.onended = res; const chk = () => { if (g !== gen) return res(); tmo = setTimeout(chk, 200); }; chk(); });
    au.onended = null; return (performance.now() - start) / 1000;
  }
  // Parts of an ayah that end at the pause marks of the mushaf: ۖ (صلى) ۗ (قلى) ۚ (ج) ۘ (م), and the first of the
  // two ۛ (∴, stop at one of the pair). Never at ۙ (لا: no stop there). words: the ayah's words with their marks,
  // in order (word j + 1 is words[j]). t: [t0, t1, [word, ms, …]] real timing. null when the ayah has one part.
  const CUT = /[\u06D6\u06D7\u06DA\u06D8]/, PAIR = /\u06DB/;
  function spans(t, words) {
    if (!words || !t[2].length) return null;
    const at = w => { const wt = t[2]; for (let q = 0; q < wt.length; q += 2) if (wt[q] === w) return wt[q + 1]; return null; };
    const starts = []; let pair = false;
    words.forEach((w, j) => {
      if (j >= words.length - 1) return;
      if (CUT.test(w) || (PAIR.test(w) && !pair)) starts.push(j + 2);
      if (PAIR.test(w)) pair = true;
    });
    if (!starts.length) return null;
    const out = []; let t0 = t[0], w0 = 1;
    for (const w of starts) { const x = at(w); if (x == null || x <= t0) return null; out.push([t0, x, w0, w - 1]); t0 = x; w0 = w; }
    if (t[1] <= t0) return null;
    out.push([t0, t[1], w0, words.length]); return out; // [ms from, ms to, first word, last word]
  }
  // list: [[s, a], …]. Resolves true when the whole list was played, false when it was stopped. h: { onAyah([s,a] | null), onWord(s, a, j) with j counted from 0 or -1, echo: 0 | x (pause = x × the ayah's time), onEcho(ms | 0),
  // waqf: async (s, a) => the ayah's words (html with the marks): echo after each part at the pause marks, then the whole ayah, onPart(s, a, first word, last word) marks the part (0, 0 when done) }
  async function play(list, h = {}) {
    C.stopAudio(); stop(); const g = ++gen; H = h;
    // by the pause marks: a reciter without word timing is replaced by al-Husary's murattal, which has real timing
    const fb = h.waqf && !(await synced()) ? WORD_FALLBACK : undefined;
    if (g !== gen) return false;
    try {
      for (const [s, a] of list) {
        if (g !== gen) return false;
        h.onAyah && h.onAyah([s, a]);
        const T = await timing(s, fb), t = T && T.a[a];
        const lit = (t0, t1) => { const wt = t[2]; let cur = -2; return seg(g, T.src, t0, t1, ms => { let j = -1; for (let q = 0; q < wt.length; q += 2) { if (wt[q + 1] <= ms + 40) j = wt[q] - 1; else break; } if (j !== cur) { cur = j; h.onWord && h.onWord(s, a, j); } }); };
        const echo = async secs => { if (!(h.echo && secs > 0)) return true; const ms = Math.max(700, secs * 1000 * h.echo); h.onEcho && h.onEcho(ms); await sleep(g, ms); if (g !== gen) return false; h.onEcho && h.onEcho(0); return true; };
        // repeat after the reciter at the pause marks: each part alone with a pause after it, then the whole ayah
        const parts = h.echo && h.waqf && t ? spans(t, await h.waqf(s, a)) : null;
        if (parts) {
          for (const [t0, t1, w0, w1] of parts) {
            h.onPart && h.onPart(s, a, w0, w1);
            const secs = await lit(t0, t1); if (g !== gen) return false;
            h.onWord && h.onWord(s, a, -1);
            if (!(await echo(secs))) return false;
          }
          h.onPart && h.onPart(s, a, 0, 0);
        }
        if (g !== gen) return false;
        let secs;
        if (t) secs = await lit(t[0], t[1]);
        else if (C.KM) secs = 0; // inside Klassi: never the everyayah file (one ayah of one reciter has no timing)
        else secs = await file(g, C.url(s, a));
        if (g !== gen) return false;
        h.onWord && h.onWord(s, a, -1);
        if (!(await echo(secs))) return false;
      }
    } catch (e) { if (g === gen && (!e || e.name !== 'AbortError')) C.toast(C.t(e && e.name === 'NotAllowedError' ? 'audioTap' : 'audioErr')); if (g === gen) { H = null; h.onAyah && h.onAyah(null); } return false; }
    if (g === gen) { H = null; h.onAyah && h.onAyah(null); return true; } // true: played to the end (not stopped)
    return false;
  }
  // one word (w counted from 1), cut from the recording by its real timing. false when there is no timing
  // a reciter without word timing (for example al-Husary's teaching recording) says single words with al-Husary's
  // murattal recording, which has real timing. Never estimated timing.
  const WORD_FALLBACK = 'husary';
  async function word(s, a, w, el) {
    let T = await timing(s), t = T && T.a[a];
    if (!t || !t[2].length) { T = await timing(s, WORD_FALLBACK); t = T && T.a[a]; }
    if (!t || !t[2].length) return false;
    const wt = t[2]; let t0 = null, t1 = t[1];
    for (let q = 0; q < wt.length; q += 2) if (wt[q] === w) { t0 = wt[q + 1]; if (q + 3 < wt.length) t1 = wt[q + 3]; }
    if (t0 == null) return false;
    C.stopAudio(); stop(); const g = ++gen;
    document.querySelectorAll('.wplay').forEach(e => e.classList.remove('wplay')); el && el.classList.add('wplay');
    try { await seg(g, T.src, t0, t1); } catch (e) {}
    el && el.classList.remove('wplay');
    return true;
  }
  return { play, stop, word, synced, timing, spans };
})();

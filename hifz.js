// Memorization check for assignments: compare what the model heard with the assigned verses, word by word.
// Vowel marks, tajweed and makharij are not judged here (tajweed is in tajweed.js).
(function (root) {
  const MARKS = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
  function norm(w) {
    return w.replace(MARKS, '')
      .replace(/[أإآٱؤئء]/g, 'ا') // every alif / hamza form
      .replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[^ء-ي]/g, '');
  }
  const loose = w => w.replace(/ا/g, ''); // also accept spelling differences in alifs
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let p = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[n];
  }
  const same = (a, b) => a === b || (loose(a) === loose(b) && loose(a).length > 0);
  const cut = s => String(s == null ? '' : s).slice(0, 200);
  const r1 = x => (x == null ? undefined : Math.round(x * 10) / 10);

  /**
   * ref: [{ ayah, text }] in reading order (plain Quran text with vowel marks).
   * heard: the model's text. times: optional start second of each heard word.
   */
  function compare(ref, heard, times) {
    const R = [];
    for (const v of ref) {
      let k = 0;
      for (const w of v.text.split(/\s+/)) { const n = norm(w); if (!n) continue; R.push({ ayah: v.ayah, word: ++k, text: w, n }); }
    }
    const H = [];
    String(heard || '').split(/\s+/).forEach((w, i) => { const n = norm(w); if (n) H.push({ text: w, n, t: times ? times[i] : undefined }); });
    const m = R.length, n = H.length;
    const D = Array.from({ length: m + 1 }, () => new Float64Array(n + 1)), B = Array.from({ length: m + 1 }, () => new Uint8Array(n + 1));
    for (let i = 1; i <= m; i++) { D[i][0] = i; B[i][0] = 1; }
    for (let j = 1; j <= n; j++) { D[0][j] = j; B[0][j] = 2; }
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      const a = R[i - 1].n, b = H[j - 1].n;
      const cost = same(a, b) ? 0 : 1 - 0.5 * (1 - lev(a, b) / Math.max(a.length, b.length));
      // small gap-opening penalty: prefer one block of missing/extra words over scattered ones
      const sub = D[i - 1][j - 1] + cost, del = D[i - 1][j] + 1 + (B[i - 1][j] === 1 ? 0 : 0.01), ins = D[i][j - 1] + 1 + (B[i][j - 1] === 2 ? 0 : 0.01);
      // ties prefer 'missing' so that, when tracing back from the end, unread words land at the end of the passage
      if (del <= sub + 1e-9 && del <= ins + 1e-9) { D[i][j] = del; B[i][j] = 1; } else if (sub <= ins) { D[i][j] = sub; B[i][j] = 0; } else { D[i][j] = ins; B[i][j] = 2; }
    }
    const pairs = []; let i = m, j = n;
    while (i > 0 || j > 0) {
      const b = i && j ? B[i][j] : i ? 1 : 2;
      if (b === 0) { pairs.push([R[i - 1], H[j - 1]]); i--; j--; } else if (b === 1) { pairs.push([R[i - 1], null]); i--; } else { pairs.push([null, H[j - 1]]); j--; }
    }
    pairs.reverse();

    const items = pairs.map(([r, h]) => {
      if (r && h) {
        if (same(r.n, h.n)) return { r, h, kind: 'ok' };
        return { r, h, kind: lev(r.n, h.n) === 1 && Math.min(r.n.length, h.n.length) >= 2 ? 'letter' : 'word_wrong' };
      }
      return r ? { r, h: null, kind: 'word_missing' } : { r: null, h, kind: 'word_added' };
    });
    // order: a missing word that was said elsewhere as an extra word
    for (const miss of items.filter(x => x.kind === 'word_missing')) {
      const add = items.find(x => x.kind === 'word_added' && !x.used && same(x.h.n, miss.r.n));
      if (add) { miss.kind = 'order'; miss.h = add.h; add.used = true; add.kind = 'drop'; }
    }
    // order: two words said in each other's place
    const subs = items.filter(x => x.kind === 'word_wrong' || x.kind === 'letter');
    for (const x of subs) for (const y of subs) {
      if (x !== y && x.kind !== 'order' && y.kind !== 'order' && same(x.r.n, y.h.n) && same(y.r.n, x.h.n)) { x.kind = 'order'; y.kind = 'order'; }
    }
    // skipped ayah: every word of an ayah missing
    const byAyah = {};
    for (const x of items) if (x.r) (byAyah[x.r.ayah] ||= []).push(x);
    const skipped = new Set(Object.keys(byAyah).filter(a => byAyah[a].every(x => x.kind === 'word_missing')).map(Number));

    const notes = {
      word_missing: () => ['لم تُقرأ هذه الكلمة', 'This word was not recited'],
      word_added: x => [`كلمة زائدة: ${x.h.text}`, `Extra word: ${x.h.text}`],
      word_wrong: x => [`قرأها: ${x.h.text}`, `Read as: ${x.h.text}`],
      letter: x => [`خطأ في حرف، قرأها: ${x.h.text}`, `One letter wrong, read as: ${x.h.text}`],
      order: () => ['الكلمة في غير موضعها', 'Word out of order'],
      skipped_ayah: () => ['الآية كلها لم تُقرأ', 'The whole verse was skipped']
    };
    const errors = [], marks = [], seenSkip = new Set();
    let correct = 0, lastT, lastRef = { ayah: ref.length ? ref[0].ayah : 0, word: 0 };
    for (const x of items) {
      if (x.h && x.h.t != null) lastT = x.h.t;
      if (x.kind === 'drop') continue;
      if (x.r) { lastRef = x.r; marks.push({ ayah: x.r.ayah, word: x.r.word, text: x.r.text, kind: x.kind, heard: x.h ? x.h.text : '', t: x.h && x.h.t != null ? x.h.t : lastT }); }
      else marks.push({ ayah: null, word: null, text: x.h.text, kind: 'word_added', heard: x.h.text, t: x.h.t });
      if (x.kind === 'ok') { correct++; continue; }
      if (x.r && skipped.has(x.r.ayah)) {
        if (seenSkip.has(x.r.ayah)) continue;
        seenSkip.add(x.r.ayah);
        const [ar, en] = notes.skipped_ayah();
        errors.push({ ayah: x.r.ayah, word: 1, text: cut(byAyah[x.r.ayah].map(y => y.r.text).join(' ')), kind: 'skipped_ayah', heard: '', rule: '', note_ar: ar, note_en: en, t: r1(lastT) });
        continue;
      }
      const [ar, en] = notes[x.kind](x);
      errors.push({
        ayah: x.r ? x.r.ayah : lastRef.ayah, word: x.r ? x.r.word : lastRef.word,
        text: cut(x.r ? x.r.text : ''), kind: x.kind, heard: cut(x.h ? x.h.text : ''), rule: '',
        note_ar: cut(ar), note_en: cut(en), t: r1(x.h && x.h.t != null ? x.h.t : lastT)
      });
    }
    const total = R.length;
    const heardWrong = items.filter(x => x.h && x.kind !== 'ok' && x.kind !== 'drop' && x.kind !== 'order').length;
    return {
      words_total: total, words_correct: correct,
      hifz_pct: total ? Math.round(100 * correct / total) : 0,
      errors: errors.slice(0, 300), marks,
      heard_words: n, unclear: n ? heardWrong / n : 1
    };
  }
  root.RafiqHifz = { compare, norm };
  if (typeof module !== 'undefined') module.exports = root.RafiqHifz;
})(typeof self !== 'undefined' ? self : globalThis);

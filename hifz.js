// Memorization check for assignments: compare what the model heard with the assigned verses, word by word.
// Vowel marks, tajweed and makharij are not judged here (tajweed is in tajweed.js).
(function (root) {
  const MARKS = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
  function norm(w) {
    return w.replace(MARKS, '')
      .replace(/[أإآٱؤئء]/g, 'ا') // every alif / hamza form
      .replace(/ة(?=[ء-ي])/g, 'ت') // ة inside a word (the model writes «بنعمةه» for «بنعمته»)
      .replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[^ء-ي]/g, '');
  }
  // also accept spelling differences: alifs, and a final ت written for ة (نعمت / نعمة, said the same when joined)
  const loose = w => w.replace(/ت$/, 'ه').replace(/ا/g, '');
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let p = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[n];
  }
  const same = (a, b) => a === b || (loose(a) === loose(b) && loose(a).length > 0);
  // the model sometimes writes two words as one, or one word in two pieces: compare the letters joined together
  const joined = (rs, hs) => same(rs.map(x => x.n).join(''), hs.map(x => x.n).join(''));
  const cut = s => String(s == null ? '' : s).slice(0, 200);
  const r1 = x => (x == null ? undefined : Math.round(x * 10) / 10);

  /**
   * ref: [{ ayah, text }] in reading order (plain Quran text with vowel marks).
   * heard: the model's text. times: optional start second of each heard word.
   */
  function compare(ref, heard, times, opt = {}) {
    const segs = opt.segs, sure = opt.unsure || null; // segs: piece number of each heard word; unsure: Set of 'ayah:word'
    const R = [];
    for (const v of ref) {
      let k = 0;
      for (const w of v.text.split(/\s+/)) { const n = norm(w); if (!n) continue; R.push({ ayah: v.ayah, word: ++k, text: w, n }); }
    }
    const H = [];
    String(heard || '').split(/\s+/).filter(Boolean).forEach((w, i) => { const n = norm(w); if (n) H.push({ text: w, n, t: times ? times[i] : undefined, seg: segs ? segs[i] : undefined }); });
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
      // two words heard as one (3), one word heard as two (4), two words cut in another place (5)
      if (i >= 2 && D[i - 2][j - 1] < D[i][j] && joined([R[i - 2], R[i - 1]], [H[j - 1]])) { D[i][j] = D[i - 2][j - 1]; B[i][j] = 3; }
      if (j >= 2 && D[i - 1][j - 2] < D[i][j] && joined([R[i - 1]], [H[j - 2], H[j - 1]])) { D[i][j] = D[i - 1][j - 2]; B[i][j] = 4; }
      if (i >= 2 && j >= 2 && D[i - 2][j - 2] < D[i][j] && !(same(R[i - 1].n, H[j - 1].n) && same(R[i - 2].n, H[j - 2].n)) && joined([R[i - 2], R[i - 1]], [H[j - 2], H[j - 1]])) { D[i][j] = D[i - 2][j - 2]; B[i][j] = 5; }
    }
    const pairs = []; let i = m, j = n;
    while (i > 0 || j > 0) {
      const b = i && j ? B[i][j] : i ? 1 : 2;
      if (b === 0) { pairs.push([R[i - 1], H[j - 1]]); i--; j--; }
      else if (b === 1) { pairs.push([R[i - 1], null]); i--; }
      else if (b === 2) { pairs.push([null, H[j - 1]]); j--; }
      else { // joined words count as right; each reference word keeps a heard word for its time
        const nr = b === 4 ? 1 : 2, nh = b === 3 ? 1 : 2;
        for (let k = 0; k < nr; k++) pairs.push([R[i - 1 - k], H[j - 1 - Math.min(k, nh - 1)], true]);
        if (nh > nr) pairs.push([null, H[j - 2], 'join']);
        i -= nr; j -= nh;
      }
    }
    pairs.reverse();

    const items = pairs.map(([r, h, j]) => {
      if (j === 'join') return { r: null, h, kind: 'drop' };
      if (j) return { r, h, kind: 'ok' };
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
    // repeating: extra words that say again the words just before them (or the words just after, a restart),
    // as a reciter does to correct himself or to join a stop. Not a mistake.
    for (let k = 0; k < items.length; k++) {
      if (items[k].kind !== 'word_added') continue;
      let e = k; while (e + 1 < items.length && items[e + 1].kind === 'word_added') e++;
      const run = items.slice(k, e + 1).map(x => x.h), L = run.length;
      const before = items.slice(0, k).filter(x => x.r && x.kind !== 'word_missing').map(x => x.r);
      const after = items.slice(e + 1).filter(x => x.r).map(x => x.r);
      // the repeated words may be heard a little differently the second time: one letter off is still the same word
      const near = (a, b) => same(a, b) || (Math.min(a.length, b.length) >= 3 && lev(a, b) <= 1);
      const eq = ws => ws.length === L && ws.every((w, q) => near(w.n, run[q].n));
      let ok = false;
      for (let back = 0; back <= 3 && !ok; back++) ok = eq(before.slice(before.length - back - L, before.length - back)); // also a phrase a few words back
      if (!ok) ok = eq(after.slice(0, L));
      if (ok) for (let q = k; q <= e; q++) items[q].kind = 'repeat';
      k = e;
    }
    // words the model may have misheard (opt.unsure, from wordScores): the teacher listens, not counted as mistakes
    if (sure) for (const x of items) if (x.r && x.kind !== 'ok' && x.kind !== 'order' && sure.has(x.r.ayah + ':' + x.r.word)) x.kind = 'unsure';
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
    let correct = 0, repeats = 0, unsure = [], lastT, lastRef = { ayah: ref.length ? ref[0].ayah : 0, word: 0 };
    for (const x of items) {
      if (x.h && x.h.t != null) lastT = x.h.t;
      if (x.kind === 'drop' || x.kind === 'repeat') { if (x.kind === 'repeat') repeats++; continue; }
      if (x.r) { lastRef = x.r; marks.push({ ayah: x.r.ayah, word: x.r.word, text: x.r.text, kind: x.kind, heard: x.h ? x.h.text : '', t: x.h && x.h.t != null ? x.h.t : lastT, seg: x.h ? x.h.seg : undefined }); }
      else marks.push({ ayah: null, word: null, text: x.h.text, kind: 'word_added', heard: x.h.text, t: x.h.t });
      if (x.kind === 'ok') { correct++; continue; }
      if (x.kind === 'unsure') { correct++; unsure.push({ ayah: x.r.ayah, word: x.r.word, text: cut(x.r.text), heard: cut(x.h ? x.h.text : ''), t: r1(x.h && x.h.t != null ? x.h.t : lastT) }); continue; }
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
    const heardWrong = items.filter(x => x.h && !['ok', 'drop', 'order', 'repeat', 'unsure'].includes(x.kind)).length;
    return {
      words_total: total, words_correct: correct,
      hifz_pct: total ? Math.round(100 * correct / total) : 0,
      errors: errors.slice(0, 300), marks,
      heard_words: n, unclear: n ? heardWrong / n : 1,
      unsure, repeats
    };
  }
  root.RafiqHifz = { compare, norm };
  if (typeof module !== 'undefined') module.exports = root.RafiqHifz;
})(typeof self !== 'undefined' ? self : globalThis);

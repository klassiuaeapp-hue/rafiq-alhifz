// Compare what the learner said (ASR text) with the reference verse text.
// Letters decide right/wrong; vowel marks inside a word give a softer warning.
(function (root) {
  const HARAKAT = /[ً-ْٰ]/g;
  function letters(w) {
    return w.replace(/[ـۖ-ۭ]/g, '').replace(HARAKAT, '')
      .replace(/[أإآٱؤئ]/g, 'ء').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ا/g, '');
  }
  const TAN = { '\u064B': '\u064E', '\u064C': '\u064F', '\u064D': '\u0650' };
  // main vowel on each letter; the last letter is skipped where the reader may stop
  function vowels(w, pause) {
    const out = []; let cur = '';
    for (const ch of w.replace(/[\u0640\u06D6-\u06ED\u0670]/g, '')) {
      if (/[\u064B-\u0652]/.test(ch)) { if (ch !== '\u0651') cur = TAN[ch] || ch; } else { out.push(cur); cur = ''; }
    }
    out.push(cur);
    return pause ? out.slice(1, -1) : out.slice(1);
  }
  function vowelDiff(a, b, pause) {
    const x = vowels(a, pause), y = vowels(b, pause);
    if (x.length !== y.length) return false;
    return x.some((v, k) => v && y[k] && v !== y[k]);
  }
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let p = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[n];
  }
  const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);
  function compare(refText, hypText) {
    // waqf signs in the reference mark places where the reader may pause
    const P = [], R = [];
    for (const tok of refText.split(/\s+/).filter(Boolean)) { if (/^[\u06D6-\u06DC\u06DE\u06E9]+$/.test(tok)) { if (P.length) P[P.length - 1] = true; } else { R.push(tok); P.push(false); } }
    if (P.length) P[P.length - 1] = true;
    const H = hypText.split(/\s+/).filter(Boolean);
    const r = R.map(letters), h = H.map(letters);
    const m = R.length, n = H.length;
    // alignment: substitution cost by letter distance
    const D = Array.from({ length: m + 1 }, () => new Float64Array(n + 1)), B = Array.from({ length: m + 1 }, () => new Uint8Array(n + 1));
    for (let i = 1; i <= m; i++) { D[i][0] = i; B[i][0] = 1; }
    for (let j = 1; j <= n; j++) { D[0][j] = j; B[0][j] = 2; }
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      const sub = D[i - 1][j - 1] + (r[i - 1] === h[j - 1] ? 0 : 1 - 0.5 * sim(r[i - 1], h[j - 1]));
      const del = D[i - 1][j] + 1, ins = D[i][j - 1] + 1;
      if (sub <= del && sub <= ins) { D[i][j] = sub; B[i][j] = 0; } else if (del <= ins) { D[i][j] = del; B[i][j] = 1; } else { D[i][j] = ins; B[i][j] = 2; }
    }
    const res = []; let i = m, j = n;
    while (i > 0 || j > 0) {
      const b = i && j ? B[i][j] : i ? 1 : 2;
      if (b === 0) {
        const ok = r[i - 1] === h[j - 1];
        const st = !ok ? 'wrong' : (vowelDiff(R[i - 1], H[j - 1], P[i - 1]) ? 'vowel' : 'ok');
        res.push({ w: R[i - 1], said: H[j - 1], st }); i--; j--;
      } else if (b === 1) { res.push({ w: R[i - 1], said: '', st: 'missing' }); i--; }
      else { res.push({ w: '', said: H[j - 1], st: 'extra' }); j--; }
    }
    res.reverse();
    const good = res.filter(x => x.st === 'ok' || x.st === 'vowel').length;
    return { words: res, score: Math.round(100 * good / Math.max(m, res.filter(x => x.w || x.st === 'extra').length)) };
  }
  root.compareRecitation = compare;
  if (typeof module !== 'undefined') module.exports = compare;
})(typeof self !== 'undefined' ? self : this);

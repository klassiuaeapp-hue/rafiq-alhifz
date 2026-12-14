// Word search in the Quran text (Tanzil simple text, simple.json), on this device.
// The query and the text are normalized the same way: no vowel marks or Quranic signs, one form of alif,
// hamza on a seat taken as its seat letter, ta marbuta as ha, alif maqsura as ya. Every word of the query must be found in the ayah.
(() => {
  let TEXT = null, NORM = null, loading = null;
  const norm = t => String(t || '')
    .replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '')
    .replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[^ء-ي\s]/g, ' ').replace(/\s+/g, ' ').trim();
  function load() {
    return loading ||= fetch('simple.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => {
      TEXT = j; NORM = j.map(s => s.map(a => ' ' + norm(a) + ' '));
    }).catch(e => { loading = null; throw e; });
  }
  // → { hits: [[surah, ayah], …] in mushaf order, words: total matches of the first query word }
  async function find(q) {
    await load();
    const ws = norm(q).split(' ').filter(w => w.length >= 2); // one-letter words (و، ب) would match almost every ayah
    if (!ws.length) return { hits: [], words: 0, terms: [] };
    const hits = []; let words = 0;
    NORM.forEach((s, i) => s.forEach((a, k) => {
      if (ws.every(w => a.includes(w))) { hits.push([i + 1, k + 1]); words += a.split(ws[0]).length - 1; }
    }));
    return { hits, words, terms: ws };
  }
  // the ayah's own words, with the words that contain a query term marked
  function mark(s, a, terms, esc) {
    return TEXT[s - 1][a - 1].split(' ').map(w => { const n = norm(w); return terms.some(t => n.includes(t)) ? `<mark>${esc(w)}</mark>` : esc(w); }).join(' ');
  }
  window.RafiqSearch = { norm, find, mark, load };
})();

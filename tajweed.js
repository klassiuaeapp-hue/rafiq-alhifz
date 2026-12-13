// Where each tajweed rule occurs in the assigned verses, found by rules on the Uthmani text (Tanzil).
// Rule names follow the keys Klassi uses in the rubric.
(function (root) {
  const RULES = {
    izhar_halqi: ['إظهار حلقي', 'Izhar (throat letters)', 'izhar'],
    idgham_ghunnah: ['إدغام بغنة', 'Idgham with ghunnah', 'idgham-g'],
    idgham_no_ghunnah: ['إدغام بغير غنة', 'Idgham without ghunnah', 'idgham-n'],
    iqlab: ['إقلاب', 'Iqlab', 'iqlab'],
    ikhfa_haqiqi: ['إخفاء حقيقي', 'Ikhfa', 'ikhfa'],
    ikhfa_shafawi: ['إخفاء شفوي', 'Labial ikhfa', 'ikhfa-sh'],
    idgham_shafawi: ['إدغام شفوي (مثلين)', 'Labial idgham', 'idgham-sh'],
    izhar_shafawi: ['إظهار شفوي', 'Labial izhar', 'izhar-sh'],
    ghunnah_mushaddad: ['غنة النون والميم المشددتين', 'Ghunnah on doubled noon and meem', 'ghunnah-m'],
    qalqalah: ['قلقلة', 'Qalqalah', 'qalqalah'],
    madd_tabii: ['مد طبيعي', 'Natural madd', 'madd-t'],
    madd_muttasil: ['مد واجب متصل', 'Connected madd', 'madd-mt'],
    madd_munfasil: ['مد جائز منفصل', 'Separated madd', 'madd-mn'],
    madd_aarid: ['مد عارض للسكون', 'Madd before a stop', 'madd-a'],
    madd_lazim: ['مد لازم', 'Necessary madd', 'madd-l'],
    madd_badal: ['مد بدل', 'Badal madd', 'madd-badal'],
    madd_iwad: ['مد عوض', 'Iwad madd', 'madd-iwad'],
    madd_leen: ['مد لين', 'Leen madd', 'madd-ln'],
    lam_shamsiyya: ['اللام الشمسية', 'Sun lam', 'lam-s'],
    lam_qamariyya: ['اللام القمرية', 'Moon lam', 'lam-s'],
    tafkhim_raa: ['تفخيم وترقيق الراء', 'Heavy and light ra', 'ra'],
    lafz_jalala: ['لام لفظ الجلالة', 'The lam in "Allah"', 'jalalah']
  };
  const FATHA = 'َ', DAMMA = 'ُ', KASRA = 'ِ', SHADDA = 'ّ', SUKUN = 'ْ', MADDAH = 'ٓ';
  const TANWEEN = /[ًٌٍ]/, VOWEL = /[ً-ِ]/;
  const SILENT = '۟', SMALL_ALIF = 'ٰ', SMALL_WAW = 'ۥ', SMALL_YA = 'ۦ';
  const HAMZA = 'ءأإؤئ', THROAT = 'ءأإؤئهعحغخ', YANMU = 'ينمو', QALQ = 'قطبجد';
  const isLetter = c => /[ء-يٱۥۦ]/.test(c);

  // split a word into letters with their marks
  function letters(word) {
    const out = [];
    for (const c of word) {
      if (isLetter(c) || !out.length) out.push({ c, m: '' });
      else out[out.length - 1].m += c;
    }
    return out;
  }
  const vowelOf = L => (L.m.match(/[ً-ِ]/) || [''])[0];
  const silent = L => L.m.includes(SILENT);
  const sakin = L => L.m.includes(SUKUN) || (!VOWEL.test(L.m) && !L.m.includes(SHADDA) && !L.m.includes(SMALL_ALIF));

  function locate(verses) {
    // verses: [{ ayah, text }] Uthmani. Returns { rule: [{ ayah, word, text }] }.
    const found = {}; Object.keys(RULES).forEach(k => (found[k] = []));
    const seen = new Set();
    const add = (rule, v, wi, w) => { const key = rule + v.ayah + ':' + wi; if (seen.has(key)) return; seen.add(key); found[rule].push({ ayah: v.ayah, word: wi + 1, text: w }); };
    for (const v of verses) {
      const words = v.text.split(' ').filter(w => /[ء-يٱ]/.test(w)); // drop stop signs
      const W = words.map(letters);
      // the next pronounced letter after position (wi, li)
      const next = (wi, li) => {
        let w = wi, l = li + 1;
        for (;;) {
          if (l >= W[w].length) { w++; l = 0; if (w >= W.length) return null; }
          const L = W[w][l];
          const skip = silent(L) || (L.c === 'ا' && !L.m && l === W[w].length - 1 && l > 0) || (L.c === 'ى' && !L.m && l > 0 && TANWEEN.test(W[w][l - 1].m));
          if (!skip) return { L, w, l, sameWord: w === wi };
          l++;
        }
      };
      W.forEach((ls, wi) => {
        const w = words[wi], lastWord = wi === W.length - 1;
        ls.forEach((L, li) => {
          const lastLetter = li === ls.length - 1;
          const nx = next(wi, li);
          // noon sakinah and tanween
          const isTanween = TANWEEN.test(L.m);
          if ((L.c === 'ن' && sakin(L) && !silent(L) && !(lastWord && lastLetter)) || (isTanween && !(lastWord && lastLetter))) {
            if (nx && nx.L.c !== 'ٱ') {
              const c = nx.L.c;
              if (THROAT.includes(c)) add('izhar_halqi', v, wi, w);
              else if (YANMU.includes(c)) { if (!nx.sameWord) add('idgham_ghunnah', v, wi, w); }
              else if (c === 'ل' || c === 'ر') add('idgham_no_ghunnah', v, wi, w);
              else if (c === 'ب') add('iqlab', v, wi, w);
              else if (/[ء-ي]/.test(c)) add('ikhfa_haqiqi', v, wi, w);
            }
          }
          // meem sakinah
          if (L.c === 'م' && sakin(L) && !(lastWord && lastLetter) && nx && nx.L.c !== 'ٱ' && !L.m.includes(MADDAH)) {
            if (nx.L.c === 'ب') add('ikhfa_shafawi', v, wi, w);
            else if (nx.L.c === 'م') add('idgham_shafawi', v, wi, w);
            else add('izhar_shafawi', v, wi, w);
          }
          if ((L.c === 'ن' || L.c === 'م') && L.m.includes(SHADDA)) add('ghunnah_mushaddad', v, wi, w);
          // qalqalah: silent letter, or the last letter when stopping at the end of the verse
          if (QALQ.includes(L.c) && (L.m.includes(SUKUN) || (lastWord && lastLetter))) add('qalqalah', v, wi, w);
          if (L.c === 'ر') add('tafkhim_raa', v, wi, w);
          // madd letters
          const prev = ls[li - 1];
          const isMaddLetter = (L.c === 'ا' && prev && vowelOf(prev) === FATHA && !L.m) ||
            (L.c === 'و' && prev && vowelOf(prev) === DAMMA && !VOWEL.test(L.m) && !L.m.includes(SHADDA) && !silent(L)) ||
            (L.c === 'ي' && prev && vowelOf(prev) === KASRA && !VOWEL.test(L.m) && !L.m.includes(SHADDA)) ||
            (L.c === 'ى' && prev && vowelOf(prev) === FATHA && !L.m.includes(SHADDA)) ||
            L.c === SMALL_WAW || L.c === SMALL_YA || L.m.includes(SMALL_ALIF);
          if (isMaddLetter || L.m.includes(MADDAH)) {
            if (L.m.includes(MADDAH)) {
              if (nx && nx.sameWord && HAMZA.includes(nx.L.c)) add('madd_muttasil', v, wi, w);
              else if (nx && nx.sameWord && (nx.L.m.includes(SHADDA) || nx.L.m.includes(SUKUN))) add('madd_lazim', v, wi, w);
              else if (!nx || !nx.sameWord) {
                if (nx && HAMZA.includes(nx.L.c)) add('madd_munfasil', v, wi, w);
                else if (ls.every(x => !VOWEL.test(x.m))) add('madd_lazim', v, wi, w); // opening letters such as الٓمٓ
              } else add('madd_lazim', v, wi, w);
            } else if (prev && HAMZA.includes(prev.c) && L.c !== SMALL_WAW && L.c !== SMALL_YA) add('madd_badal', v, wi, w);
            else if (lastWord && li >= ls.length - 2 && li === ls.length - 2) add('madd_aarid', v, wi, w);
            else if (!(lastWord && li === ls.length - 1 && L.c === 'ا')) add('madd_tabii', v, wi, w);
          }
          // leen: silent و / ي after fatha, right before the last letter of the verse
          if ((L.c === 'و' || L.c === 'ي') && prev && vowelOf(prev) === FATHA && L.m.includes(SUKUN) && lastWord && li === ls.length - 2) add('madd_leen', v, wi, w);
        });
        // iwad: stopping on fathatan at the end of the verse
        if (lastWord) { const tail = ls.slice(-2).map(x => x.m).join(''); if (tail.includes('ً') && !/ة/.test(ls[ls.length - 2] ? ls[ls.length - 2].c : '')) add('madd_iwad', v, wi, w); }
        // lam of "al"
        const a = ls.findIndex(x => x.c === 'ٱ');
        if (a >= 0 && ls[a + 1] && ls[a + 1].c === 'ل' && ls[a + 2]) {
          const plain = w.replace(/[^ء-يٱ]/g, '');
          if (!/^[ٱ]?لله|^[ٱ]?للهم/.test(plain)) {
            if (ls[a + 2].m.includes(SHADDA) && !ls[a + 1].m) add('lam_shamsiyya', v, wi, w);
            else if (ls[a + 1].m.includes(SUKUN)) add('lam_qamariyya', v, wi, w);
          }
        }
        // the word "Allah"
        const p = w.replace(/[^ء-يٱ]/g, '');
        if (/^(ٱ|و?ٱ|ف?ٱ|ب?ٱ)?لله$|^لله$|^[وفبت]?ٱللهم$|^[وفب]?لله$|^[وفبت]?ٱلله$/.test(p)) add('lafz_jalala', v, wi, w);
      });
    }
    return found;
  }

  // Rubric: what the teacher asked for. Anything outside the rules below is ignored.
  const DEFAULT_RUBRIC = { v: 1, out_of: 100, weights: { hifz: 100, tajweed: 0 }, rules: [], pass: null, proctor: null };
  function parseRubric(raw) {
    let r = raw;
    try { if (typeof raw === 'string' && raw) { const b = raw.replace(/-/g, '+').replace(/_/g, '/'); r = JSON.parse(decodeURIComponent(escape(atob(b + '==='.slice((b.length + 3) % 4))))); } } catch (e) { r = null; }
    if (!r || typeof r !== 'object') return { ...DEFAULT_RUBRIC };
    const out = { ...DEFAULT_RUBRIC };
    const of = Number(r.out_of); if (of >= 1 && of <= 100) out.out_of = of;
    const h = Number(r.weights && r.weights.hifz), t = Number(r.weights && r.weights.tajweed);
    if (h >= 0 && t >= 0 && h + t === 100) out.weights = { hifz: h, tajweed: t };
    if (Array.isArray(r.rules)) out.rules = [...new Set(r.rules.filter(k => typeof k === 'string' && RULES[k]))];
    const ps = Number(r.pass); if (r.pass != null && ps >= 0 && ps <= out.out_of) out.pass = ps;
    if (r.proctor && typeof r.proctor === 'object' && r.proctor.on === true) {
      const p = r.proctor, num = (x, d, lo, hi) => (Number(x) >= lo && Number(x) <= hi ? Number(x) : d);
      out.proctor = { on: true, camera: p.camera !== false, away_sec: num(p.away_sec, 3, 1, 30), away_max: num(p.away_max, 5, 0, 100), leave: p.leave === 'restart' ? 'restart' : 'flag', faces_max: num(p.faces_max, 1, 1, 5) };
    }
    out.v = 1;
    return out;
  }

  // Score with the teacher's weights. Rule results come from an audio check; a rule whose confidence is
  // below 0.6 is not counted and is sent for the teacher to review.
  function score(rubric, hifz, ruleResults) {
    const used = ruleResults.filter(r => r.checked > 0 && r.confidence >= 0.6);
    const checked = used.reduce((n, r) => n + r.checked, 0), correct = used.reduce((n, r) => n + r.correct, 0);
    const tajweed_pct = checked ? Math.round(100 * correct / checked) : null;
    const pct = tajweed_pct == null || rubric.weights.tajweed === 0 ? hifz.hifz_pct
      : Math.round((hifz.hifz_pct * rubric.weights.hifz + tajweed_pct * rubric.weights.tajweed) / 100);
    const sc = Math.round(pct * rubric.out_of / 100 * 2) / 2;
    return { pct, tajweed_pct, score: sc };
  }

  root.RafiqTajweed = { RULES, locate, parseRubric, score, DEFAULT_RUBRIC };
  if (typeof module !== 'undefined') module.exports = root.RafiqTajweed;
})(typeof self !== 'undefined' ? self : globalThis);

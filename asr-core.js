// Pieces of the recitation check that run next to the speech model (in asr-worker.js, and in the accuracy tests in tools/).
// No network, no page: plain functions on audio samples and on the model.

const SR = 16000;

/**
 * Cut a recording into pieces of at most `max` seconds, only at real pauses (at least `minPause` seconds of quiet: shorter silences happen inside words, at a doubled or bouncing letter).
 * The model hears 30 seconds at a time; a cut inside a word makes it drop or garble words, so a stretch longer than
 * `max` without any pause is kept whole and marked long: it is read with the model's own overlapping windows instead.
 * Returns [{ start, end, long }] in samples. Leading and trailing silence is left out.
 */
export function segment(pcm, max = 28, minPause = 0.8) {
  const f = 320, n = Math.floor(pcm.length / f); // 20 ms frames
  if (n < 1) return [{ start: 0, end: pcm.length, long: false }];
  const db = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let j = i * f; j < (i + 1) * f; j++) s += pcm[j] * pcm[j]; db[i] = 10 * Math.log10(s / f + 1e-10); }
  const sorted = Array.from(db).sort((a, b) => a - b), q = p => sorted[Math.min(n - 1, Math.floor(p * n))];
  const floor = q(0.1), top = q(0.95);
  const quiet = top - floor < 10 ? new Uint8Array(n) : db.map(x => x < floor + 0.25 * (top - floor) ? 1 : 0);
  let a = 0, b = n - 1;
  while (a < n && quiet[a]) a++;
  while (b > a && quiet[b]) b--;
  if (a >= b) return [{ start: 0, end: pcm.length, long: pcm.length > max * SR }];
  a = Math.max(0, a - 15); b = Math.min(n - 1, b + 15);
  // pauses: runs of quiet frames at least minPause long, cut in their middle
  const cuts = [], need = Math.round(minPause * SR / f);
  for (let i = a, run = 0; i <= b; i++) {
    if (quiet[i]) run++;
    else { if (run >= need) cuts.push(i - Math.ceil(run / 2)); run = 0; }
  }
  const lim = Math.floor(max * SR / f), out = [];
  let s = a;
  while (b - s > lim) {
    // the last pause before the limit (pieces as long as allowed: fewer cuts)
    let c = -1;
    for (const x of cuts) if (x > s + 25 && x <= s + lim) c = x; // a piece is at least half a second
    if (c < 0) { // no pause before the limit: keep going to the next pause (or the end) as one long piece
      c = cuts.find(x => x > s + lim);
      if (c == null) break;
      out.push({ start: s * f, end: c * f, long: true }); s = c; continue;
    }
    out.push({ start: s * f, end: c * f, long: false }); s = c;
  }
  const end = Math.min(pcm.length, (b + 1) * f);
  out.push({ start: s * f, end, long: (end - s * f) > max * SR });
  return out;
}

/**
 * How likely the model finds that `words` were said in this piece of audio (forced decoding: the model is shown the
 * words and tells how probable each next piece is). Returns, for each word, the sum of the log-probabilities of its
 * pieces plus the log-probability that the word ends there (so «عليه» said as «عليهما» does not pass):
 * near 0 = the model hears that word clearly; very negative = the audio does not sound like that word.
 */
const ENDS = new WeakMap(); // tokenizer -> Uint8Array: 1 for tokens that start a new word, and for the end of the text
function ends(tokenizer) {
  if (ENDS.has(tokenizer)) return ENDS.get(tokenizer);
  const m = new Uint8Array(tokenizer.model.vocab.length || tokenizer.model.tokens_to_ids.size);
  for (const [t, i] of tokenizer.model.tokens_to_ids) if (t.startsWith('\u0120') || t === '<|endoftext|>') m[i] = 1;
  ENDS.set(tokenizer, m);
  return m;
}
export async function wordScores(model, tokenizer, features, words) {
  const id = t => tokenizer.model.tokens_to_ids.get(t);
  const pre = [id('<|startoftranscript|>'), id('<|ar|>'), id('<|transcribe|>'), id('<|notimestamps|>')];
  const per = words.map(w => tokenizer.encode(' ' + w, { add_special_tokens: false }));
  const all = [...pre, ...per.flat()].slice(0, 440); // the decoder takes at most 448 positions
  const dec = new features.constructor('int64', BigInt64Array.from(all.map(BigInt)), [1, all.length]);
  const out = await model({ input_features: features, decoder_input_ids: dec });
  const L = out.logits, V = L.dims[2], d = L.data, E = ends(tokenizer);
  const dist = i => { // softmax normaliser at position i
    let mx = -Infinity; for (let v = i * V; v < (i + 1) * V; v++) if (d[v] > mx) mx = d[v];
    let s = 0; for (let v = i * V; v < (i + 1) * V; v++) s += Math.exp(d[v] - mx);
    return [mx, Math.log(s)];
  };
  const lp = i => { const [mx, ls] = dist(i); return d[i * V + all[i + 1]] - mx - ls; }; // token all[i+1] after position i
  const lpEnd = i => { const [mx, ls] = dist(i); let s = 0; for (let v = 0; v < V; v++) if (E[v]) s += Math.exp(d[i * V + v] - mx); return Math.log(s + 1e-12) - ls; };
  const res = []; let k = pre.length - 1;
  for (const ids of per) {
    let s = 0, cut = false;
    for (let t = 0; t < ids.length; t++, k++) { if (k + 1 >= all.length) { cut = true; break; } s += lp(k); }
    if (!cut) s += k < L.dims[1] ? lpEnd(k) : 0;
    res.push(cut ? null : Math.round(s * 100) / 100);
  }
  return res;
}

// Accuracy test of the recitation check, the same steps as the app (asr-worker.js + recite.js):
// cut at pauses -> read each piece -> compare with the ayah (hifz.js) -> re-check flagged words (wordScores).
// Run with Node 20+ in a folder where `npm i @huggingface/transformers@3.8.1` was done (see README.md here):
//   MODEL_DIR=/path/to/models node run.mjs jobs.json out.json
// jobs.json: [{ f: 'audio.mp3', s, a, af?: 'ffmpeg -af filter', fc?: 'ffmpeg -filter_complex graph' }] (expected ayah s:a)
import { pipeline, env } from '@huggingface/transformers';
import { segment, wordScores } from '../../asr-core.js';
import { execFileSync } from 'child_process';
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const H = require('../../hifz.js'), S = require('../../simple.json');
if (process.env.MODEL_DIR) { env.allowRemoteModels = false; env.localModelPath = process.env.MODEL_DIR; } // <dir>/nael239/tasme3-whisper-base-ar-quran-web/
const asr = await pipeline('automatic-speech-recognition', 'nael239/tasme3-whisper-base-ar-quran-web',{ dtype: { encoder_model: 'q8', decoder_model_merged: 'q8' } });
const [,, jobsFile, outFile] = process.argv; // jobs: [{f, s, a, af?}]  (ref ayah s:a)
const jobs = JSON.parse(fs.readFileSync(jobsFile));
const out = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile)) : {};
const WQ = /^[\u06D6-\u06ED]+$/;
let k=0;
for (const j of jobs) {
  const key = j.f + '|' + j.s + ':' + j.a; if (out[key]) continue;
  const raw = execFileSync('ffmpeg', ['-v','quiet','-i',j.f, ...(j.fc?['-filter_complex',j.fc]:j.af?['-af',j.af]:[]), '-ac','1','-ar','16000','-f','f32le','-'],{maxBuffer:1<<30});
  const pcm = new Float32Array(raw.buffer, raw.byteOffset, raw.length/4);
  const t0 = Date.now();
  const segs = segment(pcm); const texts = [], feats = [];
  for (const g of segs) { const p = pcm.slice(g.start, g.end); const r = await asr(p, g.long ? { language:'arabic', task:'transcribe', chunk_length_s: 30, stride_length_s: 5 } : { language:'arabic', task:'transcribe' }); texts.push(r.text.trim()); feats.push(g.long ? null : p); }
  const t1 = Date.now();
  const words = [], segOf = []; texts.forEach((t, i) => t.split(/\s+/).filter(Boolean).forEach(w => { words.push(w); segOf.push(i); }));
  const ref = [{ ayah: j.a, text: S[j.s-1][j.a-1] }];
  const res = H.compare(ref, words.join(' '), null, { segs: segOf });
  // plan: per segment, the reference words aligned to it
  const bySeg = {}; let last = 0;
  res.marks.forEach((m, i) => { if (m.ayah == null) return; const g = m.seg != null ? m.seg : last; last = g; (bySeg[g] ||= []).push(i); });
  const lp = {};
  for (const [g, idx] of Object.entries(bySeg)) {
    if (!feats[g] || !idx.some(i => res.marks[i].kind !== 'ok')) continue;
    const { input_features } = await asr.processor(feats[g]);
    const sc = await wordScores(asr.model, asr.tokenizer, input_features, idx.map(i => res.marks[i].text));
    idx.forEach((i, q) => { if (res.marks[i].kind !== 'ok') lp[res.marks[i].ayah + ':' + res.marks[i].word] = sc[q]; });
  }
  out[key] = { segs: segs.map(g => [g.start/16000, g.end/16000, g.long]), texts, flagged: res.marks.filter(m => m.ayah != null && m.kind !== 'ok').map(m => ({ k: m.ayah+':'+m.word, kind: m.kind, w: m.text, h: m.heard, lp: lp[m.ayah+':'+m.word] })), pct: res.hifz_pct, total: res.words_total, ms: t1 - t0, msv: Date.now() - t1, sec: pcm.length/16000 };
  if (++k % 20 === 0) { fs.writeFileSync(outFile, JSON.stringify(out)); console.log(k); }
}
fs.writeFileSync(outFile, JSON.stringify(out));

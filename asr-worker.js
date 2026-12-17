// Speech recognition for Quran recitation, run inside the browser. The audio never leaves the device.
// The model id and its revision come from MODEL_ID and MODEL_REVISION in config.js only (sent with every message).
import { pipeline, env } from './vendor/transformers.min.js';
env.allowLocalModels = false;
env.useBrowserCache = true; // the model is kept in the Cache API after the first download
// the speech engine is served with the app, so it works offline and on school networks
env.backends.onnx.wasm.wasmPaths = new URL('./vendor/', self.location.href).href;

let asr = null, loaded = '';
async function load(model, dtype, revision) {
  const want = model + '@' + (revision || 'main');
  if (asr && loaded === want) return asr;
  asr = await pipeline('automatic-speech-recognition', model, {
    revision: revision || 'main',
    dtype: { encoder_model: dtype || 'q8', decoder_model_merged: dtype || 'q8' },
    progress_callback: p => { if (p.status === 'progress') self.postMessage({ type: 'progress', file: p.file, loaded: p.loaded, total: p.total }); }
  });
  loaded = want;
  dropOtherCopies(model, revision);
  return asr;
}
// Files of another copy of the same model (for example the unpinned "main" copy kept before MODEL_REVISION existed)
// take ~99 MB: remove them once the wanted copy has loaded.
async function dropOtherCopies(model, revision) {
  if (!revision) return;
  try {
    const c = await caches.open('transformers-cache'), mine = `/${model}/resolve/`;
    for (const k of await c.keys()) if (k.url.includes(mine) && !k.url.includes(mine + revision + '/')) await c.delete(k);
  } catch (e) {}
}
self.onmessage = async e => {
  const { id, audio, model, dtype, revision, live } = e.data;
  try {
    if (!model) throw new Error('MODEL_ID is missing in config.js');
    const run = await load(model, dtype, revision);
    self.postMessage({ type: 'ready' });
    // long recitations are cut into 30-second windows that overlap by 5 seconds
    // live check while reciting: a few seconds only, text without word times (fewer tokens to write, so faster)
    const r = live ? await run(audio, { language: 'arabic', task: 'transcribe' })
      : await run(audio, { language: 'arabic', task: 'transcribe', chunk_length_s: 30, stride_length_s: 5, return_timestamps: true });
    self.postMessage({ type: 'result', id, text: r.text, chunks: (r.chunks || []).map(c => ({ text: c.text, start: c.timestamp ? c.timestamp[0] : null, end: c.timestamp ? c.timestamp[1] : null })) });
  } catch (err) {
    self.postMessage({ type: 'error', id, message: String((err && err.message) || err) });
  }
};

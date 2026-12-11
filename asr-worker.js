// Speech recognition for Quran recitation, run inside the browser.
// Model: tarteel-ai/whisper-base-ar-quran, quantized for the web (Apache-2.0).
import { pipeline, env } from './vendor/transformers.min.js';
env.allowLocalModels = false;
// the speech engine is served with the app, so it works offline and on school networks
env.backends.onnx.wasm.wasmPaths = new URL('./vendor/', self.location.href).href;
const MODEL = 'nael239/tasme3-whisper-base-ar-quran-web';
let asr = null;
async function load() {
  if (asr) return asr;
  asr = await pipeline('automatic-speech-recognition', MODEL, {
    dtype: { encoder_model: 'q8', decoder_model_merged: 'q8' },
    progress_callback: p => { if (p.status === 'progress') self.postMessage({ type: 'progress', file: p.file, loaded: p.loaded, total: p.total }); }
  });
  return asr;
}
self.onmessage = async e => {
  const { id, audio } = e.data;
  try {
    const run = await load();
    self.postMessage({ type: 'ready' });
    const r = await run(audio, { language: 'arabic', task: 'transcribe', chunk_length_s: 30, stride_length_s: 5 });
    self.postMessage({ type: 'result', id, text: r.text });
  } catch (err) {
    self.postMessage({ type: 'error', id, message: String(err && err.message || err) });
  }
};

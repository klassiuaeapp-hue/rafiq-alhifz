// Settings for Rafiq al-Hifz. Change these values here only.
window.RAFIQ_CONFIG = {
  // Where results are sent in embed mode. Messages go to this origin only, never to "*".
  KLASSI_ORIGIN: 'https://klassi.school',

  // Klassi's Supabase project, used only when the app is linked with #klassi=<token>.
  KLASSI_URL: 'https://tbxsrftourezzdnuaimx.supabase.co',
  KLASSI_KEY: 'sb_publishable_Am65prr-v9AeYr-TawYBFQ_VLqoWYW6', // the public "publishable" key (the same one Klassi.html uses)

  // Speech model (Whisper fine-tuned on Quran recitation, ONNX for the browser).
  // Make your own copy on Hugging Face (see README) and put its id here.
  MODEL_ID: 'nael239/tasme3-whisper-base-ar-quran-web',
  MODEL_DTYPE: 'q8',
  // The exact copy of the model (a Hugging Face commit). A change on Hugging Face reaches the app only when this changes.
  // Changing it makes every student download the model (~99 MB) again.
  MODEL_REVISION: 'de82316c38fe2a9f03217aad7eb5865877cc0899',
  ENGINE: 'rafiq-asr-whisper-base-q8-2', // -2: pieces cut at pauses, no time stamps, doubtful words re-checked (UNSURE_SCORE)
  UNSURE_SCORE: -8, // a wrong word the model still hears this likely (sum of log-probabilities) is «not sure», not a mistake

  // Face tracking for supervised recitation (MediaPipe Face Landmarker).
  FACE_MODEL_URL: 'vendor/mediapipe/face_landmarker.task',

  // Word-by-word audio (audio.qurancdn.com). Off until Quran Foundation gives permission.
  WORD_AUDIO: false,

  // A sheikh's recording of Tuhfat al-Atfal and al-Jazariyyah, one mp3 per bayt, e.g. 'audio/matn/{poem}/{n}.mp3'
  // ({poem} = tuhfah or jazariyyah, {n} = 001, 002 …). Leave null until the recording is ready and allowed.
  MATN_AUDIO: null,

  // The app's home. A page opened on an old address (OLD_ORIGINS) goes straight here, with the same ?… and #…,
  // and from there sends nothing to Klassi and never calls KLASSI_URL.
  NEW_HOME: 'https://rafiq.klassi.school/',
  OLD_ORIGINS: ['https://klassiuaeapp-hue.github.io'],

  // Recitations kept for offline listening (everyayah.com, cdn.mp3quran.net). The oldest-used files are removed above this.
  AUDIO_CACHE_MB: 500,

  // A phone or computer with little memory or few cores: live correction starts off, and the speech model (~550 MB of
  // memory once loaded) is let go after a few idle minutes.
  LOW_END: (() => { const n = navigator; return !!((n.deviceMemory && n.deviceMemory <= 4) || (n.hardwareConcurrency && n.hardwareConcurrency <= 4)); })(),

  MAX_VERSES: 40,
  MAX_SECONDS: 300,
  ACK_TIMEOUT_MS: 15000,

  // Inside Klassi (embed=1 in any mode: task, class, practice; and the practice screen it opens with practice=1) Rafiq is
  // part of a paid product, so only sources that allow commercial use are shown there (see LICENSES.md).
  // Standalone Rafiq (free) may also use sources that are free for non-commercial use.
  KLASSI_MODE: /[?&](embed|practice)=1(&|$)/.test(location.search),

  // MOCK=1 (here, or ?mock=1 in the address) shows two sample assignments and does not call Klassi.
  MOCK: /[?&]mock=1\b/.test(location.search)
};

// Old address: go to the new one at once (same ?… and #…). Nothing else runs there: see MOVED in embed.js and klassi.js.
(() => {
  const C = window.RAFIQ_CONFIG;
  if (!C.OLD_ORIGINS.includes(location.origin)) return;
  C.MOVED = true;
  location.replace(C.NEW_HOME.replace(/\/$/, '') + '/' + location.search + location.hash);
})();

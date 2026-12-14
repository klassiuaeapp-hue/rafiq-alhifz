// Settings for Rafiq al-Hifz. Change these values here only.
window.RAFIQ_CONFIG = {
  // Where results are sent in embed mode. Messages go to this origin only, never to "*".
  KLASSI_ORIGIN: 'https://klassi.school',

  // Klassi's Supabase project, used only when the app is linked with #klassi=<token>.
  KLASSI_URL: 'https://tbxsrftourezzdnuaimx.supabase.co',
  KLASSI_KEY: 'sb_publishable_PUT_YOUR_KEY_HERE', // the public "publishable" key; Hussein adds it

  // Speech model (Whisper fine-tuned on Quran recitation, ONNX for the browser).
  // Make your own copy on Hugging Face (see README) and put its id here.
  MODEL_ID: 'nael239/tasme3-whisper-base-ar-quran-web',
  MODEL_DTYPE: 'q8',
  ENGINE: 'rafiq-asr-whisper-base-q8-1',

  // Face tracking for supervised recitation (MediaPipe Face Landmarker).
  FACE_MODEL_URL: 'vendor/mediapipe/face_landmarker.task',

  // Word-by-word audio (audio.qurancdn.com). Off until Quran Foundation gives permission.
  WORD_AUDIO: false,

  // A sheikh's recording of Tuhfat al-Atfal and al-Jazariyyah, one mp3 per bayt, e.g. 'audio/matn/{poem}/{n}.mp3'
  // ({poem} = tuhfah or jazariyyah, {n} = 001, 002 …). Leave null until the recording is ready and allowed.
  MATN_AUDIO: null,

  // The new home of the app. The old copy (on the hosts below) shows a "moved" bar and helps the user move their data.
  NEW_HOME: 'https://rafiq.klassi.school/',
  // Old copies of the app. Only used to show the bar there and to accept "move my data" from there; never as a link.
  OLD_ORIGINS: ['https://klassiuaeapp-hue.github.io'],

  // Recitations kept for offline listening (everyayah.com, cdn.mp3quran.net). The oldest-used files are removed above this.
  AUDIO_CACHE_MB: 500,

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

// Interface language for the standalone app. Arabic and English are built into app.js / ui.js / recite.js;
// every other language is a small file i18n/<code>.js that fills window.RAFIQ_I18N with the same keys
// (a key it does not have falls back to English). Only buttons and messages are translated here:
// religious texts (lessons, rules, tafsir) stay in Arabic and English, and the meaning of the Quran in the
// user's language comes from a published translation (data/tr/<code>.json, QuranEnc.com, see LICENSES.md).
// Embed mode (Klassi) is untouched: Klassi passes lang=ar|en.
(() => {
  const LANGS = [
    // code, name in that language, direction, QuranEnc translation in data/tr/<code>.json (null = built in)
    ['ar', 'العربية', 'rtl', null],
    ['en', 'English', 'ltr', null],
    ['ur', 'اردو', 'rtl', 'Urdu: Muhammad Junagarhi (QuranEnc.com urdu_junagarhi v1.1.3)'],
    ['id', 'Bahasa Indonesia', 'ltr', 'Indonesia: Kementerian Agama RI (QuranEnc.com indonesian_affairs v1.0.1)'],
    ['tr', 'Türkçe', 'ltr', 'Türkçe: Rowwad Tercüme Merkezi (QuranEnc.com turkish_rwwad v1.0.4)'],
    ['fr', 'Français', 'ltr', 'Français : Rachid Maach (QuranEnc.com french_rashid v1.0.3)'],
    ['bn', 'বাংলা', 'ltr', 'বাংলা: রাওয়াদ অনুবাদ কেন্দ্র (QuranEnc.com bengali_rwwad v1.1.4)'],
    ['ms', 'Bahasa Melayu', 'ltr', 'Melayu: Abdullah Basumayyah (QuranEnc.com malay_basumayyah v1.0.0)'],
    ['fa', 'فارسی', 'rtl', 'فارسی: مرکز ترجمهٔ رواد (QuranEnc.com persian_ih v1.1.3)'],
    ['ru', 'Русский', 'ltr', 'Русский: Центр переводов «Ruwwad» (QuranEnc.com russian_rwwad v1.0.1)'],
  ];
  const codes = LANGS.map(l => l[0]);
  const qs = new URLSearchParams(location.search);
  if (qs.get('embed') === '1') return;
  let prefs = {};
  try { prefs = (JSON.parse(localStorage.getItem('rafiq.v1')) || {}).prefs || {}; } catch (e) {}
  // ?lang=xx wins, then the saved choice, then the old ar/en setting, then the device language, then English
  const fromDevice = () => {
    for (const l of navigator.languages || [navigator.language || '']) {
      const c = String(l).toLowerCase().split('-')[0];
      if (c === 'in') return 'id';
      if (c === 'prs') return 'fa';
      if (codes.includes(c)) return c;
    }
    return 'en';
  };
  const q = qs.get('lang');
  const code = codes.includes(q) ? q : codes.includes(prefs.ui) ? prefs.ui : (prefs.lang === 'ar' || prefs.lang === 'en') ? prefs.lang : fromDevice();
  const L = LANGS.find(l => l[0] === code);
  window.RAFIQ_LANG = { code, dir: L[2], trSrc: L[3], list: LANGS, chosen: !!(codes.includes(prefs.ui) || prefs.lang || q) };
  document.documentElement.lang = code; document.documentElement.dir = L[2];
  if (code !== 'ar' && code !== 'en') document.write(`<script src="i18n/${code}.js"><\/script>`);
})();

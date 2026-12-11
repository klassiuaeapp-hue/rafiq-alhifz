# رفيق الحفظ · Hifz Companion

تطبيق ويب (PWA) لحفظ القرآن الكريم ومراجعته ذاتياً، بالعربية والإنجليزية.
A Quran memorization and review web app (PWA) for Arabic and non-Arabic speakers.

## الموجود الآن · What works now
- المصحف كامل مع الترجمة الإنجليزية والنطق اللاتيني.
- الحفظ آية آية: استماع بتكرار، وأربع درجات لإخفاء الكلمات، وربط الآيات.
- جدول مراجعة يومي بالتكرار المتباعد (التقدّم محفوظ في المتصفح).
- ٣٤ درس تجويد مفصّل (النون والميم الساكنة، الغنة ومراتبها، القلقلة، المدود كلها ومقاديرها، التفخيم والترقيق، الراء، اللامات، المثلان والمتجانسان والمتقاربان، الوقف والابتداء وعلاماته، السكتات، همزة الوصل)، وصفات الحروف التسع عشرة، وصفحة لكل حرف من ٢٨ حرفاً (مخرجه وصفاته والأخطاء الشائعة لغير العرب)، ومخارج الحروف السبعة عشر، بشرح مكتوب وصوتي (صوت آلي) وأمثلة بصوت القارئ.
- متن تحفة الأطفال والمقدمة الجزرية كاملين، مع شرح مبسّط لكل باب بالعربية والإنجليزية، وحفظ الأبيات بإخفاء الكلمات.
- التفسير الميسّر لكل آية (من api.alquran.cloud، ويُحفظ للاستخدام بدون نت).
- تسجيل التلاوة وحفظ التسجيلات على الجهاز وتنزيلها، ويعمل بدون إنترنت.
- تحميل تلاوة السورة للاستماع بدون إنترنت.

- التصحيح الآلي للتلاوة داخل المتصفح (بدون سيرفر، ويعمل بدون نت بعد أول تحميل): يكشف الكلمات الناقصة والزائدة والخاطئة وأخطاء الحركات.

## الربط مع تطبيقات المدارس · Embedding (e.g. Klassi)
افتح التطبيق داخل iframe أو WebView:
```
https://klassiuaeapp-hue.github.io/rafiq-alhifz/?embed=1&surah=112&from=1&to=4&assignment=ID&lang=ar
```
(في الـ iframe أضف `allow="microphone"`.) يُظهر الآيات فقط مع الاستماع والتسجيل والتصحيح، ثم يرسل عند ضغط "أرسل للمعلم":
```js
{ type: 'rafiq-result', version: 1, assignment, surah, from, to,
  score,            // 0-100
  errors: [{ word, said, type, rule }],  // type: wrong | vowel | missing | extra ; rule: null (reserved for tajweed)
  transcript,       // what the model heard
  audio,            // data URL (base64) of the recording
  mime, duration }  // seconds
```
وعند التحميل يرسل `{ type: 'rafiq-ready', ... }`. الرسائل تصل عبر `window.parent.postMessage`، و`ReactNativeWebView.postMessage` (نص JSON)، و`RafiqChannel.postMessage` (Flutter).

## القادم · Next
- التصحيح الآلي لأحكام التجويد والمخارج (مستوى الأصوات).
- تدريب المتشابهات.

## التشغيل محلياً · Run locally
```
python3 -m http.server 8000
```
ثم افتح http://localhost:8000

## المصادر والتراخيص · Sources & licenses
- نص المصحف (الرسم العثماني): [موسوعة القرآن الكريم](https://quranenc.com)، عبر حزمة [quran-json](https://github.com/risan/quran-json) (CC BY-SA 4.0). ملف `quran.json` مشتق منها ويخضع لنفس الترخيص.
- الترجمة الإنجليزية (Saheeh International) والنطق اللاتيني: [tanzil.net](https://tanzil.net).
- التفسير الميسّر: [api.alquran.cloud](https://alquran.cloud) (يُحمّل وقت التشغيل).
- نص المتون: [ويكي مصدر](https://ar.wikisource.org) عبر [ghunna](https://github.com/mwiederrecht/ghunna) (MIT)، مع تصحيح بيتين في الجزرية. الشروح من كتابة المشروع.
- نموذج التعرف على التلاوة: [tarteel-ai/whisper-base-ar-quran](https://huggingface.co/tarteel-ai/whisper-base-ar-quran) بنسخة الويب [nael239/tasme3-whisper-base-ar-quran-web](https://huggingface.co/nael239/tasme3-whisper-base-ar-quran-web) (Apache-2.0)، ويعمل عبر [Transformers.js](https://github.com/huggingface/transformers.js) (Apache-2.0) وONNX Runtime Web (MIT) المضمّنين في `vendor/`.
- نص المقارنة (الإملائي): Tanzil quran-simple عبر api.alquran.cloud.
- التلاوات: [everyayah.com](https://everyayah.com) (تُحمّل وقت التشغيل).

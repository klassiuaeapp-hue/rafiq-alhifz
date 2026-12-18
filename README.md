# رفيق الحفظ · Hifz Companion

تطبيق ويب (PWA) لحفظ القرآن الكريم ومراجعته ذاتياً، بالعربية والإنجليزية.
A Quran memorization and review web app (PWA) for Arabic and non-Arabic speakers.

## الموجود الآن · What works now
**الشكل الجديد (ui.js + ui.css):** رئيسية بـ٣ زراير (اقرأ المصحف، احفظ، صحّح تلاوتك) وتبويبات تحت.
- المصحف: ٦٠٤ صفحة بترتيب سطور مصحف المدينة، ملوّنة بالأحكام، تضغط على أي كلمة تسمعها لوحدها، وعلى رقم الآية للتفسير الميسّر وشرح السعدي ومعاني الكلمات (السراج) والحفظ والتصحيح. التفسير والشرح والمعاني اختيارية من الإعدادات.
- الحفظ آية آية (مع درجات إخفاء) أو كلمة كلمة، وتكرار ١ أو ٣ أو ٥ أو ١٠ مرات.
- صحّح تلاوتك لأي سورة وأي آيات.
- للأطفال: نجمة لكل آية ووسام لكل سورة، خريطة رحلة، وضع أطفال، ورد يومي مع تذكير في تقويم الموبايل، وصفحة ولي الأمر.
- البيانات في `data/` (تُبنى بـ tools/build_data.py): `pages/` و`tafsir/` و`meta.json`.

- المصحف كامل مع الترجمة الإنجليزية والنطق اللاتيني.
- الحفظ آية آية: استماع بتكرار، وأربع درجات لإخفاء الكلمات، وربط الآيات.
- جدول مراجعة يومي بالتكرار المتباعد (التقدّم محفوظ في المتصفح).
- ٣٤ درس تجويد مفصّل (النون والميم الساكنة، الغنة ومراتبها، القلقلة، المدود كلها ومقاديرها، التفخيم والترقيق، الراء، اللامات، المثلان والمتجانسان والمتقاربان، الوقف والابتداء وعلاماته، السكتات، همزة الوصل)، وصفات الحروف التسع عشرة، وصفحة لكل حرف من ٢٨ حرفاً (مخرجه وصفاته والأخطاء الشائعة لغير العرب)، ومخارج الحروف السبعة عشر، بشرح مكتوب وصوتي (صوت آلي) وأمثلة بصوت القارئ.
- متن تحفة الأطفال والمقدمة الجزرية كاملين، مع شرح مبسّط لكل باب بالعربية والإنجليزية، وحفظ الأبيات بإخفاء الكلمات.
- التفسير الميسّر لكل آية (من api.alquran.cloud، ويُحفظ للاستخدام بدون نت).
- تسجيل التلاوة وحفظ التسجيلات على الجهاز وتنزيلها، ويعمل بدون إنترنت.
- تحميل تلاوة السورة للاستماع بدون إنترنت.

- التصحيح الآلي للحفظ داخل المتصفح (بدون سيرفر، والصوت لا يخرج من الجهاز، ويعمل بدون نت بعد أول تحميل): الكلمات الناقصة والزائدة والخاطئة والمختلفة في حرف، وتقديم وتأخير الكلمات، والآيات المتروكة.
- تحديد أماكن ٢٢ حكم تجويد في الآيات المطلوبة (للتقييم حسب اختيار المعلم). التقييم الصوتي للأحكام **غير مفعّل بعد**، فتُعرض على المعلم للمراجعة.

## اللغات · Languages
الواجهة بـ ١٠ لغات (العربية، English، اردو، Indonesia، Türkçe، Français، বাংলা، Melayu، فارسی، Русский). `i18n.js` بيختار لغة الجهاز أول مرة ويعرض شاشة ترحيب لاختيار اللغة، وزرار اللغة فوق بيفتح `#lang`. كل لغة غير العربي والإنجليزي ملف `i18n/<code>.js` بنفس مفاتيح `app.js` و`ui.js` و`recite.js` (المفتاح الناقص بيرجع للإنجليزي)، ومعنى الآيات بلغة المستخدم من `data/tr/<code>.json` (QuranEnc، شوف LICENSES.md). دروس التجويد والشرح عربي وإنجليزي بس (مفيش نص ديني مكتوب بالذكاء الاصطناعي). وضع الدمج في كلاسي مش متأثر (`lang=ar|en`).
لإضافة لغة: سطر في `LANGS` في `i18n.js`، ملف `i18n/<code>.js`، ومفتاح الترجمة في `tools/build_translations.py`.

## ملفات التسميع والربط · Recite & Klassi files
| الملف | الوظيفة |
|---|---|
| `config.js` | كل الإعدادات في مكان واحد: `KLASSI_ORIGIN`، `KLASSI_URL`، `KLASSI_KEY`، `MODEL_ID` (موديل التصحيح، مكانه هنا بس)، `MODEL_REVISION` (نسخة الموديل المثبّتة)، `MODEL_DTYPE`، `LOW_END` (جهاز ضعيف: التصحيح الحي بيبدأ مقفول والموديل بيتشال من الذاكرة بعد ٣ دقايق من غير استخدام)، `NEW_HOME` و`OLD_ORIGINS` (العنوان القديم بيحوّل للجديد)، `AUDIO_CACHE_MB`، `KLASSI_MODE` (المصادر التجارية بس جوه كلاسي)، حدود الوقت والآيات، `MOCK` |
| `hifz.js` | مقارنة ما سُمع بالنص وحساب درجة الحفظ |
| `tajweed.js` | قائمة الأحكام، تحديد أماكنها، قراءة الـ rubric، حساب الدرجة |
| `recite.js` + `recite.css` | شاشة التسميع: استماع، تسجيل (٥ دقائق كحد أقصى)، تصحيح، إعادة، إرسال |
| `asr-worker.js` | التعرف على التلاوة في Web Worker: بيقطع التسجيل عند الوقفات ويقرا كل قطعة لوحدها، وبيعيد سماع الكلمات المشكوك فيها |
| `asr-core.js` | تقطيع التسجيل عند الوقفات (`segment`) وقياس وضوح كل كلمة متوقعة (`wordScores`)، مشترك بين الـ Worker واختبار الدقة |
| `tools/accuracy/` | اختبار دقة التصحيح على تلاوات حقيقية (الطريقة والنتائج في README هناك) |
| `embed.js` | وضع الدمج داخل كلاسي (يُحمّل فقط مع `embed=1`) |
| `proctor.js` | التسميع المراقَب بالكاميرا (يُحمّل فقط لو المعلم فعّله) |
| `klassi.js` | ربط الحساب `#klassi=` و«واجباتي من المعلم» وطابور الإرسال بدون نت |
| `test-embed.html` | صفحة تجربة تحاكي كلاسي: افتحها من نفس موقع رفيق (محلياً، أو https://rafiq.klassi.school/test-embed.html) |
| `tests/` | `node tests/hifz.test.js` و`node tests/tajweed.test.js`، و`node tests/browser.test.js` (رفيق لوحده ما بيكلّمش KLASSI_URL ولا supabase.co، المصادر جوه كلاسي، postMessage، تحويل العنوان القديم)، و`node tests/sw.test.js` (كاش الصوت من غير نت؛ محتاج إنترنت) |
| `_headers` | هيدرز الأمان والكاش على Cloudflare Pages (GitHub Pages بيتجاهلها) |

## الدمج في كلاسي · Embed mode
**الأوضاع (`mode`):** `task` (الافتراضي لو فيه assignment) واجب متقيّم: الطالب يتمرّن براحته بزرار «تمرّن» وده مش بيتبعت، وبعدين «التسميع النهائي» هو اللي بيتقيّم ويتبعت (`attempts` عدد النهائي، `practice_count` عدد التمرين). `practice` (الافتراضي من غير assignment): بيفتح التطبيق الكامل من غير أي إرسال. `class`: عرض الحصة على السبورة (`class.js`): مفيش تسجيل ولا كاميرا، بيبعت `{type:'rafiq-ready',v:1,mode:'class'}` بس، وبيقبل `{type:'klassi-cmd',v:1,cmd:'play|pause|next|prev|repeat|hide_words|show_words'}` من klassi.school بس. بيوقف الصوت لما الإطار يتخفى ويكمل لما يرجع.
**الشيخ:** `&reciter=<key>` من `reciters.json`.
**الصوت:** opus حوالي 32 kbps (٥ دقايق ≈ ١٫٢ ميجا)، والنوع بالظبط `audio/webm` أو `audio/mp4`، والمدة رقم صحيح ١–٣٣٠.
**أخطاء التطبيق المربوط:** 401/42501 الربط انتهى؛ رفض الرفع 403/RLS «التسجيل غير مفعّل أو المساحة ممتلئة» (من غير إعادة)؛ `rate_limit`؛ `wrong_ayahs`/`bad_task`؛ غير كده يتحفظ في الطابور ويتعاد.

```
https://rafiq.klassi.school/?embed=1&surah=112&from=1&to=4&assignment=ID&lang=ar&rubric=<base64url JSON>
```
- الـ iframe: `allow="camera; microphone; autoplay; fullscreen"` (الكاميرا مطلوبة فقط للتسميع المراقَب).
- التحقق: السورة ١–١١٤، الآيات داخل السورة، من ≤ إلى، ٤٠ آية كحد أقصى، وإلا تظهر رسالة خطأ واضحة.
- لا يُخزَّن شيء في وضع الدمج (لا localStorage، ولا مكتبة التسجيلات)، ورقم الواجب يبقى في الذاكرة فقط ولا يظهر. يُفرَّغ التسجيل من الذاكرة بعد الإرسال.
- الرسائل تُرسل إلى `KLASSI_ORIGIN` فقط (وليس `"*"`)، وإلى نفس الأصل لو الصفحة على localhost للتجربة. لا يُرسل شيء لو الصفحة ليست داخل iframe. لا يُقبل من الصفحة الأم إلا `klassi-ack`.

### الرسائل · Messages (v1)
```js
// من رفيق الحفظ إلى كلاسي
{ type: 'rafiq-ready', v: 1, assignment }
{ type: 'rafiq-cancel', v: 1, assignment }
{ type: 'rafiq-result', v: 1, assignment, surah, from, to,
  score, out_of, pct, hifz_pct, tajweed_pct,          // score مقرّب لأقرب نصف درجة
  confidence, reasons,                                 // 0..1 ، وأسباب: too_quiet | noisy | clipping | too_short | unclear_speech | audio_too_large
  engine, words_total, words_correct,
  errors: [{ ayah, word, text, kind, heard, rule, note_ar, note_en, t }],
      // kind: word_missing | word_added | word_wrong | letter | order | skipped_ayah ; t = الثانية التقريبية في التسجيل
  unsure: [{ ayah, word, text, heard, t }],            // كلمات المصحّح مش متأكد منها: مش محسوبة غلط، والمعلم يسمعها (حتى ١٠٠)
  rubric, rules: [{ rule, total, checked, correct, confidence, mistakes: [], where: [{ ayah, word, text }] }],
  not_present,                                         // أحكام طلبها المعلم وغير موجودة في الآيات
  needs_review, review_reasons,                        // low_confidence:hifz | low_confidence:<rule> | below_pass | unsure_words | proctor:*
  integrity,                                           // فقط مع التسميع المراقَب
  audio /* Blob أو null لو أكبر من 8MB */, mime, seconds, attempts }
// من كلاسي إلى رفيق الحفظ
{ type: 'klassi-ack', assignment, ok: true }   // خلال ١٥ ثانية، وإلا يظهر زر إعادة الإرسال
```
الحدود: ٣٠٠ خطأ كحد أقصى، وكل نص ٢٠٠ حرف، والصوت أقل من 8MB.

### الـ rubric
```json
{"v":1,"out_of":10,"weights":{"hifz":70,"tajweed":30},"rules":["qalqalah","madd_tabii"],"pass":6,
 "proctor":{"on":true,"camera":true,"away_sec":3,"away_max":5,"leave":"restart","faces_max":1}}
```
يُرسل في الرابط كـ base64url. الافتراضي: الحفظ فقط من ١٠٠. القيم الخاطئة تُتجاهل (out_of ١–١٠٠، الأوزان مجموعها ١٠٠، الأحكام من القائمة فقط):
`izhar_halqi, idgham_ghunnah, idgham_no_ghunnah, iqlab, ikhfa_haqiqi, ikhfa_shafawi, idgham_shafawi, izhar_shafawi, ghunnah_mushaddad, qalqalah, madd_tabii, madd_muttasil, madd_munfasil, madd_aarid, madd_lazim, madd_badal, madd_iwad, madd_leen, lam_shamsiyya, lam_qamariyya, tafkhim_raa, lafz_jalala`

الدرجة: `pct = (hifz_pct×w.hifz + tajweed_pct×w.tajweed)/100`، أو `hifz_pct` لو لم يُقيَّم أي حكم بثقة ≥ ٠٫٦، ثم `score = round(pct×out_of/100 لأقرب ٠٫٥)`. **حالياً لا يُقيَّم أي حكم صوتياً، فالدرجة = الحفظ فقط، والأحكام تذهب للمعلم.**

### التسميع المراقَب · Proctoring
يظهر نص الموافقة قبل تشغيل الكاميرا، ومعاينة صغيرة في الركن. تحليل الوجه (MediaPipe Face Landmarker، ٨ إطارات/ثانية) يتم على الجهاز فقط، **ولا يُسجَّل الفيديو ولا يُرسَل ولا تُلتقط صور**. يُسجَّل: النظر بعيداً أكثر من `away_sec`، غياب الوجه، أكثر من `faces_max` وجه، الخروج من الصفحة (مع `leave:"restart"` يُلغى التسجيل)، الخروج من ملء الشاشة (كمبيوتر وأندرويد؛ آيفون لا يدعم ملء الشاشة للصفحات)، تغيير حجم النافذة. النسخ والقائمة اليمنى ممنوعان والنص مخفي. لو الكاميرا مطلوبة ومرفوضة لا يمكن الإرسال وتظهر خطوات السماح لكل جهاز.
```js
integrity: { on, camera, tracking, face_pct, away_count, away_sec_total, multi_face, left_page, restarts,
             fullscreen, fullscreen_exits, resizes, split_screen, device, browser }
```
**ما لا تكشفه المراقبة:** موبايل تاني أو ورقة خارج الكادر مع ثبات الرأس، شخص يلقّن بصوت واطي، سماعة أذن، تسجيل جاهز يُشغَّل بجانب الميكروفون. هي تقلل الغش ولا تمنعه، والقرار للمعلم.

## ربط الحساب · Klassi account link
كلاسي يفتح: `https://rafiq.klassi.school/#klassi=<token>` ، فيُحفظ الرمز في `localStorage["rafiq-klassi"]` ويُمسح من شريط العنوان. تظهر في الرئيسية «📚 واجباتي من المعلم» مع «✓ مربوط بكلاسي» و«فك الربط».
- `POST {KLASSI_URL}/rest/v1/rpc/rafiq_tasks` بـ `{"p_token"}` → `[{id,surah,from,to,title,due,teacher,status,score,out_of,rubric}]`.
- الإرسال: رفع الصوت إلى `storage/v1/object/recs/<token>/<time>-<rand>.<webm|m4a>` ثم `rpc/rafiq_submit` بـ `{p_token,p_task_id,p_path,p_mime,p_seconds,p_auto}`. لو فشل يُحفظ في IndexedDB ويُعاد تلقائياً عند رجوع النت.
- 401/404 → «الربط انتهى…». الرمز لا يُستخدم أبداً في وضع الدمج ولا يُرسل لغير `KLASSI_URL`.
- للتجربة بدون كلاسي: `?mock=1` يعرض واجبين وهميين ولا يرسل شيئاً.

## نموذج التعرف على التلاوة · Speech model
النموذج الحالي `nael239/tasme3-whisper-base-ar-quran-web` (Whisper base مدرّب على التلاوة، Apache-2.0). يُحمّل مرة واحدة (~١٠٣ ميجا) ويُخزّن في المتصفح.

| الخيار | الحجم تقريباً | الدقة | ملاحظة |
|---|---|---|---|
| base q8 (الحالي) | ١٠٣ ميجا | جيدة | أفضل توازن جربناه |
| tiny q8 | ~١٢٠ ميجا | أضعف | أكبر من base لأن الـ decoder فيه غير مضغوط جيداً، فلا فائدة منه |
| base q4 | ~٦٠–٧٠ ميجا | أقل من q8 غالباً | غير متوفر جاهزاً في هذا المستودع، ولم يُجرَّب |
| base fp32 | ~٢٩٠ ميجا | الأعلى قليلاً | ثقيل على الموبايل |

**نقل النموذج لحسابك على Hugging Face:** الخطوات كاملة في `HF-MODEL.md`. `MODEL_ID` مكتوب في `config.js` بس، فبتغيّره في مكان واحد.

## الأمان والهيدرز · Headers
العنوان الأساسي: **https://rafiq.klassi.school** على Cloudflare Pages، وملف `_headers` بيتطبّق هناك:
- **مفيش `frame-ancestors` ولا `X-Frame-Options` عن قصد**: كلاسي بيعرض رفيق كمان من ملف `Klassi.html` على جهاز المعلم (`file://` ملوش origin ينفع يتكتب في `frame-ancestors`). يعني أي موقع يقدر يحط رفيق في إطار، بس النتائج بتروح لـ `https://klassi.school` بس، وأوامر وضع الصف من origin `null` بتتقبل بس لما المتصفح يقول إن الأب ملف فعلاً (`location.ancestorOrigins`، في Chrome وSafari).
- `Permissions-Policy: microphone=(self "https://klassi.school"), camera=(self "https://klassi.school")`: المايك والكاميرا شغالين لرفيق لوحده (self) وجوه كلاسي.
- ملفات `.wasm` بـ `Content-Type: application/wasm`، والملفات التقيلة (wasm وموديل الوش) كاش سنة. لو اتغيّر واحد منهم، اديله اسم أو فولدر جديد.
- `/reciters.json` بـ `Access-Control-Allow-Origin: *` عشان كلاسي يقراه.
- كل الروابط في الكود نسبية. أي صفحة بتتفتح على العنوان القديم (GitHub Pages) بتتحوّل على طول لـ https://rafiq.klassi.school بنفس `?…` و`#…`، ومن هناك مفيش أي رسالة لكلاسي ولا اتصال بـ KLASSI_URL (`MOVED` في `config.js`).
- النتائج والرسائل بتتبعت لـ `https://klassi.school` بس (مش `*`)، والاستثناء الوحيد صفحة أب من نفس موقع رفيق (`test-embed.html`).

## ما لم يُختبر بعد · Not tested yet (بصراحة)
- دقة التعرف على **أصوات الأطفال** وفي فصل فيه دوشة (اتجرب بصوت قارئ بالغ وميكروفون وهمي فقط).
- **التقييم الصوتي لأحكام التجويد غير مفعّل**: نحدد أماكن الأحكام فقط، وكل حكم يذهب للمعلم بثقة ٠.
- Safari على آيفون وWebView داخل تطبيقات الموبايل (التسجيل، الكاميرا، ملء الشاشة، حجم الذاكرة مع نموذج ١٠٣ ميجا).
- تتبع الوجه بوجه حقيقي: اتجرب بكاميرا وهمية بدون وجه فقط (اكتشف غياب الوجه صح). زوايا النظر والعين تحتاج تجربة وضبط.
- توقيت الكلمات `t` تقريبي.
- كاش الصوت من غير نت اتجرّب على Chromium (طلبات Range بترجع 206 حقيقي من الكاش)؛ Safari نفسه لسه ما اتجرّبش على جهاز حقيقي.
- `rafiq_tasks` و`rafiq_submit` اتجربوا على سيرفر وهمي يحاكي Supabase، مش على كلاسي الحقيقي.

## التشغيل محلياً · Run locally
```
python3 -m http.server 8000
```
ثم افتح http://localhost:8000

## المصادر والتراخيص · Sources & licenses
الجدول الكامل وحكم كل مصدر في [LICENSES.md](LICENSES.md)، وتعليمات نسخ الموديل في [HF-MODEL.md](HF-MODEL.md).
- نص المصحف (الرسم العثماني): [موسوعة القرآن الكريم](https://quranenc.com)، عبر حزمة [quran-json](https://github.com/risan/quran-json) (CC BY-SA 4.0). ملف `quran.json` مشتق منها ويخضع لنفس الترخيص.
- الترجمة الإنجليزية (Saheeh International) والنطق اللاتيني: [tanzil.net](https://tanzil.net).
- التفسير الميسّر: [api.alquran.cloud](https://alquran.cloud) (يُحمّل وقت التشغيل).
- نص المتون: [ويكي مصدر](https://ar.wikisource.org) عبر [ghunna](https://github.com/mwiederrecht/ghunna) (MIT)، التشكيل الكامل وتصحيح بعض الأبيات من المشروع (الملف `tools/matn_vocalized.txt`)، ويحتاج مراجعة شيخ قبل النشر. الشروح من كتابة المشروع.
- نموذج التعرف على التلاوة: [tarteel-ai/whisper-base-ar-quran](https://huggingface.co/tarteel-ai/whisper-base-ar-quran) بنسخة الويب [nael239/tasme3-whisper-base-ar-quran-web](https://huggingface.co/nael239/tasme3-whisper-base-ar-quran-web) (Apache-2.0)، ويعمل عبر [Transformers.js](https://github.com/huggingface/transformers.js) (Apache-2.0) وONNX Runtime Web (MIT) المضمّنين في `vendor/`.
- نص المقارنة (الإملائي) `simple.json` ونص الأحكام (العثماني) `uthmani.json`: [Tanzil](https://tanzil.net) عبر api.alquran.cloud (يُنقل بدون تعديل في النص مع ذكر المصدر).
- مرجع التحقق من أماكن الأحكام: [cpfair/quran-tajweed](https://github.com/cpfair/quran-tajweed) (CC BY 4.0)، استُخدم للمقارنة فقط.
- تتبع الوجه: [MediaPipe Tasks Vision](https://github.com/google-ai-edge/mediapipe) ونموذج Face Landmarker (Apache-2.0)، مضمّنين في `vendor/mediapipe/`.
- التلاوات: [everyayah.com](https://everyayah.com) (تُحمّل وقت التشغيل).
- ترتيب صفحات المصحف وسطوره، ونص الأحكام الملوّن، ومعاني الكلمات بالإنجليزية والنطق اللاتيني: [Quran.com API](https://api.quran.com) (في `data/pages/`). صوت الكلمة بكلمة: audio.qurancdn.com (يُحمّل وقت التشغيل).
- شرح السعدي: Quran.com API. التفسير الميسّر: alquran.cloud. معاني الكلمات بالعربي: «السراج في بيان غريب القرآن» من [موسوعة القرآن الكريم quranenc.com](https://quranenc.com) (في `data/tafsir/`).

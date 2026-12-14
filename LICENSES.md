# جدول تراخيص المصادر · Sources & licenses (راجعتها 2026-12-12)

✅ = مسموح ننشره في الريبو العام · ⚠️ = مسموح بشروط أو مش واضح · ❌ = مش مسموح بالشكل الحالي

| المصدر | فين في التطبيق | الترخيص / الشروط | الرابط | الحكم |
|---|---|---|---|---|
| نص صفحات المصحف وحدود الصفحات الـ604 والأجزاء (Tanzil عبر alquran.cloud) | `data/pages/`، `data/meta.json` (تُبنى بـ`tools/build_open_data.py`) | Tanzil: النسخ الحرفي مسموح مع ذكر tanzil.net، والتعديل ممنوع. بيانات الصفحات: Tanzil metadata | https://tanzil.net/download/ · https://api.alquran.cloud/v1/meta | ✅ مع ذكر المصدر |
| تلوين أحكام التجويد (cpfair/quran-tajweed) | داخل `data/pages/` | CC BY 4.0، والتجاري مسموح مع ذكر المصدر | https://github.com/cpfair/quran-tajweed | ✅ مع ذكر المصدر |
| شرح السعدي | اتشال من التطبيق ومن `data/tafsir/` | — | — | ✅ (مش مستخدم) |
| صوت الكلمة بكلمة audio.qurancdn.com | يُحمّل وقت التشغيل (مش في الريبو) | شروط Quran Foundation: ممنوع إعادة استضافة الروابط، والاستخدام يفترض حساب مطوّر | نفس الرابط | ⚠️ |
| التفسير الميسّر (مجمع الملك فهد) عبر alquran.cloud | `data/tafsir/` حقل `m` + وقت التشغيل | شروط alquran.cloud ما بتتكلمش عن التفاسير؛ النص ملك مجمع الملك فهد. البديل الموثّق: نسخة الميسّر على quranenc بشروطها (تحت) | https://alquran.cloud/terms-and-conditions | ⚠️ |
| «المختصر في تفسير القرآن الكريم» (مركز تفسير للدراسات القرآنية، QuranEnc arabic_mokhtasar) | `data/tafsir/` حقل `k` (يُبنى بـ`tools/build_mukhtasar.py`) | شروط QuranEnc: بدون تعديل، ذكر الناشر والمصدر، ذكر الإصدار، التحديث لآخر إصدار | https://quranenc.com/ar/browse/arabic_mokhtasar | ✅ مع ذكر المصدر (رفيق مجاني) |
| معاني الكلمات «السراج في بيان غريب القرآن» (quranenc) | `data/tafsir/` حقل `g` | مسموح إعادة النشر بشرط: بدون أي تعديل، ذكر الناشر والمصدر QuranEnc.com، ذكر رقم الإصدار، والتحديث لآخر إصدار، ومنع الإعلانات غير اللائقة | https://quranenc.com/es/home/about/conditions | ⚠️ (مسموح لو أضفنا رقم الإصدار والمصدر) |
| نص المصحف `quran.json` (quranenc عبر risan/quran-json) | `quran.json` | CC BY-SA 4.0 (حسب الحزمة) + شروط quranenc | https://github.com/risan/quran-json | ✅ مع ذكر المصدر |
| `simple.json` و`uthmani.json` (Tanzil عبر alquran.cloud) | الريبو | Tanzil: النسخ الحرفي مسموح مع ذكر tanzil.net، وتغيير النص ممنوع. alquran.cloud: «You may use, store and show the text freely… keep it exactly as it is… credit its source» | https://alquran.cloud/terms-and-conditions · https://tanzil.net | ✅ مع ذكر المصدر وبدون تعديل |
| الترجمة الإنجليزية: مركز روّاد للترجمة (english_rwwad، الإصدار 1.0.22) مع الحواشي | داخل `quran.json` (`v[1]` الترجمة، `v[3]` الحواشي؛ تُبنى بـ`tools/build_rwwad.py`) | شروط QuranEnc: إعادة النشر مسموحة بدون تعديل أو إضافة أو حذف، مع ذكر الناشر والمصدر (QuranEnc.com) ورقم الإصدار، والتحديث لآخر إصدار، وإبلاغ المصدر بأي ملاحظة، ومن غير إعلانات غير لائقة. مفيش منع للاستخدام التجاري. النطق اللاتيني: Tanzil (لغير التجاري)، ورفيق الحفظ مجاني صدقة، فمسموح مع ذكر tanzil.net. | https://quranenc.com/en/browse/english_rwwad | ✅ مع ذكر المصدر والإصدار (راجع التحديثات كل فترة) |
| التلاوات everyayah.com | وقت التشغيل | مفيش ترخيص منشور واضح؛ alquran.cloud بيقول التلاوات ملك القرّاء، ومسموحة للاستخدام الشخصي والتعليمي، والقارئ ممكن يطلب الحذف من منتج تجاري | https://alquran.cloud/terms-and-conditions | ⚠️ |
| نص التحفة والجزرية (ويكي مصدر عبر ghunna) | `matn.js` | ويكي مصدر CC BY-SA؛ الكود MIT | https://github.com/mwiederrecht/ghunna | ✅ مع ذكر المصدر |
| نموذج التعرف على التلاوة tarteel-ai/whisper-base-ar-quran ونسخة الويب nael239/… | يُحمّل من Hugging Face | Apache-2.0 (مبني على OpenAI Whisper base: MIT) | https://huggingface.co/tarteel-ai/whisper-base-ar-quran | ✅ |
| Transformers.js / ONNX Runtime Web | `vendor/` | Apache-2.0 / MIT | https://github.com/huggingface/transformers.js | ✅ |
| MediaPipe Face Landmarker | `vendor/mediapipe/` | Apache-2.0 | https://github.com/google-ai-edge/mediapipe | ✅ |
| خطوط Amiri Quran وAmiri وCairo | `fonts/` | SIL OFL 1.1 (الملفات `fonts/OFL-*.txt`) | https://github.com/aliftype/amiri · https://github.com/Gue3bara/Cairo | ✅ |
| توقيت الكلمات للشيوخ (voltarostudio/quran-word-timings-mp3quran) | `data/timing/` (تُبنى بـ`tools/build_timing.py` و`tools/timing_map.txt`) | CC BY 4.0، والتجاري مسموح مع ذكر المصدر: «Word timings: quran-word-align by Voltaro Studio (CC-BY 4.0), on recordings and ayah timings from mp3quran.net» | https://huggingface.co/datasets/voltarostudio/quran-word-timings-mp3quran | ✅ مع ذكر المصدر |
| تلاوات mp3quran.net (وضع الحصة لـ33 شيخ عندهم توقيت حقيقي، وصوت «كلمة كلمة» مقطوع منها بالتوقيت) | وقت التشغيل من cdn.mp3quran.net (مش في الريبو) | الموقع كاتب: «جميع الحقوق متاحة للجميع ويحق لأي زائر أو مطور استخدام اي مادة أو رابط من الموقع». نذكر: «التلاوات وتوقيت الآيات من موقع mp3quran.net» | https://mp3quran.net/ar/privacy | ✅ مع ذكر المصدر |
| HisnLabs/tajweed-v2 | لسه ما اتستخدمش | Apache-2.0 | https://huggingface.co/HisnLabs | ✅ |

## اللي لازم يتحل قبل النشر
1. **اتحل (2026-12-13):** `data/pages/` اتبنت من Tanzil وcpfair، والسعدي اتشال. الكلام اللي تحت كان الخطة:
   - (أ) نبني الصفحات من مصادر مفتوحة: نص Tanzil العثماني + ترقيم سطور مصحف المدينة من مصدر مفتوح + تلوين الأحكام بقواعد cpfair (CC BY 4.0)، والسعدي نشيله أو نجيبه من quranenc لو متاح بشروطها.
   - (ب) نسجّل حساب مطوّر في Quran Foundation ونجيب البيانات وقت التشغيل وتتخزن عند الطالب أسبوع بالكتير، من غير ما تكون في الريبو.
2. **الترجمة الإنجليزية:** لو المنصة تجارية، نطلب إذن أو نستبدلها بترجمة من quranenc بشروطها.
3. **التلاوات وصوت الكلمة:** شغالين وقت التشغيل بس من غير إذن صريح. الأسلم نطلب إذن، أو نستخدم تلاوات منشورة بترخيص واضح.

## التلاوات: مصدر وترخيص كل شيخ
كل التلاوات بتتشغّل من everyayah.com وقت التشغيل، ومش متخزنة في الريبو. موقع everyayah مش كاتب ترخيص لأي تسجيل، والحقوق ملك القرّاء أو الجهات اللي سجّلت. شروط alquran.cloud (Islamic Network) بتقول إن التلاوات مسموحة للاستخدام الشخصي والتعليمي، وإن القارئ ممكن يطلب الحذف من أي منتج تجاري. عشان كده كلهم ⚠️ لحد ما ييجي رد على إيميل طلب الإذن (`PERMISSION-EMAILS.md`). اتأكدت إن أول وأوسط وآخر آية من كل سورة (339 ملف) موجودين لكل شيخ، وإن كل شيخ شغال في الأوضاع التلاتة.

| المفتاح (key) | الشيخ | | المصدر | الترخيص | الحكم |
|---|---|---|---|---|---|
| `husary_muallim` | الحصري (المصحف المعلّم) | قديم | https://everyayah.com/data/Husary_Muallim_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `husary` | محمود خليل الحصري | قديم | https://everyayah.com/data/Husary_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `husary_mujawwad` | الحصري (مجوّد) | قديم | https://everyayah.com/data/Husary_128kbps_Mujawwad/ | مفيش ترخيص منشور | ⚠️ |
| `minshawy` | محمد صديق المنشاوي | قديم | https://everyayah.com/data/Minshawy_Murattal_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `minshawy_teacher` | المنشاوي (المعلّم) | قديم | https://everyayah.com/data/Minshawy_Teacher_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `minshawy_mujawwad` | المنشاوي (مجوّد) | جديد | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/ | مفيش ترخيص منشور | ⚠️ |
| `abdulbasit` | عبد الباسط عبد الصمد | قديم | https://everyayah.com/data/Abdul_Basit_Murattal_192kbps/ | مفيش ترخيص منشور | ⚠️ |
| `abdulbasit_mujawwad` | عبد الباسط (مجوّد) | جديد | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `tablawi` | محمد الطبلاوي | قديم | https://everyayah.com/data/Mohammad_al_Tablaway_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `ayyoub` | محمد أيوب | قديم | https://everyayah.com/data/Muhammad_Ayyoub_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `jibreel` | محمد جبريل | قديم | https://everyayah.com/data/Muhammad_Jibreel_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `alafasy` | مشاري راشد العفاسي | قديم | https://everyayah.com/data/Alafasy_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `sudais` | عبد الرحمن السديس | قديم | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/ | مفيش ترخيص منشور | ⚠️ |
| `shuraim` | سعود الشريم | قديم | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `muaiqly` | ماهر المعيقلي | قديم | https://everyayah.com/data/MaherAlMuaiqly128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `ajamy` | أحمد بن علي العجمي | قديم | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `hudhaify` | علي الحذيفي | قديم | https://everyayah.com/data/Hudhaify_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `ghamadi` | سعد الغامدي | قديم | https://everyayah.com/data/Ghamadi_40kbps/ | مفيش ترخيص منشور | ⚠️ |
| `basfar` | عبد الله بصفر | قديم | https://everyayah.com/data/Abdullah_Basfar_192kbps/ | مفيش ترخيص منشور | ⚠️ |
| `dussary` | ياسر الدوسري | قديم | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `qatami` | ناصر القطامي | قديم | https://everyayah.com/data/Nasser_Alqatami_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `banna` | محمود علي البنا | جديد | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/ | مفيش ترخيص منشور | ⚠️ |
| `neana` | أحمد نعينع | جديد | https://everyayah.com/data/Ahmed_Neana_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `shatri` | أبو بكر الشاطري | جديد | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `hani_rifai` | هاني الرفاعي | جديد | https://everyayah.com/data/Hani_Rifai_192kbps/ | مفيش ترخيص منشور | ⚠️ |
| `ali_jaber` | علي جابر | جديد | https://everyayah.com/data/Ali_Jaber_64kbps/ | مفيش ترخيص منشور | ⚠️ |
| `fares_abbad` | فارس عباد | جديد | https://everyayah.com/data/Fares_Abbad_64kbps/ | مفيش ترخيص منشور | ⚠️ |
| `qahtani` | خالد القحطاني | جديد | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/ | مفيش ترخيص منشور | ⚠️ |
| `juhany` | عبد الله عواد الجهني | جديد | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `budair` | صلاح البدير | جديد | https://everyayah.com/data/Salah_Al_Budair_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `bukhatir` | صلاح بو خاطر | جديد | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `muhsin_qasim` | محسن القاسم | جديد | https://everyayah.com/data/Muhsin_Al_Qasim_192kbps/ | مفيش ترخيص منشور | ⚠️ |
| `akram_alaqimy` | أكرم العلاقمي | جديد | https://everyayah.com/data/Akram_AlAlaqimy_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `yaser_salamah` | ياسر سلامة | جديد | https://everyayah.com/data/Yaser_Salamah_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `matroud` | عبد الله المطرود | جديد | https://everyayah.com/data/Abdullah_Matroud_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `sahl_yassin` | سهل ياسين | جديد | https://everyayah.com/data/Sahl_Yassin_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `aziz_alili` | عزيز عليلي | جديد | https://everyayah.com/data/aziz_alili_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `ayman_suwaid` | أيمن سويد | جديد | https://everyayah.com/data/Ayman_Sowaid_64kbps/ | مفيش ترخيص منشور | ⚠️ |
| `ibrahim_akhdar` | إبراهيم الأخضر | جديد | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/ | مفيش ترخيص منشور | ⚠️ |
| `abdulkareem` | محمد عبد الكريم | جديد | https://everyayah.com/data/Muhammad_AbdulKareem_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `ali_hajjaj` | علي حجاج السويسي | جديد | https://everyayah.com/data/Ali_Hajjaj_AlSuesy_128kbps/ | مفيش ترخيص منشور | ⚠️ |
| `tunaiji` | خليفة الطنيجي | جديد | https://everyayah.com/data/khalefa_al_tunaiji_64kbps/ | مفيش ترخيص منشور | ⚠️ |
| `karim_mansoori` | كريم منصوري | جديد | https://everyayah.com/data/Karim_Mansoori_40kbps/ | مفيش ترخيص منشور | ⚠️ |
| `parhizgar` | شهريار پرهيزگار | جديد | https://everyayah.com/data/Parhizgar_48kbps/ | مفيش ترخيص منشور | ⚠️ |

## توقيت الكلمات في وضع الحصة (2026-12-14)
- 33 شيخ ليهم توقيت كلمات حقيقي (العلامة ⏱ في قايمة الشيوخ). في وضع الحصة الشيوخ دول بيتشغّلوا من تسجيل السورة كاملة على mp3quran.net، والكلمة بتتلوّن في وقتها، و«كلمة كلمة» بيشغّل الكلمة لوحدها من نفس التسجيل.
- الشيوخ اللي من غير توقيت حقيقي: husary_muallim، minshawy_teacher، minshawy_mujawwad، muaiqly، jibreel، banna، yaser_salamah، aziz_alili، ayman_suwaid، karim_mansoori، parhizgar. دول بيتشغّلوا من everyayah والآية كلها بتتلوّن وهي بتتقري، وزرار «تلوين الكلمات» و«كلمة كلمة» مش بيظهروا معاهم.
- 5 آيات نص المصحف عندنا بيقسّم كلماتها بشكل مختلف عن مصحف مجمع الملك فهد (2:72، 27:20، 36:22، 37:164، 41:47). الآيات دي بتتلوّن كلها مرة واحدة.
- دقة التوقيت، حسب أصحاب البيانات: بداية الكلمة بتطابق توقيت Quran.com في حدود ربع ثانية لـ90% لـ96% من الكلمات. ما استخدمناش أي بيانات من Quran.com.

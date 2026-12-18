# جدول تراخيص المصادر · Sources & licenses (اتراجع 2026-12-14)

رفيق الحفظ بيشتغل في وضعين، والتراخيص مختلفة بينهم:
- **رفيق لوحده** (الموقع والتطبيق المثبّت، من غير `embed=1` ولا `practice=1`): مجاني بالكامل (صدقة)، من غير إعلانات ولا اشتراك ولا بيع بيانات. هنا ينفع نستخدم مصادر مسموحة **لغير التجاري** أو **للاستخدام الشخصي والتعليمي**، بشرط إن ترخيصها يسمح بكده.
- **جوه كلاسي** (`embed=1` مع `mode=class` أو `practice` أو `task`، وصفحة التمرين اللي بتتفتح بـ `practice=1`): كلاسي منتج مدفوع، فبيظهر هنا **المصادر المسموحة تجارياً بس**. ده متحدد في مكان واحد: `KLASSI_MODE` في `config.js`، ومتأكد منه باختبار `tests/browser.test.js` (مفيش طلب لـ everyayah.com ولا alquran.cloud ولا qurancdn.com جوه كلاسي). استثناء بقرار حسين: النطق اللاتيني بيظهر جوه كلاسي.

**شرط استخدام المصادر غير التجارية في رفيق لوحده:** رفيق لوحده يفضل مجاني تماماً، من غير إعلانات ولا اشتراك ولا محتوى مدفوع ولا بيع بيانات. لو ده اتغيّر في أي يوم، لازم المصادر اللي عليها ⚠️ أو «لغير التجاري» تتشال من رفيق لوحده كمان (زي ما اتشالت من كلاسي)، أو ييجي إذن مكتوب من صاحبها.

✅ = مسموح · ⚠️ = مسموح بالشرط اللي فوق · ❌ = مش بيظهر في الوضع ده

| المصدر | فين في التطبيق | الترخيص / الشروط | التجاري مسموح؟ | رفيق لوحده | جوه كلاسي |
|---|---|---|---|---|---|
| نص المصحف `quran.json` (موسوعة القرآن الكريم QuranEnc عبر risan/quran-json) | كل الشاشات ووضع الحصة | CC BY-SA 4.0 للحزمة + شروط QuranEnc (بدون تعديل، ذكر المصدر). https://github.com/risan/quran-json | نعم، مع ذكر المصدر ونفس الترخيص للبيانات | ✅ | ✅ |
| نص Tanzil (`simple.json`، `uthmani.json`، نص `data/pages/`) وحدود الصفحات الـ604 والأجزاء (Tanzil metadata عبر alquran.cloud) | البحث، صفحات المصحف | شروط نص Tanzil: نسخ حرفي بدون تغيير، «يُستخدم في أي موقع أو تطبيق» مع ذكر Tanzil ورابط tanzil.net. https://tanzil.net/download/ | الشروط ما بتمنعوش («أي موقع أو تطبيق»). ملاحظة: صفحة الأسئلة العامة في Tanzil بتقول إن «الموارد» لغير التجاري، فالأحسن إيميل تأكيد لـ Tanzil | ✅ | ✅ (مع ذكر المصدر؛ إيميل التأكيد مقترح) |
| تلوين أحكام التجويد cpfair/quran-tajweed | داخل `data/pages/` | CC BY 4.0. https://github.com/cpfair/quran-tajweed | نعم، مع ذكر المصدر | ✅ | ✅ |
| الترجمة الإنجليزية: مركز روّاد للترجمة (english_rwwad 1.0.22) والحواشي | `quran.json` (`v[1]`، `v[3]`) | شروط QuranEnc: بدون تعديل، ذكر الناشر وQuranEnc.com ورقم الإصدار، التحديث لآخر إصدار، من غير إعلانات غير لائقة. https://quranenc.com/en/browse/english_rwwad | الشروط ما بتمنعوش | ✅ | ✅ |
| ترجمات المعاني بلغات الواجهة (QuranEnc): أردو urdu_junagarhi 1.1.3، إندونيسي indonesian_affairs 1.0.1، تركي turkish_rwwad 1.0.4، فرنسي french_rashid 1.0.3، بنغالي bengali_rwwad 1.1.4، ملايو malay_basumayyah 1.0.0، فارسي persian_ih 1.1.3، روسي russian_rwwad 1.0.1 | `data/tr/<code>.json` (تحت الآية في الحفظ ونافذة الآية، والمصدر مكتوب تحتها) يُبنى بـ `tools/build_translations.py` | شروط QuranEnc (زي روّاد): بدون تعديل، ذكر الناشر وQuranEnc.com ورقم الإصدار، التحديث لآخر إصدار | الشروط ما بتمنعوش | ✅ | — (جوه كلاسي عربي وإنجليزي بس) |
| ترجمة Saheeh International | **مش مستخدمة في أي مكان** (اتشالت واتحط بدلها روّاد) | الحقوق لدار أبو القاسم، والإذن ما جاش | — | ❌ (مش موجودة) | ❌ (مش موجودة) |
| النطق اللاتيني (Tanzil en.transliteration) | `quran.json` (`v[2]`) | ترجمات Tanzil: «for non-commercial purposes only». https://tanzil.net/trans/ | **لا** | ✅ (رفيق مجاني) | ⚠️ بيظهر (قرار حسين 2026-12-17: رفيق مجاني جوه كلاسي كمان). الخطر: كلاسي نفسه مدفوع، فلو Tanzil اعتبر ده استخدام تجاري ممكن يطلب نشيله؛ الأسلم إيميل إذن لـ Tanzil |
| التفسير الميسّر (مجمع الملك فهد) عبر alquran.cloud | `data/tafsir/` حقل `m` + زرار التفسير القديم | alquran.cloud: الترجمات والتفاسير «تفضل ملك أصحابها». https://alquran.cloud/terms-and-conditions | مش واضح | ⚠️ (استخدام تعليمي مجاني مع ذكر المصدر) | ❌ بيتحط بداله «المختصر» |
| «المختصر في تفسير القرآن الكريم» (مركز تفسير، QuranEnc arabic_mokhtasar) | `data/tafsir/` حقل `k` | شروط QuranEnc (زي روّاد). https://quranenc.com/ar/browse/arabic_mokhtasar | الشروط ما بتمنعوش | ✅ | ✅ (بديل الميسّر) |
| معاني الكلمات «السراج في بيان غريب القرآن» (QuranEnc) | `data/tafsir/` حقل `g` | شروط QuranEnc (زي روّاد) | الشروط ما بتمنعوش | ✅ | ✅ |
| تلاوات everyayah.com (44 شيخ، آية آية) | وقت التشغيل | مفيش ترخيص منشور. alquran.cloud: مسموحة للاستخدام الشخصي والتعليمي، والقارئ ممكن يطلب الحذف من منتج تجاري. إذن everyayah لسه ما جاش | **لا (مش مضمون)** | ⚠️ (تعليمي مجاني) | ❌ بيتشغّل بدلها mp3quran.net |
| تلاوات mp3quran.net (33 شيخ، السورة كاملة) | وقت التشغيل من cdn.mp3quran.net | الموقع: «جميع الحقوق متاحة للجميع ويحق لأي زائر أو مطور استخدام أي مادة أو رابط». https://mp3quran.net/ar/privacy | مسموح للجميع من غير استثناء (التجاري مش مذكور بالاسم) | ✅ | ✅ |
| توقيت الكلمات (voltarostudio/quran-word-timings-mp3quran) | `data/timing/` | CC BY 4.0. https://huggingface.co/datasets/voltarostudio/quran-word-timings-mp3quran | نعم، مع ذكر المصدر | ✅ | ✅ |
| صوت الكلمة بكلمة audio.qurancdn.com | **مقفول** (`WORD_AUDIO: false`) | شروط Quran Foundation | لا من غير إذن | ❌ (مقفول) | ❌ (مقفول دايماً جوه كلاسي) |
| نص تحفة الأطفال والجزرية (ويكي مصدر عبر ghunna) | `matn.js` | ويكي مصدر CC BY-SA، والكود MIT. https://github.com/mwiederrecht/ghunna | نعم، مع ذكر المصدر ونفس الترخيص | ✅ | ✅ |
| خطوط Scheherazade New (نص القرآن، SIL Global) وAmiri Quran وAmiri وCairo | `fonts/` | SIL OFL 1.1 (`fonts/OFL-*.txt`) | نعم | ✅ | ✅ |
| موديل التصحيح tarteel-ai/whisper-base-ar-quran ونسخة الويب nael239/tasme3-whisper-base-ar-quran-web (`MODEL_ID` في `config.js` بس) | يتحمّل من Hugging Face | Apache-2.0 (الأصل Whisper base من OpenAI: MIT) | نعم، مع الاحتفاظ بملف الترخيص وذكر الأصل | ✅ | ✅ |
| Transformers.js وONNX Runtime Web | `vendor/` | Apache-2.0 / MIT | نعم | ✅ | ✅ |
| MediaPipe Face Landmarker | `vendor/mediapipe/` | Apache-2.0 | نعم | ✅ | ✅ |
| HisnLabs/tajweed-v2 | لسه ما اتستخدمش | Apache-2.0 | نعم | — | — |
| شروح الدروس في `lessons.js` و`lessons2.js` | شاشة «تعلّم» في رفيق لوحده | مش من مصدر منشور، ومحتاجة مراجعة شيخ | — | ⚠️ لحد المراجعة | مش بتظهر في أوضاع كلاسي (الحصة والواجب)؛ في صفحة التمرين ممكن الطالب يوصلها |

## اللي اتغيّر جوه كلاسي (2026-12-14)
- **التلاوات:** كل التشغيل جوه كلاسي (الحصة والتمرين والواجب) من تسجيلات mp3quran.net بالتوقيت الحقيقي. الـ11 شيخ اللي ملهمش تسجيل على mp3quran بيتشغّل بدلهم شيخ تاني (الحقل `in_klassi` في `reciters.json`)، والمفاتيح نفسها ما اتغيّرتش. الافتراضي جوه كلاسي `husary`.
- **التفسير:** «المختصر» بدل «الميسّر».
- **النطق اللاتيني:** بيظهر جوه كلاسي كمان (قرار حسين 2026-12-17، لأن رفيق مجاني جوه كلاسي). الشرط: رفيق نفسه يفضل مجاني جوه كلاسي، من غير ما يبقى جزء من باقة مدفوعة.
- **صوت الكلمة من qurancdn:** مقفول دايماً.
- آية واحدة لشيخ واحد (`hani_rifai`) ملهاش توقيت؛ جوه كلاسي بتتعدّى من غير صوت بدل ما تتشغّل من everyayah.
- اختيار الشيخ اللي الطالب عامله في رفيق لوحده ما بيتغيّرش لما يفتح صفحة التمرين من كلاسي.

## التلاوات: مصدر وترخيص كل شيخ
في رفيق لوحده كل الشيوخ بيتشغّلوا آية آية من everyayah.com، و33 منهم كمان من mp3quran.net بالتوقيت الحقيقي. جوه كلاسي mp3quran.net بس. التلاوات مش متخزنة في الريبو؛ بتتحفظ عند المستخدم للاستماع من غير نت (حد أقصى `AUDIO_CACHE_MB` = 500 ميجا).

| المفتاح (key) | الشيخ | everyayah (رفيق لوحده) | الحكم في رفيق لوحده | جوه كلاسي |
|---|---|---|---|---|
| `husary_muallim` | الحصري (المصحف المعلّم) | https://everyayah.com/data/Husary_Muallim_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `husary` من mp3quran.net |
| `husary` | محمود خليل الحصري | https://everyayah.com/data/Husary_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/mahmoud-husary/r1/`) |
| `husary_mujawwad` | الحصري (مجوّد) | https://everyayah.com/data/Husary_128kbps_Mujawwad/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/mahmoud-husary/r2/`) |
| `minshawy` | محمد صديق المنشاوي | https://everyayah.com/data/Minshawy_Murattal_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/`) |
| `minshawy_teacher` | المنشاوي (المعلّم) | https://everyayah.com/data/Minshawy_Teacher_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `minshawy` من mp3quran.net |
| `minshawy_mujawwad` | المنشاوي (مجوّد) | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `minshawy` من mp3quran.net |
| `abdulbasit` | عبد الباسط عبد الصمد | https://everyayah.com/data/Abdul_Basit_Murattal_192kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/`) |
| `abdulbasit_mujawwad` | عبد الباسط (مجوّد) | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r1/`) |
| `tablawi` | محمد الطبلاوي | https://everyayah.com/data/Mohammad_al_Tablaway_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/muhammad-tablawi/r1/`) |
| `ayyoub` | محمد أيوب | https://everyayah.com/data/Muhammad_Ayyoub_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/`) |
| `jibreel` | محمد جبريل | https://everyayah.com/data/Muhammad_Jibreel_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `husary` من mp3quran.net |
| `alafasy` | مشاري راشد العفاسي | https://everyayah.com/data/Alafasy_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/mishary-alafasy/r1/`) |
| `sudais` | عبد الرحمن السديس | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/`) |
| `shuraim` | سعود الشريم | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/saud-shuraim/r1/`) |
| `muaiqly` | ماهر المعيقلي | https://everyayah.com/data/MaherAlMuaiqly128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `husary` من mp3quran.net |
| `ajamy` | أحمد بن علي العجمي | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/`) |
| `hudhaify` | علي الحذيفي | https://everyayah.com/data/Hudhaify_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/`) |
| `ghamadi` | سعد الغامدي | https://everyayah.com/data/Ghamadi_40kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/saad-ghamdi/r1/`) |
| `basfar` | عبد الله بصفر | https://everyayah.com/data/Abdullah_Basfar_192kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/abdullah-basfar/r1/`) |
| `dussary` | ياسر الدوسري | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/yasser-dosari/r1/`) |
| `qatami` | ناصر القطامي | https://everyayah.com/data/Nasser_Alqatami_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/nasser-qatami/r1/`) |
| `banna` | محمود علي البنا | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `husary` من mp3quran.net |
| `neana` | أحمد نعينع | https://everyayah.com/data/Ahmed_Neana_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/ahmad-naina/r1/`) |
| `shatri` | أبو بكر الشاطري | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/abubakr-shatri/r1/`) |
| `hani_rifai` | هاني الرفاعي | https://everyayah.com/data/Hani_Rifai_192kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/hani-rifai/r1/`) |
| `ali_jaber` | علي جابر | https://everyayah.com/data/Ali_Jaber_64kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/ali-jaber/r1/`) |
| `fares_abbad` | فارس عباد | https://everyayah.com/data/Fares_Abbad_64kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/fares-abbad/r1/`) |
| `qahtani` | خالد القحطاني | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/khalid-qahtani/r1/`) |
| `juhany` | عبد الله عواد الجهني | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/abdullah-juhani/r1/`) |
| `budair` | صلاح البدير | https://everyayah.com/data/Salah_Al_Budair_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/salah-budair/r1/`) |
| `bukhatir` | صلاح بو خاطر | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/salah-bukhatir/r1/`) |
| `muhsin_qasim` | محسن القاسم | https://everyayah.com/data/Muhsin_Al_Qasim_192kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/abdulmohsen-qasim/r1/`) |
| `akram_alaqimy` | أكرم العلاقمي | https://everyayah.com/data/Akram_AlAlaqimy_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/akram-alaqmi/r1/`) |
| `yaser_salamah` | ياسر سلامة | https://everyayah.com/data/Yaser_Salamah_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `husary` من mp3quran.net |
| `matroud` | عبد الله المطرود | https://everyayah.com/data/Abdullah_Matroud_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/abdullah-matrood/r1/`) |
| `sahl_yassin` | سهل ياسين | https://everyayah.com/data/Sahl_Yassin_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/sahl-yassin/r1/`) |
| `aziz_alili` | عزيز عليلي | https://everyayah.com/data/aziz_alili_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `husary` من mp3quran.net |
| `ayman_suwaid` | أيمن سويد | https://everyayah.com/data/Ayman_Sowaid_64kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `husary` من mp3quran.net |
| `ibrahim_akhdar` | إبراهيم الأخضر | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/`) |
| `abdulkareem` | محمد عبد الكريم | https://everyayah.com/data/Muhammad_AbdulKareem_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/muhammad-abdulkareem/r1/`) |
| `ali_hajjaj` | علي حجاج السويسي | https://everyayah.com/data/Ali_Hajjaj_AlSuesy_128kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/ali-souissi/r1/`) |
| `tunaiji` | خليفة الطنيجي | https://everyayah.com/data/khalefa_al_tunaiji_64kbps/ | ⚠️ مسموح (تعليمي مجاني) | ✅ mp3quran.net (`https://cdn.mp3quran.net/audio/khalifa-tunaiji/r1/`) |
| `karim_mansoori` | كريم منصوري | https://everyayah.com/data/Karim_Mansoori_40kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `husary` من mp3quran.net |
| `parhizgar` | شهريار پرهيزگار | https://everyayah.com/data/Parhizgar_48kbps/ | ⚠️ مسموح (تعليمي مجاني) | ❌ بيتشغّل بدله `husary` من mp3quran.net |

## توقيت الكلمات في وضع الحصة (2026-12-14)
- 33 شيخ ليهم توقيت كلمات حقيقي (العلامة ⏱ في قايمة الشيوخ). في وضع الحصة الشيوخ دول بيتشغّلوا من تسجيل السورة كاملة على mp3quran.net، والكلمة بتتلوّن في وقتها، و«كلمة كلمة» بيشغّل الكلمة لوحدها من نفس التسجيل.
- الشيوخ اللي من غير توقيت حقيقي: husary_muallim، minshawy_teacher، minshawy_mujawwad، muaiqly، jibreel، banna، yaser_salamah، aziz_alili، ayman_suwaid، karim_mansoori، parhizgar. في رفيق لوحده بيتشغّلوا من everyayah والآية كلها بتتلوّن. جوه كلاسي (من 2026-12-14) ما بيتشغّلوش، وبيتشغّل بدلهم الشيخ اللي في `in_klassi` (husary أو minshawy) من mp3quran.net.
- 5 آيات نص المصحف عندنا بيقسّم كلماتها بشكل مختلف عن مصحف مجمع الملك فهد (2:72، 27:20، 36:22، 37:164، 41:47). الآيات دي بتتلوّن كلها مرة واحدة.
- دقة التوقيت، حسب أصحاب البيانات: بداية الكلمة بتطابق توقيت Quran.com في حدود ربع ثانية لـ90% لـ96% من الكلمات. ما استخدمناش أي بيانات من Quran.com.

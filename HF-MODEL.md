# نقل موديل التصحيح لحسابك على Hugging Face (خطوة خطوة)

الموديل هو اللي بيسمع التلاوة ويصحّحها جوه المتصفح. حالياً بيتحمّل من حساب شخص تاني (`nael239`). لو الحساب ده اتقفل أو اتغيّر، التصحيح يقف. عشان كده بننقله لحسابك.
اسم الموديل مكتوب في مكان واحد بس: `MODEL_ID` في `config.js`.

## الترخيص بالظبط
- الأصل: `tarteel-ai/whisper-base-ar-quran`، ترخيصه **Apache-2.0**، ومبني على OpenAI Whisper base (MIT).
- نسخة الويب: `nael239/tasme3-whisper-base-ar-quran-web`، ترخيصها **Apache-2.0** (نفس الأوزان بعد الضغط عشان تشتغل في المتصفح).
- نسختك هتكون **Apache-2.0**، والاستخدام التجاري مسموح (يعني جوه كلاسي كمان). الشروط: تسيب ملف الترخيص، وتذكر إن الأصل من Tarteel AI ونسخة الويب من nael239، وتكتب إنك نقلتها من غير تعديل.

## الخطوات (مرة واحدة، حوالي 15 دقيقة)
1. **الحساب:** ادخل https://huggingface.co واعمل حساب (أو حساب منظمة باسم كلاسي من New → Organization، والأفضل كده عشان ما يبقاش مربوط بشخص).
2. **التوكن:** Settings ← Access Tokens ← Create new token ← النوع **Write** ← انسخه.
3. **الأداة على كمبيوترك:** لازم يكون عندك Python (من https://www.python.org لو مش موجود). افتح Terminal (ماك) أو PowerShell (ويندوز) واكتب:
   ```
   pip install -U huggingface_hub
   hf auth login
   ```
   والصق التوكن لما يطلبه.
4. **نزّل النسخة الحالية:**
   ```
   hf download nael239/tasme3-whisper-base-ar-quran-web --local-dir rafiq-asr
   ```
   (حوالي 135 ميجا. الملفات المهمة: `config.json` و`generation_config.json` و`preprocessor_config.json` وملفات `tokenizer` و`vocab.json` و`merges.txt` و`onnx/encoder_model_quantized.onnx` و`onnx/decoder_model_merged_quantized.onnx`.)
5. **الترخيص وبطاقة الموديل:** افتح `rafiq-asr/README.md` وخلّي أوله كده:
   ```
   ---
   license: apache-2.0
   base_model: tarteel-ai/whisper-base-ar-quran
   ---
   ```
   وتحتها سطر: «نسخة من nael239/tasme3-whisper-base-ar-quran-web بدون تعديل، والأصل من Tarteel AI (Apache-2.0)».
   ولو مفيش ملف `LICENSE` في الفولدر، حط فيه نص Apache-2.0 من https://www.apache.org/licenses/LICENSE-2.0.txt.
6. **ارفعها على حسابك** (بدّل `USERNAME` باسم حسابك أو المنظمة):
   ```
   hf repo create USERNAME/rafiq-asr --repo-type model
   hf upload USERNAME/rafiq-asr rafiq-asr . --exclude "engine/*" --exclude ".cache/*"
   ```
   الريبو لازم يبقى **Public** عشان المتصفح ينزّله من غير توكن. (فولدر `engine/` مش محتاجينه، رفيق بيجيب محرّك التشغيل من `vendor/` بتاعه.)
7. **اتأكد إنه شغال:** افتح في المتصفح `https://huggingface.co/USERNAME/rafiq-asr/resolve/main/config.json`. لازم يفتح ملف من غير ما يطلب تسجيل دخول.
8. **غيّر تلات سطور في `config.js` بس:**
   ```
   MODEL_ID: 'USERNAME/rafiq-asr',
   MODEL_REVISION: '<رقم آخر commit من صفحة الموديل، تبويب Files and versions>',
   ENGINE: 'rafiq-asr-whisper-base-q8-2',
   ```
   `MODEL_REVISION` بيثبّت نسخة الموديل: أي رفع جديد على Hugging Face مش هيوصل للطلاب إلا لما تغيّره هنا. وتغييره بيخلّي كل طالب ينزّل الموديل تاني مرة واحدة (رفيق بيمسح النسخة القديمة من الجهاز لوحده).
   تغيير `ENGINE` بيعرّف كلاسي إن التصحيح بقى من نسخة جديدة (القيمة بتتبعت مع كل نتيجة).
9. **جرّب:** ابعتلي التعديل أو ارفعه، وبعد النشر افتح رفيق ← «صحّح تلاوتك» ← سجّل آية. أول مرة كل مستخدم هينزّل الموديل من حسابك (حوالي 103 ميجا) ويتخزن عنده.

## ملاحظات
- ما تمسحش نسخة `nael239` من حساباتك المفضّلة ولا تعتمد عليها بعد كده؛ بعد الخطوة 8 رفيق مش هيكلّمها خالص.
- لو حبيت تجرّب موديل تاني بعدين: ارفعه بنفس الطريقة وغيّر `MODEL_ID` و`ENGINE` بس.

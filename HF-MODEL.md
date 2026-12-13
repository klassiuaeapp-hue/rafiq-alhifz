# نسخ موديل التصحيح على حسابك في Hugging Face

## الترخيص بالظبط
- الموديل الأصلي: `tarteel-ai/whisper-base-ar-quran`. ترخيصه **Apache License 2.0**، ومبني على OpenAI Whisper base (ترخيصه MIT).
- نسخة الويب اللي التطبيق بيستخدمها: `nael239/tasme3-whisper-base-ar-quran-web`. ترخيصها **Apache License 2.0**، وهي نفس أوزان Tarteel بعد الضغط (quantization) لتشغيلها في المتصفح، من غير أي تغيير تاني.
- يعني نسختك على حسابك هتكون **Apache-2.0**. الشروط: تحتفظ بملف الترخيص، وتذكر إن الأصل من Tarteel AI وإن نسخة الويب من nael239، وتكتب إن الملفات اتنقلت من غير تعديل (أو تكتب التعديل لو عدّلت). الاستخدام التجاري مسموح.

## الخطوات (مرة واحدة على جهازك)
1. اعمل حساب على https://huggingface.co وخد توكن بصلاحية Write من Settings → Access Tokens.
2. ثبّت الأداة وسجّل دخول:
   ```
   pip install -U huggingface_hub
   hf auth login
   ```
3. نزّل النسخة الحالية:
   ```
   hf download nael239/tasme3-whisper-base-ar-quran-web --local-dir rafiq-asr
   ```
4. افتح `rafiq-asr/README.md` وتأكد إن أوله فيه:
   ```
   ---
   license: apache-2.0
   base_model: tarteel-ai/whisper-base-ar-quran
   ---
   ```
   وضيف تحتها سطر: «نسخة من nael239/tasme3-whisper-base-ar-quran-web بدون تعديل، والأصل من Tarteel AI (Apache-2.0)».
   ولو مفيش ملف LICENSE في الفولدر، حط نص Apache-2.0 من https://www.apache.org/licenses/LICENSE-2.0.txt في ملف اسمه `LICENSE`.
5. ارفعها على حسابك (بدّل `USERNAME` باسم حسابك):
   ```
   hf repo create USERNAME/rafiq-asr --repo-type model
   hf upload USERNAME/rafiq-asr rafiq-asr .
   ```
   خلّي الريبو **Public** عشان المتصفح يقدر ينزّله من غير توكن.
6. في `config.js` غيّر:
   ```
   MODEL_ID: 'USERNAME/rafiq-asr',
   ENGINE: 'rafiq-asr-whisper-base-q8-2',
   ```
   تغيير `ENGINE` بيخلّي Klassi يعرف إن التصحيح بقى من نسخة جديدة.
7. جرّب: افتح التطبيق → صحّح تلاوتك → سجّل آية. أول مرة هينزّل الموديل من حسابك.

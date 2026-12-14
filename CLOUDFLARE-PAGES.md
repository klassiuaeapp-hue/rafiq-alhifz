# نشر رفيق الحفظ على https://rafiq.klassi.school (Cloudflare Pages)

الموقع ملفات ثابتة (HTML/JS) من غير أي خطوة بناء. أي حد يفتح الرابط القديم على GitHub Pages بيتحوّل على طول للرابط الجديد (التحويل مكتوب في `config.js`، وبيشتغل على العنوان القديم بس).

## 1) إنشاء المشروع
1. ادخل https://dash.cloudflare.com ← من القايمة الشمال **Workers & Pages**.
2. **Create application** ← تحت خالص اختار **Pages** (أو «Continue to Pages») ← **Import an existing Git repository**.
3. اختار **GitHub** ووافق على صلاحية Cloudflare للريبو `klassiuaeapp-hue/rafiq-alhifz` (ينفع تديها الريبو ده بس).
4. اختار الريبو ← **Begin setup**، واكتب الإعدادات دي بالظبط:

| الخانة | القيمة |
|---|---|
| Project name | `rafiq-alhifz` (هيبقى عندك كمان `rafiq-alhifz.pages.dev`) |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | فاضية (ولو الخانة مش راضية تبقى فاضية اكتب `exit 0`) |
| Build output directory | `/` |
| Root directory (advanced) | فاضية |
| Environment variables | مفيش |

5. **Save and Deploy**. بعد دقيقة أو اتنين هتلاقي الموقع شغال على `https://rafiq-alhifz.pages.dev`.

## 2) ربط rafiq.klassi.school (Custom domain)
مهم: اربط الدومين في Pages **الأول**، وبعدين سجل الـ DNS. لو عملت الـ CNAME الأول ممكن يطلع خطأ 522.
1. **Workers & Pages** ← مشروع `rafiq-alhifz` ← تبويب **Custom domains** ← **Set up a custom domain**.
2. اكتب `rafiq.klassi.school` ← **Continue**.
3. لو `klassi.school` متسجّل على Cloudflare: هيقولك هيضيف سجل CNAME لوحده ← **Activate domain**. خلاص.
4. لو الـ DNS بتاع `klassi.school` عند شركة تانية: ادخل لوحة الـ DNS هناك وضيف:
   - النوع: `CNAME`
   - الاسم (Name/Host): `rafiq`
   - القيمة (Target): `rafiq-alhifz.pages.dev`
   وارجع لصفحة Custom domains واستنى لحد ما الحالة تبقى **Active** (عادةً دقايق، وأحياناً لحد 24 ساعة). شهادة HTTPS بتتعمل لوحدها.

## 3) اتأكد إن كله تمام
- افتح https://rafiq.klassi.school وتأكد إن التطبيق فتح.
- افتح https://rafiq.klassi.school/test-embed.html وجرّب الأوضاع التلاتة وأوامر klassi-cmd.
- افتح https://klassiuaeapp-hue.github.io/rafiq-alhifz/ ولازم تلاقي نفسك اتحوّلت على https://rafiq.klassi.school/.
- افتح https://rafiq.klassi.school/reciters.json من أي موقع؛ الرد فيه `Access-Control-Allow-Origin: *`.
- بعدها قول لكلاسي يغيّر رابط رفيق والإذن (`allow="microphone; camera; …"`) للدومين الجديد. الرسائل ما اتغيّرتش.

## حدود Cloudflare (اتأكدت منها)
- أكبر ملف مسموح 25 MiB. أكبر ملف عندنا 20.6 MiB.
- لحد 20,000 ملف في الخطة المجانية. عندنا حوالي 4,550.
- ملف `_headers` لحد 100 قاعدة. عندنا 10.
- 500 نشر في الشهر في الخطة المجانية.

## النسخة القديمة (GitHub Pages)
- خلّيها شغالة، وهي اللي بتعمل التحويل. GitHub Pages مش بيسمح بتحويل من السيرفر، فالتحويل بيتم من الصفحة نفسها أول ما تفتح.
- لو حبيت تقفلها خالص بعدين: في GitHub ← الريبو ← Settings ← Pages ← Source: اختار **None** (أو Unpublish). ساعتها الرابط القديم هيطلع 404 بدل ما يحوّل.

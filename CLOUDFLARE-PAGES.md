# نشر رفيق الحفظ على https://rafiq.klassi.school (Cloudflare Pages)

الموقع ملفات ثابتة (HTML/JS) من غير أي خطوة بناء. GitHub Pages هيفضل شغال على الرابط القديم من نفس الفرع `main`، فالعنوانين بيتحدّثوا مع بعض كل ما ترفع.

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
- النسخة القديمة https://klassiuaeapp-hue.github.io/rafiq-alhifz/ لازم تفضل شغالة، وفوقها شريط «رفيق الحفظ اتنقل إلى rafiq.klassi.school».
- بعدها قول لكلاسي يغيّر رابط رفيق والإذن (`allow="microphone; camera; …"`) للدومين الجديد. الرسائل ما اتغيّرتش.

## حدود Cloudflare (اتأكدت منها)
- أكبر ملف مسموح 25 MiB. أكبر ملف عندنا 20.6 MiB.
- لحد 20,000 ملف في الخطة المجانية. عندنا حوالي 4,550.
- ملف `_headers` لحد 100 قاعدة. عندنا 9.
- 500 نشر في الشهر في الخطة المجانية.

## النسخة القديمة
- ما تقفلش GitHub Pages: النسخة القديمة لازم تفضل شغالة 3 شهور على الأقل عشان المستخدمين اللي لوحدهم ينقلوا بياناتهم.
- ما فيش أي حاجة في الكود بتمسح بيانات من النسخة القديمة.

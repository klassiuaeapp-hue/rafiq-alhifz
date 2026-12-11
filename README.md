# رفيق الحفظ · Hifz Companion

تطبيق ويب (PWA) لحفظ القرآن الكريم ومراجعته ذاتياً، بالعربية والإنجليزية.
A Quran memorization and review web app (PWA) for Arabic and non-Arabic speakers.

## الموجود الآن · What works now
- المصحف كامل مع الترجمة الإنجليزية والنطق اللاتيني.
- الحفظ آية آية: استماع بتكرار، وأربع درجات لإخفاء الكلمات، وربط الآيات.
- جدول مراجعة يومي بالتكرار المتباعد (التقدّم محفوظ في المتصفح).

## القادم · Next
- تسجيل الصوت والتصحيح الآلي للتلاوة والأحكام والمخارج.
- دروس الأحكام والمخارج والمتشابهات بشرح مكتوب وصوتي.

## التشغيل محلياً · Run locally
```
python3 -m http.server 8000
```
ثم افتح http://localhost:8000

## المصادر والتراخيص · Sources & licenses
- نص المصحف (الرسم العثماني): [موسوعة القرآن الكريم](https://quranenc.com)، عبر حزمة [quran-json](https://github.com/risan/quran-json) (CC BY-SA 4.0). ملف `quran.json` مشتق منها ويخضع لنفس الترخيص.
- الترجمة الإنجليزية (Saheeh International) والنطق اللاتيني: [tanzil.net](https://tanzil.net).
- التلاوات: [everyayah.com](https://everyayah.com) (تُحمّل وقت التشغيل).

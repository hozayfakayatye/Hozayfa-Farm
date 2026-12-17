# HOZAYFA'S FARM — A Journey of Creativity

Portfolio ثلاثي الأبعاد تفاعلي لـ **Hozayfa Kayatye** (Creative Developer & UI/UX Designer).
Next.js 14 · React 18 · TypeScript · Three.js · React Three Fiber · Drei · Tailwind CSS · Framer Motion · Zustand

## التشغيل (على جهازك، في Visual Studio / Terminal)

1. ثبّت Node.js 18.18 أو أحدث (يفضّل 20).
2. افتح مجلد المشروع في Terminal ونفّذ:

```bash
npm install
npm run dev
```

3. افتح http://localhost:3000

للنشر: `npm run build` ثم `npm start` (أو ارفعه على Vercel).

> **مهم:** كُتب هذا المشروع في بيئة ما كانش فيها تثبيت حزم، فما اتعملش له `npm install` ولا تشغيل ولا `next build` قبل التسليم.
> تحقّقت من سلامة صياغة كل الملفات ومن منطق الاصطدام والمواقع فقط. أول تشغيل عندك هو أول اختبار حقيقي،
> فلو ظهر خطأ ابعتلي نص الخطأ من الـ Terminal أو من Console المتصفح وأصلّحه.
> بعد أول build ناجح احذف السطر `typescript: { ignoreBuildErrors: true }` من `next.config.mjs` لتفعيل فحص الأنواع.

## التحكم

| الإجراء | كمبيوتر | موبايل |
|---|---|---|
| قيادة | W A S D أو الأسهم | أزرار ▲ ▼ ◀ ▶ |
| فرامل | Space | زر STOP |
| فتح القسم عند الاقتراب | E أو Enter | زر "Open" |
| تبديل الكاميرا | C | زر الكاميرا |
| الصوت (مغلق افتراضياً) | M | زر الصوت |

القائمة "Sections" تفتح أي قسم مباشرة بدون قيادة، و"Skip adventure" تعرض البورتفوليو كصفحة عادية.
لو الجهاز على وضع تقليل الحركة، حركات الكاميرا بتتبسّط تلقائياً.

## تعديل المحتوى

كل النصوص في ملف واحد: `src/lib/content.ts`.
العناصر اللي عليها `placeholder: true` أماكن مؤقتة (بتظهر بإطار منقّط وعلامة "Editable placeholder") —
استبدلها بمعلوماتك الحقيقية واحذف السطر. مفيش في الملف أي إنجازات أو خبرات مخترعة.

## فورم التواصل

انسخ `.env.example` إلى `.env.local` وحط رابط Formspree (أو خدمة مشابهة) في `NEXT_PUBLIC_FORM_ENDPOINT`.
من غيره، الفورم بيفتح تطبيق البريد عند الزائر.

## هيكل المشروع

```
src/app            layout, page, globals.css
src/lib            game.ts (الحالة والاصطدام) · store.ts · content.ts · audio.ts
src/components/world   Scene · Tractor · Driver (الفيزياء والاكتشاف) · CameraRig · Buildings · Nature
src/components/ui      HUD · MiniMap · TouchControls · Panel · StartScreen · ContentSite · ContactForm
```

الأداء: كل المجسمات مبنية بالكود (بدون ملفات ثقيلة)، النخيل بـ LOD، المحاصيل والأعشاب بـ Instancing،
جودة الرسم بتنزل تلقائياً لو الجهاز بطيء، والمشهد كله بيتحمّل بشكل lazy على جهة العميل فقط.

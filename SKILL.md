---
name: elahe-honey
description: ساختار، قراردادها و قواعد پروژه‌ی فروشگاه عسل «الهه» (Next.js + Tailwind + Framer Motion). قبل از هر تغییر در این پروژه بخوان.
---

# پروژه‌ی عسل «الهه»

سایت فروش عسل، فارسی و RTL. هدف: ظاهر تمیز، گرم و خاص (کرم، کهربایی، قهوه‌ای)، با انیمیشن اسکرول سبک. **صفحه‌ی اصلی و صفحه‌ی «مسیر عسل» (`/journey`) انجام شده؛ صفحه‌ی محصول، سبد خرید و پرداخت هنوز ساخته نشده.**

## قواعد کلی (قبل از هر کاری)
- تغییرها کوچک و دقیق باشند. بازنویسی کلی، انتزاع اضافه و کتابخانه‌ی جدید بدون دلیل ممنوع.
- فقط بخشی را عوض کن که درخواست شده؛ سبک و ساختار فعلی را حفظ کن.
- **فرم‌ها و کنترل‌ها (Select، TextArea، Input، Modal، Button فرم‌ها و …) فقط با HeroUI v3 (`@heroui/react`)** ساخته شوند، نه `<select>` و `<textarea>` خام. دکمه‌های تزئینی صفحه‌ی اصلی Tailwind هستند و لازم نیست عوض شوند.
- انیمیشن فقط با `framer-motion`. برای اسکرول نرم `lenis` (در `SmoothScroll`) فعال است. Three.js استفاده نشود.
- `AGENTS.md` را هم بخوان: این Next.js نسخه‌ی جدید است و API هایش ممکن است با چیزی که می‌دانی فرق کند؛ مستندات در `node_modules/next/dist/docs/`.

## دستورها
```
npm run dev      # توسعه
npm run build    # باید بدون خطا تمام شود
npm run lint
```

## ساختار
```
app/
  layout.tsx        فونت‌ها، lang="fa" dir="rtl"، SmoothScroll
  globals.css       توکن‌های رنگ/فونت (@theme)، @heroui/styles، .bg-hex، .hex-clip
  page.tsx          صفحه‌ی اصلی: Header + main(BeeTrail + سکشن‌ها) + Footer
  journey/page.tsx  صفحه‌ی «مسیر عسل»: Header + Journey + Footer
components/
  Header.tsx        هدر با چکه‌ی عسل
  DripEdge.tsx      لبه‌ی چکه‌ی SVG (fill="honey" یا یک رنگ؛ animated برای هدر)
  BeeTrail.tsx      زنبور روی مسیر خط‌چین، وابسته به اسکرول (prop اختیاری path در مختصات ۱۰۰۰×۴۰۰۰)
  Bee.tsx           زنبور SVG (بال‌ها می‌زنند)
  HoneyJar.tsx      شیشه‌ی عسل SVG (tone: amber | dark | light) — جایگزین موقت عکس
  Honeycomb.tsx     شانه‌ی عسل SVG — جایگزین موقت عکس
  Logo.tsx          لوگوی موقت (شش‌ضلعی + قطره + نام)
  SmoothScroll.tsx  Lenis
  sections.tsx      Hero, Why, Products, Story, Testimonials, Footer
  journey/Journey.tsx  ۶ ایستگاه (گل، کندو، برداشت، بسته‌بندی، ارسال، تحویل)، نوار پیشرفت، نقطه‌های ناوبری، مسیر زنبور
  journey/scenes.tsx   صحنه‌های SVG متحرک هر ایستگاه (هر کدام یک کامپوننت؛ بعداً با عکس عوض می‌شوند)
lib/
  brand.ts          نام برند، شعار، fa() برای ارقام فارسی
docs/
  journey-page-prompt.md   پرامپت اولیه‌ی صفحه‌ی «مسیر عسل» (ساخته شده)
```

## طراحی
- **رنگ‌ها** (در `globals.css`): `cream #fbf4e4` (۶۰٪)، `brown #3a2414` (۳۰٪)، `honey #e9a21b` (۱۰٪ تاکید)، `cream-2`، `honey-deep`, `honey-light`, `brown-soft`. رنگ تازه اضافه نکن.
- **فونت:** `font-sans` = Vazirmatn (متن)، `font-display` = Markazi Text (تیترها).
- **فاصله‌ها** مضرب ۴/۸ (py-24 برای سکشن‌ها). حداکثر عرض محتوا `max-w-6xl px-6`.
- سایه‌ها نرم و هم‌رنگ پس‌زمینه (قهوه‌ای/کهربایی با آلفا کم)، نه خاکستری.
- سکشن‌ها با `DripEdge` به هم وصل می‌شوند؛ شش‌ضلعی (`hex-clip`) موتیف تکراری است.
- موبایل‌اول: همه چیز باید در ۳۹۰px درست دیده شود.

## انیمیشن
- ورود المان‌ها: variants `rise`/`group` در `sections.tsx` با `whileInView` و `once: true`.
- اسکرول‌محور: `useScroll` + `useTransform` / `useMotionValueEvent` (نمونه: `BeeTrail`, پارالاکس شیشه در `Hero`).
- فقط `transform` و `opacity` را انیمیت کن. `prefers-reduced-motion` را رعایت کن.

## محتوا (موقت)
قیمت‌ها، نظرات، تلفن، اینستاگرام و ادعاهای «چرا ما» نمونه‌اند. نام برند ممکن است عوض شود: همه‌جا از `brand` در `lib/brand.ts` بخوان و نام را هاردکد نکن. عکس‌ها بعداً جایگزین SVG ها می‌شوند؛ هر عکس یک کامپوننت تصویر مستقل باشد تا عوضش یک تغییر کوچک بماند.

## چک پایانی هر تغییر
1. `npm run build` و `npm run lint` سبز.
2. اسکرین‌شات دسکتاپ (۱۴۴۰) و موبایل (۳۹۰) و نگاه کردن به آن.
3. اسکرول افقی نداشته باشد؛ متن فارسی RTL و بدون بریدگی.

---
name: elahe-honey
description: ساختار، قراردادها و قواعد پروژه‌ی فروشگاه عسل «الهه» (Next.js + Tailwind + Framer Motion). قبل از هر تغییر در این پروژه بخوان.
---

# پروژه‌ی عسل «الهه»

سایت فروش عسل، فارسی و RTL. هدف: ظاهر تمیز، گرم و خاص (کرم، کهربایی، قهوه‌ای)، با انیمیشن اسکرول سبک. **صفحه‌ی اصلی و «مسیر عسل» (`/journey`) انجام شده؛ محصولات (`/products`, `/products/[slug]`) و سبد خرید (`/cart`) انجام شده؛ پرداخت آنلاین ساخته نشده (دکمه غیرفعال).**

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
  page.tsx          صفحه‌ی اصلی: Header + main(سکشن‌ها) + Footer
  products/page.tsx, products/[slug]/page.tsx (cacheComponents: params فقط داخل Suspense await شود), cart/page.tsx
  journey/page.tsx  صفحه‌ی «مسیر عسل»: Journey (+ Footer) — بدون Header؛ نوار بالای خودش را دارد
components/
  shop/             ProductCard, AddButton, Buy (HeroUI Select وزن)، CartView (HeroUI TextArea)، CartLink (نشان سبد در هدر)، CartHydrate
  Header.tsx        هدر با چکه‌ی عسل
  DripEdge.tsx      لبه‌ی چکه‌ی SVG (fill="honey" یا یک رنگ؛ animated برای هدر)
  Bee.tsx           زنبور SVG کارتونی (فقط در scenes.tsx؛ در صفحه‌ی اصلی و journey زنبور شناور نداریم)
  HoneyJar.tsx      شیشه‌ی عسل SVG (tone: amber | dark | light) — جایگزین موقت عکس
  Honeycomb.tsx     شانه‌ی عسل SVG — جایگزین موقت عکس
  Logo.tsx          لوگوی موقت (شش‌ضلعی + قطره + نام)
  SmoothScroll.tsx  Lenis (در /journey خاموش است چون با scroll-snap تداخل دارد)
  sections.tsx      Hero, Why, Products, Story, Testimonials, Footer
  journey/Journey.tsx  (همه‌ی صحنه‌ها کارتونی/SVG؛ یک زنبور بزرگ FlyingBee با هر مرحله جابه‌جا می‌شود؛ عکس‌ها فعلاً استفاده نمی‌شوند) مقدمه، ۵ ایستگاه (flower, hive, comb, harvest, pack) روی استیج چسبان، خروجی. هر اسکرول = یک بخش (scroll-snap + wheel/کیبورد پله‌ای)، نوار پیشرفت، نقطه‌های ناوبری
  journey/scenes.tsx   صحنه‌های SVG متحرک هر ایستگاه (فقط جایگزین موقت وقتی عکس واقعی نیست)
lib/
  products.ts       داده‌ی نمونه‌ی محصولات + priceFor(قیمت بر اساس وزن)
  cart.ts           store زاستند (persist در localStorage با skipHydration؛ از useCartReady/useCartCount استفاده کن)
  brand.ts          نام برند، شعار، fa() برای ارقام فارسی
public/journey/     عکس‌های ایستگاه‌ها: flower, hive, comb, harvest, pack (.jpg)
docs/
  journey-images.md       نام فایل‌ها، مشخصات و پرامپت عکس‌ها (بخوان قبل از افزودن عکس)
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
- اسکرول‌محور: `useScroll` + `useTransform` / `useMotionValueEvent` (نمونه: پارالاکس شیشه در `Hero`، استیج journey).
- فقط `transform` و `opacity` را انیمیت کن. `prefers-reduced-motion` را رعایت کن.

## عکس‌ها
صفحه‌ی journey فعلاً **کاملاً کارتونی/SVG** است (به خواست کاربر) و عکس‌ها به آن وصل نیستند؛ `lib/journey-assets.ts` حذف شد. عکس‌های `public/journey/*.jpg` نگه داشته شده‌اند؛ اگر لازم شد با prop `photos` در `Journey` و خواندن فایل‌ها در `app/journey/page.tsx` برمی‌گردند (Layer از قبل `photo` را پشتیبانی می‌کند). جزئیات: `docs/journey-images.md`.

## محتوا (موقت)
قیمت‌ها، نظرات، تلفن، اینستاگرام و ادعاهای «چرا ما» نمونه‌اند. نام برند ممکن است عوض شود: همه‌جا از `brand` در `lib/brand.ts` بخوان و نام را هاردکد نکن. عکس‌ها بعداً جایگزین SVG ها می‌شوند؛ هر عکس یک کامپوننت تصویر مستقل باشد تا عوضش یک تغییر کوچک بماند.

## چک پایانی هر تغییر
1. `npm run build` و `npm run lint` سبز.
2. اسکرین‌شات دسکتاپ (۱۴۴۰) و موبایل (۳۹۰) و نگاه کردن به آن.
3. اسکرول افقی نداشته باشد؛ متن فارسی RTL و بدون بریدگی.


## موبایل
قواعد: هدف‌های لمسی حداقل ۴۴px (min-h-11)، CTA اصلی در پایین صفحه (نوار fixed در `Buy` و `CartView` فقط زیر md)، safe-area با `env(safe-area-inset-bottom)`، `viewportFit: cover` در layout، منوی موبایل `components/MobileMenu.tsx` (هدر). لایه‌های تزئینی absolute باید `pointer-events-none` داشته باشند. فونت فیلدها ≥۱۶px.

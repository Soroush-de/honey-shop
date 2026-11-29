---
name: elahe-honey
description: ساختار و قواعد پروژه‌ی فروشگاه عسل «الهه» (Next.js + Tailwind). قبل از هر تغییر بخوان.
---

# پروژه‌ی عسل «الهه»

پروژه‌ی تمرینی، فارسی و RTL. سایت واقعی نیست؛ متن و ادعای تجاری (سابقه، شماره تماس، نظر مشتری و مانند آن) ننویس.

## قواعد
- تغییرها کوچک و دقیق باشند و سبک فعلی حفظ شود. کد ساده، با نام‌های گویا؛ هوک و انتزاع فقط وقتی لازم است.
- کامپوننت‌ها تا جای ممکن server باشند؛ `"use client"` فقط برای state، effect و رویدادها.
- انیمیشن سنگین (framer-motion) **فقط در `/journey`** است (`components/journey/`، `Bee.tsx`). جاهای دیگر فقط transition ساده‌ی CSS.
- چکه‌ی عسل (drip) و اسکرول نرم (Lenis) حذف شده‌اند و برنگردند.
- متن‌ها کوتاه و ساده؛ متن پرکننده نگذار.
- رنگ‌ها فقط توکن‌های `globals.css`: `cream`, `cream-2`, `brown`, `brown-soft`, `honey`, `honey-deep`, `honey-light`.
- کارت‌های محصول باید در دسکتاپ هم‌اندازه بمانند: ارتفاع بخش‌های متغیر (موجودی، قیمت قبل از تخفیف، دکمه) ثابت است.
- `AGENTS.md` را هم بخوان: این Next.js نسخه‌ی جدید است و مستنداتش در `node_modules/next/dist/docs/` است.

## دستورها
```
npm run dev
npm run build
npm run lint
```

## ساختار
```
app/
  layout.tsx            فونت، rtl، CartHydrate، Toast
  page.tsx              صفحه‌ی اول: Hero + ۶ محصول + لینک به /journey
  products/             لیست (با فیلتر رنگ) و جزئیات
  cart/ checkout/ admin/ about/ contact/ journey/
components/
  Header.tsx            هدر sticky ساده
  Footer.tsx
  home/Hero.tsx
  shop/                 ProductCard, ProductGrid, ProductBrowser (فیلتر), CardCounter, AddButton, Buy, CartView, CartLink, CartHydrate
  journey/              تنها جایی که انیمیشن سنگین دارد
  HoneyJar.tsx          شیشه‌ی SVG (tone: amber | light | dark)
lib/
  products.ts           داده‌ی نمونه + priceFor
  cart.ts               store زاستند (persist با skipHydration؛ useCartReady/useCartCount)
  order.ts, brand.ts
```

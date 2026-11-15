"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import HoneyJar from "./HoneyJar";
import DripEdge from "./DripEdge";
import Honeycomb from "./Honeycomb";
import Logo from "./Logo";
import { brand } from "@/lib/brand";
import { products } from "@/lib/products";
import ProductCard from "./shop/ProductCard";

// فقط یک reveal ساده — بدون fade-slide روی هر کارت
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const view = { once: true, amount: 0.2 } as const;

/* ───────────── هیرو ───────────── */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const jarY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const jarRot = useTransform(scrollYProgress, [0, 1], [-3, 5]);

  return (
    <section ref={ref} aria-label="معرفی" className="relative overflow-hidden pb-20 pt-36 md:pt-52">
      <div className="bg-hex pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" aria-hidden />

      <div className="mx-auto max-w-6xl px-6">
        {/* layout: متن سمت راست، شیشه شناور — بدون تقارن کامل */}
        <div className="grid items-end gap-8 md:grid-cols-[1fr_38%] md:gap-16">

          {/* متن — چپ‌چین با hierarchy واضح */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="pb-6 md:pb-16"
          >
            {/* label کوچک بالا — بدون ALL CAPS */}
            <motion.p variants={fadeUp} className="mb-5 text-sm text-honey-deep">
              زنبورداری خانوادگی · بیست سال سابقه
            </motion.p>

            {/* heading اصلی — اندازه بزرگ، بدون accent روی یک کلمه */}
            <motion.h1
              variants={fadeUp}
              className="font-display text-[3.5rem] font-bold leading-[1.1] tracking-tight md:text-[5.5rem]"
            >
              عسلی که<br />
              زنبور هنوز<br />
              بوش میاد
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-7 max-w-[42ch] text-base leading-8 text-brown-soft md:text-lg">
              برداشت فصلی، شیشه‌بندی دستی. بدون شکر اضافه، بدون تغذیه مصنوعی.
              همان عسلی که قدیم‌ترها می‌شناختید.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="rounded-full bg-honey px-7 py-3.5 font-medium text-brown shadow-[0_10px_26px_-8px_rgba(201,127,10,.75)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-8px_rgba(201,127,10,.85)]"
              >
                خرید عسل
              </Link>
              <Link
                href="/journey"
                className="text-sm font-medium text-brown-soft underline underline-offset-4 transition-opacity hover:opacity-60"
              >
                ببینید چطور تهیه می‌شود
              </Link>
            </motion.div>
          </motion.div>

          {/* شیشه — کمی پایین‌تر از متن برای asymmetry */}
          <div className="relative mx-auto flex w-full max-w-xs items-end justify-center md:max-w-full">
            <div className="absolute bottom-0 h-[70%] w-[70%] rounded-full bg-honey-light/60 blur-3xl" />
            <motion.div
              style={{ y: jarY, rotate: jarRot }}
              className="relative w-4/5 drop-shadow-[0_28px_32px_rgba(201,127,10,.3)] md:w-full"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <HoneyJar className="h-auto w-full" />
            </motion.div>
          </div>
        </div>

        {/* عدد‌های اعتماد — زیر متن، چپ‌چین */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="mt-20 grid grid-cols-3 gap-6 border-t border-brown/10 pt-10 md:w-2/3"
        >
          {[
            { n: "۲۰+", l: "سال زنبورداری" },
            { n: "۱۰۰٪", l: "خالص و طبیعی" },
            { n: "سراسر", l: "ارسال به ایران" },
          ].map((s) => (
            <motion.div key={s.l} variants={fadeUp}>
              <div className="font-display text-3xl font-bold text-honey-deep md:text-4xl">{s.n}</div>
              <div className="mt-1 text-sm text-brown-soft">{s.l}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────── چرا ما ───────────── */
export function Why() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid gap-16 md:grid-cols-[1fr_1fr]">
        {/* عنوان سمت راست */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-5xl font-bold leading-tight md:text-6xl">
            فرق<br />کجاست؟
          </h2>
          <p className="mt-5 max-w-[36ch] text-brown-soft leading-8">
            عسل‌های زیادی توی بازار هست. اما از لحظه‌ای که زنبور شهد را از گل می‌گیرد تا وقتی شیشه به دست شما می‌رسد — هر مرحله فرق می‌کند.
          </p>
        </motion.div>

        {/* لیست — بدون کارت، بدون آیکون، با خط افقی */}
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="space-y-0 divide-y divide-brown/10"
        >
          {[
            {
              t: "بدون تغذیه مصنوعی",
              s: "در فصل کم‌شهدی زنبورها را با شکر تغذیه نمی‌کنیم — کندوها را تا فصل بعد می‌گذاریم استراحت کنند.",
            },
            {
              t: "برداشت در موقع رسیدن",
              s: "عسل را وقتی زنبورها خودشان درب خانه را می‌بندند برمی‌داریم، نه زودتر.",
            },
            {
              t: "شیشه‌ی دست‌پر",
              s: "بسته‌بندی دستی. هر شیشه کنترل می‌شود. برچسب دستی زده می‌شود.",
            },
            {
              t: "ارسال با دقت",
              s: "در باکس محافظ، با پوشال بسته‌بندی می‌شود. تا به دست شما برسد سالم بماند.",
            },
          ].map((r) => (
            <motion.li key={r.t} variants={fadeUp} className="grid gap-1 py-6">
              <span className="font-bold text-brown">{r.t}</span>
              <span className="text-sm leading-7 text-brown-soft">{r.s}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ───────────── محصولات ───────────── */
export function Products() {
  return (
    <section id="products" className="relative pb-28 pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 flex items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
            محصولات
          </h2>
          <Link href="/products" className="shrink-0 text-sm text-brown/60 hover:text-brown">
            همه‌ی عسل‌ها ←
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
          {products.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={view}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard p={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ───────────── داستان ───────────── */
export function Story() {
  return (
    <section id="story" className="relative bg-hex pb-24 pt-4">
      <div className="absolute inset-x-0 top-0 -translate-y-px">
        <DripEdge fill="#e9a21b" />
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-36 md:grid-cols-[42%_1fr] md:pt-48">
        {/* honeycomb — کمی کج برای حس دست‌ساز */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, rotate: -5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
          viewport={view}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-sm md:max-w-full"
        >
          <Honeycomb className="h-auto w-full drop-shadow-[0_24px_30px_rgba(201,127,10,.28)]" />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="md:pr-8"
        >
          <motion.h2 variants={fadeUp} className="font-display text-4xl font-bold leading-tight md:text-5xl">
            از کجا میاد<br />این عسل؟
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-base leading-9 text-brown-soft md:text-lg">
            کندوها توی کوه‌های اطراف هستند، جایی که هوا تمیزه و گیاهان وحشی. هر سال اواخر تابستان، وقتی زنبورها خودشان درب خانه‌هاشان را موم می‌کنند، برداشت می‌کنیم.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 text-base leading-9 text-brown-soft md:text-lg">
            یعنی عسل واقعاً رسیده. نه زودبرداشت‌شده برای سود بیشتر.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10">
            <Link
              href="/journey"
              className="inline-flex items-center gap-2 rounded-full bg-brown px-7 py-3.5 font-medium text-cream shadow-[0_10px_24px_-8px_rgba(58,36,20,.65)] transition-all hover:-translate-y-0.5"
            >
              مسیر کامل را ببینید
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────── نظرات ───────────── */
const reviews = [
  { n: "مریم ت.", t: "عطرش خونه رو پر می‌کنه. با هیچ عسل سوپرمارکتی قابل مقایسه نیست.", size: "text-xl" },
  { n: "رضا م.", t: "سفارش دادم، خودم رفتم دنبالش. کلاً بسته‌بندیش حرف نداشت.", size: "text-base" },
  { n: "نگار ح.", t: "عسل چهل‌گیاهش رو برای مادرم گرفتم. گفت بهترین عسلیه که خورده.", size: "text-lg" },
];

export function Testimonials() {
  return (
    <section id="reviews" aria-label="نظر مشتریان" className="bg-cream-2 pb-40 pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl font-bold md:text-5xl"
        >
          چی می‌گن؟
        </motion.h2>

        {/* layout نامتقارن — سایزهای مختلف */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-[1fr_1fr_1fr]">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={view}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`rounded-[24px] bg-cream p-7 shadow-[0_16px_32px_-20px_rgba(122,63,12,.45)] ${
                i === 0 ? "md:col-span-2 md:p-10" : ""
              }`}
            >
              <blockquote className={`${i === 0 ? "text-xl leading-9 md:text-2xl md:leading-10" : "text-base leading-8"}`}>
                «{r.t}»
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-2 text-sm">
                <span className="font-bold text-brown">{r.n}</span>
                <span className="text-honey" aria-hidden>★★★★★</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── فوتر ───────────── */
export function Footer() {
  return (
    <footer className="relative bg-brown pb-10 text-cream">
      {/* موج بالای فوتر — cream روی bg سابق، بعد brown */}
      <div className="pointer-events-none" aria-hidden>
        <svg viewBox="0 0 1440 64" className="block w-full" preserveAspectRatio="none" style={{ display: "block", marginBottom: "-1px" }}>
          <path d="M0,64 C360,0 1080,0 1440,64 L1440,0 L0,0 Z" fill="#fbf4e4" />
        </svg>
      </div>
      <div className="mx-auto max-w-6xl px-6 pt-8">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">

          {/* brand */}
          <div>
            <Logo light />
            <p className="mt-5 max-w-[32ch] text-sm leading-8 text-cream/60">
              زنبورداری خانوادگی، بیست سال سابقه.
              عسل طبیعی، برداشت فصلی، بدون افزودنی.
            </p>
          </div>

          {/* لینک‌ها */}
          <div>
            <div className="mb-4 text-sm font-medium text-cream/40">صفحات</div>
            <ul className="space-y-2.5 text-sm text-cream/70">
              {[
                { href: "/products", l: "محصولات" },
                { href: "/journey", l: "روند تهیه" },
                { href: "/about", l: "درباره ما" },
                { href: "/contact", l: "تماس با ما" },
                { href: "/cart", l: "سبد خرید" },
              ].map((li) => (
                <li key={li.href}>
                  <Link href={li.href} className="transition-opacity hover:text-cream hover:opacity-100">
                    {li.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ارتباط */}
          <div>
            <div className="mb-4 text-sm font-medium text-cream/40">تماس</div>
            <ul className="space-y-2.5 text-sm text-cream/70">
              <li>
                <a href="tel:+989123456789" className="hover:text-cream" dir="ltr">۰۹۱۲ ۳۴۵ ۶۷۸۹</a>
              </li>
              <li>
                <a href="https://instagram.com/elahe.honey" target="_blank" rel="noopener" className="hover:text-cream">
                  @elahe.honey
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* خط پایین */}
        <div className="mt-16 flex flex-col gap-2 border-t border-cream/10 pt-8 text-xs text-cream/30 sm:flex-row sm:justify-between">
          <span>© {brand.name} — همه حقوق محفوظ است</span>
          <span>ساخته‌شده با دقت در ایران</span>
        </div>
      </div>
    </footer>
  );
}

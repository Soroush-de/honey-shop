"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import HoneyJar from "./HoneyJar";
import DripEdge from "./DripEdge";
import Honeycomb from "./Honeycomb";
import Logo from "./Logo";
import { brand, fa } from "@/lib/brand";

const rise: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const view = { once: true, amount: 0.25 } as const;

/* ───────────── هیرو ───────────── */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const jarY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const jarRot = useTransform(scrollYProgress, [0, 1], [-4, 6]);
  return (
    <section ref={ref} className="relative overflow-hidden pb-24 pt-40 md:pt-48">
      <div className="bg-hex absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]" aria-hidden />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <motion.div variants={group} initial="hidden" animate="show">
          <motion.span variants={rise} className="inline-flex items-center gap-2 rounded-full bg-honey/15 px-4 py-1.5 text-sm font-medium text-honey-deep">
            <span className="h-2 w-2 rounded-full bg-honey" /> عسل طبیعی، مستقیم از کندو
          </motion.span>
          <motion.h1 variants={rise} className="mt-6 font-display text-5xl font-bold leading-[1.15] md:text-7xl">
            طعمِ واقعیِ عسل،
            <br />
            <span className="text-honey-deep">همان‌طور که زنبورها ساخته‌اند</span>
          </motion.h1>
          <motion.p variants={rise} className="mt-6 max-w-md text-lg leading-8 text-brown-soft">
            عسل خالص، برداشت‌شده در فصل گل و بسته‌بندی‌شده در شیشه. از کندو تا درِ خانه‌ی شما.
          </motion.p>
          <motion.div variants={rise} className="mt-10 flex flex-wrap gap-4">
            <a href="#products" className="rounded-full bg-honey px-8 py-3.5 font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.8),inset_0_1px_0_rgba(255,255,255,.5)] transition-transform hover:-translate-y-1">
              مشاهده محصولات
            </a>
            <a href="#story" className="rounded-full border border-brown/20 px-8 py-3.5 font-medium transition-colors hover:bg-brown hover:text-cream">
              داستان ما
            </a>
          </motion.div>
        </motion.div>

        <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
          <div className="absolute h-[85%] w-[85%] rounded-full bg-honey-light/70 blur-3xl" />
          <motion.div style={{ y: jarY, rotate: jarRot }} className="relative w-3/4 drop-shadow-[0_30px_30px_rgba(201,127,10,.35)]"
            initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            <HoneyJar className="h-auto w-full" />
          </motion.div>
          {[{ t: "8%", s: "7%", d: 0 }, { t: "70%", s: "2%", d: 1.2 }, { t: "78%", s: "86%", d: 2.4 }].map((h, i) => (
            <motion.svg key={i} viewBox="0 0 40 40" className="absolute h-10 w-10" style={{ top: h.t, insetInlineStart: h.s }}
              animate={{ y: [0, -14, 0], rotate: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, delay: h.d, ease: "easeInOut" }}>
              <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="#e9a21b" fillOpacity={0.35 + i * 0.1} />
            </motion.svg>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── چرا ما ───────────── */
const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 48 48" className="h-20 w-20">
    <polygon points="24,2 44,13 44,35 24,46 4,35 4,13" fill="#fbf4e4" stroke="#e9a21b" strokeWidth="2" />
    <path d={d} fill="none" stroke="#3a2414" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const reasons = [
  { t: "۱۰۰٪ طبیعی", s: "بدون شکر و بدون تغذیه‌ی مصنوعی زنبور", d: "M24 12c0 0-8 9-8 14a8 8 0 0 0 16 0c0-5-8-14-8-14Z" },
  { t: "برداشت فصلی", s: "فقط در فصل گل و با رسیدگی کامل", d: "M24 33V21m0 0c-4 0-7-3-7-7 4 0 7 3 7 7Zm0 0c4 0 7-3 7-7-4 0-7 3-7 7ZM17 33h14" },
  { t: "بسته‌بندی بهداشتی", s: "شیشه‌ی دربسته با لیبل اصالت", d: "M16 19h16v14a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V19Zm1-5h14v5H17v-5Z" },
  { t: "ارسال به سراسر ایران", s: "بسته‌بندی ایمن و پست پیشتاز", d: "M13 18h14v12H13V18Zm14 4h6l3 4v4H27M18 33a2 2 0 1 0 0 .1M32 33a2 2 0 1 0 0 .1" },
];
export function Why() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div variants={group} initial="hidden" whileInView="show" viewport={view} className="text-center">
        <motion.h2 variants={rise} className="font-display text-4xl font-bold md:text-5xl">چرا {brand.name}؟</motion.h2>
        <motion.p variants={rise} className="mt-3 text-brown-soft">از کندوی ما تا خانه‌ی شما</motion.p>
        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <motion.div key={r.t} variants={rise} className="flex flex-col items-center">
              <motion.div whileHover={{ rotate: 8, scale: 1.08 }} transition={{ type: "spring", stiffness: 300, damping: 15 }}>
                <Icon d={r.d} />
              </motion.div>
              <h3 className="mt-5 text-lg font-bold">{r.t}</h3>
              <p className="mt-2 max-w-[220px] text-sm leading-7 text-brown-soft">{r.s}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ───────────── محصولات ───────────── */
const products = [
  { name: "عسل چهل‌گیاه", note: "شیرین و معطر، مناسب هر روز", weight: 500, price: 520000, tone: "amber" as const },
  { name: "عسل گون", note: "کرم‌رنگ و غلیظ، با طعم ملایم", weight: 500, price: 780000, tone: "light" as const },
  { name: "عسل کوهستان", note: "تیره و پررنگ، با عطر جنگلی", weight: 500, price: 650000, tone: "dark" as const },
];
export function Products() {
  return (
    <section id="products" className="relative bg-honey pb-28 pt-24">
      <div className="absolute inset-x-0 top-0 -translate-y-px"><DripEdge fill="#fbf4e4" /></div>
      <div className="mx-auto max-w-6xl px-6 pt-20">
        <motion.div variants={group} initial="hidden" whileInView="show" viewport={view} className="text-center">
          <motion.h2 variants={rise} className="font-display text-4xl font-bold md:text-5xl">محصولات منتخب</motion.h2>
          <motion.p variants={rise} className="mt-3 text-brown/70">قیمت‌ها نمونه است و بعداً جایگزین می‌شود</motion.p>
        </motion.div>
        <motion.div variants={group} initial="hidden" whileInView="show" viewport={view} className="mt-16 grid gap-8 md:grid-cols-3">
          {products.map((p) => (
            <motion.article key={p.name} variants={rise} whileHover={{ y: -8 }}
              className="group rounded-[32px] bg-cream p-8 shadow-[0_24px_40px_-24px_rgba(122,63,12,.6)]">
              <div className="relative flex h-60 items-end justify-center">
                <div className="hex-clip absolute top-4 h-48 w-48 bg-honey-light/60 transition-transform duration-500 group-hover:rotate-12" />
                <HoneyJar tone={p.tone} className="relative h-full w-auto transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-3deg]" />
              </div>
              <h3 className="mt-6 text-xl font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-brown-soft">{p.note}</p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <div className="text-xs text-brown-soft">{fa(p.weight)} گرم</div>
                  <div className="font-bold">{fa(p.price)} <span className="text-xs font-normal">تومان</span></div>
                </div>
                <motion.button whileTap={{ scale: 0.92 }} className="rounded-full bg-brown px-5 py-2.5 text-sm font-medium text-cream shadow-[0_8px_18px_-8px_rgba(58,36,20,.7)]">
                  افزودن
                </motion.button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────── داستان ───────────── */
export function Story() {
  return (
    <section id="story" className="relative bg-hex pb-28 pt-6">
      <div className="absolute inset-x-0 top-0 -translate-y-px"><DripEdge fill="#e9a21b" /></div>
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 pt-40 md:grid-cols-2 md:pt-48">
        <motion.div initial={{ opacity: 0, scale: 0.85, rotate: -6 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={view}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="mx-auto w-full max-w-md">
          <Honeycomb className="h-auto w-full drop-shadow-[0_24px_30px_rgba(201,127,10,.3)]" />
        </motion.div>
        <motion.div variants={group} initial="hidden" whileInView="show" viewport={view}>
          <motion.h2 variants={rise} className="font-display text-4xl font-bold leading-tight md:text-5xl">
            از گل تا کندو،<br />از کندو تا خانه‌ی شما
          </motion.h2>
          <motion.p variants={rise} className="mt-6 text-lg leading-9 text-brown-soft">
            هر شیشه عسل، حاصل ماه‌ها کار زنبورها و صبر زنبوردار است. اینجا می‌توانید ببینید این مسیر چطور طی می‌شود: از شهدِ گل، تا کندو، برداشت، بسته‌بندی و ارسال.
          </motion.p>
          <motion.a variants={rise} href="/journey" className="mt-10 inline-flex items-center gap-3 rounded-full bg-brown px-8 py-3.5 font-medium text-cream shadow-[0_12px_24px_-10px_rgba(58,36,20,.7)] transition-transform hover:-translate-y-1">
            مسیر عسل <span aria-hidden>←</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────── نظرات ───────────── */
const reviews = [
  { n: "مریم", t: "عسلش واقعاً طعم عسل واقعی می‌دهد. بسته‌بندی هم خیلی تمیز بود." },
  { n: "رضا", t: "سفارش دادم و سالم رسید. برای صبحانه عالی است." },
  { n: "نگار", t: "عطر و غلظتش با عسل‌های سوپرمارکتی قابل مقایسه نیست." },
];
export function Testimonials() {
  return (
    <section className="bg-cream-2 pb-40 pt-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2 variants={rise} initial="hidden" whileInView="show" viewport={view} className="text-center font-display text-4xl font-bold md:text-5xl">
          نظر مشتری‌ها
        </motion.h2>
        <p className="mt-3 text-center text-sm text-brown-soft">متن‌ها نمونه است</p>
        <motion.div variants={group} initial="hidden" whileInView="show" viewport={view} className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <motion.figure key={r.n} variants={rise} className="rounded-[28px] bg-cream p-8 shadow-[0_20px_36px_-26px_rgba(122,63,12,.5)]">
              <div className="text-honey">★★★★★</div>
              <blockquote className="mt-4 leading-8">«{r.t}»</blockquote>
              <figcaption className="mt-6 text-sm font-bold text-brown-soft">{r.n}</figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────── فوتر ───────────── */
export function Footer() {
  return (
    <footer className="relative bg-brown pb-10 pt-8 text-cream">
      <div className="absolute inset-x-0 top-0 -translate-y-px"><DripEdge fill="#f5e8c8" /></div>
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-32 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-7 text-cream/70">{brand.tagline}. از کندو تا درِ خانه‌ی شما.</p>
        </div>
        <div className="text-sm leading-8 text-cream/80">
          <div className="font-bold text-cream">ارتباط با ما</div>
          <div>تلفن: ۰۹۱۲۰۰۰۰۰۰۰</div>
          <div>اینستاگرام: @elahe.honey</div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-6 text-xs text-cream/50">© {brand.name} — همه‌ی حقوق محفوظ است</div>
    </footer>
  );
}

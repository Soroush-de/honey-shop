"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useSpring, type Variants } from "framer-motion";
import Link from "next/link";
import BeeTrail from "../BeeTrail";
import { fa } from "@/lib/brand";
import { FlowerScene, HiveScene, HarvestScene, PackScene, ShipScene, TableScene } from "./scenes";

const stations = [
  { id: "flower", name: "گل", title: "همه‌چیز از یک گل شروع می‌شود", text: "زنبور کارگر صبح زود بیرون می‌رود و از گل‌های بهاره شهد جمع می‌کند. هرچه گل‌ها متنوع‌تر، طعم عسل خاص‌تر.", Scene: FlowerScene },
  { id: "hive", name: "کندو", title: "شهد به کندو می‌رسد", text: "زنبورها شهد را تحویل می‌دهند و آن را در خانه‌های شش‌ضلعی شانه ذخیره می‌کنند. وقتی عسل رسید، خانه را با موم می‌بندند.", Scene: HiveScene },
  { id: "harvest", name: "برداشت", title: "برداشت با صبر", text: "زنبوردار فقط شانه‌های رسیده را برمی‌دارد و سهم زنبورها را برای زمستان کنار می‌گذارد.", Scene: HarvestScene },
  { id: "pack", name: "بسته‌بندی", title: "شیشه، لیبل، درِ محکم", text: "عسل در شیشه‌های تمیز ریخته می‌شود و با لیبل و درِ محکم بسته می‌شود تا سالم به دست شما برسد.", Scene: PackScene },
  { id: "ship", name: "ارسال", title: "بسته‌بندی ایمن، مسیر مطمئن", text: "هر شیشه با محافظ داخل جعبه قرار می‌گیرد و برای شما ارسال می‌شود.", Scene: ShipScene },
  { id: "table", name: "تحویل", title: "و حالا روی میز شماست", text: "یک قاشق عسل، یک لقمه نان و صبحانه‌ای که طعمش را زنبورها ساخته‌اند.", Scene: TableScene },
];

// مسیر زنبور: از بالا، کنار صحنه‌ی هر ایستگاه (چپ/راست متناوب) تا انتها. مختصات ۱۰۰۰×۴۰۰۰.
const xs = [820, 280, 720, 280, 720, 280, 720, 820];
const step = 4000 / xs.length;
const JOURNEY_PATH = xs.reduce((d, x, i) => {
  const y = (i + 0.5) * step;
  if (i === 0) return `M ${x} ${y}`;
  const py = (i - 0.5) * step;
  return `${d} C ${xs[i - 1]} ${py + step / 2}, ${x} ${y - step / 2}, ${x} ${y}`;
}, "");

const rise: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const view = { once: true, amount: 0.3 } as const;

function Station({ i, onActive }: { i: number; onActive: (i: number) => void }) {
  const { id, title, text, Scene } = stations[i];
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  useEffect(() => { if (inView) onActive(i); }, [inView, i, onActive]);
  return (
    <section ref={ref} id={id} className="relative flex min-h-[90vh] items-center py-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
        <motion.div variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }} initial="hidden" whileInView="show" viewport={view}
          className={`relative ${i % 2 ? "md:order-2" : ""}`}>
          <span aria-hidden className="pointer-events-none absolute -top-24 start-0 select-none font-display text-[9rem] font-bold leading-none text-honey/15">{fa(i + 1)}</span>
          <motion.div variants={rise} className="relative text-sm font-medium text-honey-deep">ایستگاه {fa(i + 1)} از {fa(stations.length)}</motion.div>
          <motion.h2 variants={rise} className="relative mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">{title}</motion.h2>
          <motion.p variants={rise} className="relative mt-5 max-w-md text-lg leading-9 text-brown-soft">{text}</motion.p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={view}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-sm">
          <div className="hex-clip absolute inset-0 m-auto h-[92%] w-[92%] bg-honey-light/50" />
          <Scene className="relative h-auto w-full" />
        </motion.div>
      </div>
    </section>
  );
}

export default function Journey() {
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [active, setActive] = useState(0);
  return (
    <>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-40 h-1 origin-right bg-honey-deep" style={{ scaleX: bar }} />
      <nav aria-label="ایستگاه‌ها" className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {stations.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} aria-label={s.name} className="group relative flex items-center">
            <span className={`hex-clip block h-4 w-4 transition-all ${active === i ? "scale-125 bg-honey-deep" : "bg-brown/25 group-hover:bg-honey"}`} />
            <span className="pointer-events-none absolute left-7 whitespace-nowrap rounded-full bg-brown px-3 py-1 text-xs text-cream opacity-0 transition-opacity group-hover:opacity-100">{s.name}</span>
          </a>
        ))}
      </nav>

      <main className="relative">
        <BeeTrail path={JOURNEY_PATH} />
        <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden pt-32 text-center">
          <div className="bg-hex absolute inset-0 [mask-image:linear-gradient(to_bottom,black_50%,transparent)]" aria-hidden />
          <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }} className="relative px-6">
            <motion.h1 variants={rise} className="font-display text-6xl font-bold md:text-8xl">مسیر <span className="text-honey-deep">عسل</span></motion.h1>
            <motion.p variants={rise} className="mx-auto mt-6 max-w-md text-lg leading-8 text-brown-soft">از شهدِ گل تا شیشه‌ای روی میز شما. همراه زنبور پایین بیایید.</motion.p>
            <motion.div variants={rise} animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="mt-14 text-2xl text-honey-deep" aria-hidden>↓</motion.div>
          </motion.div>
        </section>

        {stations.map((_, i) => <Station key={i} i={i} onActive={setActive} />)}

        <section className="flex min-h-[90vh] items-center justify-center bg-cream-2 px-6 pb-40 text-center">
          <motion.div variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }} initial="hidden" whileInView="show" viewport={view}>
            <motion.h2 variants={rise} className="font-display text-5xl font-bold md:text-6xl">آماده‌ی چشیدن؟</motion.h2>
            <motion.p variants={rise} className="mt-4 text-brown-soft">حالا که مسیرش را دیدید، یک شیشه انتخاب کنید.</motion.p>
            <motion.div variants={rise} className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/#products" className="rounded-full bg-honey px-8 py-3.5 font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.8),inset_0_1px_0_rgba(255,255,255,.5)] transition-transform hover:-translate-y-1">مشاهده محصولات</Link>
              <Link href="/" className="rounded-full border border-brown/20 px-8 py-3.5 font-medium transition-colors hover:bg-brown hover:text-cream">صفحه اصلی</Link>
            </motion.div>
          </motion.div>
        </section>
      </main>
    </>
  );
}

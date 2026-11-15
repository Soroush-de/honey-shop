"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useSpring, type Variants } from "framer-motion";
import DripEdge from "../DripEdge";
import Logo from "../Logo";
import Bee from "../Bee";
import { fa } from "@/lib/brand";
import { FlowerScene, HiveScene, HarvestScene, PackScene } from "./scenes";

type Station = { id: string; name: string; title: string; text: string; Scene: (p: { className?: string }) => React.ReactElement; pos?: string };

const stations: Station[] = [
  { id: "flower", name: "گل", title: "شهد و گرده، از دلِ گل‌ها", text: "زنبور کارگر صبح زود بیرون می‌رود و روی گل‌های بهاره می‌نشیند؛ شهد را می‌مکد و گرده‌ی طلایی را روی پاهایش جمع می‌کند.", Scene: FlowerScene, pos: "0% 40%" },
  { id: "hive", name: "کندو", title: "بازگشت به خانه", text: "با بار شهد به کندو برمی‌گردد و آن را به زنبورهای خانه‌دار تحویل می‌دهد؛ شهد دست‌به‌دست می‌شود تا آماده‌ی ذخیره شود.", Scene: HiveScene, pos: "62% 55%" },
  { id: "comb", name: "شانه", title: "شانه، کارگاه شش‌ضلعی", text: "شهد در خانه‌های شش‌ضلعی ریخته می‌شود و زنبورها با بال زدن رطوبتش را می‌گیرند تا غلیظ شود و به عسل برسد.", Scene: HiveScene },
  { id: "harvest", name: "برداشت", title: "برداشت با صبر", text: "وقتی زنبورها در خانه‌ها را با موم بستند، عسل رسیده است. زنبوردار فقط شانه‌های رسیده را برمی‌دارد و سهم زنبورها را کنار می‌گذارد.", Scene: HarvestScene },
  { id: "pack", name: "شیشه", title: "از شانه تا شیشه", text: "عسل صاف می‌شود، در شیشه‌های تمیز ریخته می‌شود و با درِ محکم و لیبل بسته می‌شود تا تازه به دست شما برسد.", Scene: PackScene, pos: "50% 8%" },
];
const N = stations.length;
const ease = [0.76, 0, 0.24, 1] as const;

const item: Variants = {
  out: { opacity: 0, y: 28, transition: { duration: 0.25 } },
  in: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = { out: {}, in: { transition: { staggerChildren: 0.12, delayChildren: 0.45 } } };

function Layer({ k, active, photo }: { k: number; active: number; photo?: string }) {
  const s = stations[k];
  const current = k === active;
  const cx = k % 2 === 0 ? "28%" : "72%"; // مرکز کارت عکس؛ مبدأ باز شدن دایره
  return (
    <motion.div className={`absolute inset-0 ${k % 2 ? "bg-cream-2" : "bg-cream"}`} style={{ zIndex: k }} aria-hidden={!current} initial={false}
      animate={{ clipPath: k <= active ? `circle(150% at ${cx} 50%)` : `circle(0% at ${cx} 50%)` }} transition={{ duration: 0.95, ease }}>
      <div className="bg-hex pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(circle_at_50%_55%,black,transparent_72%)]" aria-hidden />
      <div className="pointer-events-none absolute top-1/2 h-[70vmin] w-[70vmin] -translate-y-1/2 rounded-full bg-honey-light/50 blur-3xl" style={{ [k % 2 === 0 ? "left" : "right"]: "6%" }} aria-hidden />
      <motion.div variants={stagger} initial={false} animate={current ? "in" : "out"}
        className="relative mx-auto grid h-full max-w-6xl content-center items-center gap-8 px-6 pt-16 md:grid-cols-2 md:gap-16">
        <div className={`relative ${k % 2 ? "md:order-2" : ""}`}>
          <span aria-hidden className="pointer-events-none absolute -top-24 start-0 select-none font-display text-[10rem] font-bold leading-none text-honey/15 md:-top-32 md:text-[15rem]">{fa(k + 1)}</span>
          <motion.div variants={item} className="relative text-sm font-medium text-honey-deep">مرحله‌ی {fa(k + 1)} از {fa(N)}</motion.div>
          <motion.h2 variants={item} className="relative mt-3 font-display text-4xl font-bold leading-tight md:text-6xl">{s.title}</motion.h2>
          <motion.p variants={item} className="relative mt-4 max-w-md text-base leading-8 text-brown-soft md:mt-6 md:text-lg md:leading-9">{s.text}</motion.p>
        </div>
        <motion.div variants={item} className="relative mx-auto w-full max-w-lg">
          {photo ? (
            <div className="relative h-[32svh] w-full overflow-hidden rounded-[32px] shadow-[0_40px_60px_-30px_rgba(122,63,12,.7)] md:h-auto md:aspect-[5/4] md:rounded-[44px]">
              <motion.div className="absolute inset-0" initial={false} animate={{ scale: current ? 1 : 1.14 }} transition={{ duration: 6, ease: "easeOut" }}>
                <Image src={photo} alt={s.title} fill sizes="(min-width: 768px) 512px, 92vw" quality={90} priority className="object-cover" style={{ objectPosition: s.pos }} />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/30" />
            </div>
          ) : (
            <div className="relative mx-auto h-[32svh] w-full max-w-sm md:h-auto">
              <div className="hex-clip absolute inset-0 m-auto h-[92%] w-[92%] bg-honey-light/50" />
              <s.Scene className="relative h-full w-full md:h-auto" />
            </div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// زنبور بزرگ که با هر مرحله به سمت صحنه‌ی بعدی پرواز می‌کند (درصد از استیج؛ [چپ، بالا]).
const flight = {
  desktop: [[38, 24], [60, 30], [40, 22], [62, 28], [38, 26]],
  mobile: [[72, 56], [20, 58], [74, 56], [22, 58], [72, 56]],
};
function FlyingBee({ active }: { active: number }) {
  const [mobile, setMobile] = useState(false);
  const [seen, setSeen] = useState({ a: 0, dir: 1 });
  if (seen.a !== active) setSeen({ a: active, dir: active > seen.a ? 1 : -1 });
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const f = () => setMobile(mq.matches);
    f(); mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  const [x, y] = (mobile ? flight.mobile : flight.desktop)[active];
  return (
    <motion.div aria-hidden className="pointer-events-none absolute z-30" initial={false}
      animate={{ left: `${x}%`, top: `${y}%` }} transition={{ type: "spring", stiffness: 28, damping: 14, mass: 1.4 }}>
      <motion.div animate={{ y: [0, -14, 0, 10, 0], rotate: [-4, 3, -3, 4, -4] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ scaleX: seen.dir }} className="-translate-x-1/2 -translate-y-1/2 drop-shadow-[0_18px_14px_rgba(122,63,12,.25)]">
        <div className="md:hidden"><Bee size={72} /></div>
        <div className="hidden md:block"><Bee size={130} /></div>
      </motion.div>
    </motion.div>
  );
}

export default function Journey({ photos = {} }: { photos?: Record<string, string> }) {
  const storyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [inStage, setInStage] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  // اسکرول مرحله‌ای: هر اسکرول (چرخ ماوس، تاچ‌پد یا کیبورد) دقیقاً یک بخش جلو می‌رود.
  // روی موبایل scroll-snap خود CSS همین کار را می‌کند.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("journey-snap");
    let lockedAt = 0, lastWheel = 0, locked = false, alive = true;
    const targets = () => {
      const t = Array.from(document.querySelectorAll<HTMLElement>(".snap-sec")).map((e) => Math.round(e.getBoundingClientRect().top + window.scrollY));
      t.push(root.scrollHeight - window.innerHeight);
      return t.sort((a, b) => a - b).filter((v, i, a) => i === 0 || v - a[i - 1] > 2);
    };
    const release = () => {
      if (!alive) return;
      if (performance.now() - lockedAt > 800 && performance.now() - lastWheel > 140) locked = false;
      else setTimeout(release, 100);
    };
    const step = (dir: 1 | -1) => {
      if (locked) return;
      const t = targets(), y = window.scrollY;
      let idx = 0;
      t.forEach((v, i) => { if (Math.abs(v - y) < Math.abs(t[idx] - y)) idx = i; });
      const next = t[Math.max(0, Math.min(t.length - 1, idx + dir))];
      locked = true; lockedAt = performance.now();
      window.scrollTo({ top: next, behavior: "smooth" });
      setTimeout(release, 100);
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      lastWheel = performance.now();
      if (Math.abs(e.deltaY) >= 4) step(e.deltaY > 0 ? 1 : -1);
    };
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input,textarea,select,button,a")) return;
      if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); step(1); }
      else if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); step(-1); }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      alive = false;
      root.classList.remove("journey-snap");
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const place = (y: number) => {
    const box = storyRef.current, stage = stageRef.current;
    if (!box || !stage) return;
    const vh = stage.offsetHeight;
    const top = box.getBoundingClientRect().top + window.scrollY;
    setActive(Math.max(0, Math.min(N - 1, Math.round((y - top) / vh))));
    setInStage(y > top - vh * 0.5 && y < top + (N - 1) * vh + vh * 0.5);
  };
  useMotionValueEvent(scrollY, "change", place);
  useEffect(() => place(window.scrollY), []);

  const go = (k: number) => {
    const box = storyRef.current, stage = stageRef.current;
    if (!box || !stage) return;
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY + k * stage.offsetHeight, behavior: "smooth" });
  };

  return (
    <>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-1 origin-right bg-honey-deep" style={{ scaleX: bar }} />
      <div className="fixed inset-x-0 top-0 z-50 mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:h-[68px]">
        <Link href="/" aria-label="صفحه اصلی"><Logo /></Link>
        <Link href="/products" className="flex min-h-11 items-center rounded-full bg-brown px-5 text-sm font-medium text-cream shadow-[0_6px_16px_-6px_rgba(58,36,20,.6)]">خرید عسل</Link>
      </div>

      <nav aria-label="مراحل" className={`fixed left-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-3 transition-opacity md:flex ${inStage ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        {stations.map((s, k) => (
          <button key={s.id} onClick={() => go(k)} aria-label={s.name} className="group relative flex items-center">
            <span className={`hex-clip block h-4 w-4 transition-all ${active === k ? "scale-125 bg-honey-deep" : "bg-brown/25 group-hover:bg-honey"}`} />
            <span className="pointer-events-none absolute left-7 whitespace-nowrap rounded-full bg-brown px-3 py-1 text-xs text-cream opacity-0 transition-opacity group-hover:opacity-100">{s.name}</span>
          </button>
        ))}
      </nav>
      <div className={`pointer-events-none fixed bottom-6 right-6 z-50 font-display text-2xl font-bold text-brown/60 transition-opacity ${inStage ? "opacity-100" : "opacity-0"}`} aria-hidden>
        {fa(active + 1)} <span className="text-brown/30">/ {fa(N)}</span>
      </div>

      <main>
        {/* مقدمه */}
        <section className="snap-sec relative flex h-svh items-center justify-center overflow-hidden text-center">
          <div className="absolute inset-x-0 top-0"><DripEdge fill="honey" animated /></div>
          <div className="bg-hex pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle_at_50%_55%,black,transparent_70%)]" aria-hidden />
          <motion.div initial="out" animate="in" variants={stagger} className="relative px-6 pt-10">
            <motion.h1 variants={item} className="font-display text-7xl font-bold md:text-9xl">مسیر <span className="text-honey-deep">عسل</span></motion.h1>
            <motion.p variants={item} className="mx-auto mt-6 max-w-md text-lg leading-8 text-brown-soft">از شهدِ گل تا شیشه‌ای روی میز شما. با هر اسکرول یک مرحله جلوتر بروید.</motion.p>
            <motion.div variants={item} className="mt-12 flex justify-center" aria-hidden>
              <motion.span animate={{ y: [0, 10, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="flex h-12 w-8 items-start justify-center rounded-full border-2 border-brown/40 pt-2">
                <span className="h-2 w-1 rounded-full bg-honey-deep" />
              </motion.span>
            </motion.div>
          </motion.div>
        </section>

        {/* صحنه‌ی چسبان: N بخش اسنپ‌شونده + یک صحنه‌ی sticky */}
        <div ref={storyRef} className="relative">
          <div ref={stageRef} className="sticky top-0 -mb-[100svh] h-svh overflow-hidden">
            {stations.map((s, k) => <Layer key={s.id} k={k} active={active} photo={photos[s.id]} />)}
            <FlyingBee active={active} />
          </div>
          {stations.map((s) => <div key={s.id} className="snap-sec h-svh" aria-hidden />)}
        </div>

        {/* پایان */}
        <section className="snap-sec relative z-10 flex h-svh items-center justify-center bg-cream-2 px-6 text-center">
          <motion.div initial="out" whileInView="in" viewport={{ amount: 0.5 }} variants={stagger}>
            <motion.h2 variants={item} className="font-display text-5xl font-bold md:text-7xl">آماده‌ی چشیدن؟</motion.h2>
            <motion.p variants={item} className="mt-4 text-brown-soft">حالا که مسیرش را دیدید، یک شیشه انتخاب کنید.</motion.p>
            <motion.div variants={item} className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/products" className="rounded-full bg-honey px-8 py-3.5 font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.8),inset_0_1px_0_rgba(255,255,255,.5)] transition-transform hover:-translate-y-1">مشاهده محصولات</Link>
              <Link href="/" className="rounded-full border border-brown/20 px-8 py-3.5 font-medium transition-colors hover:bg-brown hover:text-cream">صفحه اصلی</Link>
            </motion.div>
          </motion.div>
        </section>
      </main>
    </>
  );
}

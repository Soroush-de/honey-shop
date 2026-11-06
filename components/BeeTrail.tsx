"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Bee from "./Bee";

// مسیر خط‌چین در دستگاه مختصات 1000×4000 که با ارتفاع صفحه کش می‌آید.
const PATH =
  "M 850 100 C 950 400, 700 520, 520 700 S 120 950, 250 1200 S 880 1500, 780 1800 S 150 2050, 300 2350 S 870 2650, 700 2950 S 200 3250, 450 3600 S 520 3850, 500 3960";
const VW = 1000;
const VH = 4000;

export default function BeeTrail({ path: d = PATH }: { path?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const left = useMotionValue("85%");
  const top = useMotionValue("4%");
  const flip = useMotionValue(1);
  const rotRaw = useMotionValue(0);
  const rotate = useSpring(rotRaw, { stiffness: 120, damping: 18 });
  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] });

  const place = (p: number) => {
    const el = path.current;
    const b = box.current;
    if (!el || !b) return;
    const len = el.getTotalLength();
    const pt = el.getPointAtLength(p * len);
    const nx = el.getPointAtLength(Math.min(len, p * len + 8));
    const { width: W, height: H } = b.getBoundingClientRect();
    const dx = ((nx.x - pt.x) / VW) * W;
    const dy = ((nx.y - pt.y) / VH) * H;
    left.set(`${(pt.x / VW) * 100}%`);
    top.set(`${(pt.y / VH) * 100}%`);
    const f = dx < 0 ? -1 : 1;
    flip.set(f);
    const a = Math.atan2(f === 1 ? dy : -dy, Math.abs(dx)) * (180 / Math.PI);
    rotRaw.set(Math.max(-28, Math.min(28, a)));
  };

  useEffect(() => place(scrollYProgress.get()), []); // eslint-disable-line react-hooks/exhaustive-deps
  useMotionValueEvent(scrollYProgress, "change", place);

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden>
      <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="none" className="h-full w-full opacity-40">
        <path ref={path} d={d} fill="none" stroke="#3a2414" strokeOpacity=".35" strokeWidth="1.6"
          strokeDasharray="3 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.div className="absolute -ml-5 -mt-4" style={{ left, top, rotate, scaleX: flip }}>
        <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
          <Bee />
        </motion.div>
      </motion.div>
    </div>
  );
}

"use client";
import { useId } from "react";
import { motion } from "framer-motion";

const DRIPS = [
  { x: 150, l: 40, w: 14 }, { x: 260, l: 70, w: 18 }, { x: 390, l: 30, w: 12 },
  { x: 520, l: 90, w: 20 }, { x: 610, l: 45, w: 14 }, { x: 700, l: 25, w: 12 },
  { x: 790, l: 80, w: 18 }, { x: 900, l: 50, w: 16 }, { x: 1010, l: 30, w: 12 },
  { x: 1120, l: 75, w: 20 }, { x: 1250, l: 45, w: 14 }, { x: 1340, l: 35, w: 12 },
];
const BAR = 70;
const H = 200;

type Props = {
  /** رنگ پر‌شدن؛ برای گرادیان عسل مقدار "honey" بدهید */
  fill: string;
  animated?: boolean;
  className?: string;
};

export default function DripEdge({ fill, animated = false, className = "" }: Props) {
  const id = useId().replace(/:/g, "");
  const paint = fill === "honey" ? `url(#g${id})` : fill;
  return (
    <div className={`pointer-events-none w-full h-[120px] lg:h-auto lg:aspect-[1440/200] ${className}`} aria-hidden>
      <svg viewBox={`0 0 1440 ${H}`} preserveAspectRatio="xMidYMin slice" className="h-full w-full">
        <defs>
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3bb3e" />
            <stop offset="1" stopColor="#e2970f" />
          </linearGradient>
          {/* فیلتر «چسبناک» که اتصال قطره به نوار را نرم می‌کند */}
          <filter id={`f${id}`} filterUnits="userSpaceOnUse" x="0" y="0" width="1440" height={H}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b" />
            <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
          </filter>
        </defs>
        <g filter={`url(#f${id})`} fill={paint}>
          <rect x="-20" y="-20" width="1480" height={BAR + 20} />
          {DRIPS.map((d, i) => (
            <motion.g
              key={d.x}
              animate={animated ? { y: [0, 9, 0] } : undefined}
              transition={{ duration: 3.4 + (i % 4) * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
            >
              <rect x={d.x - d.w / 2} y={BAR - 30} width={d.w} height={d.l + 30} rx={d.w / 2} />
              <circle cx={d.x} cy={BAR + d.l} r={d.w * 0.78} />
            </motion.g>
          ))}
        </g>
        {animated &&
          [1, 3, 6, 9].map((i, k) => {
            const d = DRIPS[i];
            return (
              <motion.circle
                key={d.x}
                cx={d.x}
                cy={BAR + d.l + 6}
                r={d.w * 0.4}
                fill="#e2970f"
                animate={{ y: [0, 90], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3 + k, delay: k * 1.3, ease: "easeIn" }}
              />
            );
          })}
      </svg>
    </div>
  );
}

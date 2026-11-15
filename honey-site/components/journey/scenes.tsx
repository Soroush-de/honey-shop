"use client";
import { motion } from "framer-motion";
import Bee from "../Bee";

const C = { cream: "#fbf4e4", cream2: "#f5e8c8", honey: "#e9a21b", deep: "#c97f0a", light: "#f7d57e", brown: "#3a2414", soft: "#6b4a32" };
type P = { className?: string };
const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });
const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30);
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

/* ۱) گل */
export function FlowerScene({ className }: P) {
  return (
    <svg viewBox="0 0 300 260" className={className} aria-hidden>
      <ellipse cx="150" cy="248" rx="90" ry="8" fill={C.brown} opacity=".1" />
      <motion.g style={{ originX: 0.5, originY: 1 }} animate={{ rotate: [-2.5, 2.5, -2.5] }} transition={loop(4)}>
        <path d="M150 248C150 200 142 170 150 130" stroke={C.soft} strokeWidth="5" fill="none" strokeLinecap="round" />
        <ellipse cx="124" cy="196" rx="24" ry="9" transform="rotate(-28 124 196)" fill={C.soft} opacity=".55" />
        <ellipse cx="176" cy="178" rx="24" ry="9" transform="rotate(28 176 178)" fill={C.soft} opacity=".55" />
        <g transform="translate(150 110)">
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse key={i} cy="-36" rx="14" ry="28" transform={`rotate(${i * 45})`} fill={C.cream} stroke={C.honey} strokeWidth="2" />
          ))}
          <circle r="20" fill={C.deep} />
          <circle r="20" fill="none" stroke={C.honey} strokeWidth="4" strokeDasharray="2 6" />
        </g>
      </motion.g>
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cx="150" cy="110" r="4" fill={C.honey} animate={{ x: [0, 62], y: [0, -52], opacity: [0, 1, 0] }} transition={loop(2.4, i * 0.8)} />
      ))}
      <motion.g animate={{ x: [0, 8, 0], y: [0, -8, 0] }} transition={loop(2.2)}>
        <g transform="translate(205 40)"><Bee size={58} /></g>
      </motion.g>
    </svg>
  );
}

/* ۲) کندو: خانه‌های شانه یکی‌یکی پر می‌شوند */
const R = 34;
const D = R * Math.sqrt(3);
const cells = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [D * Math.cos((Math.PI / 3) * i), D * Math.sin((Math.PI / 3) * i)])];
export function HiveScene({ className }: P) {
  return (
    <svg viewBox="0 0 300 260" className={className} aria-hidden>
      {cells.map(([dx, dy], i) => (
        <motion.polygon key={i} points={hex(150 + dx, 130 + dy, R - 2.5)} stroke={C.cream} strokeWidth="3" strokeLinejoin="round"
          initial={{ fill: C.cream2 }} animate={{ fill: [C.cream2, C.honey] }}
          transition={{ duration: 0.9, delay: i * 0.45, repeat: Infinity, repeatType: "reverse", repeatDelay: 1.4 }} />
      ))}
      <motion.g animate={{ x: [0, 40, 0], y: [0, -14, 0] }} transition={loop(3.4)}><g transform="translate(20 30)"><Bee size={46} /></g></motion.g>
      <motion.g animate={{ x: [0, -36, 0], y: [0, 12, 0] }} transition={loop(4, 0.6)}><g transform="translate(220 200)"><Bee size={40} /></g></motion.g>
    </svg>
  );
}

/* ۳) برداشت: چکه‌ی عسل از قاب به ظرف */
export function HarvestScene({ className }: P) {
  const rows = [
    { y: 52, n: 5, o: 2 },
    { y: 73, n: 4, o: 1.5 },
    { y: 94, n: 5, o: 2 },
  ];
  return (
    <svg viewBox="0 0 300 260" className={className} aria-hidden>
      <defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.light} /><stop offset="1" stopColor={C.deep} /></linearGradient><clipPath id="bowlclip"><path d="M95 190H205V222a22 22 0 0 1-22 22H117a22 22 0 0 1-22-22Z" /></clipPath></defs>
      <rect x="70" y="24" width="160" height="96" rx="8" fill={C.cream} stroke={C.soft} strokeWidth="5" />
      {rows.map((r) => Array.from({ length: r.n }, (_, i) => (
        <polygon key={`${r.y}${i}`} points={hex(150 + (i - r.o) * 24.2, r.y, 13)} fill="url(#hg)" stroke={C.deep} strokeWidth="1" />
      )))}
      <rect x="70" y="24" width="160" height="96" rx="8" fill="#fff" fillOpacity=".12" />
      <path d="M80 34h60" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      <path d="M144 118c2 6 4 10 3 16h6c-1-6 1-10 3-16Z" fill="url(#hg)" />
      {[0, 1].map((i) => (
        <motion.circle key={i} cx="150" cy="138" r="5" fill={C.honey} animate={{ y: [0, 62], opacity: [1, 1, 0] }} transition={{ duration: 1.3, delay: i * 0.65, repeat: Infinity, ease: "easeIn" }} />
      ))}
      <path d="M95 190H205V222a22 22 0 0 1-22 22H117a22 22 0 0 1-22-22Z" fill="#fff" fillOpacity=".55" stroke={C.brown} strokeOpacity=".2" strokeWidth="2" />
      <g clipPath="url(#bowlclip)">
        <motion.rect x="90" width="120" fill="url(#hg)" animate={{ y: [240, 204], height: [10, 46] }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} />
      </g>
    </svg>
  );
}

/* ۴) بسته‌بندی: پر شدن، درب، لیبل */
export function PackScene({ className }: P) {
  const t = { duration: 6, repeat: Infinity, ease: "easeInOut" as const };
  return (
    <svg viewBox="0 0 300 260" className={className} aria-hidden>
      <ellipse cx="150" cy="246" rx="70" ry="7" fill={C.brown} opacity=".12" />
      <motion.g animate={{ opacity: [0, 1, 1, 0] }} transition={{ ...t, ease: "linear", times: [0, 0.06, 0.92, 1] }}>
        <rect x="95" y="70" width="110" height="160" rx="18" fill="#fff" fillOpacity=".55" stroke={C.brown} strokeOpacity=".2" strokeWidth="2" />
        <motion.rect x="101" y="98" width="98" height="126" rx="12" fill={C.honey} style={{ originY: 1 }}
          animate={{ scaleY: [0, 1, 1] }} transition={{ ...t, times: [0, 0.4, 1] }} />
        <motion.rect x="90" y="46" width="120" height="30" rx="8" fill="#d9a93a" animate={{ y: [-90, -90, 0, 0] }} transition={{ ...t, times: [0, 0.45, 0.6, 1] }} />
        <motion.g animate={{ x: [140, 140, 0, 0], opacity: [0, 0, 1, 1] }} transition={{ ...t, times: [0, 0.62, 0.78, 1] }}>
          <rect x="112" y="142" width="76" height="52" rx="8" fill={C.cream} />
          <polygon points={hex(150, 168, 14)} fill={C.brown} />
          <path d="M150 160c0 0-5 6-5 9a5 5 0 0 0 10 0c0-3-5-9-5-9Z" fill={C.honey} />
        </motion.g>
      </motion.g>
    </svg>
  );
}

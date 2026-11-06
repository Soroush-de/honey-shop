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

/** شیشه‌ی ساده در مختصات محلی ۱۰۰×۱۲۰ */
function Jar({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect y="22" width="100" height="98" rx="16" fill="#fff" fillOpacity=".55" stroke={C.brown} strokeOpacity=".2" strokeWidth="2" />
      <rect x="6" y="44" width="88" height="70" rx="10" fill={C.honey} />
      <rect x="22" y="62" width="56" height="38" rx="6" fill={C.cream} />
      <polygon points={hex(50, 81, 10)} fill={C.brown} />
      <rect x="-4" y="2" width="108" height="26" rx="7" fill="#d9a93a" />
      <path d="M12 52v52" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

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
      <defs><clipPath id="bowlclip"><path d="M95 190H205V222a22 22 0 0 1-22 22H117a22 22 0 0 1-22-22Z" /></clipPath></defs>
      <rect x="70" y="24" width="160" height="96" rx="8" fill={C.cream} stroke={C.soft} strokeWidth="5" />
      {rows.map((r) => Array.from({ length: r.n }, (_, i) => (
        <polygon key={`${r.y}${i}`} points={hex(150 + (i - r.o) * 24.2, r.y, 13)} fill={C.honey} />
      )))}
      <rect x="147" y="116" width="6" height="22" rx="3" fill={C.honey} />
      {[0, 1].map((i) => (
        <motion.circle key={i} cx="150" cy="138" r="5" fill={C.honey} animate={{ y: [0, 62], opacity: [1, 1, 0] }} transition={{ duration: 1.3, delay: i * 0.65, repeat: Infinity, ease: "easeIn" }} />
      ))}
      <path d="M95 190H205V222a22 22 0 0 1-22 22H117a22 22 0 0 1-22-22Z" fill="#fff" fillOpacity=".55" stroke={C.brown} strokeOpacity=".2" strokeWidth="2" />
      <g clipPath="url(#bowlclip)">
        <motion.rect x="90" width="120" fill={C.honey} animate={{ y: [240, 204], height: [10, 46] }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} />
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

/* ۵) ارسال: کامیون با جعبه */
export function ShipScene({ className }: P) {
  return (
    <svg viewBox="0 0 300 260" className={className} aria-hidden>
      <rect x="0" y="226" width="300" height="6" rx="3" fill={C.soft} opacity=".3" />
      <path d="M0 250h300" stroke={C.soft} strokeOpacity=".3" strokeWidth="3" strokeDasharray="18 16" />
      <motion.g animate={{ x: [-190, 0, 0, 190], opacity: [0, 1, 1, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", times: [0, 0.35, 0.65, 1] }}>
        <rect x="48" y="128" width="116" height="86" rx="8" fill={C.light} stroke={C.soft} strokeWidth="3" />
        <polygon points={hex(106, 171, 20)} fill={C.brown} />
        <path d="M106 160c0 0-8 9-8 14a8 8 0 0 0 16 0c0-5-8-14-8-14Z" fill={C.honey} />
        <path d="M164 156h36l26 30v28h-62Z" fill={C.brown} />
        <path d="M172 164h24l14 18h-38Z" fill={C.cream} opacity=".85" />
        {[88, 200].map((cx) => (<g key={cx}><circle cx={cx} cy="218" r="15" fill={C.brown} stroke={C.cream} strokeWidth="3" /><circle cx={cx} cy="218" r="4" fill={C.cream} /></g>))}
      </motion.g>
    </svg>
  );
}

/* ۶) تحویل: صبحانه روی میز */
export function TableScene({ className }: P) {
  return (
    <svg viewBox="0 0 300 260" className={className} aria-hidden>
      <circle cx="240" cy="60" r="34" fill={C.light} opacity=".7" />
      <rect x="10" y="212" width="280" height="14" rx="7" fill={C.soft} />
      <Jar x={52} y={92} />
      <ellipse cx="205" cy="210" rx="46" ry="7" fill={C.cream} stroke={C.soft} strokeOpacity=".4" />
      <rect x="170" y="172" width="70" height="36" rx="14" fill={C.cream2} stroke={C.honey} strokeWidth="2" />
      <path d="M174 180h62c0 8-6 8-10 8s-6 12-12 12-6-10-12-10-8 8-12 8-8-8-12-8-4-10-4-10Z" fill={C.honey} />
      {[0, 1, 2].map((i) => (
        <motion.path key={i} d={`M${262 + i * 8} 168c-5-8 5-12 0-20`} stroke={C.soft} strokeWidth="2.5" fill="none" strokeLinecap="round"
          animate={{ y: [0, -14], opacity: [0, 0.7, 0] }} transition={{ duration: 2.4, delay: i * 0.5, repeat: Infinity, ease: "easeOut" }} />
      ))}
      <rect x="254" y="172" width="34" height="38" rx="8" fill={C.cream} stroke={C.soft} strokeOpacity=".6" strokeWidth="2" />
    </svg>
  );
}

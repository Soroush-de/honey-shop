"use client";
import { motion } from "framer-motion";

// زنبور ساده‌ی SVG رو به راست؛ بال‌ها می‌زنند.
export default function Bee({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 64 48" aria-hidden>
      <motion.ellipse
        cx="30" cy="12" rx="9" ry="14" fill="#fff" fillOpacity=".75" stroke="#3a2414" strokeOpacity=".25"
        style={{ originX: 0.5, originY: 1 }}
        animate={{ scaleY: [1, 0.35, 1] }}
        transition={{ duration: 0.18, repeat: Infinity }}
      />
      <motion.ellipse
        cx="40" cy="14" rx="8" ry="12" fill="#fff" fillOpacity=".6" stroke="#3a2414" strokeOpacity=".25"
        style={{ originX: 0.5, originY: 1 }}
        animate={{ scaleY: [0.4, 1, 0.4] }}
        transition={{ duration: 0.18, repeat: Infinity }}
      />
      <ellipse cx="30" cy="28" rx="20" ry="12" fill="#e9a21b" />
      <path d="M22 17.5v21M30 16.5v23M38 17.5v21" stroke="#3a2414" strokeWidth="5" />
      <circle cx="52" cy="26" r="8" fill="#3a2414" />
      <circle cx="55" cy="24" r="1.6" fill="#fbf4e4" />
      <path d="M54 19q4-7 8-6" stroke="#3a2414" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

"use client";
import { useId } from "react";
import { brand } from "@/lib/brand";

const TONES = {
  amber: ["#f7c04a", "#d98a07"],
  dark: ["#c9791a", "#7a3f0c"],
  light: ["#fbe29a", "#eeb93f"],
} as const;

export default function HoneyJar({
  tone = "amber",
  className = "",
  label = brand.name,
}: {
  tone?: keyof typeof TONES;
  className?: string;
  label?: string;
}) {
  const id = useId().replace(/:/g, "");
  const [a, b] = TONES[tone];
  return (
    <svg viewBox="0 0 200 250" className={className} aria-hidden>
      <defs>
        <linearGradient id={`h${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
        <linearGradient id={`l${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dc8b" />
          <stop offset="1" stopColor="#c9962c" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="238" rx="68" ry="8" fill="#3a2414" opacity=".15" />
      {/* بدنه شیشه */}
      <path d="M44 62h112c10 0 18 8 18 18v128c0 14-10 26-24 26H50c-14 0-24-12-24-26V80c0-10 8-18 18-18Z" fill="#fff" fillOpacity=".5" stroke="#3a2414" strokeOpacity=".18" strokeWidth="2" />
      {/* عسل */}
      <path d="M32 96h136v112c0 12-8 22-20 22H52c-12 0-20-10-20-22Z" fill={`url(#h${id})`} />
      {/* لیبل */}
      <rect x="54" y="132" width="92" height="72" rx="10" fill="#fbf4e4" />
      <polygon points="100,140 114,148 114,164 100,172 86,164 86,148" fill="#3a2414" />
      <path d="M100 148c0 0-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11Z" fill="#e9a21b" />
      <text x="100" y="196" textAnchor="middle" fontSize="20" fontWeight="700" fill="#3a2414" fontFamily="Markazi Text, serif">{label}</text>
      {/* درب */}
      <rect x="40" y="34" width="120" height="34" rx="8" fill={`url(#l${id})`} />
      <path d="M48 44h104M48 52h104" stroke="#3a2414" strokeOpacity=".15" />
      {/* انعکاس */}
      <path d="M44 100v100" stroke="#fff" strokeOpacity=".55" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

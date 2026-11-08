"use client";
import Link from "next/link";
import { useCartCount } from "./CartHydrate";
import { fa } from "@/lib/brand";

export default function CartLink() {
  const n = useCartCount();
  return (
    <Link href="/cart" aria-label="سبد خرید" className="relative grid h-10 w-10 place-items-center rounded-full text-brown transition-opacity hover:opacity-60">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5 8h14l-1.2 11H6.2L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      {n > 0 && (
        <span className="absolute -top-0.5 -start-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brown px-1 text-[11px] font-bold text-cream">{fa(n)}</span>
      )}
    </Link>
  );
}

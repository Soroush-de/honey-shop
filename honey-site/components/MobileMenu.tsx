"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div ref={ref} className="md:hidden">
      <button type="button" aria-label={open ? "بستن منو" : "باز کردن منو"} aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className="grid h-11 w-11 place-items-center rounded-full text-brown active:bg-brown/10">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
        </svg>
      </button>
      {open && (
        <nav className="pointer-events-auto absolute inset-x-4 top-[calc(100%+8px)] rounded-3xl bg-cream p-2 shadow-[0_24px_40px_-16px_rgba(58,36,20,.45)]">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-2xl px-4 font-medium text-brown active:bg-honey-light/50">{l.label}</Link>
          ))}
        </nav>
      )}
    </div>
  );
}

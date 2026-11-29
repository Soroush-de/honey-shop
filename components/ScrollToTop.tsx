"use client";
import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="رفتن به بالای صفحه"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 left-6 z-40 hidden h-11 w-11 place-items-center rounded-full bg-cream shadow-lg transition-colors hover:bg-cream-2 md:grid"
    >
      <svg viewBox="0 0 20 20" className="h-4 w-4 text-brown" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M10 15V5M5 10l5-5 5 5" />
      </svg>
    </button>
  );
}

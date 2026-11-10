"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart";
import { useCartReady } from "./CartHydrate";
import { fa } from "@/lib/brand";
import { toast } from "@/components/Toast";

/**
 * روی ProductCard: اگر کالا در سبد نباشد → دکمه «افزودن»
 * اگر در سبد باشد → counter کوچک (− qty +) با انیمیشن
 */
export default function CardCounter({ slug, weight }: { slug: string; weight: number }) {
  const ready = useCartReady();
  const qty = useCart((s) => s.lines.find((l) => l.slug === slug && l.weight === weight)?.qty ?? 0);
  const { add, setQty } = useCart();

  // قبل از hydrate، دکمه ثابت نشان می‌دهیم تا CLS نداشته باشیم
  if (!ready) {
    return (
      <button type="button" disabled className="rounded-full bg-brown px-5 py-2.5 text-sm font-medium text-cream opacity-70 shadow-[0_8px_18px_-8px_rgba(58,36,20,.7)]">
        افزودن
      </button>
    );
  }

  if (qty === 0) {
    return (
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={() => { add(slug, weight, 1); toast("به سبد اضافه شد"); }}
        className="rounded-full bg-brown px-5 py-2.5 text-sm font-medium text-cream shadow-[0_8px_18px_-8px_rgba(58,36,20,.7)] transition-shadow hover:shadow-[0_10px_22px_-8px_rgba(58,36,20,.85)]"
      >
        افزودن
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-0.5 rounded-full bg-brown p-1 shadow-[0_8px_18px_-8px_rgba(58,36,20,.7)]"
    >
      <button
        type="button"
        aria-label="کمتر"
        onClick={() => setQty(slug, weight, qty - 1)}
        className="grid h-9 w-9 place-items-center rounded-full text-cream transition-colors hover:bg-white/15 active:bg-white/25"
      >
        {qty === 1 ? (
          // وقتی ۱ تاست، آیکون سطل زباله نشون بده
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 6h10l-1 10H6L5 6ZM3 6h14M8 6V4h4v2" />
          </svg>
        ) : (
          <span className="text-base leading-none">−</span>
        )}
      </button>

      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={qty}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.15 }}
          className="min-w-[1.75rem] text-center text-sm font-bold text-cream"
        >
          {fa(qty)}
        </motion.span>
      </AnimatePresence>

      <button
        type="button"
        aria-label="بیشتر"
        onClick={() => add(slug, weight, 1)}
        className="grid h-9 w-9 place-items-center rounded-full text-cream transition-colors hover:bg-white/15 active:bg-white/25"
      >
        <span className="text-base leading-none">+</span>
      </button>
    </motion.div>
  );
}

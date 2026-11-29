"use client";
import { useCart } from "@/lib/cart";
import { useCartReady } from "./CartHydrate";
import { toast } from "@/components/Toast";
import { fa } from "@/lib/brand";

const stepButton = "grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-white/15";

export default function CardCounter({ slug, weight }: { slug: string; weight: number }) {
  const ready = useCartReady();
  const qty = useCart((state) => state.lines.find((l) => l.slug === slug && l.weight === weight)?.qty ?? 0);
  const add = useCart((state) => state.add);
  const setQty = useCart((state) => state.setQty);

  if (qty === 0) {
    return (
      <button
        type="button"
        disabled={!ready}
        onClick={() => { add(slug, weight); toast("به سبد اضافه شد"); }}
        className="h-9 w-full rounded-full bg-brown px-4 text-sm font-medium text-cream transition-colors hover:bg-brown-soft disabled:opacity-60 sm:w-auto"
      >
        افزودن
      </button>
    );
  }

  return (
    <div className="flex h-9 w-full items-center justify-between rounded-full bg-brown text-cream sm:w-auto">
      <button type="button" aria-label="بیشتر" onClick={() => add(slug, weight)} className={stepButton}>+</button>
      <span className="min-w-6 text-center text-sm font-bold">{fa(qty)}</span>
      <button type="button" aria-label="کمتر" onClick={() => setQty(slug, weight, qty - 1)} className={stepButton}>−</button>
    </div>
  );
}

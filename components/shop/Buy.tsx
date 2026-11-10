"use client";
import { useState } from "react";
import AddButton from "./AddButton";
import { priceFor, weights, type Product } from "@/lib/products";
import { fa } from "@/lib/brand";
import { toast } from "@/components/Toast";

export default function Buy({ p }: { p: Product }) {
  const [weight, setWeight] = useState<number>(500);
  const [qty, setQty] = useState(1);
  const price = priceFor(p, weight);

  return (
    <div className="mt-8 space-y-7">
      {/* انتخاب وزن — دکمه‌های pill بجای Select */}
      <fieldset>
        <legend className="mb-3 text-sm text-brown-soft">وزن بسته</legend>
        <div className="flex flex-wrap gap-2">
          {weights.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWeight(w)}
              aria-pressed={weight === w}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all ${
                weight === w
                  ? "border-brown bg-brown text-cream"
                  : "border-brown/20 bg-transparent text-brown hover:border-brown/40"
              }`}
            >
              {fa(w)} گرم
            </button>
          ))}
        </div>
      </fieldset>

      {/* قیمت — بزرگ و خوانا */}
      <div>
        <span className="font-display text-4xl font-bold">{fa(price * qty)}</span>
        <span className="mr-2 text-sm text-brown-soft">تومان</span>
        {qty > 1 && (
          <span className="mr-2 text-xs text-brown-soft">({fa(price)} × {fa(qty)})</span>
        )}
      </div>

      {/* تعداد + افزودن */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 bg-cream/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-12px_rgba(122,63,12,.35)] backdrop-blur md:static md:z-auto md:justify-start md:gap-4 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
        {/* RTL: + سمت راست (ابتدا)، − سمت چپ (انتها) */}
        <div className="flex items-center gap-1 rounded-full bg-cream-2 p-1" dir="ltr">
          <button
            type="button"
            aria-label="کمتر"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-11 w-11 rounded-full text-xl transition-colors hover:bg-honey-light/60"
          >
            −
          </button>
          <span className="w-8 text-center font-bold">{fa(qty)}</span>
          <button
            type="button"
            aria-label="بیشتر"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="h-11 w-11 rounded-full text-xl transition-colors hover:bg-honey-light/60"
          >
            +
          </button>
        </div>
        <AddButton
          slug={p.slug}
          weight={weight}
          qty={qty}
          onAdded={() => { setQty(1); toast(`${p.name} به سبد اضافه شد`); }}
          label="افزودن به سبد"
          className="flex-1 rounded-full bg-honey px-8 py-3.5 font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.8)] transition-shadow hover:shadow-[0_14px_32px_-10px_rgba(201,127,10,.9)] md:flex-none"
        />
      </div>
    </div>
  );
}

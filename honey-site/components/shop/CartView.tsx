"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { useCartReady } from "./CartHydrate";
import { bySlug, priceFor } from "@/lib/products";
import HoneyJar from "../HoneyJar";
import { fa } from "@/lib/brand";

export default function CartView() {
  const ready = useCartReady();
  const { lines, setQty, remove } = useCart();
  const rows = lines.flatMap((l) => {
    const p = bySlug(l.slug);
    return p ? [{ ...l, p, sum: priceFor(p, l.weight) * l.qty }] : [];
  });
  const total = rows.reduce((n, r) => n + r.sum, 0);

  if (!ready) return <CartSkeleton />;
  if (!rows.length)
    return (
      <div className="flex flex-col items-center rounded-[32px] bg-cream px-8 py-16 text-center shadow-[0_24px_40px_-24px_rgba(122,63,12,.5)]">
        <HoneyJar tone="light" className="h-32 w-auto opacity-40" />
        <p className="mt-6 text-xl font-bold text-brown">سبد خرید خالیه!</p>
        <p className="mt-2 text-brown-soft">یک شیشه عسل طبیعی انتخاب کن.</p>
        <Link href="/products"
          className="mt-8 inline-flex min-h-12 items-center rounded-full bg-honey px-8 font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.7)] transition-shadow hover:shadow-[0_14px_32px_-10px_rgba(201,127,10,.85)]">
          دیدن محصولات
        </Link>
      </div>
    );

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_22rem]">
      <ul className="space-y-4">
        {rows.map((r) => (
          <li key={`${r.slug}:${r.weight}`} className="flex items-center gap-4 rounded-[28px] bg-cream p-4 shadow-[0_18px_32px_-22px_rgba(122,63,12,.5)] md:gap-6 md:p-5">
            <div className="grid h-24 w-20 shrink-0 place-items-center rounded-2xl bg-honey-light/40"><HoneyJar tone={r.p.tone} className="h-20 w-auto" /></div>
            <div className="min-w-0 flex-1">
              <Link href={`/products/${r.slug}`} className="inline-flex min-h-11 items-center font-bold">{r.p.name}</Link>
              <div className="text-sm text-brown-soft">{fa(r.weight)} گرم</div>
              <div className="mt-2 flex items-center gap-1 rounded-full bg-cream-2 p-0.5 w-fit">
                <button type="button" aria-label="کمتر" onClick={() => setQty(r.slug, r.weight, r.qty - 1)} className="h-11 w-11 rounded-full hover:bg-honey-light/60 active:bg-honey-light">−</button>
                <span className="w-6 text-center text-sm font-bold">{fa(r.qty)}</span>
                <button type="button" aria-label="بیشتر" onClick={() => setQty(r.slug, r.weight, r.qty + 1)} className="h-11 w-11 rounded-full hover:bg-honey-light/60 active:bg-honey-light">+</button>
              </div>
            </div>
            <div className="text-end">
              <div className="font-bold">{fa(r.sum)} <span className="text-xs font-normal">تومان</span></div>
              <button type="button" onClick={() => remove(r.slug, r.weight)} className="mt-1 min-h-11 px-2 text-xs text-brown-soft underline-offset-4 hover:underline">حذف</button>
            </div>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-[28px] bg-cream p-6 shadow-[0_24px_40px_-24px_rgba(122,63,12,.6)]">
        <div className="flex items-center justify-between">
          <span className="text-brown-soft">جمع کل</span>
          <span className="text-xl font-bold">{fa(total)} <span className="text-xs font-normal">تومان</span></span>
        </div>
        <Link href="/checkout"
          className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-honey font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.7)] transition-shadow hover:shadow-[0_14px_32px_-10px_rgba(201,127,10,.85)]">
          ادامه و تکمیل سفارش ←
        </Link>
        <p className="mt-3 text-center text-xs text-brown-soft">پرداخت در هماهنگی پس از ثبت انجام می‌شود.</p>
      </aside>
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 bg-cream/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-12px_rgba(122,63,12,.35)] backdrop-blur md:hidden">
        <div className="shrink-0"><div className="text-xs text-brown-soft">جمع کل</div><div className="font-bold">{fa(total)} <span className="text-xs font-normal">تومان</span></div></div>
        <Link href="/checkout"
          className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-honey font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.7)]">
          تکمیل سفارش ←
        </Link>
      </div>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div className="grid animate-pulse gap-8 md:grid-cols-[1fr_22rem]">
      <div className="space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="flex items-center gap-4 rounded-[28px] bg-cream p-5">
            <div className="h-24 w-20 shrink-0 rounded-2xl bg-brown/8" />
            <div className="flex-1 space-y-2">
              <div className="h-5 w-32 rounded-xl bg-brown/10" />
              <div className="h-4 w-16 rounded-xl bg-brown/8" />
              <div className="h-11 w-28 rounded-full bg-brown/8" />
            </div>
            <div className="space-y-1 text-end">
              <div className="h-5 w-20 rounded-xl bg-brown/10" />
            </div>
          </div>
        ))}
      </div>
      <div className="h-40 rounded-[28px] bg-cream" />
    </div>
  );
}

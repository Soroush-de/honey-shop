"use client";
import { useState } from "react";
import Link from "next/link";
import { TextArea } from "@heroui/react";
import { useCart } from "@/lib/cart";
import { useCartReady } from "./CartHydrate";
import { bySlug, priceFor } from "@/lib/products";
import HoneyJar from "../HoneyJar";
import { fa } from "@/lib/brand";

export default function CartView() {
  const ready = useCartReady();
  const { lines, setQty, remove } = useCart();
  const [note, setNote] = useState("");
  const rows = lines.flatMap((l) => {
    const p = bySlug(l.slug);
    return p ? [{ ...l, p, sum: priceFor(p, l.weight) * l.qty }] : [];
  });
  const total = rows.reduce((n, r) => n + r.sum, 0);

  if (!ready) return <div className="h-64" />;
  if (!rows.length)
    return (
      <div className="rounded-[32px] bg-cream p-12 text-center shadow-[0_24px_40px_-24px_rgba(122,63,12,.5)]">
        <p className="text-lg font-bold">سبد خرید شما خالی است</p>
        <p className="mt-2 text-brown-soft">یک شیشه عسل برای شروع انتخاب کنید.</p>
        <Link href="/products" className="mt-8 inline-block rounded-full bg-brown px-8 py-3.5 font-medium text-cream">دیدن محصولات</Link>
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
        <div className="hidden items-center justify-between md:flex"><span className="text-brown-soft">جمع کل</span>
          <span className="text-xl font-bold">{fa(total)} <span className="text-xs font-normal">تومان</span></span></div>
        <div className="md:mt-6">
          <TextArea aria-label="توضیحات سفارش" placeholder="توضیحات سفارش (اختیاری)" fullWidth rows={3} className="min-h-24 max-h-60 resize-none [field-sizing:content]" value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
        <button type="button" disabled className="mt-6 hidden w-full cursor-not-allowed rounded-full bg-brown/40 py-3.5 font-medium text-cream md:block">ادامه و پرداخت (به‌زودی)</button>
        <p className="mt-3 text-center text-xs text-brown-soft">پرداخت آنلاین در مرحله‌ی بعد فعال می‌شود.</p>
      </aside>
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 bg-cream/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-12px_rgba(122,63,12,.35)] backdrop-blur md:hidden">
        <div className="shrink-0"><div className="text-xs text-brown-soft">جمع کل</div><div className="font-bold">{fa(total)} <span className="text-xs font-normal">تومان</span></div></div>
        <button type="button" disabled className="min-h-12 flex-1 rounded-full bg-brown/40 font-medium text-cream">ادامه و پرداخت (به‌زودی)</button>
      </div>
    </div>
  );
}

"use client";
import Link from "next/link";
import HoneyJar from "../HoneyJar";
import CardCounter from "./CardCounter";
import { priceFor, originalPriceFor, type Product } from "@/lib/products";
import { fa } from "@/lib/brand";

export default function ProductCard({ p }: { p: Product }) {
  const hasDiscount = !!p.discount;
  const outOfStock = p.stock === 0;
  const lowStock = !outOfStock && p.stock <= 4;

  return (
    <article className="group relative flex flex-col rounded-[24px] bg-cream shadow-[0_16px_36px_-16px_rgba(122,63,12,.45)] transition-shadow hover:shadow-[0_24px_44px_-16px_rgba(122,63,12,.6)]">

      {/* badge */}
      {(p.badge || hasDiscount) && (
        <div className="absolute right-3 top-3 z-10 flex flex-col items-end gap-1">
          {p.badge && (
            <span className="rounded-full bg-brown px-2.5 py-0.5 text-[10px] font-bold text-cream">
              {p.badge}
            </span>
          )}
          {hasDiscount && (
            <span className="rounded-full bg-red-500 px-2.5 py-0.5 text-[10px] font-bold text-white">
              {fa(p.discount!)}٪ تخفیف
            </span>
          )}
        </div>
      )}

      {/* تصویر */}
      <Link
        href={`/products/${p.slug}`}
        className="relative flex h-36 cursor-pointer items-end justify-center overflow-hidden rounded-[24px_24px_0_0] bg-honey-light/20 px-4 pt-3 sm:h-40"
      >
        <div className="hex-clip absolute inset-0 m-auto h-28 w-28 bg-honey-light/40 opacity-80" />
        <HoneyJar
          tone={p.tone}
          className="relative z-10 h-full w-auto transition-transform duration-500 group-hover:-translate-y-1.5"
        />
      </Link>

      {/* متن */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Link href={`/products/${p.slug}`} className="flex-1">
          <h3 className="text-sm font-bold leading-snug sm:text-base">{p.name}</h3>
          <p className="mt-0.5 text-xs leading-5 text-brown-soft sm:text-sm">{p.note}</p>
        </Link>

        {/* موجودی */}
        {lowStock && (
          <p className="mt-2 text-[10px] font-medium text-orange-600">
            فقط {fa(p.stock)} عدد مانده
          </p>
        )}
        {outOfStock && (
          <p className="mt-2 text-[10px] font-medium text-red-500">ناموجود</p>
        )}

        {/* قیمت + دکمه */}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-brown/8 pt-3">
          <div className="leading-tight">
            {hasDiscount && (
              <div className="text-[10px] text-brown/40 line-through">
                {fa(originalPriceFor(p, 500))}
              </div>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-sm font-bold">{fa(priceFor(p, 500))}</span>
              <span className="text-[10px] text-brown-soft">ت</span>
            </div>
          </div>
          {!outOfStock && <CardCounter slug={p.slug} weight={500} />}
        </div>
      </div>
    </article>
  );
}

"use client";
import Link from "next/link";
import HoneyJar from "../HoneyJar";
import CardCounter from "./CardCounter";
import { priceFor, type Product } from "@/lib/products";
import { fa } from "@/lib/brand";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group flex flex-col rounded-[28px] bg-cream shadow-[0_20px_40px_-20px_rgba(122,63,12,.5)] transition-shadow hover:shadow-[0_28px_48px_-20px_rgba(122,63,12,.65)]">
      {/* تصویر */}
      <Link
        href={`/products/${p.slug}`}
        className="relative flex h-56 items-end justify-center overflow-hidden rounded-[28px_28px_0_0] bg-honey-light/25 px-4 pt-6"
      >
        <div className="hex-clip absolute inset-0 m-auto h-40 w-40 bg-honey-light/50 opacity-70" />
        <HoneyJar
          tone={p.tone}
          className="relative z-10 h-full w-auto transition-transform duration-500 group-hover:-translate-y-2"
        />
      </Link>

      {/* متن و خرید */}
      <div className="flex flex-1 flex-col p-6">
        <Link href={`/products/${p.slug}`} className="flex-1">
          <h3 className="text-lg font-bold">{p.name}</h3>
          <p className="mt-1 text-sm leading-6 text-brown-soft">{p.note}</p>
        </Link>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-brown/8 pt-5">
          <div className="leading-tight">
            <div className="text-xs text-brown-soft">از</div>
            <div className="font-bold">
              {fa(priceFor(p, 500))}
              <span className="mr-1 text-xs font-normal text-brown-soft">تومان</span>
            </div>
          </div>
          <CardCounter slug={p.slug} weight={500} />
        </div>
      </div>
    </article>
  );
}

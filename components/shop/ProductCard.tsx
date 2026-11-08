import Link from "next/link";
import HoneyJar from "../HoneyJar";
import AddButton from "./AddButton";
import { priceFor, type Product } from "@/lib/products";
import { fa } from "@/lib/brand";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group rounded-[32px] bg-cream p-8 shadow-[0_24px_40px_-24px_rgba(122,63,12,.6)] transition-transform duration-300 hover:-translate-y-2">
      <Link href={`/products/${p.slug}`} className="block">
        <div className="relative flex h-60 items-end justify-center">
          <div className="hex-clip absolute top-4 h-48 w-48 bg-honey-light/60 transition-transform duration-500 group-hover:rotate-12" />
          <HoneyJar tone={p.tone} className="relative h-full w-auto transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-3deg]" />
        </div>
        <h3 className="mt-6 text-xl font-bold">{p.name}</h3>
        <p className="mt-1 text-sm text-brown-soft">{p.note}</p>
      </Link>
      <div className="mt-6 flex items-center justify-between">
        <div>
          <div className="text-xs text-brown-soft">{fa(500)} گرم</div>
          <div className="font-bold">{fa(priceFor(p, 500))} <span className="text-xs font-normal">تومان</span></div>
        </div>
        <AddButton slug={p.slug} weight={500} className="rounded-full bg-brown px-5 py-2.5 text-sm font-medium text-cream shadow-[0_8px_18px_-8px_rgba(58,36,20,.7)]" />
      </div>
    </article>
  );
}

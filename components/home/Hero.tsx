import Link from "next/link";
import HoneyJar from "../HoneyJar";
import { brand, fa } from "@/lib/brand";
import { products, weights } from "@/lib/products";

export default function Hero() {
  return (
    <section className="bg-hex">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 md:grid-cols-[1fr_300px] md:py-20">
        <div>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">{brand.tagline}</h1>
          <p className="mt-4 max-w-md leading-8 text-brown-soft">
            {fa(products.length)} نوع عسل در وزن‌های {weights.map(fa).join("، ")} گرم.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/products" className="flex min-h-12 items-center rounded-full bg-honey px-8 font-medium text-brown transition-colors hover:bg-honey-deep">
              مشاهده محصولات
            </Link>
            <Link href="/journey" className="flex min-h-12 items-center rounded-full border border-brown/20 px-8 font-medium transition-colors hover:bg-cream-2">
              روند تهیه
            </Link>
          </div>
        </div>
        <HoneyJar className="mx-auto h-auto w-40 md:w-full" />
      </div>
    </section>
  );
}

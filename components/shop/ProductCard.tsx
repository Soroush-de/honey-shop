import Link from "next/link";
import HoneyJar from "../HoneyJar";
import CardCounter from "./CardCounter";
import { priceFor, originalPriceFor, type Product } from "@/lib/products";
import { fa } from "@/lib/brand";

const DEFAULT_WEIGHT = 500;

function stockLabel(stock: number) {
  if (stock === 0) return "ناموجود";
  if (stock <= 4) return `فقط ${fa(stock)} عدد مانده`;
  return "";
}

export default function ProductCard({ product }: { product: Product }) {
  const { slug, name, note, tone, badge, discount, stock } = product;
  const href = `/products/${slug}`;

  return (
    <article className="relative flex h-full flex-col rounded-3xl bg-cream shadow-[0_12px_28px_-16px_rgba(122,63,12,.45)]">
      {(badge || discount) && (
        <div className="absolute right-3 top-3 z-10 flex flex-col items-end gap-1 text-[11px] font-bold">
          {badge && <span className="rounded-full bg-brown px-2.5 py-0.5 text-cream">{badge}</span>}
          {discount && <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-white">{fa(discount)}٪ تخفیف</span>}
        </div>
      )}

      <Link href={href} className="flex h-40 items-end justify-center overflow-hidden rounded-t-3xl bg-honey-light/20 px-4 pt-3">
        <HoneyJar tone={tone} className="h-full w-auto" />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Link href={href}>
          <h3 className="font-bold leading-snug">{name}</h3>
          <p className="mt-1 min-h-10 text-sm leading-5 text-brown-soft">{note}</p>
        </Link>

        <p className="mt-2 h-4 text-xs font-medium text-orange-700">{stockLabel(stock)}</p>

        <div className="mt-auto flex flex-col gap-3 border-t border-brown/10 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="h-10">
            <div className="h-4 text-xs text-brown/50 line-through">
              {discount ? fa(originalPriceFor(product, DEFAULT_WEIGHT)) : ""}
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-bold">{fa(priceFor(product, DEFAULT_WEIGHT))}</span>
              <span className="text-xs text-brown-soft">تومان</span>
            </div>
          </div>
          {stock > 0 && <CardCounter slug={slug} weight={DEFAULT_WEIGHT} />}
        </div>
      </div>
    </article>
  );
}

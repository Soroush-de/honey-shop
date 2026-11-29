"use client";
import { useState } from "react";
import ProductGrid from "./ProductGrid";
import { products, type Tone } from "@/lib/products";
import { fa } from "@/lib/brand";

type Filter = "all" | Tone;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "همه" },
  { value: "light", label: "روشن" },
  { value: "amber", label: "کهربایی" },
  { value: "dark", label: "تیره" },
];

export default function ProductBrowser() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? products : products.filter((product) => product.tone === filter);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="رنگ عسل" className="flex flex-wrap gap-2">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className={`min-h-11 rounded-full border px-5 text-sm font-medium transition-colors ${
                filter === value ? "border-brown bg-brown text-cream" : "border-brown/20 hover:border-brown/50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-sm text-brown-soft">{fa(visible.length)} محصول</p>
      </div>
      <div className="mt-6">
        <ProductGrid products={visible} />
      </div>
    </>
  );
}

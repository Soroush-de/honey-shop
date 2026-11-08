import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/sections";
import ProductCard from "@/components/shop/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "محصولات | الهه", description: "عسل طبیعی الهه؛ چهل‌گیاه، گون و کوهستان." };

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="bg-hex relative min-h-svh pb-28 pt-40 md:pt-48">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="font-display text-5xl font-bold md:text-6xl">محصولات</h1>
          <p className="mt-3 text-brown-soft">قیمت‌ها نمونه است و بعداً جایگزین می‌شود.</p>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {products.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/sections";
import ProductCard from "@/components/shop/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "محصولات",
  description: "عسل طبیعی الهه؛ چهل‌گیاه، گون و کوهستان. خرید مستقیم از زنبوردار.",
  alternates: { canonical: "/products" },
  openGraph: { url: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="bg-hex relative min-h-svh pb-28 pt-32 md:pt-56">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 max-w-xl">
            <h1 className="font-display text-5xl font-bold leading-tight md:text-7xl">عسل‌ها</h1>
            <p className="mt-5 text-base leading-8 text-brown-soft">
              هر نوع از یک منطقه، با طعم و رنگ خودش. انتخاب کنید.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
            {products.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

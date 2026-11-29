import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";
import ProductGrid from "@/components/shop/ProductGrid";
import { products } from "@/lib/products";

const featuredProducts = products.slice(0, 6);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold md:text-4xl">محصولات</h2>
            <Link href="/products" className="text-sm text-brown-soft transition-colors hover:text-brown">همه‌ی محصولات ←</Link>
          </div>
          <ProductGrid products={featuredProducts} />
        </section>
        <section className="bg-cream-2">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 md:flex-row md:items-center">
            <p className="text-lg font-bold">می‌خواهید ببینید عسل چطور به شیشه می‌رسد؟</p>
            <Link href="/journey" className="flex min-h-12 items-center rounded-full bg-brown px-8 font-medium text-cream transition-colors hover:bg-brown-soft">
              صفحه‌ی روند تهیه
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

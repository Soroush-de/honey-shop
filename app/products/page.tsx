import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductBrowser from "@/components/shop/ProductBrowser";

export const metadata: Metadata = { title: "محصولات" };

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto min-h-svh max-w-6xl px-6 pb-24 pt-10 md:pt-14">
        <h1 className="mb-8 font-display text-3xl font-bold md:text-4xl">محصولات</h1>
        <ProductBrowser />
      </main>
      <Footer />
    </>
  );
}

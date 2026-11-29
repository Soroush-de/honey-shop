import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartView from "@/components/shop/CartView";

export const metadata: Metadata = {
  title: "سبد خرید"
};

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="min-h-svh pb-40 pt-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="mb-8 font-display text-3xl font-bold md:text-4xl">سبد خرید</h1>
          <CartView />
        </div>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/sections";
import CartView from "@/components/shop/CartView";

export const metadata: Metadata = {
  title: "سبد خرید",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="bg-hex relative min-h-svh pb-40 pt-36 md:pb-28 md:pt-64">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="mb-10 font-display text-5xl font-bold md:text-6xl">سبد خرید</h1>
          <CartView />
        </div>
      </main>
      <Footer />
    </>
  );
}

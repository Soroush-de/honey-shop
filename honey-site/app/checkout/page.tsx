import type { Metadata } from "next";
import Header from "@/components/Header";
import { Footer } from "@/components/sections";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { CheckoutBreadcrumb } from "@/components/checkout/CheckoutBreadcrumb";

export const metadata: Metadata = {
  title: "تکمیل سفارش",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main className="bg-hex relative min-h-svh pb-40 pt-36 md:pb-28 md:pt-64">
        <div className="mx-auto max-w-3xl px-6">
          <CheckoutBreadcrumb step={1} />
          <h1 className="mt-6 mb-10 font-display text-5xl font-bold md:text-6xl">اطلاعات ارسال</h1>
          <CheckoutForm />
        </div>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { CheckoutBreadcrumb } from "@/components/checkout/CheckoutBreadcrumb";

export const metadata: Metadata = { title: "تکمیل سفارش" };

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main className="min-h-svh pb-40 pt-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-5xl px-6">
          <CheckoutBreadcrumb step={1} />
          <h1 className="mb-8 mt-6 font-display text-3xl font-bold md:text-4xl">اطلاعات ارسال</h1>
          <CheckoutForm />
        </div>
      </main>
      <Footer />
    </>
  );
}

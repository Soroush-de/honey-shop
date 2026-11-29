import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = { title: "تماس" };

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="mx-auto min-h-svh max-w-xl px-6 pb-24 pt-10 md:pt-14">
        <h1 className="font-display text-3xl font-bold md:text-4xl">تماس</h1>
        <p className="mt-4 text-sm text-brown-soft">پیام‌ها فقط در همین مرورگر ذخیره می‌شوند.</p>
        <div className="mt-8">
          <ContactForm />
        </div>
      </main>
      <Footer />
    </>
  );
}

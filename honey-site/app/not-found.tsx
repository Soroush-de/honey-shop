import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/sections";

export const metadata: Metadata = {
  title: "صفحه پیدا نشد",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="bg-hex relative flex min-h-svh flex-col items-center justify-center px-6 pb-40 pt-36 md:pb-28 md:pt-64">
        <div className="text-center">
          {/* عدد ۴۰۴ با رنگ honey */}
          <p className="font-display text-[8rem] font-bold leading-none text-honey/30 select-none md:text-[12rem]">
            ۴۰۴
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-brown md:text-5xl">
            صفحه پیدا نشد
          </h1>
          <p className="mt-4 max-w-sm text-brown-soft">
            صفحه‌ای که دنبالش می‌گردید وجود ندارد یا جابه‌جا شده.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/"
              className="flex min-h-12 items-center justify-center rounded-full bg-honey px-8 font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.7)] transition-shadow hover:shadow-[0_14px_32px_-10px_rgba(201,127,10,.85)]">
              برگشت به خانه
            </Link>
            <Link href="/products"
              className="flex min-h-12 items-center justify-center rounded-full border border-brown/20 px-8 font-medium text-brown transition-colors hover:bg-cream-2">
              دیدن محصولات
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

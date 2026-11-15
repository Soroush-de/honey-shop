import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/sections";
import { CheckoutBreadcrumb } from "@/components/checkout/CheckoutBreadcrumb";

export const metadata: Metadata = {
  title: "سفارش ثبت شد",
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return (
    <>
      <Header />
      <main className="bg-hex relative flex min-h-svh flex-col items-center justify-center pb-40 pt-36 md:pb-28 md:pt-64">
        <div className="mx-auto w-full max-w-lg px-6 text-center">
          <CheckoutBreadcrumb step={3} />

          {/* آیکون تیک */}
          <div className="mx-auto mt-10 flex h-24 w-24 items-center justify-center rounded-full bg-honey shadow-[0_20px_40px_-16px_rgba(201,127,10,.7)]">
            <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M10 25l10 10 18-20" />
            </svg>
          </div>

          <h1 className="mt-8 font-display text-5xl font-bold text-brown md:text-6xl">سفارش ثبت شد!</h1>
          <p className="mt-4 text-brown-soft">
            سفارش شما با موفقیت ثبت شد.
            <br />
            به زودی برای هماهنگی ارسال با شما تماس می‌گیریم.
          </p>

          {/* کارت خلاصه */}
          <div className="mt-10 rounded-[28px] bg-cream p-6 text-right shadow-[0_24px_40px_-24px_rgba(122,63,12,.4)]">
            <h2 className="mb-4 font-bold text-brown">مراحل بعدی</h2>
            <ul className="space-y-3 text-sm text-brown-soft">
              <Step n={1} text="تیم ما سفارش شما را بررسی می‌کند." />
              <Step n={2} text="در اسرع وقت با شماره موبایل شما تماس می‌گیریم." />
              <Step n={3} text="پس از هماهنگی، سفارش ارسال می‌شود." />
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/products"
              className="flex min-h-12 items-center justify-center rounded-full bg-honey px-8 font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.7)] transition-shadow hover:shadow-[0_14px_32px_-10px_rgba(201,127,10,.85)]">
              ادامه خرید
            </Link>
            <Link href="/"
              className="flex min-h-12 items-center justify-center rounded-full border border-brown/20 px-8 font-medium text-brown transition-colors hover:bg-cream-2">
              صفحه اصلی
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Step({ n, text }: { n: number; text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-honey text-xs font-bold text-brown">
        {n}
      </span>
      <span className="pt-0.5">{text}</span>
    </li>
  );
}

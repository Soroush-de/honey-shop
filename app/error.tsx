"use client";
import { useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { Footer } from "@/components/sections";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // می‌توان اینجا به سرویس لاگ‌گذاری فرستاد
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <>
      <Header />
      <main className="bg-hex relative flex min-h-svh flex-col items-center justify-center px-6 pb-40 pt-36 md:pb-28 md:pt-64">
        <div className="text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-cream-2 shadow-[0_20px_40px_-16px_rgba(122,63,12,.3)]">
            <svg viewBox="0 0 48 48" className="h-10 w-10 text-brown-soft" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="24" cy="24" r="20" />
              <path d="M24 16v9M24 31v2" />
            </svg>
          </div>
          <h1 className="mt-8 font-display text-4xl font-bold text-brown md:text-5xl">
            مشکلی پیش آمد
          </h1>
          <p className="mt-4 max-w-sm text-brown-soft">
            یک خطای غیر منتظره رخ داده. لطفاً دوباره امتحان کنید.
          </p>
          {error.digest && (
            <p className="mt-2 text-xs text-brown-soft/60" dir="ltr">
              Error ID: {error.digest}
            </p>
          )}
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button onClick={reset}
              className="flex min-h-12 items-center justify-center rounded-full bg-honey px-8 font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.7)] transition-shadow hover:shadow-[0_14px_32px_-10px_rgba(201,127,10,.85)]">
              تلاش مجدد
            </button>
            <Link href="/"
              className="flex min-h-12 items-center justify-center rounded-full border border-brown/20 px-8 font-medium text-brown transition-colors hover:bg-cream-2">
              برگشت به خانه
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

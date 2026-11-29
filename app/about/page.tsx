import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "درباره ما" };

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="mx-auto min-h-svh max-w-3xl px-6 pb-24 pt-10 md:pt-14">
        <h1 className="font-display text-3xl font-bold md:text-4xl">درباره ما</h1>
        <p className="mt-6 leading-9 text-brown-soft">
          این یک فروشگاه نمونه‌ی عسل است که برای تمرین Next.js ساخته شده. محصولات، قیمت‌ها و موجودی‌ها داده‌ی آزمایشی هستند.
        </p>
        <p className="mt-4 leading-9 text-brown-soft">
          لیست محصولات، سبد خرید و ثبت سفارش کار می‌کنند، ولی همه‌چیز فقط در مرورگر خودت ذخیره می‌شود و پرداخت و ارسال واقعی وجود ندارد.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/products" className="flex min-h-12 items-center rounded-full bg-honey px-8 font-medium text-brown transition-colors hover:bg-honey-deep">
            مشاهده محصولات
          </Link>
          <Link href="/contact" className="flex min-h-12 items-center rounded-full border border-brown/20 px-8 font-medium transition-colors hover:bg-cream-2">
            تماس
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { loadPendingOrder, clearPendingOrder, type PendingOrder } from "@/lib/order";
import { fa } from "@/lib/brand";
import { CheckoutBreadcrumb } from "@/components/checkout/CheckoutBreadcrumb";
import Header from "@/components/Header";
import { Footer } from "@/components/sections";
import Link from "next/link";

export default function ConfirmPage() {
  const router = useRouter();
  const { clear } = useCart();
  const [order, setOrder] = useState<PendingOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    const o = loadPendingOrder();
    if (!o) { router.replace("/cart"); return; }
    setOrder(o);
    setLoading(false);
  }, [router]);

  const confirm = () => {
    if (!order || confirming) return;
    setConfirming(true);
    // ثبت نهایی
    try {
      const history = JSON.parse(localStorage.getItem("elahe-orders") ?? "[]");
      history.unshift(order);
      localStorage.setItem("elahe-orders", JSON.stringify(history));
    } catch {}
    clear();
    clearPendingOrder();
    router.push("/checkout/success");
  };

  if (loading) return <ConfirmSkeleton />;
  if (!order) return null;

  const { info, lines, total, id } = order;

  return (
    <>
      <Header />
      <main className="bg-hex relative min-h-svh pb-40 pt-36 md:pb-28 md:pt-64">
        <div className="mx-auto max-w-3xl px-6">
          <CheckoutBreadcrumb step={2} />
          <h1 className="mt-6 mb-10 font-display text-5xl font-bold md:text-6xl">تأیید سفارش</h1>

          <div className="space-y-6">
            {/* اطلاعات ارسال */}
            <section className="rounded-[28px] bg-cream p-6 shadow-[0_24px_40px_-24px_rgba(122,63,12,.4)]">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-brown">اطلاعات گیرنده</h2>
                <Link href="/checkout" className="text-sm text-honey hover:underline">ویرایش</Link>
              </div>
              <dl className="grid gap-y-2 text-sm sm:grid-cols-2">
                <Row label="نام و نام خانوادگی" value={`${info.firstName} ${info.lastName}`} />
                <Row label="شماره موبایل" value={info.phone} dir="ltr" />
                <Row label="استان" value={info.province} />
                <Row label="شهر" value={info.city} />
                <div className="sm:col-span-2">
                  <Row label="آدرس" value={info.address} />
                </div>
                <Row label="کد پستی" value={info.postalCode} dir="ltr" />
                {info.note && (
                  <div className="sm:col-span-2">
                    <Row label="توضیحات" value={info.note} />
                  </div>
                )}
              </dl>
            </section>

            {/* سبد */}
            <section className="rounded-[28px] bg-cream p-6 shadow-[0_24px_40px_-24px_rgba(122,63,12,.4)]">
              <h2 className="mb-4 font-bold text-brown">اقلام سفارش</h2>
              <ul className="divide-y divide-brown/8 text-sm">
                {lines.map((l) => (
                  <li key={`${l.slug}:${l.weight}`} className="flex items-center justify-between gap-2 py-3">
                    <span>
                      {l.name}
                      <span className="text-brown-soft"> – {fa(l.weight)} گرم × {fa(l.qty)}</span>
                    </span>
                    <span className="shrink-0 font-medium">{fa(l.sum)} تومان</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-brown/10 pt-4">
                <span className="text-brown-soft">جمع کل</span>
                <span className="text-xl font-bold">{fa(total)} <span className="text-sm font-normal">تومان</span></span>
              </div>
              <p className="mt-2 text-center text-xs text-brown-soft">هزینه ارسال پس از ثبت سفارش اعلام می‌شود.</p>
            </section>

            {/* شناسه سفارش */}
            <p className="text-center text-xs text-brown-soft">
              شناسه سفارش: <span className="font-mono font-bold" dir="ltr">{id}</span>
            </p>

            {/* دکمه‌ها */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Link href="/checkout" className="flex min-h-12 items-center justify-center rounded-full border border-brown/20 px-6 font-medium text-brown transition-colors hover:bg-cream-2">
                بازگشت
              </Link>
              <button onClick={confirm} disabled={confirming}
                className="min-h-12 flex-1 rounded-full bg-honey px-8 font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.7)] transition-all hover:shadow-[0_14px_32px_-10px_rgba(201,127,10,.85)] disabled:opacity-60 sm:flex-none">
                {confirming ? "در حال ثبت…" : "ثبت نهایی سفارش ✓"}
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Row({ label, value, dir }: { label: string; value: string; dir?: "ltr" | "rtl" }) {
  return (
    <div>
      <dt className="text-xs text-brown-soft">{label}</dt>
      <dd className="font-medium text-brown" dir={dir}>{value}</dd>
    </div>
  );
}

function ConfirmSkeleton() {
  return (
    <>
      <Header />
      <main className="bg-hex relative min-h-svh pb-40 pt-36 md:pb-28 md:pt-64">
        <div className="mx-auto max-w-3xl animate-pulse space-y-6 px-6">
          <div className="h-4 w-48 rounded-xl bg-brown/10" />
          <div className="h-10 w-64 rounded-2xl bg-brown/10" />
          <div className="h-48 rounded-[28px] bg-brown/8" />
          <div className="h-32 rounded-[28px] bg-brown/8" />
        </div>
      </main>
      <Footer />
    </>
  );
}

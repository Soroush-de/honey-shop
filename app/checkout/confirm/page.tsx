"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { loadPendingOrder, clearPendingOrder, type PendingOrder } from "@/lib/order";
import { fa } from "@/lib/brand";
import { CheckoutBreadcrumb } from "@/components/checkout/CheckoutBreadcrumb";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ConfirmPage() {
  const router = useRouter();
  const clear = useCart((state) => state.clear);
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
      <main className="min-h-svh pb-40 pt-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-2xl px-6">
          <CheckoutBreadcrumb step={2} />
          <h1 className="mb-8 mt-6 font-display text-3xl font-bold md:text-4xl">تأیید سفارش</h1>

          <div className="space-y-6">
            <section className="rounded-3xl border border-brown/10 bg-white/50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-brown">اطلاعات گیرنده</h2>
                <Link href="/checkout" className="text-sm text-brown-soft underline-offset-4 hover:text-brown hover:underline">ویرایش</Link>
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

            <section className="rounded-3xl border border-brown/10 bg-white/50 p-6">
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

            <p className="text-center text-xs text-brown-soft">
              شناسه سفارش: <span className="font-mono font-bold" dir="ltr">{id}</span>
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button onClick={confirm} disabled={confirming}
                className="min-h-12 rounded-full bg-honey px-8 font-medium text-brown transition-colors hover:bg-honey-deep disabled:opacity-60">
                {confirming ? "در حال ثبت…" : "ثبت نهایی سفارش"}
              </button>
              <Link href="/checkout" className="flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-6 font-medium text-brown-soft transition-colors hover:text-brown">
                بازگشت
              </Link>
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
      <dd className="text-right font-medium text-brown" dir={dir}>{value}</dd>
    </div>
  );
}

function ConfirmSkeleton() {
  return (
    <>
      <Header />
      <main className="min-h-svh pb-40 pt-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-2xl animate-pulse space-y-6 px-6">
          <div className="h-4 w-48 rounded-xl bg-brown/10" />
          <div className="h-10 w-64 rounded-2xl bg-brown/10" />
          <div className="h-48 rounded-3xl bg-brown/5" />
          <div className="h-32 rounded-3xl bg-brown/5" />
        </div>
      </main>
      <Footer />
    </>
  );
}

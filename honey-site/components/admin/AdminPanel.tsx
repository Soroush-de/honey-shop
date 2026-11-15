"use client";
import { useEffect, useState } from "react";
import { fa } from "@/lib/brand";
import type { PendingOrder } from "@/lib/order";

// سفارش ذخیره‌شده — همان PendingOrder به‌علاوه‌ی وضعیت
export type SavedOrder = PendingOrder & {
  status: "pending" | "confirmed" | "shipped" | "delivered";
};

const ORDERS_KEY = "elahe-orders";
const STATUS_LABELS: Record<SavedOrder["status"], string> = {
  pending: "در انتظار بررسی",
  confirmed: "تأیید شده",
  shipped: "ارسال شد",
  delivered: "تحویل داده شد",
};
const STATUS_COLORS: Record<SavedOrder["status"], string> = {
  pending: "bg-honey-light/60 text-brown",
  confirmed: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
};

function loadOrders(): SavedOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as SavedOrder[];
    // اگر status نداشت، پیش‌فرض pending
    return arr.map((o) => ({ ...o, status: o.status ?? "pending" })).reverse();
  } catch { return []; }
}

function saveOrders(orders: SavedOrder[]) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify([...orders].reverse()));
}

export default function AdminPanel() {
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [auth, setAuth] = useState(false);
  const [pass, setPass] = useState("");
  const [passErr, setPassErr] = useState(false);

  useEffect(() => {
    if (auth) setOrders(loadOrders());
  }, [auth]);

  /* ─── ورود ─── */
  if (!auth) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-cream px-6">
        <div className="w-full max-w-sm rounded-2xl bg-cream-2/60 p-8 shadow-[0_20px_40px_-20px_rgba(122,63,12,.4)]">
          <h1 className="font-display text-3xl font-bold">پنل مدیریت</h1>
          <p className="mt-1 text-sm text-brown-soft">الهه | عسل طبیعی</p>
          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (pass === "elahe1234") { setAuth(true); setPassErr(false); }
              else setPassErr(true);
            }}
          >
            <input
              type="password"
              placeholder="رمز عبور"
              value={pass}
              onChange={(e) => { setPass(e.target.value); setPassErr(false); }}
              className={`w-full rounded-xl border bg-cream px-4 py-3 text-sm outline-none transition-shadow focus:shadow-[0_0_0_2px_rgba(233,162,27,.5)] ${passErr ? "border-red-400" : "border-brown/15"}`}
            />
            {passErr && <p className="text-xs text-red-500">رمز اشتباه است</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-brown py-3 text-sm font-medium text-cream transition-opacity hover:opacity-80"
            >
              ورود
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ─── آمار ─── */
  const total = orders.reduce((s, o) => s + o.total, 0);
  const pending = orders.filter((o) => o.status === "pending").length;

  const updateStatus = (id: string, status: SavedOrder["status"]) => {
    const updated = orders.map((o) => o.id === id ? { ...o, status } : o);
    setOrders(updated);
    saveOrders(updated);
  };

  const deleteOrder = (id: string) => {
    const updated = orders.filter((o) => o.id !== id);
    setOrders(updated);
    saveOrders(updated);
    if (open === id) setOpen(null);
  };

  return (
    <div className="min-h-svh bg-cream">
      {/* هدر */}
      <header className="sticky top-0 z-20 border-b border-brown/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <span className="font-display text-xl font-bold">پنل مدیریت</span>
          <button
            onClick={() => { setAuth(false); setPass(""); }}
            className="text-sm text-brown-soft hover:text-brown"
          >
            خروج
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* آمار */}
        <div className="grid grid-cols-3 gap-4 md:gap-6">
          {[
            { label: "کل سفارش‌ها", value: fa(orders.length) },
            { label: "در انتظار بررسی", value: fa(pending), highlight: pending > 0 },
            { label: "جمع فروش", value: `${fa(total)} ت` },
          ].map((s) => (
            <div
              key={s.label}
              className={`rounded-2xl p-5 ${s.highlight ? "bg-honey-light/50 ring-1 ring-honey/40" : "bg-cream-2/60"}`}
            >
              <div className="font-display text-3xl font-bold">{s.value}</div>
              <div className="mt-1 text-xs text-brown-soft">{s.label}</div>
            </div>
          ))}
        </div>

        {/* لیست */}
        <div className="mt-10">
          <h2 className="mb-5 font-bold">سفارش‌ها</h2>
          {orders.length === 0 ? (
            <p className="text-sm text-brown-soft">سفارشی ثبت نشده است.</p>
          ) : (
            <div className="space-y-3">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="rounded-2xl border border-brown/8 bg-cream-2/40 overflow-hidden"
                >
                  {/* ردیف اصلی */}
                  <button
                    type="button"
                    onClick={() => setOpen(open === o.id ? null : o.id)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-right transition-colors hover:bg-brown/5"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm">{o.info.firstName} {o.info.lastName}</span>
                        <span className="text-xs text-brown-soft font-mono">{o.id}</span>
                      </div>
                      <div className="mt-0.5 text-xs text-brown-soft">
                        {new Date(o.createdAt).toLocaleDateString("fa-IR")} · {fa(o.total)} تومان
                      </div>
                    </div>
                    <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${STATUS_COLORS[o.status]}`}>
                      {STATUS_LABELS[o.status]}
                    </span>
                    <span className={`shrink-0 text-brown-soft transition-transform ${open === o.id ? "rotate-180" : ""}`}>▾</span>
                  </button>

                  {/* جزئیات */}
                  {open === o.id && (
                    <div className="border-t border-brown/8 px-5 py-5 space-y-5">
                      {/* محصولات */}
                      <div>
                        <div className="mb-2 text-xs font-medium text-brown-soft">محصولات</div>
                        <div className="space-y-2">
                          {o.lines.map((l, i) => (
                            <div key={i} className="flex justify-between text-sm">
                              <span>{l.name} — {fa(l.weight)} گرم × {fa(l.qty)}</span>
                              <span className="text-brown-soft">{fa(l.sum)} ت</span>
                            </div>
                          ))}
                          <div className="flex justify-between border-t border-brown/8 pt-2 text-sm font-bold">
                            <span>جمع کل</span>
                            <span>{fa(o.total)} تومان</span>
                          </div>
                        </div>
                      </div>

                      {/* آدرس */}
                      <div>
                        <div className="mb-2 text-xs font-medium text-brown-soft">آدرس ارسال</div>
                        <p className="text-sm leading-7">
                          {o.info.province}، {o.info.city}، {o.info.address}
                          <br />
                          <span className="text-brown-soft">کد پستی: {o.info.postalCode}</span>
                          <br />
                          <span className="text-brown-soft">تلفن: {o.info.phone}</span>
                        </p>
                        {o.info.note && (
                          <p className="mt-2 rounded-xl bg-cream px-4 py-3 text-sm text-brown-soft">
                            یادداشت: {o.info.note}
                          </p>
                        )}
                      </div>

                      {/* تغییر وضعیت */}
                      <div>
                        <div className="mb-2 text-xs font-medium text-brown-soft">تغییر وضعیت</div>
                        <div className="flex flex-wrap gap-2">
                          {(Object.keys(STATUS_LABELS) as SavedOrder["status"][]).map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => updateStatus(o.id, s)}
                              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                                o.status === s
                                  ? "border-brown bg-brown text-cream"
                                  : "border-brown/20 text-brown hover:border-brown/40"
                              }`}
                            >
                              {STATUS_LABELS[s]}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* حذف */}
                      <button
                        type="button"
                        onClick={() => { if (confirm("سفارش حذف شود؟")) deleteOrder(o.id); }}
                        className="text-xs text-red-400 hover:text-red-600 transition-colors"
                      >
                        حذف این سفارش
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

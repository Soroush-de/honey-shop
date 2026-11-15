"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { useCartReady } from "@/components/shop/CartHydrate";
import { bySlug, priceFor } from "@/lib/products";
import { savePendingOrder, makeOrderId, validators, type OrderInfo } from "@/lib/order";
import { fa } from "@/lib/brand";
import Link from "next/link";

type Field = keyof OrderInfo;
type Errors = Partial<Record<Field, string>>;

const EMPTY: OrderInfo = {
  firstName: "", lastName: "", phone: "",
  province: "", city: "", address: "",
  postalCode: "", note: "",
};

function validate(info: OrderInfo): Errors {
  const e: Errors = {};
  if (!validators.required(info.firstName)) e.firstName = "نام الزامی است";
  if (!validators.required(info.lastName)) e.lastName = "نام خانوادگی الزامی است";
  if (!validators.phone(info.phone)) e.phone = "شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹)";
  if (!validators.required(info.province)) e.province = "استان الزامی است";
  if (!validators.required(info.city)) e.city = "شهر الزامی است";
  if (!validators.required(info.address)) e.address = "آدرس الزامی است";
  if (!validators.postalCode(info.postalCode)) e.postalCode = "کد پستی باید ۱۰ رقم باشد";
  return e;
}

function Field({ label, name, value, error, onChange, placeholder, type = "text", hint }: {
  label: string; name: Field; value: string; error?: string;
  onChange: (v: string) => void; placeholder?: string; type?: string; hint?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium text-brown">
        {label} {name !== "note" && <span className="text-honey" aria-hidden>*</span>}
      </label>
      <input
        id={name} type={type} name={name}
        value={value} onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        dir={name === "phone" || name === "postalCode" ? "ltr" : "rtl"}
        className={`min-h-12 rounded-2xl border bg-cream px-4 py-3 text-sm outline-none transition-colors placeholder:text-brown-soft/50
          focus:border-honey focus:ring-2 focus:ring-honey/20
          ${error ? "border-red-400 bg-red-50/40" : "border-brown/15 hover:border-brown/30"}`}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
      {hint && !error && <p className="text-xs text-brown-soft">{hint}</p>}
    </div>
  );
}

export default function CheckoutForm() {
  const router = useRouter();
  const ready = useCartReady();
  const { lines, clear } = useCart();
  const [info, setInfo] = useState<OrderInfo>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const rows = lines.flatMap((l) => {
    const p = bySlug(l.slug);
    return p ? [{ ...l, p, sum: priceFor(p, l.weight) * l.qty }] : [];
  });
  const total = rows.reduce((n, r) => n + r.sum, 0);

  // اگه سبد خالی بود برگرده — فقط بعد از hydrate کامل
  useEffect(() => {
    if (!ready) return;
    // کمی صبر کن شاید هنوز داره می‌نویسه
    const t = setTimeout(() => {
      if (rows.length === 0) router.replace("/cart");
    }, 300);
    return () => clearTimeout(t);
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (field: Field) => (v: string) => {
    setInfo((p) => ({ ...p, [field]: v }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = () => {
    const errs = validate(info);
    setSubmitted(true);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    savePendingOrder({
      id: makeOrderId(),
      lines: rows.map((r) => ({ slug: r.slug, name: r.p.name, weight: r.weight, qty: r.qty, sum: r.sum })),
      info,
      total,
      createdAt: new Date().toISOString(),
    });
    router.push("/checkout/confirm");
  };

  if (!ready) return <CheckoutFormSkeleton />;
  if (rows.length === 0) return null;

  return (
    <div className="grid gap-10 md:grid-cols-[1fr_20rem]">
      {/* فرم — روی موبایل بعد از خلاصه (order-2 → order-1 روی md) */}
      <div className="order-2 space-y-8 md:order-1">
        <section aria-label="مشخصات گیرنده">
          <h2 className="mb-4 text-lg font-bold text-brown">مشخصات گیرنده</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="نام" name="firstName" value={info.firstName} error={errors.firstName} onChange={set("firstName")} placeholder="الهه" />
            <Field label="نام خانوادگی" name="lastName" value={info.lastName} error={errors.lastName} onChange={set("lastName")} placeholder="محمدی" />
          </div>
          <div className="mt-4">
            <Field label="شماره موبایل" name="phone" value={info.phone} error={errors.phone} onChange={set("phone")} placeholder="09121234567" hint="برای هماهنگی ارسال با شما تماس می‌گیریم" />
          </div>
        </section>

        <section aria-label="آدرس تحویل">
          <h2 className="mb-4 text-lg font-bold text-brown">آدرس تحویل</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="استان" name="province" value={info.province} error={errors.province} onChange={set("province")} placeholder="تهران" />
            <Field label="شهر" name="city" value={info.city} error={errors.city} onChange={set("city")} placeholder="تهران" />
          </div>
          <div className="mt-4 space-y-4">
            <Field label="آدرس کامل" name="address" value={info.address} error={errors.address} onChange={set("address")} placeholder="خیابان، کوچه، پلاک، واحد" />
            <Field label="کد پستی" name="postalCode" value={info.postalCode} error={errors.postalCode} onChange={set("postalCode")} placeholder="1234567890" hint="۱۰ رقم بدون خط فاصله" />
          </div>
        </section>

        <section aria-label="توضیحات">
          <h2 className="mb-4 text-lg font-bold text-brown">توضیحات (اختیاری)</h2>
          <textarea
            name="note" value={info.note} onChange={(e) => set("note")(e.target.value)}
            placeholder="هر توضیح خاصی برای سفارش..."
            rows={3}
            className="w-full resize-none rounded-2xl border border-brown/15 bg-cream px-4 py-3 text-sm outline-none transition-colors placeholder:text-brown-soft/50 hover:border-brown/30 focus:border-honey focus:ring-2 focus:ring-honey/20"
          />
        </section>

        {submitted && Object.keys(errors).length > 0 && (
          <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            لطفاً خطاهای بالا را برطرف کنید.
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Link href="/cart" className="flex min-h-12 items-center justify-center rounded-full border border-brown/20 px-6 font-medium text-brown transition-colors hover:bg-cream-2">
            بازگشت به سبد
          </Link>
          <button type="button" onClick={submit}
            className="min-h-12 flex-1 rounded-full bg-honey px-8 font-medium text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.7)] transition-shadow hover:shadow-[0_14px_32px_-10px_rgba(201,127,10,.85)] sm:flex-none">
            ادامه و تأیید سفارش ←
          </button>
        </div>
      </div>

      {/* خلاصه سبد — روی موبایل اول نشون بده */}
      <aside className="order-1 h-fit rounded-[28px] bg-cream p-6 shadow-[0_24px_40px_-24px_rgba(122,63,12,.5)] md:order-2 md:sticky md:top-28">
        <h2 className="mb-4 font-bold text-brown">خلاصه سفارش</h2>
        <ul className="divide-y divide-brown/8 text-sm">
          {rows.map((r) => (
            <li key={`${r.slug}:${r.weight}`} className="flex justify-between gap-2 py-3">
              <span className="text-brown-soft">
                {r.p.name} <span className="text-brown-soft/60">× {fa(r.qty)}</span>
                <br /><span className="text-xs">{fa(r.weight)} گرم</span>
              </span>
              <span className="shrink-0 font-medium">{fa(r.sum)} تومان</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-brown/10 pt-4">
          <span className="text-brown-soft">جمع کل</span>
          <span className="text-lg font-bold">{fa(total)} <span className="text-xs font-normal">تومان</span></span>
        </div>
        <p className="mt-3 text-center text-xs text-brown-soft">هزینه ارسال پس از تأیید سفارش اعلام می‌شود.</p>
      </aside>
    </div>
  );
}

function CheckoutFormSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="space-y-4">
        <div className="h-5 w-32 rounded-xl bg-brown/10" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-12 rounded-2xl bg-brown/8" />
          <div className="h-12 rounded-2xl bg-brown/8" />
        </div>
        <div className="h-12 rounded-2xl bg-brown/8" />
      </div>
      <div className="space-y-4">
        <div className="h-5 w-28 rounded-xl bg-brown/10" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-12 rounded-2xl bg-brown/8" />
          <div className="h-12 rounded-2xl bg-brown/8" />
        </div>
        <div className="h-12 rounded-2xl bg-brown/8" />
        <div className="h-12 rounded-2xl bg-brown/8" />
      </div>
    </div>
  );
}

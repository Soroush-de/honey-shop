"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { useCartReady } from "@/components/shop/CartHydrate";
import { bySlug, priceFor } from "@/lib/products";
import { savePendingOrder, makeOrderId, validators, type OrderInfo } from "@/lib/order";
import { fa } from "@/lib/brand";

type Field = keyof OrderInfo;
type Errors = Partial<Record<Field, string>>;

const emptyInfo: OrderInfo = {
  firstName: "", lastName: "", phone: "",
  province: "", city: "", address: "",
  postalCode: "", note: "",
};

const controlClass =
  "w-full rounded-xl border bg-white px-4 text-sm outline-none transition-colors placeholder:text-brown-soft/50 focus:border-honey focus:ring-2 focus:ring-honey/20";
const cardClass = "rounded-3xl border border-brown/10 bg-white/50 p-5 md:p-7";

function validate(info: OrderInfo): Errors {
  const errors: Errors = {};
  if (!validators.required(info.firstName)) errors.firstName = "نام را وارد کنید";
  if (!validators.required(info.lastName)) errors.lastName = "نام خانوادگی را وارد کنید";
  if (!validators.phone(info.phone)) errors.phone = "شماره موبایل معتبر نیست";
  if (!validators.required(info.province)) errors.province = "استان را وارد کنید";
  if (!validators.required(info.city)) errors.city = "شهر را وارد کنید";
  if (!validators.required(info.address)) errors.address = "آدرس را وارد کنید";
  if (!validators.postalCode(info.postalCode)) errors.postalCode = "کد پستی باید ۱۰ رقم باشد";
  return errors;
}

type FieldProps = {
  label: string;
  name: Field;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  multiline?: boolean;
};

function TextField({ label, name, value, error, onChange, placeholder, hint, required = true, className = "", multiline }: FieldProps) {
  const border = error ? "border-red-400" : "border-brown/15 hover:border-brown/30";
  const isLtr = name === "phone" || name === "postalCode";

  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      {multiline ? (
        <textarea
          id={name} name={name} rows={3} value={value} placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={`${controlClass} ${border} resize-none py-3`}
        />
      ) : (
        <input
          id={name} name={name} value={value} placeholder={placeholder}
          dir={isLtr ? "ltr" : undefined}
          inputMode={isLtr ? "numeric" : undefined}
          aria-invalid={Boolean(error)}
          onChange={(event) => onChange(event.target.value)}
          className={`${controlClass} ${border} min-h-12 ${isLtr ? "text-right" : ""}`}
        />
      )}
      {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : hint && <p className="mt-1 text-xs text-brown-soft">{hint}</p>}
    </div>
  );
}

export default function CheckoutForm() {
  const router = useRouter();
  const ready = useCartReady();
  const lines = useCart((state) => state.lines);
  const [info, setInfo] = useState<OrderInfo>(emptyInfo);
  const [errors, setErrors] = useState<Errors>({});

  const rows = lines.flatMap((line) => {
    const product = bySlug(line.slug);
    return product ? [{ ...line, product, sum: priceFor(product, line.weight) * line.qty }] : [];
  });
  const total = rows.reduce((sum, row) => sum + row.sum, 0);
  const isEmpty = rows.length === 0;

  useEffect(() => {
    if (ready && isEmpty) router.replace("/cart");
  }, [ready, isEmpty, router]);

  const fieldProps = (name: Field) => ({
    name,
    value: info[name],
    error: errors[name],
    onChange: (value: string) => {
      setInfo((current) => ({ ...current, [name]: value }));
      setErrors((current) => ({ ...current, [name]: undefined }));
    },
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = validate(info);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    savePendingOrder({
      id: makeOrderId(),
      lines: rows.map((row) => ({ slug: row.slug, name: row.product.name, weight: row.weight, qty: row.qty, sum: row.sum })),
      info,
      total,
      createdAt: new Date().toISOString(),
    });
    router.push("/checkout/confirm");
  };

  if (!ready || isEmpty) return <div className="h-96 animate-pulse rounded-3xl bg-brown/5" />;

  const summary = (
    <>
      <ul className="divide-y divide-brown/10 text-sm">
        {rows.map((row) => (
          <li key={`${row.slug}:${row.weight}`} className="flex justify-between gap-3 py-3">
            <span>
              {row.product.name} <span className="text-brown-soft">× {fa(row.qty)}</span>
              <span className="block text-xs text-brown-soft">{fa(row.weight)} گرم</span>
            </span>
            <span className="shrink-0">{fa(row.sum)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex items-baseline justify-between border-t border-brown/10 pt-4">
        <span className="text-brown-soft">جمع کل</span>
        <span className="text-lg font-bold">{fa(total)} <span className="text-xs font-normal">تومان</span></span>
      </div>
    </>
  );

  return (
    <div className="grid items-start gap-8 md:grid-cols-[1fr_340px]">
      <details className={`${cardClass} md:hidden`}>
        <summary className="flex cursor-pointer items-center justify-between font-bold">
          <span>خلاصه سفارش</span>
          <span>{fa(total)} تومان</span>
        </summary>
        <div className="mt-3">{summary}</div>
      </details>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <section className={cardClass}>
          <h2 className="mb-5 text-lg font-bold">مشخصات گیرنده</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="نام" placeholder="الهه" {...fieldProps("firstName")} />
            <TextField label="نام خانوادگی" placeholder="محمدی" {...fieldProps("lastName")} />
            <TextField label="شماره موبایل" placeholder="09121234567" className="sm:col-span-2" {...fieldProps("phone")} />
          </div>
        </section>

        <section className={cardClass}>
          <h2 className="mb-5 text-lg font-bold">آدرس تحویل</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <TextField label="استان" placeholder="تهران" {...fieldProps("province")} />
            <TextField label="شهر" placeholder="تهران" {...fieldProps("city")} />
            <TextField label="کد پستی" placeholder="1234567890" hint="۱۰ رقم" {...fieldProps("postalCode")} />
            <TextField label="آدرس کامل" placeholder="خیابان، کوچه، پلاک، واحد" className="sm:col-span-3" {...fieldProps("address")} />
            <TextField label="توضیحات" placeholder="اختیاری" required={false} className="sm:col-span-3" multiline {...fieldProps("note")} />
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button type="submit" className="min-h-12 rounded-full bg-honey px-8 font-medium text-brown transition-colors hover:bg-honey-deep">
            ادامه و تأیید سفارش
          </button>
          <Link href="/cart" className="flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-6 font-medium text-brown-soft transition-colors hover:text-brown">
            بازگشت به سبد
          </Link>
        </div>
      </form>

      <aside className={`${cardClass} hidden md:sticky md:top-24 md:block`}>
        <h2 className="mb-2 text-lg font-bold">خلاصه سفارش</h2>
        {summary}
        <p className="mt-4 text-xs text-brown-soft">هزینه ارسال پس از تأیید سفارش اعلام می‌شود.</p>
      </aside>
    </div>
  );
}

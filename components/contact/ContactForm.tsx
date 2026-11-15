"use client";
import { useState } from "react";

type Field = { name: string; label: string; type: string; placeholder: string; rows?: number };

const fields: Field[] = [
  { name: "name", label: "نام", type: "text", placeholder: "الهه محمدی" },
  { name: "phone", label: "تلفن", type: "tel", placeholder: "۰۹۱۲ …" },
  { name: "subject", label: "موضوع", type: "text", placeholder: "سوال درباره سفارش / محصول / …" },
  { name: "message", label: "پیام", type: "textarea", placeholder: "هر چیزی که می‌خوای بدونم…", rows: 5 },
];

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // شبیه‌سازی ارسال — در نسخه واقعی یک API call اینجا می‌آید
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSent(true);
    // ذخیره در localStorage برای مدیر
    try {
      const msgs = JSON.parse(localStorage.getItem("elahe-messages") ?? "[]");
      msgs.push({ ...values, id: Date.now().toString(), createdAt: new Date().toISOString() });
      localStorage.setItem("elahe-messages", JSON.stringify(msgs));
    } catch {}
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <div className="text-5xl">🍯</div>
        <h3 className="font-display text-2xl font-bold">پیامتون رسید!</h3>
        <p className="text-sm text-brown-soft">معمولاً ظرف چند ساعت جواب می‌دم.</p>
        <button
          onClick={() => { setSent(false); setValues({ name: "", phone: "", subject: "", message: "" }); }}
          className="mt-2 text-sm text-honey-deep hover:underline"
        >
          ارسال پیام جدید
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="mb-1.5 block text-sm font-medium">
            {f.label}
          </label>
          {f.type === "textarea" ? (
            <textarea
              id={f.name}
              name={f.name}
              rows={f.rows ?? 4}
              placeholder={f.placeholder}
              required
              value={values[f.name as keyof typeof values]}
              onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
              className="w-full resize-none rounded-xl border border-brown/15 bg-cream px-4 py-3 text-sm leading-7 outline-none transition-shadow focus:shadow-[0_0_0_2px_rgba(233,162,27,.4)] focus:border-honey/50"
            />
          ) : (
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              placeholder={f.placeholder}
              required={f.name !== "phone"}
              dir={f.type === "tel" ? "ltr" : undefined}
              value={values[f.name as keyof typeof values]}
              onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
              className="w-full rounded-xl border border-brown/15 bg-cream px-4 py-3 text-sm outline-none transition-shadow focus:shadow-[0_0_0_2px_rgba(233,162,27,.4)] focus:border-honey/50"
            />
          )}
        </div>
      ))}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-brown py-3.5 font-medium text-cream shadow-[0_12px_28px_-10px_rgba(58,36,20,.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-10px_rgba(58,36,20,.8)] disabled:opacity-60 disabled:translate-y-0"
      >
        {loading ? "در حال ارسال…" : "ارسال پیام"}
      </button>
    </form>
  );
}

"use client";
import { useState } from "react";

const MESSAGES_KEY = "elahe-messages";
const inputClass =
  "w-full min-h-12 rounded-xl border border-brown/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-honey focus:ring-2 focus:ring-honey/20";

function saveMessage(message: Record<string, string>) {
  const saved = JSON.parse(localStorage.getItem(MESSAGES_KEY) ?? "[]");
  saved.push({ ...message, createdAt: new Date().toISOString() });
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(saved));
}

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    saveMessage(Object.fromEntries(new FormData(form)) as Record<string, string>);
    form.reset();
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} onChange={() => setSent(false)} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium">نام</label>
        <input id="name" name="name" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">تلفن (اختیاری)</label>
        <input id="phone" name="phone" type="tel" dir="ltr" className={inputClass} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">پیام</label>
        <textarea id="message" name="message" rows={5} required className={`${inputClass} resize-none`} />
      </div>
      <button type="submit" className="min-h-12 w-full rounded-full bg-brown font-medium text-cream transition-colors hover:bg-brown-soft">
        ارسال
      </button>
      {sent && <p role="status" className="text-center text-sm text-brown-soft">پیام ذخیره شد.</p>}
    </form>
  );
}

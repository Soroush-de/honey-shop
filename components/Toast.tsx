"use client";
import { useEffect, useState } from "react";

type ToastItem = { id: string; message: string };

const listeners = new Set<(item: ToastItem) => void>();

export function toast(message: string) {
  const item = { id: crypto.randomUUID(), message };
  listeners.forEach((listener) => listener(item));
}

export default function ToastContainer() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    const show = (item: ToastItem) => {
      setItems((current) => [...current, item]);
      setTimeout(() => setItems((current) => current.filter((t) => t.id !== item.id)), 2500);
    };
    listeners.add(show);
    return () => { listeners.delete(show); };
  }, []);

  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2 md:bottom-8">
      {items.map((item) => (
        <div key={item.id} className="toast-in rounded-full bg-brown px-5 py-3 text-sm font-medium text-cream shadow-lg">
          {item.message}
        </div>
      ))}
    </div>
  );
}

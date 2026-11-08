"use client";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";

// سبد در localStorage ذخیره می‌شود؛ بعد از mount بارگذاری می‌کنیم تا SSR و کلاینت یکی بمانند.
export function useCartReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    Promise.resolve(useCart.persist.rehydrate()).then(() => setReady(true));
  }, []);
  return ready;
}

export function useCartCount() {
  const ready = useCartReady();
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  return ready ? count : 0;
}

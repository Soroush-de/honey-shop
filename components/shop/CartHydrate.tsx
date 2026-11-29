"use client";
import { useEffect, useSyncExternalStore } from "react";
import { useCart } from "@/lib/cart";

// سبد در localStorage ذخیره می‌شود و با skipHydration بعد از mount بارگذاری می‌شود.
export function CartHydrate() {
  useEffect(() => {
    useCart.persist.rehydrate();
  }, []);
  return null;
}

export function useCartReady() {
  return useSyncExternalStore(
    (notify) => useCart.persist.onFinishHydration(notify),
    () => useCart.persist.hasHydrated(),
    () => false,
  );
}

export function useCartCount() {
  const ready = useCartReady();
  const count = useCart((state) => state.lines.reduce((sum, line) => sum + line.qty, 0));
  return ready ? count : 0;
}

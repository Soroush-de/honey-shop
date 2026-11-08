"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = { slug: string; weight: number; qty: number };
const key = (l: { slug: string; weight: number }) => `${l.slug}:${l.weight}`;

type CartState = {
  lines: CartLine[];
  add: (slug: string, weight: number, qty?: number) => void;
  setQty: (slug: string, weight: number, qty: number) => void;
  remove: (slug: string, weight: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (slug, weight, qty = 1) =>
        set((s) => {
          const has = s.lines.some((l) => key(l) === `${slug}:${weight}`);
          return {
            lines: has
              ? s.lines.map((l) => (key(l) === `${slug}:${weight}` ? { ...l, qty: Math.min(l.qty + qty, 20) } : l))
              : [...s.lines, { slug, weight, qty }],
          };
        }),
      setQty: (slug, weight, qty) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (key(l) === `${slug}:${weight}` ? { ...l, qty: Math.min(qty, 20) } : l))
            .filter((l) => l.qty > 0),
        })),
      remove: (slug, weight) => set((s) => ({ lines: s.lines.filter((l) => key(l) !== `${slug}:${weight}`) })),
      clear: () => set({ lines: [] }),
    }),
    { name: "elahe-cart", skipHydration: true }
  )
);

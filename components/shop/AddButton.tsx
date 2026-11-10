"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/lib/cart";

export default function AddButton({ slug, weight, qty = 1, className = "", label = "افزودن", onAdded }: {
  slug: string; weight: number; qty?: number; className?: string; label?: string; onAdded?: () => void;
}) {
  const add = useCart((s) => s.add);
  const [done, setDone] = useState(false);
  return (
    <motion.button type="button" whileTap={{ scale: 0.92 }} className={`min-h-11 ${className}`}
      onClick={() => {
        add(slug, weight, qty);
        setDone(true);
        onAdded?.();
        setTimeout(() => setDone(false), 1400);
      }}>
      {done ? "اضافه شد ✓" : label}
    </motion.button>
  );
}

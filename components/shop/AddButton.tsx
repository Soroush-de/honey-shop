"use client";
import { useState } from "react";
import { useCart } from "@/lib/cart";

type Props = {
  slug: string;
  weight: number;
  qty: number;
  label: string;
  className?: string;
  onAdded?: () => void;
};

export default function AddButton({ slug, weight, qty, label, className = "", onAdded }: Props) {
  const add = useCart((state) => state.add);
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    add(slug, weight, qty);
    onAdded?.();
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <button type="button" onClick={handleClick} className={`min-h-11 ${className}`}>
      {added ? "اضافه شد ✓" : label}
    </button>
  );
}

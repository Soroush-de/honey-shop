"use client";
import { useState } from "react";
import { Select, ListBox, Label } from "@heroui/react";
import AddButton from "./AddButton";
import { priceFor, weights, type Product } from "@/lib/products";
import { fa } from "@/lib/brand";

export default function Buy({ p }: { p: Product }) {
  const [weight, setWeight] = useState<number>(500);
  const [qty, setQty] = useState(1);
  return (
    <div className="mt-8 space-y-6">
      <div className="text-3xl font-bold">
        {fa(priceFor(p, weight) * qty)} <span className="text-base font-normal text-brown-soft">تومان</span>
      </div>
      <Select className="w-full max-w-xs" selectedKey={String(weight)} onSelectionChange={(k) => k && setWeight(Number(k))}>
        <Label>وزن</Label>
        <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
        <Select.Popover>
          <ListBox>
            {weights.map((w) => (
              <ListBox.Item key={w} id={String(w)} textValue={`${w} گرم`}>
                {fa(w)} گرم
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 bg-cream/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-12px_rgba(122,63,12,.35)] backdrop-blur md:static md:z-auto md:justify-start md:gap-4 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
        <div className="flex items-center gap-1 rounded-full bg-cream-2 p-1">
          <button type="button" aria-label="کمتر" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-11 w-11 rounded-full text-xl transition-colors hover:bg-honey-light/60 active:bg-honey-light">−</button>
          <span className="w-8 text-center font-bold">{fa(qty)}</span>
          <button type="button" aria-label="بیشتر" onClick={() => setQty((q) => Math.min(20, q + 1))} className="h-11 w-11 rounded-full text-xl transition-colors hover:bg-honey-light/60 active:bg-honey-light">+</button>
        </div>
        <AddButton slug={p.slug} weight={weight} qty={qty} label="افزودن به سبد"
          className="flex-1 rounded-full bg-honey px-8 py-3.5 font-medium md:flex-none text-brown shadow-[0_12px_28px_-10px_rgba(201,127,10,.8),inset_0_1px_0_rgba(255,255,255,.5)]" />
      </div>
    </div>
  );
}

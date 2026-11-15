"use client";

export type OrderLine = { slug: string; name: string; weight: number; qty: number; sum: number };

export type OrderInfo = {
  firstName: string;
  lastName: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  note: string;
};

export type PendingOrder = {
  id: string;
  lines: OrderLine[];
  info: OrderInfo;
  total: number;
  createdAt: string;
};

const KEY = "elahe-pending-order";

export function savePendingOrder(order: PendingOrder) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(order));
}

export function loadPendingOrder(): PendingOrder | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as PendingOrder) : null;
  } catch {
    return null;
  }
}

export function clearPendingOrder() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}

export function makeOrderId() {
  return `EL-${Date.now().toString(36).toUpperCase()}`;
}

// اعتبارسنجی فارسی
export const validators = {
  phone: (v: string) => /^09\d{9}$/.test(v.replace(/\s/g, "")),
  postalCode: (v: string) => /^\d{10}$/.test(v.replace(/\s/g, "")),
  required: (v: string) => v.trim().length > 0,
};

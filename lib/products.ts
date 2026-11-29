export type Tone = "amber" | "light" | "dark";

export type Product = {
  slug: string;
  name: string;
  note: string;
  desc: string;
  tone: Tone;
  basePrice: number; // تومان، برای ۵۰۰ گرم
  discount?: number; // درصد
  stock: number;
  badge?: string;
};

export const weights = [250, 500, 1000] as const;

export function originalPriceFor(product: Product, weight: number) {
  return Math.round((product.basePrice * weight) / 500 / 1000) * 1000;
}

export function priceFor(product: Product, weight: number) {
  const original = originalPriceFor(product, weight);
  if (!product.discount) return original;
  return Math.round((original * (100 - product.discount)) / 100 / 1000) * 1000;
}

export const products: Product[] = [
  {
    slug: "chehel-giyah",
    name: "عسل چهل‌گیاه",
    note: "شیرین و معطر، برای هر روز",
    desc: "عسل چندگل با طعمی متعادل؛ مناسب صبحانه و چای.",
    tone: "amber",
    basePrice: 520000,
    stock: 18,
    badge: "پرفروش",
  },
  {
    slug: "gavan",
    name: "عسل گون",
    note: "کرم‌رنگ و غلیظ، با طعم ملایم",
    desc: "روشن و غلیظ با شیرینی نرم و عطر کم.",
    tone: "light",
    basePrice: 780000,
    discount: 10,
    stock: 7,
  },
  {
    slug: "koohestan",
    name: "عسل کوهستان",
    note: "تیره و پررنگ، با عطر جنگلی",
    desc: "تیره با عطر جنگلی و کمی تلخی؛ برای کسانی که عسل پررنگ‌تر دوست دارند.",
    tone: "dark",
    basePrice: 650000,
    stock: 12,
  },
  {
    slug: "avishan",
    name: "عسل آویشن",
    note: "معطر و کمی تند",
    desc: "عطر آویشن کوهی دارد و با چای و نان تازه خوب می‌شود.",
    tone: "amber",
    basePrice: 690000,
    stock: 9,
    badge: "جدید",
  },
  {
    slug: "barzak",
    name: "عسل بارزک",
    note: "از ارتفاعات بارزک کاشان",
    desc: "طعمی زمینی و پررنگ، با موجودی محدود.",
    tone: "dark",
    basePrice: 870000,
    discount: 15,
    stock: 4,
    badge: "محدود",
  },
  {
    slug: "gole-sorkh",
    name: "عسل گل‌سرخ",
    note: "معطر و صورتی‌رنگ",
    desc: "رنگ کهربایی روشن با بوی نرم گل محمدی؛ انتخاب خوبی برای هدیه.",
    tone: "light",
    basePrice: 920000,
    stock: 6,
    badge: "کادویی",
  },
  {
    slug: "chalus",
    name: "عسل جنگل چالوس",
    note: "سبک و شفاف",
    desc: "رنگ روشن و طعم ملایم با کمی ترشی.",
    tone: "light",
    basePrice: 600000,
    stock: 11,
  },
  {
    slug: "shir-angubin",
    name: "شیرعسل",
    note: "عسل و ارده",
    desc: "ترکیب عسل چهل‌گیاه با ارده‌ی کنجد؛ مناسب صبحانه.",
    tone: "amber",
    basePrice: 480000,
    stock: 20,
  },
  {
    slug: "nargesi",
    name: "عسل نرگسی",
    note: "کمیاب، از دامنه‌های زاگرس",
    desc: "از گل نرگس کوهی؛ موجودی خیلی کم دارد.",
    tone: "dark",
    basePrice: 1050000,
    discount: 5,
    stock: 3,
    badge: "محدود",
  },
  {
    slug: "barzag-khalis",
    name: "عسل تک‌گیاه",
    note: "از یک نوع گل",
    desc: "از کندوهایی که کنار یک نوع گل گذاشته شده‌اند؛ طعمی خالص‌تر و ساده‌تر.",
    tone: "amber",
    basePrice: 750000,
    stock: 8,
  },
];

export const bySlug = (slug: string) => products.find((product) => product.slug === slug);

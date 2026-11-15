export type Tone = "amber" | "light" | "dark";

export type Product = {
  slug: string;
  name: string;
  note: string;
  desc: string;
  tone: Tone;
  basePrice: number;      // قیمت پایه برای ۵۰۰ گرم (تومان)
  discount?: number;      // درصد تخفیف (مثلاً ۱۵ یعنی ۱۵٪)
  stock: number;          // موجودی (تعداد شیشه ۵۰۰ گرمی)
  badge?: string;         // برچسب ویژه مثل «پرفروش»، «جدید»
};

export const weights = [250, 500, 1000] as const;

export function priceFor(p: Product, weight: number): number {
  const base = Math.round((p.basePrice * weight) / 500 / 1000) * 1000;
  if (!p.discount) return base;
  return Math.round((base * (100 - p.discount)) / 100 / 1000) * 1000;
}

export function originalPriceFor(p: Product, weight: number): number {
  return Math.round((p.basePrice * weight) / 500 / 1000) * 1000;
}

export const products: Product[] = [
  {
    slug: "chehel-giyah",
    name: "عسل چهل‌گیاه",
    note: "شیرین و معطر، مناسب هر روز",
    tone: "amber",
    basePrice: 520000,
    stock: 18,
    badge: "پرفروش",
    desc: "شهدِ چراگاه‌های گوناگون در یک شیشه؛ طعمی گرم و گل‌دار که با صبحانه، چای و نان تازه می‌نشیند. برداشت پاییز ۱۴۰۳.",
  },
  {
    slug: "gavan",
    name: "عسل گون",
    note: "کرم‌رنگ و غلیظ، با طعم ملایم",
    tone: "light",
    basePrice: 780000,
    discount: 10,
    stock: 7,
    desc: "از گل‌های گون کوهستان؛ روشن، غلیظ و کم‌عطر، با شیرینی نرم و ماندگار. یکی از کمیاب‌ترین انواع عسل ایرانی.",
  },
  {
    slug: "koohestan",
    name: "عسل کوهستان",
    note: "تیره و پررنگ، با عطر جنگلی",
    tone: "dark",
    basePrice: 650000,
    stock: 12,
    desc: "تیره و پرانرژی، با رایحه‌ی جنگلی و کمی تلخی دل‌نشین. برای کسانی که عسل با شخصیت دوست دارند.",
  },
  {
    slug: "avishan",
    name: "عسل آویشن",
    note: "معطر و دارویی، برای سرماخوردگی",
    tone: "amber",
    basePrice: 690000,
    stock: 9,
    badge: "جدید",
    desc: "از مزارع آویشن کوهی؛ عطری تند و خاص با خاصیت ضدباکتریایی شناخته‌شده. با عرق نعنا یا چای کاکتی فوق‌العاده می‌شود.",
  },
  {
    slug: "barzak",
    name: "عسل بارزک",
    note: "از ارتفاعات بارزک کاشان",
    tone: "dark",
    basePrice: 870000,
    discount: 15,
    stock: 4,
    badge: "محدود",
    desc: "منطقه‌ی بارزک در کوه‌های کرکس، شهرت دیرینه‌ای در تولید عسل دارد. طعمی زمینی و پیچیده که با هیچ عسل دیگری اشتباه نمی‌شود.",
  },
  {
    slug: "gole-sorkh",
    name: "عسل گل‌سرخ",
    note: "معطر و صورتی‌رنگ، کادو ایده‌آل",
    tone: "light",
    basePrice: 920000,
    stock: 6,
    badge: "کادویی",
    desc: "از باغات گل محمدی کاشان؛ عطری که خانه را پر می‌کند. رنگ کهربایی روشن با بوی نرم گل. بهترین گزینه برای کادو.",
  },
  {
    slug: "chalus",
    name: "عسل جنگل چالوس",
    note: "سبک و شفاف، با طعم جنگل",
    tone: "light",
    basePrice: 600000,
    stock: 11,
    desc: "از جنگل‌های سرسبز شمال؛ رنگ روشن و طعمی ملایم با کمی اسیدیته‌ی دل‌نشین. برای کسانی که عسل سبک دوست دارند.",
  },
  {
    slug: "shir-angubin",
    name: "شیرعسل (عسل + ارده)",
    note: "ترکیب خانگی، صبحانه‌ی کامل",
    tone: "amber",
    basePrice: 480000,
    stock: 20,
    desc: "ترکیب سنتی عسل چهل‌گیاه با ارده‌ی کنجد طبیعی. غنی از پروتئین و انرژی، برای صبحانه‌ی خانوادگی. دستور خانگی از مادربزرگ.",
  },
  {
    slug: "nargesi",
    name: "عسل نرگسی",
    note: "نادر و خاص، از دامنه‌های زاگرس",
    tone: "dark",
    basePrice: 1050000,
    discount: 5,
    stock: 3,
    badge: "محدود",
    desc: "از زنبورهایی که روی گل‌های نرگس کوهی می‌چرند؛ کمیاب‌ترین عسل مجموعه‌ی ما. هر سال فقط چند شیشه داریم.",
  },
  {
    slug: "barzag-khalis",
    name: "عسل خالص یک‌گیاه",
    note: "تک‌گل، برای مصرف درمانی",
    tone: "amber",
    basePrice: 750000,
    stock: 8,
    desc: "از کندوهایی که فقط کنار یک نوع گل گذاشته می‌شوند. طعم خالص و خاصیت متمرکز. مناسب کسانی که عسل را درمانی مصرف می‌کنند.",
  },
];

export const bySlug = (s: string) => products.find((p) => p.slug === s);

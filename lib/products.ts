export type Tone = "amber" | "light" | "dark";
export type Product = {
  slug: string; name: string; note: string; desc: string; tone: Tone;
  basePrice: number; // قیمت ۵۰۰ گرم (نمونه)
};

export const weights = [250, 500, 1000] as const;
export const priceFor = (p: Product, weight: number) => Math.round((p.basePrice * weight) / 500 / 1000) * 1000;

export const products: Product[] = [
  { slug: "chehel-giyah", name: "عسل چهل‌گیاه", note: "شیرین و معطر، مناسب هر روز", tone: "amber", basePrice: 520000,
    desc: "شهدِ چراگاه‌های گوناگون در یک شیشه؛ طعمی گرم و گل‌دار که با صبحانه، چای و نان تازه می‌نشیند." },
  { slug: "gavan", name: "عسل گون", note: "کرم‌رنگ و غلیظ، با طعم ملایم", tone: "light", basePrice: 780000,
    desc: "از گل‌های گون کوهستان؛ روشن، غلیظ و کم‌عطر، با شیرینی نرم و ماندگار." },
  { slug: "koohestan", name: "عسل کوهستان", note: "تیره و پررنگ، با عطر جنگلی", tone: "dark", basePrice: 650000,
    desc: "تیره و پرانرژی، با رایحه‌ی جنگلی و کمی تلخی دل‌نشین؛ برای کسانی که عسل پررنگ دوست دارند." },
];

export const bySlug = (s: string) => products.find((p) => p.slug === s);

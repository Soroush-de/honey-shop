import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";
import Header from "@/components/Header";
import { Footer } from "@/components/sections";
import HoneyJar from "@/components/HoneyJar";
import Buy from "@/components/shop/Buy";
import { bySlug, products, priceFor, weights } from "@/lib/products";

const siteUrl = "https://elahe-honey.ir";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  if (!p) return { title: "محصول" };
  return {
    title: p.name,
    description: p.desc,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: {
      url: `/products/${p.slug}`,
      title: p.name,
      description: p.desc,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();

  // JSON-LD Product schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.desc,
    brand: { "@type": "Brand", name: "الهه" },
    url: `${siteUrl}/products/${p.slug}`,
    offers: weights.map((w) => ({
      "@type": "Offer",
      price: priceFor(p, w),
      priceCurrency: "IRR",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      name: `${w} گرم`,
    })),
  };

  return (
    <>
      <Script id={`jsonld-${p.slug}`} type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="bg-hex relative min-h-svh pb-40 pt-32 md:pb-28 md:pt-60">
        <div className="mx-auto max-w-6xl px-6">
          <Detail slug={slug} />
        </div>
      </main>
      <Footer />
    </>
  );
}

/* ویژگی‌های کوتاه هر محصول */
const traits: Record<string, { label: string; value: string }[]> = {
  "chehel-giyah": [
    { label: "منشأ", value: "دشت و چراگاه‌های مختلط" },
    { label: "رنگ", value: "کهربایی روشن" },
    { label: "بافت", value: "نیمه‌غلیظ" },
    { label: "مناسب برای", value: "صبحانه، چای، پخت‌وپز" },
  ],
  "gavan": [
    { label: "منشأ", value: "ارتفاعات گون‌زار" },
    { label: "رنگ", value: "کرم مایل به زرد" },
    { label: "بافت", value: "غلیظ و کریستالی" },
    { label: "مناسب برای", value: "مصرف مستقیم، کادو" },
  ],
  "koohestan": [
    { label: "منشأ", value: "جنگل و علف‌زار کوهستانی" },
    { label: "رنگ", value: "قهوه‌ای تیره" },
    { label: "بافت", value: "روان و معطر" },
    { label: "مناسب برای", value: "دمنوش، درمانی، زمستان" },
  ],
};

function Detail({ slug }: { slug: string }) {
  const p = bySlug(slug);
  if (!p) notFound();
  const details = traits[p.slug] ?? [];

  return (
    <div>
      {/* بک‌لینک */}
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-sm text-brown-soft transition-opacity hover:opacity-60"
      >
        <span>←</span>
        <span>بازگشت به عسل‌ها</span>
      </Link>

      {/* بدنه‌ی اصلی */}
      <div className="mt-10 grid items-start gap-10 md:grid-cols-[42%_1fr] md:gap-16">
        {/* ستون تصویر */}
        <div className="sticky top-24 mx-auto flex w-full max-w-sm flex-col items-center">
          <div className="relative flex h-72 w-full items-end justify-center md:h-[30rem]">
            <div className="hex-clip absolute top-6 h-56 w-56 bg-honey-light/60 md:h-[22rem] md:w-[22rem]" />
            <HoneyJar
              tone={p.tone}
              className="relative h-full w-auto drop-shadow-[0_28px_36px_rgba(201,127,10,.35)]"
            />
          </div>
          {/* ویژگی‌ها — زیر تصویر */}
          {details.length > 0 && (
            <dl className="mt-8 w-full divide-y divide-brown/8 rounded-2xl bg-cream-2/60 px-5">
              {details.map((d) => (
                <div key={d.label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-xs text-brown-soft">{d.label}</dt>
                  <dd className="text-sm font-medium text-brown">{d.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* ستون متن */}
        <div className="pt-2">
          <p className="text-sm text-brown-soft">{p.note}</p>
          <h1 className="font-display mt-2 text-5xl font-bold leading-tight md:text-6xl">{p.name}</h1>
          <p className="mt-6 max-w-prose leading-8 text-brown-soft">{p.desc}</p>

          {/* خط جداکننده */}
          <hr className="mt-8 border-brown/10" />

          <Buy p={p} />
        </div>
      </div>

      {/* بخش پایینی — محصولات مشابه */}
      <RelatedProducts current={p.slug} />
    </div>
  );
}

function RelatedProducts({ current }: { current: string }) {
  const others = products.filter((p) => p.slug !== current);
  if (others.length === 0) return null;
  return (
    <section className="mt-24 border-t border-brown/10 pt-16">
      <h2 className="font-display text-3xl font-bold">بقیه‌ی عسل‌ها</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {others.map((p) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            className="group flex items-center gap-5 rounded-2xl bg-cream-2/50 p-5 transition-shadow hover:shadow-[0_12px_28px_-12px_rgba(122,63,12,.4)]"
          >
            <div className="relative flex h-20 w-20 shrink-0 items-end justify-center overflow-hidden rounded-xl bg-honey-light/30">
              <HoneyJar tone={p.tone} className="h-full w-auto" />
            </div>
            <div>
              <div className="font-bold">{p.name}</div>
              <div className="mt-0.5 text-sm text-brown-soft">{p.note}</div>
            </div>
            <span className="mr-auto text-brown-soft transition-transform group-hover:-translate-x-1">←</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

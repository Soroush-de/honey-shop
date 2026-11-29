import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HoneyJar from "@/components/HoneyJar";
import Buy from "@/components/shop/Buy";
import ProductGrid from "@/components/shop/ProductGrid";
import { bySlug, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = bySlug((await params).slug);
  return product ? { title: product.name, description: product.desc } : { title: "محصول" };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = bySlug(slug);
  if (!product) notFound();

  const related = products.filter((other) => other.slug !== slug).slice(0, 3);

  return (
    <>
      <Header />
      <main className="mx-auto min-h-svh max-w-6xl px-6 pb-40 pt-8 md:pb-24 md:pt-12">
        <Link href="/products" className="text-sm text-brown-soft transition-colors hover:text-brown">← همه‌ی محصولات</Link>

        <div className="mt-8 grid items-start gap-10 md:grid-cols-[40%_1fr] md:gap-16">
          <div className="flex h-72 items-end justify-center rounded-3xl bg-honey-light/20 pt-6 md:sticky md:top-24 md:h-[28rem]">
            <HoneyJar tone={product.tone} className="h-full w-auto" />
          </div>

          <div>
            <p className="text-sm text-brown-soft">{product.note}</p>
            <h1 className="mt-2 font-display text-3xl font-bold leading-tight md:text-4xl">{product.name}</h1>
            <p className="mt-5 max-w-prose leading-8 text-brown-soft">{product.desc}</p>
            <hr className="mt-8 border-brown/10" />
            <Buy product={product} />
          </div>
        </div>

        <section className="mt-20 border-t border-brown/10 pt-12">
          <h2 className="mb-8 font-display text-3xl font-bold">محصولات دیگر</h2>
          <ProductGrid products={related} />
        </section>
      </main>
      <Footer />
    </>
  );
}

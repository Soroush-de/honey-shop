import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { Footer } from "@/components/sections";
import HoneyJar from "@/components/HoneyJar";
import Buy from "@/components/shop/Buy";
import { bySlug, products } from "@/lib/products";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return { title: p ? `${p.name} | الهه` : "محصول" , description: p?.note };
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <Header />
      <main className="bg-hex relative min-h-svh pb-40 pt-32 md:pb-28 md:pt-60">
        <div className="mx-auto max-w-6xl px-6">
          <Suspense fallback={<div className="h-96" />}><Detail params={params} /></Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  return (
    <>
          <Link href="/products" className="text-sm text-brown-soft transition-opacity hover:opacity-60">→ همه‌ی محصولات</Link>
          <div className="mt-8 grid items-center gap-12 md:grid-cols-2">
            <div className="relative mx-auto flex h-60 w-full max-w-sm items-end justify-center md:h-[28rem]">
              <div className="hex-clip absolute top-4 h-52 w-52 bg-honey-light/60 md:h-96 md:w-96" />
              <HoneyJar tone={p.tone} className="relative h-full w-auto drop-shadow-[0_24px_30px_rgba(201,127,10,.3)]" />
            </div>
            <div>
              <h1 className="font-display text-5xl font-bold md:text-6xl">{p.name}</h1>
              <p className="mt-2 text-brown-soft">{p.note}</p>
              <p className="mt-6 max-w-md leading-8 text-brown-soft">{p.desc}</p>
              <Buy p={p} />
            </div>
          </div>
    </>
  );
}

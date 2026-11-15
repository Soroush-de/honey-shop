import Header from "@/components/Header";
import { Footer } from "@/components/sections";

function CardSkeleton() {
  return (
    <div className="animate-pulse rounded-[32px] bg-cream p-8 shadow-[0_24px_40px_-24px_rgba(122,63,12,.4)]">
      {/* تصویر */}
      <div className="relative flex h-60 items-end justify-center">
        <div className="hex-clip absolute top-4 h-48 w-48 bg-brown/8" />
        <div className="relative h-48 w-24 rounded-2xl bg-brown/8" />
      </div>
      {/* متن */}
      <div className="mt-6 h-5 w-3/4 rounded-xl bg-brown/10" />
      <div className="mt-2 h-4 w-1/2 rounded-xl bg-brown/8" />
      {/* قیمت و دکمه */}
      <div className="mt-6 flex items-center justify-between">
        <div className="space-y-1">
          <div className="h-3 w-16 rounded-lg bg-brown/8" />
          <div className="h-5 w-24 rounded-lg bg-brown/10" />
        </div>
        <div className="h-11 w-24 rounded-full bg-brown/10" />
      </div>
    </div>
  );
}

export default function ProductsLoading() {
  return (
    <>
      <Header />
      <main className="bg-hex relative min-h-svh pb-28 pt-40 md:pt-64">
        <div className="mx-auto max-w-6xl px-6">
          <div className="animate-pulse">
            <div className="h-10 w-36 rounded-2xl bg-brown/10" />
            <div className="mt-3 h-4 w-64 rounded-xl bg-brown/8" />
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

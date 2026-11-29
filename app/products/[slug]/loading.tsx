import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProductLoading() {
  return (
    <>
      <Header />
      <main className="min-h-svh pb-24 pt-10 md:pt-14">
        <div className="mx-auto max-w-5xl animate-pulse px-6">
          <div className="grid gap-16 md:grid-cols-2">
            {/* تصویر */}
            <div className="relative flex h-96 items-end justify-center">
              <div className="hex-clip absolute top-6 h-72 w-72 bg-brown/8" />
              <div className="relative h-80 w-40 rounded-3xl bg-brown/10" />
            </div>
            {/* متن */}
            <div className="space-y-6 py-8">
              <div className="h-8 w-2/3 rounded-2xl bg-brown/10" />
              <div className="space-y-2">
                <div className="h-4 w-full rounded-xl bg-brown/8" />
                <div className="h-4 w-5/6 rounded-xl bg-brown/8" />
                <div className="h-4 w-4/6 rounded-xl bg-brown/8" />
              </div>
              <div className="space-y-3">
                <div className="h-5 w-24 rounded-xl bg-brown/10" />
                <div className="flex gap-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-12 w-24 rounded-full bg-brown/10" />
                  ))}
                </div>
              </div>
              <div className="h-14 w-full rounded-full bg-brown/10" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

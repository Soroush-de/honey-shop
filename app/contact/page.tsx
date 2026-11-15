import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/sections";
import Header from "@/components/Header";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "برای سفارش، سوال درباره محصولات یا هر چیز دیگه‌ای، اینجا پیدامون می‌کنید.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="bg-hex min-h-svh">
        <section className="py-40 md:py-60">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-16 md:grid-cols-[1fr_52%]">

              {/* اطلاعات */}
              <div>
                <p className="mb-4 text-sm text-honey-deep">در دسترس هستیم</p>
                <h1 className="font-display text-5xl font-bold leading-tight md:text-7xl">
                  بیا حرف<br />بزنیم
                </h1>
                <p className="mt-6 leading-9 text-brown-soft">
                  سوالی داری؟ می‌خوای قبل از خرید مطمئن بشی؟ یا فقط می‌خوای بدونی این عسل‌ها از کجا میان؟ خوشحال می‌شم جواب بدم.
                </p>

                <div className="mt-10 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-honey/20 text-honey-deep">
                      📞
                    </div>
                    <div>
                      <div className="text-sm font-medium">تلفن و پیام</div>
                      <a href="tel:+989123456789" className="mt-1 block text-sm text-brown-soft hover:text-brown" dir="ltr">
                        ۰۹۱۲ ۳۴۵ ۶۷۸۹
                      </a>
                      <div className="mt-1 text-xs text-brown/40">روزهای کاری، ۹ تا ۲۱</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-honey/20 text-honey-deep">
                      💬
                    </div>
                    <div>
                      <div className="text-sm font-medium">واتساپ / اینستاگرام</div>
                      <a href="https://instagram.com/elahe.honey" target="_blank" rel="noopener" className="mt-1 block text-sm text-brown-soft hover:text-brown">
                        @elahe.honey
                      </a>
                      <div className="mt-1 text-xs text-brown/40">معمولاً سریع جواب می‌دم</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-honey/20 text-honey-deep">
                      📦
                    </div>
                    <div>
                      <div className="text-sm font-medium">ارسال به سراسر ایران</div>
                      <div className="mt-1 text-sm text-brown-soft">پست پیشتاز یا تیپاکس</div>
                      <div className="mt-1 text-xs text-brown/40">۲–۴ روز کاری</div>
                    </div>
                  </div>
                </div>

                <div className="mt-10 rounded-2xl border border-brown/8 bg-cream-2/60 p-5">
                  <div className="text-sm font-medium">سفارش مستقیم دادید؟</div>
                  <p className="mt-2 text-sm leading-7 text-brown-soft">
                    وضعیت سفارش‌تون رو از همین سایت پیگیری کنید. شماره سفارش توی پیامک تأیید هست.
                  </p>
                  <Link href="/orders" className="mt-3 inline-block text-sm text-honey-deep hover:underline">
                    پیگیری سفارش ←
                  </Link>
                </div>
              </div>

              {/* فرم */}
              <div>
                <div className="rounded-3xl border border-brown/8 bg-cream/80 p-8 shadow-[0_32px_64px_-20px_rgba(58,36,20,.12)] backdrop-blur-sm">
                  <h2 className="mb-6 font-display text-2xl font-bold">فرم تماس</h2>
                  <ContactForm />
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

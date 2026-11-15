import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/sections";
import Header from "@/components/Header";
import Honeycomb from "@/components/Honeycomb";
import DripEdge from "@/components/DripEdge";

export const metadata: Metadata = {
  title: "درباره ما",
  description: "بیست سال زنبورداری خانوادگی در کوه‌های ایران. الهه — عسل طبیعی از دل طبیعت تا درِ خانه‌ی شما.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="bg-hex relative overflow-hidden">

        {/* هیرو */}
        <section className="relative pb-20 pt-40 md:pt-60">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 md:grid-cols-[1fr_42%]">
              <div>
                <p className="mb-4 text-sm text-honey-deep">زنبورداری خانوادگی</p>
                <h1 className="font-display text-5xl font-bold leading-tight md:text-7xl">
                  بیست سال<br />با زنبورها
                </h1>
                <p className="mt-6 max-w-prose text-base leading-9 text-brown-soft">
                  اسمم الهه‌ست. از وقتی یادم میاد، بابام کندو داشت. اولین بار که باهاش رفتم سر کندوها، دوازده سالم بود — ترسیدم ولی دیگه نتونستم دست بکشم.
                </p>
                <p className="mt-4 max-w-prose text-base leading-9 text-brown-soft">
                  حالا کندوها مال منه. همون‌جا توی کوه‌های اطراف، همون زنبورها — فقط یه نفر بیشتر شده که مراقبشونه.
                </p>
              </div>
              <div className="relative mx-auto w-full max-w-sm">
                <div className="absolute inset-0 rounded-full bg-honey-light/50 blur-3xl" />
                <Honeycomb className="relative h-auto w-full drop-shadow-[0_24px_32px_rgba(201,127,10,.3)]" />
              </div>
            </div>
          </div>
        </section>

        {/* اعداد */}
        <section className="border-y border-brown/8 bg-cream-2/40 py-16">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
            {[
              { n: "۲۰+", l: "سال سابقه‌ی خانوادگی" },
              { n: "۴۰+", l: "کندوی فعال" },
              { n: "۳", l: "منطقه‌ی مختلف" },
              { n: "۱۰۰٪", l: "بدون افزودنی" },
            ].map((s) => (
              <div key={s.l} className="text-center md:text-right">
                <div className="font-display text-4xl font-bold text-honey-deep">{s.n}</div>
                <div className="mt-1 text-sm text-brown-soft">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* داستان کندوها */}
        <section className="py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-16 md:grid-cols-2">
              <div>
                <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
                  کندوها کجان؟
                </h2>
                <p className="mt-6 leading-9 text-brown-soft">
                  کندوها رو در سه منطقه داریم. یه سری توی کوه‌های کرکس، جایی که گیاهان وحشی زیاده و آب و هوا پاکه. یه سری کنار باغات گل محمدی کاشان، برای عسل گل‌سرخ. و یه سری هم توی جنگل‌های شمال برای چالوس.
                </p>
                <p className="mt-4 leading-9 text-brown-soft">
                  هر منطقه طعم خودشو داره. همین فرقه که عسل ما رو از هم متمایز می‌کنه — نه اسم روی شیشه.
                </p>
              </div>
              <div>
                <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
                  چطور کار می‌کنیم؟
                </h2>
                <p className="mt-6 leading-9 text-brown-soft">
                  هیچ‌وقت در فصل کم‌شهدی زنبورها رو با شکر تغذیه نمی‌کنیم. اگه گل کم باشه، کندوها استراحت می‌کنند تا فصل بعد. برداشت فقط وقتیه که زنبورها خودشان درب خانه‌هاشون رو موم کردن — یعنی عسل واقعاً رسیده.
                </p>
                <p className="mt-4 leading-9 text-brown-soft">
                  بسته‌بندی دستیه. هر شیشه رو خودم چک می‌کنم. اگه یه شیشه درست به نظر نرسید، نمی‌ره توی فروش.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* خط جداکننده — چرا مستقیم */}
        <section className="relative bg-honey py-20">
          <div className="absolute inset-x-0 top-0 -translate-y-px">
            <DripEdge fill="#fbf4e4" />
          </div>
          <div className="mx-auto max-w-3xl px-6 pt-10 text-center">
            <h2 className="font-display text-4xl font-bold md:text-5xl">چرا مستقیم از زنبوردار؟</h2>
            <p className="mt-6 leading-9 text-brown/80">
              وقتی عسل دست چند واسطه رو می‌گیره، هر کدوم یه کم ازش کم می‌کنن — چه قیمت، چه کیفیت. ما مستقیم می‌فروشیم چون هم قیمت منصفانه‌تره، هم مطمئنی چی می‌خری.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/products"
                className="rounded-full bg-brown px-8 py-3.5 font-medium text-cream shadow-[0_12px_28px_-10px_rgba(58,36,20,.7)] transition-all hover:-translate-y-0.5"
              >
                خرید عسل
              </Link>
              <Link
                href="/journey"
                className="rounded-full border border-brown/30 bg-honey px-8 py-3.5 font-medium text-brown transition-colors hover:bg-honey-deep hover:text-cream"
              >
                مسیر تهیه را ببینید
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}

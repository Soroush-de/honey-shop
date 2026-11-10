import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/vazirmatn";
import "@fontsource/markazi-text/500.css";
import "@fontsource/markazi-text/700.css";
import "./globals.css";
import { brand } from "@/lib/brand";
import SmoothScroll from "@/components/SmoothScroll";
import ToastContainer from "@/components/Toast";
import ScrollToTop from "@/components/ScrollToTop";

const siteUrl = "https://elahe-honey.ir";
const ogImage = `${siteUrl}/og.jpg`;

export const metadata: Metadata = {
  title: { default: `${brand.name} | ${brand.tagline}`, template: `%s | ${brand.name}` },
  description: "عسل طبیعی و خالص، مستقیم از زنبوردار تا درِ خانه‌ی شما. چهل‌گیاه، گون و کوهستان.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: siteUrl,
    siteName: brand.name,
    title: `${brand.name} | ${brand.tagline}`,
    description: "عسل طبیعی و خالص، مستقیم از زنبوردار تا درِ خانه‌ی شما.",
    images: [{ url: ogImage, width: 1200, height: 630, alt: `${brand.name} — عسل طبیعی` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} | ${brand.tagline}`,
    description: "عسل طبیعی و خالص، مستقیم از زنبوردار تا درِ خانه‌ی شما.",
    images: [ogImage],
  },
  robots: { index: true, follow: true },
  keywords: ["عسل طبیعی", "عسل خالص", "عسل الهه", "خرید عسل", "عسل چهل گیاه", "عسل گون", "عسل کوهستان"],
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#e9a21b" };

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: brand.name,
  url: siteUrl,
  logo: `${siteUrl}/logo.svg`,
  description: "عسل طبیعی و خالص، مستقیم از زنبوردار تا درِ خانه‌ی شما.",
  image: `${siteUrl}/og.jpg`,
  telephone: "",
  address: { "@type": "PostalAddress", addressCountry: "IR" },
  sameAs: [],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Script id="jsonld-localbusiness" type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
        <SmoothScroll />
        <ToastContainer />
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}

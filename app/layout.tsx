import type { Metadata, Viewport } from "next";
import "@fontsource-variable/estedad";
import "./globals.css";
import { brand } from "@/lib/brand";
import { CartHydrate } from "@/components/shop/CartHydrate";
import ToastContainer from "@/components/Toast";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: { default: `${brand.name} | ${brand.tagline}`, template: `%s | ${brand.name}` },
  description: "فروشگاه نمونه‌ی عسل؛ پروژه‌ی تمرینی با Next.js.",
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#e9a21b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <CartHydrate />
        <ToastContainer />
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}

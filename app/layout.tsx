import type { Metadata, Viewport } from "next";
import "@fontsource-variable/vazirmatn";
import "@fontsource/markazi-text/500.css";
import "@fontsource/markazi-text/700.css";
import "./globals.css";
import { brand } from "@/lib/brand";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: `${brand.name} | ${brand.tagline}`,
  description: "عسل طبیعی و خالص، مستقیم از زنبوردار تا درِ خانه‌ی شما.",
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#e9a21b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

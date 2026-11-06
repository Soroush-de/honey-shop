import type { Metadata } from "next";
import Header from "@/components/Header";
import Journey from "@/components/journey/Journey";
import { Footer } from "@/components/sections";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `مسیر عسل | ${brand.name}`,
  description: "از شهدِ گل تا شیشه‌ای روی میز شما؛ سفر عسل را قدم‌به‌قدم ببینید.",
};

export default function JourneyPage() {
  return (
    <>
      <Header />
      <Journey />
      <Footer />
    </>
  );
}

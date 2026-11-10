import type { Metadata } from "next";
import Journey from "@/components/journey/Journey";
import { Footer } from "@/components/sections";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "مسیر عسل",
  description: "از شهدِ گل تا شیشه‌ای روی میز شما؛ سفر عسل را قدم‌به‌قدم ببینید.",
  alternates: { canonical: "/journey" },
  openGraph: { url: "/journey" },
};

export default function JourneyPage() {
  return (
    <>
      <Journey />
      <div className="snap-end-sec">
        <Footer />
      </div>
    </>
  );
}

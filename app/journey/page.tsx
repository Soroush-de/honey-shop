import type { Metadata } from "next";
import Journey from "@/components/journey/Journey";
import { Footer } from "@/components/sections";
import { brand } from "@/lib/brand";
import { journeyAssets } from "@/lib/journey-assets";

export const metadata: Metadata = {
  title: `مسیر عسل | ${brand.name}`,
  description: "از شهدِ گل تا شیشه‌ای روی میز شما؛ سفر عسل را قدم‌به‌قدم ببینید.",
};

export default function JourneyPage() {
  const { photos } = journeyAssets();
  return (
    <>
      <Journey photos={photos} />
      <div className="snap-end-sec">
        <Footer />
      </div>
    </>
  );
}

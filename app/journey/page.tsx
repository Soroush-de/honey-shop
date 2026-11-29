import type { Metadata } from "next";
import Journey from "@/components/journey/Journey";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "مسیر عسل" };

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

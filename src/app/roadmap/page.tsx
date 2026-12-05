import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { RoadmapSection } from "@/components/sections/roadmap-section";

export const metadata: Metadata = {
  title: "Roadmap 2027-2028",
  description: "The public summary of the FAYAMA.AI roadmap for 2027 and 2028.",
};

export default function RoadmapPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <RoadmapSection />
      </main>
      <Footer />
    </>
  );
}

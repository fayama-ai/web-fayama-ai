import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { SourcesSection } from "@/components/sections/sources-section";

export const metadata: Metadata = {
  title: "Sources | FAYAMA.AI",
  description: "Figures, open data and studies cited on the FAYAMA.AI website.",
};

export default function SourcesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SourcesSection />
      </main>
      <Footer />
    </>
  );
}

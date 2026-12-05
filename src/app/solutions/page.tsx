import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { Insights } from "@/components/sections/insights";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Commune-level risk signals, impact evaluation and advisory services built on open satellite, climate and survey data.",
};

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SolutionsSection />
        <Insights />
      </main>
      <Footer />
    </>
  );
}

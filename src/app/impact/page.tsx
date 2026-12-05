import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { ImpactSection } from "@/components/sections/impact-section";

export const metadata: Metadata = {
  title: "Who we serve",
  description: "The organisations FAYAMA.AI works for and the goals of its pilot phase.",
};

export default function ImpactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ImpactSection />
      </main>
      <Footer />
    </>
  );
}

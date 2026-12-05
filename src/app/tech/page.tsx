import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { TechSection } from "@/components/sections/tech-section";

export const metadata: Metadata = {
  title: "Technology",
  description: "How FAYAMA.AI combines open satellite and climate data with field surveys, field validation and human review.",
};

export default function TechPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <TechSection />
      </main>
      <Footer />
    </>
  );
}

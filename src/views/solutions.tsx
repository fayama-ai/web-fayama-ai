import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { Insights } from "@/components/sections/insights";

export function SolutionsView() {
  return (
    <>
      <Navbar />
      <main id="contenu" className="flex-1">
        <SolutionsSection />
        <Insights />
      </main>
      <Footer />
    </>
  );
}

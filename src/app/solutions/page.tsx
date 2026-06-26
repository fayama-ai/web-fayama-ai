import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { Insights } from "@/components/sections/insights";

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

import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { TechSection } from "@/components/sections/tech-section";

export function TechView() {
  return (
    <>
      <Navbar />
      <main id="contenu" className="flex-1">
        <TechSection />
      </main>
      <Footer />
    </>
  );
}

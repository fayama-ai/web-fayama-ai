import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { RoadmapSection } from "@/components/sections/roadmap-section";

export function RoadmapView() {
  return (
    <>
      <Navbar />
      <main id="contenu" className="flex-1">
        <RoadmapSection />
      </main>
      <Footer />
    </>
  );
}

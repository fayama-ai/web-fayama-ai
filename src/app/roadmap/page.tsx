import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { RoadmapSection } from "@/components/sections/roadmap-section";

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

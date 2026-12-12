import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { ImpactSection } from "@/components/sections/impact-section";

export function ImpactView() {
  return (
    <>
      <Navbar />
      <main id="contenu" className="flex-1">
        <ImpactSection />
      </main>
      <Footer />
    </>
  );
}

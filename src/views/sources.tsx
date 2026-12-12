import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { SourcesSection } from "@/components/sections/sources-section";
import { PhotoCredits } from "@/components/sections/photo-credits";

export function SourcesView() {
  return (
    <>
      <Navbar />
      <main id="contenu" className="flex-1">
        <SourcesSection />
        <PhotoCredits />
      </main>
      <Footer />
    </>
  );
}

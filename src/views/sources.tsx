import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { SourcesSection } from "@/components/sections/sources-section";

export function SourcesView() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SourcesSection />
      </main>
      <Footer />
    </>
  );
}

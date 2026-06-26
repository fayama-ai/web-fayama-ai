import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { ImpactSection } from "@/components/sections/impact-section";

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

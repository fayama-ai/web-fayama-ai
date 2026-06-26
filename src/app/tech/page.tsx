import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { TechSection } from "@/components/sections/tech-section";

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

import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { EcosystemHub } from "@/components/sections/ecosystem-hub";
import { Footer } from "@/components/sections/footer";
import { IntroOverlay } from "@/components/ui/intro-overlay";

export default function Home() {
  return (
    <>
      <IntroOverlay />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <EcosystemHub />
      </main>
      <Footer />
    </>
  );
}

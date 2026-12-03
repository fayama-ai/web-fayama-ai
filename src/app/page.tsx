import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { ChallengeSection } from "@/components/sections/challenge-section";
import { AcronymBand } from "@/components/sections/acronym-band";
import { Footer } from "@/components/sections/footer";
import { IntroOverlay } from "@/components/ui/intro-overlay";

export default function Home() {
  return (
    <>
      <IntroOverlay />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ChallengeSection />
        <section className="bg-white py-36 overflow-hidden">
          <div className="section-shell">
            <AcronymBand />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

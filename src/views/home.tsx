import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { ChallengeSection } from "@/components/sections/challenge-section";
import { AcronymBand } from "@/components/sections/acronym-band";
import { Audiences } from "@/components/sections/home-extras";
import { Footer } from "@/components/sections/footer";
import { IntroOverlay } from "@/components/ui/intro-overlay";

export function HomeView() {
  return (
    <>
      <IntroOverlay />
      <Navbar />
      <main id="contenu" className="flex-1">
        <Hero />
        <Audiences />
        <ChallengeSection />
        <section className="bg-sand py-28 md:py-32 overflow-hidden">
          <div className="section-shell">
            <AcronymBand />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

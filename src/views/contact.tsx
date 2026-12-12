import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { ContactSection } from "@/components/sections/contact-section";
import { TeamSection } from "@/components/sections/team-section";
import { TradesBand } from "@/components/sections/trades-band";

export function ContactView() {
  return (
    <>
      <Navbar />
      <main id="contenu" className="flex-1">
        <ContactSection />
        <TeamSection />
        <TradesBand />
      </main>
      <Footer />
    </>
  );
}

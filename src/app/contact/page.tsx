import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { ContactSection } from "@/components/sections/contact-section";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

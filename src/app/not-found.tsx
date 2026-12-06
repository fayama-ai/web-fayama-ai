import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { NotFoundSection } from "@/components/sections/not-found-section";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <NotFoundSection />
      </main>
      <Footer />
    </>
  );
}

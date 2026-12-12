"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/lib/content";
import { LanguageProvider } from "@/lib/i18n";
import { langFromPath } from "@/lib/locale";
import { MotionProvider } from "@/components/motion-provider";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { NotFoundSection } from "@/components/sections/not-found-section";

const subscribe = () => () => {};

export function NotFoundShell() {
  // English while prerendering, then the language of the requested address.
  const lang = useSyncExternalStore<Lang>(subscribe, () => langFromPath(window.location.pathname), () => "en");
  return (
    <LanguageProvider lang={lang}>
      <MotionProvider>
        <Navbar />
        <main id="contenu" className="flex-1">
          <NotFoundSection />
        </main>
        <Footer />
      </MotionProvider>
    </LanguageProvider>
  );
}

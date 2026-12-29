import type { ReactNode } from "react";
import type { Lang } from "@/lib/content";
import { LanguageProvider } from "@/lib/i18n";
import { MotionProvider } from "@/components/motion-provider";
import { fraunces, inter } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

// Lien d'évitement pour le clavier et les lecteurs d'écran.
const SKIP: Record<Lang, string> = {
  en: "Skip to content",
  fr: "Aller au contenu",
  wo: "Aller au contenu",
  es: "Ir al contenido",
  pt: "Ir para o conteúdo",
  sw: "Nenda kwenye maudhui",
};

// Fiche de l'organisation pour les moteurs de recherche.
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FAYAMA.AI",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  address: { "@type": "PostalAddress", addressLocality: "Dakar", addressCountry: "SN" },
};

/** <html> and <body> shared by the root layouts, with the page language set in the static HTML. */
export function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html translate="no" lang={lang} suppressHydrationWarning className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-forest focus:ring-2 focus:ring-brand"
        >
          {SKIP[lang]}
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }} />
        <LanguageProvider lang={lang}>
          <MotionProvider>{children}</MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

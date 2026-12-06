import type { ReactNode } from "react";
import type { Lang } from "@/lib/content";
import { LanguageProvider } from "@/lib/i18n";
import { MotionProvider } from "@/components/motion-provider";
import { poppins, ibmMono } from "@/lib/fonts";

/** <html> and <body> shared by the root layouts, with the page language set in the static HTML. */
export function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning className={`${poppins.variable} ${ibmMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LanguageProvider lang={lang}>
          <MotionProvider>{children}</MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

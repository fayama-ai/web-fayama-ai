import type { Metadata } from "next";
import "./globals.css";
import { fraunces, inter } from "@/lib/fonts";
import { NotFoundShell } from "@/components/not-found-shell";

// Unknown URLs in any language. Rendered once at build time (404.html), so the
// language is read from the address in the browser.
export const metadata: Metadata = {
  title: "Page not found · FAYAMA.AI",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <NotFoundShell />
      </body>
    </html>
  );
}

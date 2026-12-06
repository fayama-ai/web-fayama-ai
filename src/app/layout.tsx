import type { Metadata, Viewport } from "next";
import { Poppins, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { MotionProvider } from "@/components/motion-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  variable: "--font-ibm",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FAYAMA.AI - Intelligence for a Food-Secure Africa",
    template: "%s · FAYAMA.AI",
  },
  description:
    "FAYAMA.AI provides commune-level risk signals for anticipatory action on food security, built on satellite, climate and survey data. Based in Dakar, Senegal.",
  keywords: [
    "food security AI Africa",
    "agritech Senegal",
    "poverty targeting AI",
    "satellite crop monitoring",
    "precision agriculture Africa",
    "FAYAMA",
  ],
  authors: [{ name: "Aboubacar HEMA" }],
  openGraph: {
    type: "website",
    siteName: "FAYAMA.AI",
    title: "FAYAMA.AI - Intelligence for a Food-Secure Africa",
    description:
      "Commune-level risk signals for anticipatory action on food security. Based in Dakar, Senegal. Pilot phase.",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FAYAMA.AI, Intelligence for a Food-Secure Africa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAYAMA.AI - Intelligence for a Food-Secure Africa",
    description:
      "Commune-level risk signals for anticipatory action on food security. Based in Dakar, Senegal.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1B5E20",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${ibmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LanguageProvider>
          <MotionProvider>{children}</MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

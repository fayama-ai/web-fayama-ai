import type { ReactNode } from "react";
import "../globals.css";
import { RootDocument } from "@/components/root-document";
import { VIEWPORT, siteMetadata } from "@/lib/seo";

// English pages, served at the root of the site (/, /solutions...).
export const metadata = siteMetadata("en");
export const viewport = VIEWPORT;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}

import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import "../globals.css";
import { RootDocument } from "@/components/root-document";
import { PREFIXED_LANGS, isLang } from "@/lib/locale";
import { VIEWPORT, siteMetadata } from "@/lib/seo";

// Other languages, served under a prefix (/fr, /fr/solutions...). Only these are built.
export const dynamicParams = false;
export const viewport = VIEWPORT;

export function generateStaticParams() {
  return PREFIXED_LANGS.map((lang) => ({ lang }));
}

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Omit<Props, "children">) {
  const { lang } = await params;
  return isLang(lang) ? siteMetadata(lang) : {};
}

export default async function LocalizedLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <RootDocument lang={lang}>{children}</RootDocument>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Who we are: FAYAMA.AI, based in Dakar, Senegal, in its pilot phase.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}

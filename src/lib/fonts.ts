import { Fraunces, Inter } from "next/font/google";

/** Headings: a modern serif with an optical size axis, so large titles stay crisp. */
export const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  display: "swap",
});

/** Body text, navigation and labels. */
export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

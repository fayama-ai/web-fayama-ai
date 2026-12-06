"use client";

import { useLanguageRedirect } from "@/lib/i18n";

/** Placed on the English home page: see useLanguageRedirect. */
export function LanguageRedirect() {
  useLanguageRedirect();
  return null;
}

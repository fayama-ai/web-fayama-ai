"use client";

import { useContent, useLanguage, useLocalePath } from "@/lib/i18n";
import { getRoadmap } from "@/lib/roadmap";
import { getSourcesText } from "@/lib/sources";
import Image from "next/image";
import Link from "next/link";

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/fayama-ai/",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1CRnEKnPex/",
    path: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z",
  },
];

export function Footer() {
  const c = useContent();
  const { lang } = useLanguage();
  const lp = useLocalePath();
  const links = [
    { href: lp("/"), label: c.nav.challenge },
    { href: lp("/solutions"), label: c.nav.solutions },
    { href: lp("/tech"), label: c.nav.tech },
    { href: lp("/impact"), label: c.nav.impact },
    { href: lp("/roadmap"), label: getRoadmap(lang).nav },
    { href: lp("/about"), label: c.nav.about },
    { href: lp("/contact"), label: c.nav.contact },
    { href: lp("/sources"), label: getSourcesText(lang).nav },
  ];

  return (
    <footer className="grid items-center gap-6 bg-forest px-6 py-10 text-white/70 md:grid-cols-3 md:px-10">
      <div>
        <Image src="/images/logo-light.png" alt="FAYAMA.AI" width={918} height={365} className="h-12 w-auto" />
        <div className="mt-2 text-sm text-white/75">{c.footer.tagline}</div>
      </div>

      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="py-1 text-sm text-white/75 transition-colors hover:text-gold">
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="text-sm md:text-right">
        <div className="mb-3 flex gap-3 md:justify-end">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`FAYAMA.AI ${s.label}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-gold hover:text-gold"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d={s.path} />
              </svg>
            </a>
          ))}
        </div>
        <div>{c.footer.location}</div>
        <div>{c.footer.rights}</div>
      </div>
    </footer>
  );
}

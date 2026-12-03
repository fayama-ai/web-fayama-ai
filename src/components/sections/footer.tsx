"use client";

import { useContent } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  const c = useContent();
  const links = [
    { href: "/", label: c.nav.challenge },
    { href: "/solutions", label: c.nav.solutions },
    { href: "/tech", label: c.nav.tech },
    { href: "/impact", label: c.nav.impact },
    { href: "/ecosystem", label: c.nav.ecosystem },
    { href: "/about", label: c.nav.about },
    { href: "/contact", label: c.nav.contact },
  ];

  return (
    <footer className="grid items-center gap-6 bg-[#0b0f0c] px-6 py-10 text-white/50 md:grid-cols-3 md:px-10">
      <div>
        <Image src="/images/logo-light.png" alt="FAYAMA.AI" width={918} height={365} className="h-12 w-auto" />
        <div className="mt-2 text-xs text-white/35">{c.footer.tagline}</div>
      </div>

      <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="text-sm text-white/45 transition-colors hover:text-gold">
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="text-sm md:text-right">
        <div>{c.footer.location}</div>
        <div>{c.footer.rights}</div>
      </div>
    </footer>
  );
}

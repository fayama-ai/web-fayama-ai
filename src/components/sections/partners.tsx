"use client";

import { useContent } from "@/lib/i18n";

export function Partners() {
  const c = useContent();
  const items = [...c.partners.list, ...c.partners.list];

  return (
    <section id="partners" className="border-y border-border bg-white py-14">
      <p className="section-shell mb-8 text-center text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
        {c.partners.label}
      </p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-12 px-6 group-hover:[animation-play-state:paused]">
          {items.map((p, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-heading text-lg font-bold text-zinc-400 transition-colors hover:text-brand"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

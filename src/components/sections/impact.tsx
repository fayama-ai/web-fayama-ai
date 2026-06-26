"use client";

import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";

export function Impact() {
  const c = useContent();
  return (
    <section id="impact" className="bg-earth py-24 text-center text-white">
      <div className="section-shell">
        <span className="eyebrow text-gold">{c.impact.tag}</span>
        <h2 className="mx-auto mt-3 max-w-3xl font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-bold leading-tight text-balance">
          {c.impact.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/60">{c.impact.sub}</p>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.impact.counters.map((s, i) => (
            <Reveal
              key={i}
              delay={i * 0.08}
              className="rounded-2xl border border-white/10 bg-white/[0.05] p-7"
            >
              <span className="block font-heading text-[2.6rem] font-extrabold leading-none text-gold">
                {s.num}
              </span>
              <span className="mt-2 block text-xs uppercase tracking-[0.06em] text-white/60">
                {s.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

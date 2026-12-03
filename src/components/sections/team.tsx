"use client";

import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";

export function Team() {
  const c = useContent();
  return (
    <section id="team" className="bg-white py-36">
      <div className="section-shell">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div>
            <span className="eyebrow">{c.team.tag}</span>
            <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-bold leading-tight text-earth">
              {c.team.title}
            </h2>
            <div className="mt-6 h-[3px] w-11 rounded bg-gold" />
          </div>
          <p className="text-muted-foreground">{c.team.sub}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.team.members.map((m, i) => (
            <Reveal
              key={i}
              delay={(i % 3) * 0.07}
              className="rounded-2xl border border-border bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,.08)]"
            >
              <div
                className={`mb-5 grid size-16 place-items-center rounded-full bg-gradient-to-br ${m.gradient} font-heading text-lg font-bold text-white`}
              >
                {m.initials}
              </div>
              <h3 className="font-heading text-base font-bold text-earth">
                {m.name}
              </h3>
              <div className="mb-2 font-mono text-[0.74rem] text-brand">
                {m.role}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {m.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

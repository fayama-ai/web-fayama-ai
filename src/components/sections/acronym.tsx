"use client";

import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";

export function Acronym() {
  const c = useContent();
  return (
    <section id="acronym" className="bg-white py-36">
      <div className="section-shell">
        <span className="eyebrow">{c.acronym.tag}</span>
        <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-bold leading-tight text-earth">
          {c.acronym.title}
        </h2>
        <div className="my-6 h-[3px] w-11 rounded bg-gold" />
        <p className="max-w-2xl text-muted-foreground">{c.acronym.sub}</p>

        <div className="mt-10 flex flex-col gap-4">
          {c.acronym.letters.map((l, i) => (
            <Reveal
              key={i}
              delay={(i % 2) * 0.08}
              className="group grid grid-cols-[3.2rem_1fr] items-start gap-5 rounded-2xl border border-border bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_10px_30px_rgba(27,94,32,.10)]"
            >
              <span
                className={`font-heading text-5xl font-extrabold leading-none ${
                  i % 2 ? "text-gold-400" : "text-brand"
                }`}
              >
                {l.char}
              </span>
              <div>
                <div className="font-semibold text-earth">{l.word}</div>
                <div className="mb-1 font-mono text-[0.78rem] text-brand">
                  {l.full}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {l.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

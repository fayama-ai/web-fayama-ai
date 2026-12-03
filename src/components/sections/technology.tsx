"use client";

import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { Check } from "lucide-react";

export function Technology() {
  const c = useContent();
  return (
    <section id="tech" className="bg-white py-36">
      <div className="section-shell grid items-center gap-14 lg:grid-cols-2">
        <div>
          <span className="eyebrow">{c.tech.tag}</span>
          <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-bold leading-tight text-earth">
            {c.tech.title}
          </h2>
          <div className="my-6 h-[3px] w-11 rounded bg-gold" />
          <p className="max-w-xl text-muted-foreground">{c.tech.sub}</p>

          <ul className="mt-7 flex flex-col gap-3.5">
            {c.tech.features.map((f, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="rounded-3xl border border-border bg-white p-7 shadow-[0_8px_40px_rgba(0,0,0,.06)]">
          <div className="mb-5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.08em] text-muted-foreground">
            {c.tech.pipelineLabel}
          </div>
          <div className="flex flex-col">
            {c.tech.pipeline.map((step, i) => (
              <div key={i}>
                <div className="flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-brand-50">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand font-mono text-[0.7rem] text-white">
                    {step.n}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-earth">
                      {step.name}
                    </div>
                    <div className="text-[0.78rem] text-muted-foreground">
                      {step.desc}
                    </div>
                  </div>
                </div>
                {i < c.tech.pipeline.length - 1 && (
                  <div className="ml-7 h-4 w-px bg-border" />
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

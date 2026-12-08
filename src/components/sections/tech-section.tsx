"use client";

import { RoundPhoto } from "@/components/round-photo";
import { Check } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { Reveal, RevealItem } from "@/components/reveal";

const STEP_PHOTOS = ["icones/ingestion", "icones/traitement-ia", "icones/intelligence", "icones/sorties", "icones/impact"];

export function TechSection() {
  const c = useContent();

  return (
    <section className="relative overflow-hidden bg-background pt-40 pb-32">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-[10%] -top-[20%] h-[50%] w-[50%] rounded-full bg-brand/5 blur-[120px]" />
        <div className="absolute -left-[10%] top-[40%] h-[40%] w-[40%] rounded-full bg-gold/5 blur-[100px]" />
      </div>

      <div className="section-shell relative z-10 grid items-start gap-16 lg:grid-cols-2">
        {/* Left Side: Intro & Features */}
        <div className="space-y-8">
          <div>
            <span className="eyebrow">{c.tech.tag}</span>
            <h1 className="mt-3 font-heading text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-earth">
              {c.tech.title}
            </h1>
            <div className="my-6 h-[3px] w-12 rounded bg-gold" />
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              {c.tech.sub}
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {c.tech.features.map((f, i) => (
              <RevealItem
                key={i}
                delay={i * 0.08}
                className="group flex items-start gap-4 rounded-2xl p-3 transition-colors hover:bg-white/50"
              >
                  <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-brand/10 text-brand shadow-sm transition-colors group-hover:bg-brand group-hover:text-white">
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                  <span className="text-[15px] font-medium leading-relaxed text-earth/80 transition-colors group-hover:text-earth">
                    {f}
                  </span>
              </RevealItem>
            ))}
          </ul>
        </div>

        {/* Right Side: Data Pipeline */}
        <div className="relative">
          <Reveal delay={0.2} className="h-full">
            <div className="relative rounded-[2rem] border border-white/60 bg-white/80 p-8 shadow-[0_30px_60px_rgba(0,0,0,.05)] backdrop-blur-xl sm:p-10">
              <div className="mb-10">
                <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-brand">
                  {c.tech.pipelineLabel}
                </h2>
              </div>

              <div className="relative space-y-8">
                {/* Continuous Vertical Line */}
                <div className="absolute bottom-6 left-7 top-6 w-[2px] bg-gradient-to-b from-brand/20 via-brand/10 to-transparent" />

                {c.tech.pipeline.map((step, i) => (
                  <Reveal key={i} delay={0.3 + i * 0.1}>
                    <div className="group relative flex items-start gap-6">
                      {/* Photo de l'étape, avec son numéro */}
                      <div className="relative z-10 shrink-0">
                        <RoundPhoto name={STEP_PHOTOS[i % STEP_PHOTOS.length]} className="size-14 bg-white" />
                        <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full bg-brand font-mono text-xs font-bold text-white">
                          {step.n}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="pt-2">
                        <h3 className="font-heading text-lg font-bold text-earth transition-colors group-hover:text-brand">
                          {step.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

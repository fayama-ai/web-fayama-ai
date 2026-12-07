"use client";

import Image from "next/image";
import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";

export function ImpactSection() {
  const c = useContent();

  return (
    <>
      {/* Who we serve (Ecosystem) */}
      <section className="bg-sand pt-32 pb-14">
        <div className="section-shell">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">{c.serve.tag}</span>
            <h1 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
              {c.serve.title}
            </h1>
            <div className="mx-auto my-5 h-[3px] w-11 rounded bg-gold" />
            <p className="text-muted-foreground">{c.serve.sub}</p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.serve.cards.map((card, i) => {
              const iconImgs = [
                "/images/thumbs/yield.webp", // smallholder farmers
                "/images/thumbs/action.webp", // governments
                "/images/thumbs/agriculture.webp", // development organizations
                "/images/thumbs/insight_food_security.webp", // impact investors
                "/images/thumbs/fayama_hero_experts.webp", // research institutions
                "/images/thumbs/access.webp", // cooperatives and agribusiness
              ];
              return (
                <Reveal
                  key={i}
                  delay={(i % 3) * 0.07}
                  className="rounded-2xl border border-border bg-white p-8 text-center transition-all hover:-translate-y-1 hover:border-brand hover:shadow-[0_10px_32px_rgba(62,107,47,.08)]"
                >
                  <div className="mx-auto mb-5 relative size-16 overflow-hidden rounded-full shadow-sm">
                    <Image src={iconImgs[i]} alt="" fill className="object-cover" />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-earth">{card.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-background py-36">
        <div className="section-shell">
          <div className="text-center">
            <span className="eyebrow">{c.impact.tag}</span>
            <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
              {c.impact.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{c.impact.sub}</p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {c.impact.counters.map((amb, i) => {
              return (
                <div key={i} className="text-center rounded-3xl border border-border bg-white p-8 transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/5">
                  <div className="text-3xl font-bold text-earth mb-2">{amb.num}</div>
                  <h3 className="font-heading text-sm font-semibold text-muted-foreground">{amb.label}</h3>
                </div>
              );
            })}
          </div>

          {c.impact.story && (
            <div className="mt-16 mx-auto max-w-3xl rounded-2xl bg-brand-50/50 p-8 text-center border border-brand/10">
              <p className="text-lg leading-relaxed text-earth/80 italic font-medium">
                &ldquo;{c.impact.story}&rdquo;
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Partners marquee */}
      <section className="border-y border-border bg-background py-16">
        <p className="section-shell mb-10 text-center text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
          {c.partners.label}
        </p>
        <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-16 px-6 group-hover:[animation-play-state:paused]">
            {[...c.partners.list, ...c.partners.list].map((p, i) => (
              <span
                key={i}
                className="flex items-center gap-3 text-xl font-bold text-earth/60 grayscale transition-all hover:text-brand hover:grayscale-0"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import Image from "next/image";
import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";

const ACCENT = ["bg-brand", "bg-gold", "bg-clay", "bg-brand-500"];

export function Solutions() {
  const c = useContent();
  return (
    <section id="solutions" className="bg-white py-24">
      <div className="section-shell">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div>
            <span className="eyebrow">{c.solutions.tag}</span>
            <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-bold leading-tight text-earth">
              {c.solutions.title}
            </h2>
            <div className="mt-6 h-[3px] w-11 rounded bg-gold" />
          </div>
          <p className="text-muted-foreground">{c.solutions.sub}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {c.solutions.pillars.map((p, i) => {
            const iconImgs = [
              "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=150&h=150&auto=format&fit=crop", // Food security
              "/images/insight_poverty_targeting.webp", // Poverty
              "/images/fayama_hero_experts.webp", // AI Advice
              "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=150&h=150&auto=format&fit=crop", // Market
            ];
            return (
              <Reveal
                key={i}
                delay={(i % 2) * 0.08}
                className="group relative overflow-hidden rounded-2xl border border-border bg-sand p-7 transition-all hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(0,0,0,.08)]"
              >
                <span
                  className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${ACCENT[i]}`}
                />
                <div className="mb-5 relative size-14 overflow-hidden rounded-full border-2 border-brand/20">
                  <Image src={iconImgs[i]} alt={p.title} fill className="object-cover" />
                </div>
                <h3 className="font-heading text-lg font-bold text-earth">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

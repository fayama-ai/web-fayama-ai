"use client";

import Image from "next/image";
import { useContent } from "@/lib/i18n";
import { ICONS } from "@/components/icon-map";
import { Reveal } from "@/components/reveal";

const SOLUTION_ACCENT = [
  "bg-brand", "bg-gold", "bg-[#8D6E63]", "bg-brand-500",
  "bg-blue-600", "bg-green-600", "bg-amber-600",
];

const PILLAR_IMAGES = [
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=150&h=150&auto=format&fit=crop", // impact assessment
  "https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=150&h=150&auto=format&fit=crop", // macro simulations
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop", // micro simulations
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=150&h=150&auto=format&fit=crop", // farmer identity
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=150&h=150&auto=format&fit=crop", // teleconsultation
  "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=150&h=150&auto=format&fit=crop", // satellite
  "https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=150&h=150&auto=format&fit=crop", // drone
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=150&h=150&auto=format&fit=crop",
  "/images/insight_poverty_targeting.webp",
  "/images/fayama_hero_experts.webp",
  "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=150&h=150&auto=format&fit=crop",
  "/images/insight_flood_mapping.webp",
  "/images/insight_carbon_credits.webp",
  "/images/insight_indigenous_knowledge.webp",
];

export function SolutionsSection() {
  const c = useContent();

  return (
    <section className="bg-white pt-32 pb-14">
      <div className="section-shell">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div>
            <span className="eyebrow">{c.solutions.tag}</span>
            <h1 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
              {c.solutions.title}
            </h1>
            <div className="mt-5 h-[3px] w-11 rounded bg-gold" />
          </div>
          <p className="text-muted-foreground">{c.solutions.sub}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {c.solutions.pillars.map((p, i) => {
            const accent = SOLUTION_ACCENT[i % SOLUTION_ACCENT.length];
            const img = PILLAR_IMAGES[i] ?? PILLAR_IMAGES[0];
            return (
              <Reveal
                key={i}
                delay={(i % 2) * 0.08}
                className="group relative overflow-hidden rounded-2xl border border-border bg-sand p-7 transition-all hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(0,0,0,.08)]"
              >
                <span
                  className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${accent}`}
                />
                <div className="mb-5 relative size-14 overflow-hidden rounded-full border-2 border-brand/20">
                  <Image src={img} alt={p.title} fill className="object-cover" />
                </div>
                <h3 className="font-heading text-lg font-bold text-earth">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

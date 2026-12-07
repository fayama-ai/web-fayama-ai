"use client";

import Image from "next/image";
import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";

const SOLUTION_ACCENT = [
  "bg-brand", "bg-gold", "bg-terracotta", "bg-brand-500",
  "bg-blue-600", "bg-green-600", "bg-amber-600",
];

const PILLAR_IMAGES = [
  "/images/thumbs/action.webp", // impact evaluations
  "/images/thumbs/insight_food_security.webp", // macro-simulations
  "/images/thumbs/yield.webp", // micro-simulations
  "/images/thumbs/agriculture.webp", // agricultural digital identity
  "/images/thumbs/insight_crop_disease.webp", // remote advisory
  "/images/thumbs/mapping.webp", // satellite monitoring
  "/images/thumbs/fayama_hero_plant.webp", // drone inspection
  "/images/thumbs/food_new.webp", // food security intelligence
  "/images/thumbs/insight_poverty_targeting.webp", // poverty targeting
  "/images/thumbs/fayama_hero_experts.webp", // advisory in local languages
  "/images/thumbs/access.webp", // market intelligence
  "/images/thumbs/insight_flood_mapping.webp", // flood and climate risk
  "/images/thumbs/insight_carbon_credits.webp", // carbon measurement
  "/images/thumbs/insight_indigenous_knowledge.webp", // traditional knowledge
];

export function SolutionsSection() {
  const c = useContent();

  return (
    <section className="bg-background pt-32 pb-14">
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
                className="group relative overflow-hidden rounded-2xl border border-border bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(0,0,0,.08)]"
              >
                <span
                  className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${accent}`}
                />
                <div className="mb-5 relative size-14 overflow-hidden rounded-full border-2 border-brand/20">
                  <Image src={img} alt={p.title} fill className="object-cover" />
                </div>
                <h2 className="font-heading text-lg font-bold text-earth">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

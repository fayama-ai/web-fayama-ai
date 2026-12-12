"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CountUp } from "@/components/sections/stat-counter";

const INTERVAL = 5000;

type Card = { num: string; label: string };

export function ProblemStats({ cards }: { cards: Card[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setIndex((p) => (p + 1) % cards.length),
      INTERVAL
    );
    return () => window.clearInterval(id);
  }, [paused, cards.length]);

  const active = cards[index];
  const iconImgs = [
    "/images/thumbs/yield.webp", // people facing hunger
    "/images/thumbs/food_new.webp", // share of the population
    "/images/thumbs/access.webp", // Crisis phase or worse
    "/images/thumbs/fayama_hero_plant.webp", // 2030 target
  ];
  const activeImg = iconImgs[index % iconImgs.length];
  const isOpportunity = index === cards.length - 1;

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Featured stat (one at a time) */}
      <div className="relative min-h-[260px]">
        <div
          className={`absolute inset-0 flex flex-col justify-center rounded-xl border p-8 transition-opacity duration-500 ${
            isOpportunity
              ? "border-brand-300 bg-brand-50"
              : "border-border bg-sand"
          }`}
        >
          <span
            className={`mb-4 relative overflow-hidden size-14 rounded-full shadow-sm border-2 border-white ${
              isOpportunity ? "ring-2 ring-brand/20" : ""
            }`}
          >
            <Image src={activeImg} alt="" fill className="object-cover" />
          </span>
          <span className="block font-heading text-[clamp(2.4rem,4vw,3.4rem)] font-semibold leading-none text-brand">
            <CountUp value={active.num} />
          </span>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-earth/80">
            {active.label}
          </p>
        </div>
      </div>

      {/* Progress dots */}
      <div className="mt-6 flex items-center gap-2.5">
        {cards.map((_, i) => {
          const isActive = i === index;
          return (
            <button
              key={i}
              type="button"
              aria-label={`Voir la statistique ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`relative h-2 rounded-full transition duration-300 after:absolute after:-inset-x-1 after:-inset-y-3 ${
                isActive ? "w-8 bg-brand" : "w-2.5 bg-clay/25 hover:bg-clay/50"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

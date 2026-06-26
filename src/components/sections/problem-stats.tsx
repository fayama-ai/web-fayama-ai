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
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1518331647614-7a1f04cd34f5?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=150&h=150&fit=crop"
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
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <span
            className={`mb-4 relative overflow-hidden size-14 rounded-full shadow-sm border-2 border-white ${
              isOpportunity ? "ring-2 ring-brand/20" : ""
            }`}
          >
            <Image src={activeImg} alt="" fill className="object-cover" />
          </span>
          <span className="block font-heading text-[clamp(2.4rem,4vw,3.4rem)] font-extrabold leading-none text-brand">
            <CountUp value={active.num} />
          </span>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-slate-700">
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
              className={`h-2 rounded-full transition-all duration-300 ${
                isActive ? "w-8 bg-brand" : "w-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

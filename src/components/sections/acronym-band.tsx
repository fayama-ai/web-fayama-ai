"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n";

// Realistic images mapped to each FAYAMA letter, in order.
// Generated and placed in /public/acronym/.
const LETTER_IMAGES = [
  "/images/food_new.png",
  "/images/agriculture.png",
  "/images/yield.png",
  "/images/access.png",
  "/images/mapping.png",
  "/images/action.png",
];

export function AcronymBand() {
  const { c } = useLanguage();
  const letters = c.acronym.letters;

  return (
    <div>
      <span className="eyebrow">{c.acronym.tag}</span>
      <h2 className="mt-2 font-heading text-2xl font-bold text-earth">
        {c.acronym.title}
      </h2>
      <p className="mb-6 mt-2 max-w-2xl text-sm text-muted-foreground">
        {c.acronym.sub}
      </p>

      {/* Auto-scrolling marquee band */}
      <div className="mt-8 overflow-hidden">
        <div className="flex w-max animate-marquee gap-5 hover:[animation-play-state:paused] pb-6">
          {[...letters, ...letters].map((l, i) => {
            const index = i % letters.length;
            const img = LETTER_IMAGES[index % LETTER_IMAGES.length];
            const isGold = index % 2 === 1;
            return (
              <article
                key={i}
                className="relative w-[280px] shrink-0 overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(27,94,32,.16)]"
              >
                {/* Image */}
                  <div className="relative h-44 w-full overflow-hidden">
                    <Image
                      src={img}
                      alt={l.word}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    {/* Big letter */}
                    <span
                      className={`absolute left-4 top-3 font-heading text-5xl font-extrabold leading-none drop-shadow-lg ${
                        isGold ? "text-gold-400" : "text-brand-300"
                      }`}
                    >
                      {l.char}
                    </span>
                    {/* Word over image */}
                    <div className="absolute bottom-3 left-4 right-4">
                      <div className="font-heading text-lg font-bold text-white drop-shadow">
                        {l.word}
                      </div>
                    </div>
                  </div>

              {/* Text */}
              <div className="p-5">
                <div className="font-mono text-[0.7rem] text-brand">
                  {l.full}
                </div>
                <p className="mt-1.5 text-[0.78rem] leading-relaxed text-muted-foreground">
                  {l.desc}
                </p>
              </div>
            </article>
          );
        })}
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useRef, useCallback } from "react";
import { useLanguage } from "@/lib/i18n";

// Realistic images mapped to each FAYAMA letter, in order.
// Generated and placed in /public/acronym/.
const LETTER_IMAGES = [
  "/images/food_new.webp",
  "/images/agriculture.webp",
  "/images/yield.webp",
  "/images/access.webp",
  "/images/mapping.webp",
  "/images/action.webp",
];

export function AcronymBand() {
  const { c } = useLanguage();
  const letters = c.acronym.letters;
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const pauseTrack = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "paused";
  };
  const resumeTrack = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "running";
  };

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.pageX - (outerRef.current?.offsetLeft ?? 0);
    scrollLeft.current = outerRef.current?.scrollLeft ?? 0;
    if (outerRef.current) outerRef.current.style.cursor = "grabbing";
    pauseTrack();
  }, []);

  const onMouseUp = useCallback(() => {
    isDragging.current = false;
    if (outerRef.current) outerRef.current.style.cursor = "grab";
    resumeTrack();
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current || !outerRef.current) return;
    e.preventDefault();
    const x = e.pageX - outerRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    outerRef.current.scrollLeft = scrollLeft.current - walk;
  }, []);

  return (
    <div>
      <span className="eyebrow">{c.acronym.tag}</span>
      <h2 className="mt-3 font-heading text-4xl font-semibold text-earth md:text-[2.6rem]">
        {c.acronym.title}
      </h2>
      <p className="mb-6 mt-4 max-w-2xl text-lg text-muted-foreground">
        {c.acronym.sub}
      </p>

      {/* Scrollable band: auto-scroll + drag to scroll manually */}
      <div
        ref={outerRef}
        tabIndex={0}
        role="region"
        aria-label={c.acronym.title}
        className="mt-8 overflow-x-auto cursor-grab select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onMouseMove={onMouseMove}
      >
        <div ref={trackRef} className="flex w-max animate-marquee gap-5 pb-6">
          {[...letters, ...letters].map((l, i) => {
            const index = i % letters.length;
            const img = LETTER_IMAGES[index % LETTER_IMAGES.length];
            const isGold = index % 2 === 1;
            return (
              <article
                key={i}
                className="relative w-[280px] shrink-0 overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(62,107,47,.16)]"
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
                      className={`absolute left-4 top-3 font-heading text-5xl font-semibold leading-none drop-shadow-lg ${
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
                <div className="font-mono text-xs text-brand">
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


"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { useLanguage, useLocalePath } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";

const HERO_IMAGES = [
  "/images/fayama_hero_plant.webp",
  "/images/fayama_hero_experts.webp"
];

export function Hero() {
  const { c } = useLanguage();
  const lp = useLocalePath();
  const [brand, ...titleRest] = c.hero.titleLines;
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000); // changes image every 6 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] overflow-hidden"
    >
      {/* Background image slideshow */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-earth">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentImageIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={HERO_IMAGES[currentImageIdx]}
              alt=""
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
        {/* Warm earth veil: dark behind the text on the left, the photo stays visible on the right. */}
        <div className="absolute inset-0 bg-gradient-to-r from-earth-900/90 via-earth-900/65 to-earth-900/20" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-earth-900/70 to-transparent" />
      </div>

      {/* Content overlay */}
      <div
        className="section-shell relative z-20 flex min-h-[100svh] flex-col justify-center pt-28 pb-16"
      >
        <div className="max-w-2xl">
          <span
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-white backdrop-blur-sm"
          >
            <MapPin className="size-3" />
            {c.hero.tag}
          </span>

          <h1 className="font-heading text-[clamp(2.6rem,5.2vw,4.6rem)] font-medium leading-[1.04] tracking-tight text-white">
            <span className="block font-semibold text-gold">
              {brand}
            </span>
            {titleRest.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/90"
          >
            {c.hero.sub}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={lp("/solutions")}
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-600"
            >
              {c.hero.cta1}
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-14 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
          {c.hero.stats.map((s, i) => (
            <div key={i} className="border-l-2 border-gold pl-4">
              <div
                className="font-heading text-[2rem] font-medium leading-none tracking-tight text-white"
              >
                {s.num}
              </div>
              <div className="mt-2 text-[0.8rem] font-medium leading-snug text-white/80">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage, useLocalePath } from "@/lib/i18n";

// hd : version haute définition, chargée seulement sur grand écran.
const SLIDES: { src: string; hd?: string }[] = [
  { src: "/images/accueil-linguere.webp", hd: "/images/accueil-linguere-hd.webp" },
  { src: "/images/fayama_hero_plant.webp" },
];
const SLIDE_MS = 7000;

export function Hero() {
  const { c } = useLanguage();
  const lp = useLocalePath();
  const [brand, ...titleRest] = c.hero.titleLines;
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setSlide((n) => (n + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="hero" className="bg-white pt-[72px]">
      <div className="relative">
        {/* Le cadre a les proportions de l'image à la loupe : elle s'affiche entière, sans recadrage ni voile.
            Il commence sous le menu. */}
        <div className="relative aspect-[1672/941] w-full overflow-hidden bg-earth">
          {SLIDES.map(({ src, hd }, i) => (
            <picture key={src}>
              {hd && <source media="(min-width: 1024px)" srcSet={hd} />}
              <Image
                src={src}
                alt={i === 0 ? brand : ""}
                fill
                loading="eager"
                fetchPriority={i === 0 ? "high" : "auto"}
                sizes="100vw"
                className={`object-cover transition-opacity duration-[1500ms] ease-in-out ${i === slide ? "opacity-100" : "opacity-0"}`}
              />
            </picture>
          ))}
        </div>

        {/* Grand écran : texte sur l'image, dans l'espace libre à gauche de la loupe et du nom « Linguère » (28 % de la largeur).
            Les tailles suivent la largeur de l'écran pour ne jamais toucher la loupe.
            Petit écran : l'image est trop petite, le texte passe dessous. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(7,32,18,.86)_0%,rgba(7,32,18,.74)_20%,rgba(7,32,18,0)_37%)] [mask-image:linear-gradient(180deg,transparent_16%,#000_38%)] lg:block"
        />
        <div className="px-6 py-10 md:px-10 lg:absolute lg:bottom-[4.5vw] lg:left-0 lg:w-[31%] lg:py-0 lg:pr-0 lg:pl-[3vw]">
          <p className="mb-3 text-sm font-semibold text-brand lg:mb-[0.8vw] lg:text-[max(0.75rem,0.9vw)] lg:text-white/90">{c.hero.tag}</p>
          <h1 className="font-heading text-[clamp(2rem,6vw,3rem)] font-semibold lg:max-w-[23vw] leading-[1.15] tracking-tight text-brand-700 lg:text-[2.15vw] lg:text-white">
            {titleRest.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-earth/85 lg:mt-[1.2vw] lg:max-w-[21.5vw] lg:text-[max(0.875rem,1.15vw)] lg:leading-[1.6] lg:text-white/90">
            {c.hero.sub}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-[1.9vw] lg:gap-x-[1.4vw]">
            <a
              href={lp("/solutions")}
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-600 lg:bg-white lg:px-[1.3vw] lg:py-[0.85vw] lg:text-[max(0.8rem,1vw)] lg:text-brand-700 lg:hover:bg-gold"
            >
              {c.hero.cta1}
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href={lp("/contact")}
              className="font-semibold text-brand underline decoration-1 underline-offset-[6px] transition-colors hover:text-brand-600 lg:text-[max(0.8rem,1vw)] lg:text-white lg:hover:text-gold"
            >
              {c.nav.contact}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

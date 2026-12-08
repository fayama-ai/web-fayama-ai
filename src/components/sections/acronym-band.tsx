"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

// Trois photos réelles par lettre de FAYAMA, dans l'ordre des lettres :
// la grande photo d'abord, puis les deux petites.
// Sources : Pexels, sauf lettres/m-1.jpg (satellite Copernicus Sentinel-2, mention obligatoire).
const LETTER_PHOTOS = ["f", "agri", "y", "acces", "m", "action"].map((name) =>
  [1, 2, 3].map((n) => `/images/lettres/${name}-${n}.webp`),
);

const IMAGE_CREDITS: Record<string, string> = {
  "/images/lettres/m-1.webp": "Copernicus Sentinel 2020",
};

// Place de chaque photo dans la mosaïque : la grande, puis les deux petites.
const SLOTS = [
  "col-span-2 col-start-1 row-span-2 row-start-1",
  "col-start-3 row-start-1",
  "col-start-3 row-start-2",
];

type Letter = { char: string; word: string; full: string; desc: string };

function LetterCard({ letter, sources, gold, zoomLabel }: {
  letter: Letter;
  sources: string[];
  gold: boolean;
  zoomLabel: string;
}) {
  const [order, setOrder] = useState(sources);

  // Un clic sur une petite photo l'échange avec la grande.
  const promote = (src: string) =>
    setOrder((current) => {
      const next = [...current];
      const i = next.indexOf(src);
      [next[0], next[i]] = [next[i], next[0]];
      return next;
    });

  return (
    <article className="w-[min(600px,86vw)] shrink-0 snap-start overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
      <div className="grid h-72 grid-cols-3 grid-rows-2 gap-1 sm:h-96">
        {/* Ordre du DOM fixe, seule la place change : l'animation reste fluide. */}
        {sources.map((src) => {
          const slot = order.indexOf(src);
          const big = slot === 0;
          return (
            <motion.button
              key={src}
              type="button"
              layout
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              onClick={() => !big && promote(src)}
              aria-label={big ? letter.word : `${zoomLabel} (${letter.word})`}
              className={`group relative overflow-hidden ${SLOTS[slot]} ${big ? "cursor-default" : "cursor-zoom-in"}`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 640px) 60vw, 400px"
                className={`object-cover ${big ? "" : "transition-transform duration-500 group-hover:scale-110"}`}
              />
              {big && (
                <>
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-black/20" />
                  <span
                    className={`absolute left-5 top-3 font-heading text-7xl font-extrabold leading-none drop-shadow-lg ${
                      gold ? "text-gold-400" : "text-brand-300"
                    }`}
                  >
                    {letter.char}
                  </span>
                  <span className="absolute bottom-4 left-5 right-4 text-left font-heading text-2xl font-bold text-white drop-shadow">
                    {letter.word}
                  </span>
                </>
              )}
              {IMAGE_CREDITS[src] && (
                <span className="absolute right-2 top-2 rounded bg-black/55 px-1.5 py-0.5 text-[0.6rem] text-white">
                  © {IMAGE_CREDITS[src]}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      <div className="p-6">
        <div className="font-mono text-xs text-brand">{letter.full}</div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{letter.desc}</p>
      </div>
    </article>
  );
}

export function AcronymBand() {
  const { lang, c } = useLanguage();
  const letters = c.acronym.letters;
  const ui = (lang === "fr" || lang === "wo")
    ? { prev: "Lettre précédente", next: "Lettre suivante", zoom: "Agrandir cette photo" }
    : { prev: "Previous letter", next: "Next letter", zoom: "Enlarge this photo" };
  const trackRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const goTo = (index: number) => {
    const el = trackRef.current;
    const card = el?.children[index] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  const step = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.children[0] as HTMLElement | undefined;
    if (el && card) el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  // Centrées sur la hauteur des photos (h-72, puis sm:h-96).
  const arrow =
    "absolute top-36 z-10 flex size-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-brand shadow-lg backdrop-blur-sm transition hover:scale-110 hover:bg-white disabled:pointer-events-none disabled:opacity-0 sm:top-48 sm:size-20";

  return (
    <div>
      <span className="eyebrow">{c.acronym.tag}</span>
      <h2 className="mt-2 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold text-earth">
        {c.acronym.title}
      </h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">{c.acronym.sub}</p>

      <div className="mt-8">
        {/* Accès direct à chaque lettre */}
        <div className="flex gap-1.5">
          {letters.map((l, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={l.word}
              className="size-9 rounded-full bg-brand/10 font-heading font-bold text-brand transition-colors hover:bg-brand hover:text-white"
            >
              {l.char}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-6">
        <button type="button" onClick={() => step(-1)} disabled={edges.start} aria-label={ui.prev} className={`${arrow} left-3`}>
          <ChevronLeft className="size-8 sm:size-11" aria-hidden />
        </button>
        <button type="button" onClick={() => step(1)} disabled={edges.end} aria-label={ui.next} className={`${arrow} right-3`}>
          <ChevronRight className="size-8 sm:size-11" aria-hidden />
        </button>
      <MotionConfig reducedMotion="user">
        <div
          ref={trackRef}
          onScroll={updateEdges}
          className="flex snap-x snap-mandatory items-start gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {letters.map((l, i) => (
            <LetterCard
              key={i}
              letter={l}
              sources={LETTER_PHOTOS[i % LETTER_PHOTOS.length]}
              gold={i % 2 === 1}
              zoomLabel={ui.zoom}
            />
          ))}
        </div>
      </MotionConfig>
      </div>
    </div>
  );
}

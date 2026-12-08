"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { TRADES, type Trade } from "@/lib/trades";

// Deux photos par métier (public/images/metiers/<id>-1 et -2) : le grand losange puis le petit.
// Sources : Pexels, sauf la vue satellite et le drone déjà présents sur le site.
const DIAMOND = "[clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]";

function TradeCard({ trade, swapLabel }: { trade: Trade; swapLabel: string }) {
  const [swapped, setSwapped] = useState(false);
  const [big, small] = (swapped ? [2, 1] : [1, 2]).map((n) => `/images/metiers/${trade.id}-${n}.webp`);

  // Aucun fond : seuls les losanges et la description sont visibles.
  return (
    <article className="group w-[min(320px,84vw)] shrink-0 snap-start text-center">
      <div className="relative mx-auto h-72 w-full">
        <div className={`absolute left-1/2 top-0 size-72 -translate-x-1/2 overflow-hidden ${DIAMOND}`}>
          <Image src={big} alt="" fill sizes="300px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
        <button
          type="button"
          onClick={() => setSwapped((s) => !s)}
          aria-label={`${swapLabel} (${trade.name})`}
          className={`absolute bottom-0 right-0 size-28 bg-gold transition-transform duration-300 hover:rotate-6 hover:scale-110 ${DIAMOND}`}
        >
          <span className={`absolute inset-1 overflow-hidden ${DIAMOND}`}>
            <Image src={small} alt="" fill sizes="120px" className="object-cover" />
          </span>
        </button>
      </div>
      <h3 className="mt-5 font-heading text-xl font-bold leading-tight text-brand">{trade.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{trade.desc}</p>
    </article>
  );
}

export function TradesBand() {
  const { lang } = useLanguage();
  const t = TRADES[lang === "fr" || lang === "wo" ? "fr" : "en"];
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

  const step = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.children[0] as HTMLElement | undefined;
    if (el && card) el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  // Mêmes flèches que la bande des lettres, centrées sur les photos.
  const arrow =
    "absolute top-36 z-10 flex size-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-brand shadow-lg backdrop-blur-sm transition hover:scale-110 hover:bg-white disabled:pointer-events-none disabled:opacity-0 sm:size-20";

  return (
    <section className="bg-background py-24">
      <div className="section-shell">
        <h2 className="font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold text-earth">{t.title}</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">{t.sub}</p>

        <div className="relative mt-8">
          <button type="button" onClick={() => step(-1)} disabled={edges.start} aria-label={t.prev} className={`${arrow} left-3`}>
            <ChevronLeft className="size-8 sm:size-11" aria-hidden />
          </button>
          <button type="button" onClick={() => step(1)} disabled={edges.end} aria-label={t.next} className={`${arrow} right-3`}>
            <ChevronRight className="size-8 sm:size-11" aria-hidden />
          </button>
          <div
            ref={trackRef}
            onScroll={updateEdges}
            className="flex snap-x snap-mandatory items-start gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {t.list.map((trade) => (
              <TradeCard key={trade.id} trade={trade} swapLabel={t.swap} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

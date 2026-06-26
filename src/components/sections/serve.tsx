"use client";

import Image from "next/image";
import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { ICONS } from "@/components/icon-map";

export function Serve() {
  const c = useContent();
  return (
    <section id="serve" className="bg-white py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{c.serve.tag}</span>
          <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.8rem)] font-bold leading-tight text-earth">
            {c.serve.title}
          </h2>
          <div className="mx-auto my-6 h-[3px] w-11 rounded bg-gold" />
          <p className="text-muted-foreground">{c.serve.sub}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.serve.cards.map((card, i) => {
            const iconImgs = [
              "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=150&h=150&fit=crop", // Farmers
              "https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?w=150&h=150&fit=crop", // Govt
              "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=150&h=150&fit=crop", // NGOs
              "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=150&h=150&fit=crop", // Investors
              "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=150&h=150&fit=crop", // Research
              "https://images.unsplash.com/photo-1559884743-74a57598c6c7?w=150&h=150&fit=crop"  // Cooperatives
            ];
            
            const imgs = [
              "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=600&auto=format&fit=crop", // Farmers
              "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=600&auto=format&fit=crop", // Govt
              "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=600&auto=format&fit=crop", // NGOs
              "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=600&auto=format&fit=crop", // Investors
              "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=600&auto=format&fit=crop", // Research
              "https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=600&auto=format&fit=crop"  // Cooperatives
            ];
            
            return (
              <Reveal
                key={i}
                delay={(i % 3) * 0.07}
                className="group relative overflow-hidden rounded-2xl border border-border bg-white transition-all hover:-translate-y-1 hover:border-brand hover:shadow-[0_16px_44px_rgba(0,0,0,.08)]"
              >
                <div className="relative h-36 w-full overflow-hidden">
                  <Image
                    src={imgs[i]}
                    alt={card.title}
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
                <div className="p-7 text-center">
                  <div className="mx-auto mb-4 relative size-14 overflow-hidden rounded-full shadow-sm -mt-12 z-10 border-4 border-white bg-white">
                    <Image src={iconImgs[i]} alt="" fill className="object-cover" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-earth">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {card.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useContent } from "@/lib/i18n";
import { ICONS } from "@/components/icon-map";
import { Reveal } from "@/components/reveal";

export function EcosystemSection() {
  const c = useContent();

  return (
    <>
      {/* Who we serve */}
      <section className="bg-white pt-32 pb-14">
        <div className="section-shell">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">{c.serve.tag}</span>
            <h1 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-earth">
              {c.serve.title}
            </h1>
            <div className="mx-auto my-5 h-[3px] w-11 rounded bg-gold" />
            <p className="text-muted-foreground">{c.serve.sub}</p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.serve.cards.map((card, i) => {
              const iconImgs = [
                "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=150&h=150&fit=crop", // Farmers
                "https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?w=150&h=150&fit=crop", // Govt
                "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=150&h=150&fit=crop", // NGOs
                "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=150&h=150&fit=crop", // Investors
                "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=150&h=150&fit=crop", // Research
                "https://images.unsplash.com/photo-1559884743-74a57598c6c7?w=150&h=150&fit=crop"  // Cooperatives
              ];
              return (
                <Reveal
                  key={i}
                  delay={(i % 3) * 0.07}
                  className="rounded-2xl border border-border p-7 text-center transition-all hover:-translate-y-1 hover:border-brand hover:shadow-[0_10px_32px_rgba(27,94,32,.10)]"
                >
                  <div className="mx-auto mb-4 relative size-14 overflow-hidden rounded-full shadow-sm">
                    <Image src={iconImgs[i]} alt="" fill className="object-cover" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-earth">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>


      {/* Partners marquee */}
      <section className="border-y border-border bg-white py-12">
        <p className="section-shell mb-7 text-center text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          {c.partners.label}
        </p>
        <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-12 px-6 group-hover:[animation-play-state:paused]">
            {[...c.partners.list, ...c.partners.list].map((p, i) => (
              <span
                key={i}
                className="flex items-center gap-3 text-lg font-bold text-earth/25 grayscale transition-all hover:text-brand hover:grayscale-0"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

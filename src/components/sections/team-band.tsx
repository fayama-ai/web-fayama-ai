"use client";

import { useLanguage } from "@/lib/i18n";
import { TeamAvatar } from "@/components/sections/team-avatar";

export function TeamBand() {
  const { c } = useLanguage();
  const members = c.team.members;

  // Duplicate the list so the marquee can loop seamlessly.
  const loop = [...members, ...members];

  return (
    <div>
      <span className="eyebrow">{c.team.tag}</span>
      <h2 className="mt-2 font-heading text-2xl font-bold text-earth">
        {c.team.title}
      </h2>
      <p className="mb-6 mt-2 max-w-2xl text-sm text-muted-foreground">
        {c.team.sub}
      </p>

      {/* Slow marquee band */}
      <div className="team-band group relative -mx-[calc((100vw-100%)/2)] overflow-hidden px-[calc((100vw-100%)/2)]">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-sand to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-sand to-transparent" />

        <div className="team-track flex w-max gap-4 py-2">
          {loop.map((m, i) => (
            <article
              key={i}
              className="w-[300px] shrink-0 rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_32px_rgba(0,0,0,.07)] sm:w-[320px]"
            >
              <TeamAvatar
                initials={m.initials}
                gradient={m.gradient}
                name={m.name}
              />
              <h3 className="font-heading text-base font-bold text-earth">
                {m.name}
              </h3>
              <div className="mb-2 font-mono text-[0.72rem] text-brand">
                {m.role}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {m.desc}
              </p>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        .team-track {
          /* Slower than the acronym band (38s) for a calmer feel. */
          animation: team-scroll 20s linear infinite;
        }
        .team-band:hover .team-track {
          animation-play-state: paused;
        }
        @keyframes team-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .team-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

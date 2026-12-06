"use client";

import { useContent } from "@/lib/i18n";
import { ProblemStats } from "@/components/sections/problem-stats";

export function ChallengeSection() {
  const c = useContent();

  return (
    <section id="challenge" className="bg-white py-24 md:py-36">
      <div className="section-shell space-y-12">
        <div className="relative overflow-hidden rounded-xl bg-white border border-slate-200 shadow-sm">
          <div className="relative grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
            <div>
              <span className="text-[0.85rem] font-bold uppercase tracking-wider text-brand">
                {c.problem.tag}
              </span>
              <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-tight text-slate-900 text-balance">
                {c.problem.title}
              </h2>
              <div className="my-6 h-1 w-12 rounded bg-brand" />
              <p className="max-w-md text-base leading-relaxed text-slate-600">
                {c.problem.body}
              </p>
            </div>

            <ProblemStats cards={c.problem.cards} />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useContent } from "@/lib/i18n";

export function Insights() {
  const c = useContent();
  return (
    <section id="insights" className="bg-white py-36">
      <div className="section-shell">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <span className="text-[0.85rem] font-bold uppercase tracking-wider text-brand">
            {c.insights.tag}
          </span>
          <h2 className="mt-4 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-tight text-slate-900">
            {c.insights.title}
          </h2>
          <div className="mt-6 mb-6 h-1 w-12 rounded bg-brand" />
          <p className="text-base text-slate-600 leading-relaxed">
            {c.insights.sub}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {c.insights.posts.map((post, i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  sizes="(max-width:768px) 100vw, 33vw"
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.05em] text-brand">
                  {post.cat}
                </span>
                <h3 className="font-heading text-lg font-bold leading-snug text-slate-900">
                  {post.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-slate-600">
                  {post.desc}
                </p>
                <div className="mt-auto pt-5 text-[0.8rem] font-medium text-slate-400">
                  {post.date}
                </div>
                {post.url && (
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-sm font-semibold text-brand underline-offset-2 hover:underline"
                  >
                    {c.insights.read ?? "Read the study"}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

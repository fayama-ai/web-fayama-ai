import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RAPPORTEUR, STUDIES } from "@/lib/studies";

// Export statique : une page est générée pour chaque étude de la liste.
export function generateStaticParams() {
  return STUDIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = STUDIES.find((s) => s.slug === slug);
  return study ? { title: study.title, description: study.summary } : {};
}

// Lettrine façon presse : la première lettre de chaque section, haute de deux lignes.
function Opening({ text }: { text: string }) {
  return (
    <>
      <span className="float-left mr-2 mt-1 font-heading text-[3.6rem] font-bold leading-[0.9] text-[#0f4a1c]">{text.charAt(0)}</span>
      {text.slice(1)}
    </>
  );
}

export default async function StudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = STUDIES.find((s) => s.slug === slug);
  if (!study) notFound();
  const { source } = study;

  return (
    <main lang="fr" className="min-h-screen flex-1 bg-white text-black">
      {/* Page de garde verte, avec le drone du rapport. */}
      <header className="relative isolate overflow-hidden bg-[#0f4a1c] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/drone.webp" alt="" className="pointer-events-none absolute right-4 top-4 w-32 md:right-[6%] md:top-6 md:w-64" />
        <div className="relative mx-auto max-w-4xl px-5 py-12 md:py-16">
          <Link href="/fr/solutions#insights" className="text-sm font-semibold text-white/80 hover:underline">
            ← Retour aux études
          </Link>

          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.14em] text-white/80">Note de lecture · {study.category}</p>
          <h1 className="mt-3 font-heading text-3xl font-bold leading-tight md:text-5xl">{study.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-white/80">{study.summary}</p>
          <p className="mt-8 border-t border-white/20 pt-4 text-sm leading-relaxed text-white/75">
            Rapporteur <strong className="text-white">{RAPPORTEUR}</strong> · {study.date}
            <br />
            Étude présentée : « <span lang="en">{source.title}</span> », {source.journal}, {source.year}. Ce travail n&apos;est pas une recherche de FAYAMA.AI.
          </p>
        </div>
      </header>

      <div className="relative">
      {/* Filigrane : la carte d'Afrique reste au milieu de la partie blanche pendant la lecture. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 flex h-[100svh] items-center justify-center">
          <div className="h-[68svh] w-full max-w-xl bg-[url('/images/carte-afrique.webp')] bg-contain bg-center bg-no-repeat opacity-[0.13]" />
        </div>
      </div>
      <article className="relative mx-auto max-w-4xl px-5 pb-12 pt-2 md:pb-16">
        {study.sections.map((section, i) => (
          <section key={section.title} className="mt-10">
            <h2 className="font-heading text-xl font-bold text-[#0f4a1c]">
              <span>{i + 1}.</span> {section.title}
            </h2>
            <p className="mt-3 hyphens-auto leading-8 sm:text-justify"><Opening text={section.paragraphs.join(" ")} /></p>
          </section>
        ))}

        <footer className="mt-14 border-t-2 border-black pt-5 text-sm leading-relaxed">
          <h2 className="font-heading text-base font-bold text-[#0f4a1c]">Source</h2>
          <p className="mt-2">
            {source.authors} ({source.year}). <span lang="en">{source.title}</span>. <em>{source.journal}</em>. Licence {source.licence}.
          </p>
          <p className="mt-2">
            <a href={`https://doi.org/${source.doi}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline underline-offset-4">
              Lire l&apos;étude originale →
            </a>
          </p>
          <p className="mt-2 text-black/65">
            Version consultée, {source.readAt}. Les chiffres de cette note viennent de l&apos;article ; le résumé et les commentaires sont ceux du rapporteur.
          </p>
        </footer>
      </article>
      </div>
    </main>
  );
}

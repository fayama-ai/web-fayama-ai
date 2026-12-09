"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useContent, useLanguage } from "@/lib/i18n";
import { ORG, type OrgId, type OrgNode } from "@/lib/org";

// Équipe fondatrice : l'organigramme du document de présentation, façon planche d'imprimerie.
// Des cercles pour les photos, de fins traits pour la hiérarchie, et une fenêtre qui s'ouvre près du poste touché.
// Vert et blanc uniquement. Pour une photo : déposer le fichier dans public/images/equipe/ et l'ajouter ci-dessous.
const PHOTOS: Partial<Record<OrgId, string>> = {};

const LOOK: Record<OrgId, { initials: string; circle: string; size: string }> = {
  dg: { initials: "DG", circle: "bg-forest text-white", size: "size-28" },
  tech: { initials: "DT", circle: "bg-brand text-white", size: "size-24" },
  ag: { initials: "DA", circle: "bg-white text-forest", size: "size-24" },
  inf: { initials: "INF", circle: "bg-brand-50 text-forest", size: "size-20" },
  dsg: { initials: "DSG", circle: "bg-brand-50 text-forest", size: "size-20" },
  ops: { initials: "OPS", circle: "bg-brand-50 text-forest", size: "size-20" },
  exp: { initials: "EXP", circle: "bg-white text-forest", size: "size-20" },
  jur: { initials: "CJ", circle: "bg-white text-forest", size: "size-20" },
};

// Les postes apparaissent l'un après l'autre, du haut vers le bas.
const DELAY: Record<OrgId, number> = { dg: 0, tech: 0.35, ag: 0.5, jur: 0.6, exp: 0.7, inf: 0.8, dsg: 0.9, ops: 1 };

const LINE = "absolute bg-forest";

function VLine({ className }: { className: string }) {
  return (
    <motion.span
      aria-hidden
      className={`${LINE} w-[3px] origin-top -translate-x-1/2 ${className}`}
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    />
  );
}

function HLine({ className }: { className: string }) {
  return (
    <motion.span
      aria-hidden
      className={`${LINE} h-[3px] origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
    />
  );
}

// Côté où s'ouvre la fenêtre, à côté du poste (en bas de l'écran sur téléphone).
type Align = "left" | "right";

// Fenêtre ouverte près du poste (en bas de l'écran sur téléphone).
function Popover({ node, align, close, closeLabel }: {
  node: OrgNode;
  align: Align;
  close: () => void;
  closeLabel: string;
}) {
  const place = align === "left" ? "lg:right-full lg:mr-4" : "lg:left-full lg:ml-4";
  const arrow = align === "left" ? "lg:-right-2 lg:border-r lg:border-t" : "lg:-left-2 lg:border-b lg:border-l";
  return (
    <>
      <div aria-hidden className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={close} />
      <motion.div
        role="dialog"
        aria-label={node.name}
        data-org
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className={`fixed inset-x-3 bottom-3 z-50 max-h-[75vh] overflow-y-auto rounded-xl border border-forest/20 bg-white p-5 text-left shadow-2xl lg:absolute lg:inset-x-auto lg:bottom-auto lg:top-2 lg:max-h-none lg:w-[24rem] lg:overflow-visible ${place}`}
      >
        <span aria-hidden className={`absolute top-10 hidden size-4 rotate-45 border-forest/20 bg-white lg:block ${arrow}`} />
        <button
          type="button"
          onClick={close}
          aria-label={closeLabel}
          className="absolute right-3 top-2 text-2xl leading-none text-forest/60 transition hover:text-forest"
        >
          ×
        </button>
        <h3 className="pr-6 font-heading text-lg font-bold leading-tight text-forest">{node.name}</h3>
        {node.role && <p className="mt-0.5 text-xs italic text-forest/70">{node.role}</p>}
        <p className="mt-3 text-[0.84rem] leading-relaxed text-forest/85">{node.desc}</p>
        <ul className="mt-3 space-y-1.5">
          {node.tasks.map((task) => (
            <li key={task} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-forest">
              <span aria-hidden className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-brand" />
              {task}
            </li>
          ))}
        </ul>
      </motion.div>
    </>
  );
}

// Un poste : le cercle de la photo, puis son titre en dessous.
function Post({ id, node, open, onToggle, founder, align, horizontal, closeLabel }: {
  id: OrgId;
  node: OrgNode;
  open: boolean;
  onToggle: (id: OrgId) => void;
  founder?: string;
  align: Align;
  horizontal?: boolean;
  closeLabel: string;
}) {
  const look = LOOK[id];
  const photo = PHOTOS[id];
  return (
    <motion.div
      data-org
      initial={{ opacity: 0, y: 18, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: DELAY[id], ease: "easeOut" }}
      className={`relative ${horizontal ? "flex items-center gap-4 text-left" : "text-center"}`}
    >
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`group ${horizontal ? "flex items-center gap-4 text-left" : "mx-auto block w-full text-center"}`}
      >
        <span
          className={`relative mx-auto grid shrink-0 place-items-center rounded-full border-2 border-forest/70 font-heading text-base font-bold transition duration-300 ${
            horizontal ? "mx-0 size-16" : look.size
          } ${look.circle} ${open ? "ring-4 ring-brand/35" : "group-hover:scale-105"}`}
        >
          {!open && (
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-brand"
              animate={{ scale: [1, 1.35], opacity: [0.45, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut", delay: DELAY[id] + 1 }}
            />
          )}
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/images/equipe/${photo}`} alt="" className="absolute inset-0 size-full rounded-full object-cover" />
          ) : (
            look.initials
          )}
        </span>
        <span className={`block ${horizontal ? "" : "mt-3"}`}>
          <span className={`block font-heading text-[1.02rem] font-bold leading-tight text-forest ${open ? "underline decoration-brand decoration-2 underline-offset-4" : ""}`}>
            {node.name}
          </span>
          {node.role && <span className="mt-1 block text-xs italic leading-snug text-forest/70">{node.role}</span>}
          {founder && <span className="mt-0.5 block text-xs font-bold text-brand">{founder}</span>}
        </span>
      </button>
      {open && <Popover node={node} align={align} close={() => onToggle(id)} closeLabel={closeLabel} />}
    </motion.div>
  );
}

export function TeamSection() {
  const c = useContent();
  const { lang } = useLanguage();
  const french = lang === "fr" || lang === "wo";
  const org = ORG[french ? "fr" : "en"];
  const [open, setOpen] = useState<OrgId | null>(null);
  const founder = c.team.members[0]?.name;
  const ui = french
    ? { validates: "valide les conseils", advises: "conseille", close: "Fermer" }
    : { validates: "validates the advice", advises: "advises", close: "Close" };

  const toggle = (id: OrgId) => setOpen((cur) => (cur === id ? null : id));

  // Échap ou un clic ailleurs referme la fenêtre.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest("[data-org]")) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const post = (id: OrgId, align: Align, horizontal = false) => (
    <Post
      id={id}
      node={org.nodes[id]}
      open={open === id}
      onToggle={toggle}
      founder={id === "dg" ? founder : id === "tech" ? "Samson Koffi AWOUTO" : undefined}
      align={align}
      horizontal={horizontal}
      closeLabel={ui.close}
    />
  );

  return (
    <section className="bg-background py-24 md:py-32">
      <div className="section-shell">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">{c.team.tag}</span>
          <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight text-forest">{c.team.title}</h2>
          <div className="mx-auto my-5 h-[3px] w-11 rounded bg-brand" />
          <p className="text-forest/75">{org.sub}</p>
        </div>

        {/* Ordinateur : l'arbre */}
        <div className="mx-auto hidden max-w-5xl lg:block">
          <div className="relative">
            <div className="mx-auto w-72">{post("dg", "left")}</div>
            {/* Conseil juridique : relié en pointillé, il conseille sans diriger. */}
            <div aria-hidden className="absolute top-14 flex flex-col items-center" style={{ left: "calc(50% + 3.5rem)", width: "10rem" }}>
              <span className="-mt-5 mb-1 text-[0.7rem] font-semibold uppercase tracking-wide text-forest/80">{ui.advises}</span>
              <span className="w-full border-t-[3px] border-dashed border-forest" />
            </div>
            <div className="absolute top-4 w-56" style={{ left: "calc(50% + 9rem)" }}>{post("jur", "left")}</div>
          </div>

          <div className="relative h-14">
            <VLine className="left-1/2 top-0 h-1/2" />
            <HLine className="left-[33.333%] top-1/2 w-1/2" />
            <VLine className="left-[33.333%] top-1/2 h-1/2" />
            <VLine className="left-[83.333%] top-1/2 h-1/2" />
          </div>

          <div className="relative grid grid-cols-6">
            {/* Lien en pointillé : la Direction agricole valide les conseils. */}
            <div aria-hidden className="absolute top-12 flex flex-col items-center" style={{ left: "calc(33.333% + 8rem)", width: "calc(50% - 16rem)" }}>
              <span className="-mt-5 mb-1 text-[0.7rem] font-semibold uppercase tracking-wide text-forest/80">{ui.validates}</span>
              <span className="w-full border-t-[3px] border-dashed border-forest" />
            </div>

            <div className="col-span-4">
              <div className="mx-auto min-h-[11.5rem] w-64">{post("tech", "right")}</div>
              <div className="relative h-24">
                <VLine className="left-1/2 top-0 h-1/2" />
                <HLine className="left-[16.667%] top-1/2 w-2/3" />
                <VLine className="left-[16.667%] top-1/2 h-1/2" />
                <VLine className="left-1/2 top-1/2 h-1/2" />
                <VLine className="left-[83.333%] top-1/2 h-1/2" />
              </div>
              <div className="grid grid-cols-3">
                {post("inf", "right")}
                {post("dsg", "right")}
                {post("ops", "right")}
              </div>
            </div>

            <div className="col-span-2">
              <div className="mx-auto min-h-[11.5rem] w-64">{post("ag", "left")}</div>
              {/* Experts et consultants : au niveau des sous-directions, ils relèvent de la Direction technique et de la Direction agricole. */}
              <div aria-hidden className="relative h-24">
                <span className="absolute left-1/2 top-0 h-full -translate-x-1/2 border-l-[3px] border-dashed border-forest" />
                <span className="absolute top-1/2 border-t-[3px] border-dashed border-forest" style={{ left: "-33.333%", width: "83.333%" }} />
              </div>
              <div className="mx-auto w-64">{post("exp", "left")}</div>
            </div>
          </div>
        </div>

        {/* Téléphone : l'arbre à la verticale */}
        <div className="mx-auto max-w-md space-y-7 lg:hidden">
          {post("dg", "right", true)}
          <div className="ml-8 border-l-[3px] border-dashed border-forest pl-6">{post("jur", "right", true)}</div>
          <div className="ml-8 space-y-6 border-l-[3px] border-forest pl-6">
            {post("tech", "right", true)}
            <div className="ml-2 space-y-5 border-l-[3px] border-forest pl-5">
              {post("inf", "right", true)}
              {post("dsg", "right", true)}
              {post("ops", "right", true)}
            </div>
          </div>
          <div className="ml-8 space-y-6 border-l-[3px] border-dashed border-forest pl-6">
            {post("ag", "right", true)}
            {post("exp", "right", true)}
          </div>
        </div>


      </div>
    </section>
  );
}

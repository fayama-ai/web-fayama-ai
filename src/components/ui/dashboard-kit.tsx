"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

// Briques communes des micro-tableaux de bord : cadre, tuiles chiffrées et graphiques.

export const COLORS = {
  main: "#4c9a52",
  second: "#e08a00",
  alert: "#d4501e",
  ref: "#a58e7d",
  soft: "#a5d6a7",
};

export function Dashboard({ title, badge, children }: { title: string; badge: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white text-left shadow-[0_24px_60px_-35px_rgba(15,61,26,0.3)] ring-1 ring-emerald-950/10">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-black/10 bg-white px-5 py-4">
        <span className="flex items-center gap-2">
          <span className="relative flex size-2.5" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2.5 rounded-full bg-brand" />
          </span>
          <span className="font-heading text-base font-semibold text-black">{title}</span>
        </span>
        <span className="ml-auto rounded-full bg-white px-3 py-1 text-xs font-medium text-brand ring-1 ring-brand/30">{badge}</span>
      </div>
      {children}
    </div>
  );
}

export function Segmented<T extends string | number>({ options, value, onChange }: {
  options: [T, string][]; value: T; onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-full bg-emerald-50 p-1">
      {options.map(([v, label]) => (
        <button
          key={v} type="button" onClick={() => onChange(v)} aria-pressed={value === v}
          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${value === v ? "bg-[#dcedd9] font-semibold text-[#3e6b2f]" : "text-black/65 hover:bg-white"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function Panel({ title, sub, action, children }: { title: string; sub?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="min-w-0 rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(15,61,26,0.06),0_8px_24px_-12px_rgba(15,61,26,0.18)] ring-1 ring-emerald-950/5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-black">{title}</p>
          {sub && <p className="text-xs text-black/65">{sub}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Kpi({ label, value, unit, delta, good, detail, spark, hero }: {
  label: string; value: string; unit?: string; delta?: string; good?: boolean; detail?: string; spark?: number[]; hero?: boolean;
}) {
  const lo = spark ? Math.min(...spark) : 0;
  const span = spark ? Math.max(...spark) - lo || 1 : 1;
  return (
    <div className={`flex min-w-0 flex-col rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-0.5 shadow-[0_1px_2px_rgba(15,61,26,0.06),0_8px_24px_-12px_rgba(15,61,26,0.18)] ring-1 ring-emerald-950/5 ${hero ? "bg-[#e6f3e4]" : "bg-white"}`}>
      <p className={`text-xs leading-snug ${hero ? "text-emerald-900" : "text-black/65"}`}>{label}</p>
      <p className={`mt-1.5 font-heading text-[1.7rem] font-bold leading-tight tracking-tight ${hero ? "text-[#3e6b2f]" : "text-black"}`}>
        {value}
        {unit && <span className={`ml-1 text-sm font-medium ${hero ? "text-emerald-800" : "text-black/65"}`}>{unit}</span>}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1.5">
        {delta && (
          <span className={`rounded-md px-1.5 py-0.5 text-[0.7rem] font-semibold ${good === undefined ? "bg-emerald-50/50 text-black/65" : good ? "bg-emerald-50 text-brand" : "border border-black/30 text-black"}`}>
            {delta}
          </span>
        )}
        {detail && <span className={`text-[0.7rem] ${hero ? "text-emerald-900" : "text-black/65"}`}>{detail}</span>}
      </div>
      {spark && (
        <svg viewBox="0 0 100 24" preserveAspectRatio="none" className="mt-2 h-6 w-full" aria-hidden>
          <polyline
            points={spark.map((v, i) => `${(i / (spark.length - 1)) * 100},${22 - ((v - lo) / span) * 20}`).join(" ")}
            fill="none" stroke={COLORS.main} strokeWidth="2" vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}
    </div>
  );
}

/* ---------- Graphiques dessinés au pixel près (le texte reste net à toute largeur) ---------- */

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(480);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new ResizeObserver(([e]) => setWidth(Math.max(240, e.contentRect.width)));
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, width] as const;
}

// Axe vertical à bornes rondes.
function niceTicks(min: number, max: number) {
  const raw = (max - min || 1) / 4;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? 10 * pow;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  return Array.from({ length: Math.round((hi - lo) / step) + 1 }, (_, i) => +(lo + i * step).toFixed(6));
}

const L = 46;
const R = 12;
const T = 14;
const B = 26;

function Tooltip({ left, width, title, rows }: { left: number; width: number; title: string; rows: [string, string, string][] }) {
  return (
    <div
      className="pointer-events-none absolute top-1 z-10 min-w-36 rounded-lg border border-black/10 bg-white/95 px-3 py-2 text-xs shadow-lg"
      style={left > width / 2 ? { right: width - left + 10 } : { left: left + 10 }}
    >
      <p className="font-semibold text-black">{title}</p>
      {rows.map(([color, name, value]) => (
        <p key={name} className="mt-1 flex items-center gap-2 text-black/65">
          <span className="size-2 shrink-0 rounded-full" style={{ background: color }} />
          <span className="whitespace-nowrap">{name}</span>
          <b className="ml-auto whitespace-nowrap pl-3 text-black">{value}</b>
        </p>
      ))}
    </div>
  );
}

export function Legend({ items }: { items: { color: string; label: string; dashed?: boolean }[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-black/65">
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-1.5">
          <span className="w-4 border-t-2" style={{ borderColor: i.color, borderStyle: i.dashed ? "dashed" : "solid" }} aria-hidden />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

export type Series = {
  name: string;
  color: string;
  values: (number | null)[];
  area?: boolean;
  dashedFrom?: number; // indice à partir duquel la courbe est une projection
  dot?: number; // indice marqué d'un point
};

export function LineChart({ series, labels, tickEvery, format, label, height = 210, domain, band, marker }: {
  series: Series[];
  labels: string[]; // une étiquette par abscisse (info-bulle)
  tickEvery: (i: number) => string; // texte de l'axe horizontal, vide si aucun
  format: (v: number) => string;
  label: string;
  height?: number;
  domain?: [number, number];
  band?: { from: number; low: number[]; high: number[] };
  marker?: { at: number; text: string };
}) {
  const [ref, width] = useWidth();
  const [hover, setHover] = useState<number | null>(null);
  const id = useId();
  const all = [...series.flatMap((s) => s.values.filter((v): v is number => v !== null)), ...(band ? [...band.low, ...band.high] : [])];
  const ticks = niceTicks(domain ? domain[0] : Math.min(...all), domain ? domain[1] : Math.max(...all));
  const lo = ticks[0];
  const hi = ticks[ticks.length - 1];
  const n = labels.length;
  const x = (i: number) => L + (i / (n - 1)) * (width - L - R);
  const y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (height - T - B);
  const path = (values: (number | null)[], from = 0, to = n - 1) =>
    values
      .slice(from, to + 1)
      .flatMap((v, i) => (v === null ? [] : [`${x(i + from)},${y(v)}`]))
      .map((p, i) => `${i ? "L" : "M"}${p}`)
      .join(" ");

  return (
    <div ref={ref} className="relative mt-2 w-full">
      <svg
        width={width} height={height} role="img" aria-label={label} className="block max-w-full touch-pan-y"
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const i = Math.round(((e.clientX - box.left - L) / (width - L - R)) * (n - 1));
          setHover(Math.min(n - 1, Math.max(0, i)));
        }}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          {series.map((s, i) => s.area && (
            <linearGradient key={s.name} id={`${id}-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity="0.22" />
              <stop offset="100%" stopColor={s.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {ticks.map((v) => (
          <g key={v}>
            <line x1={L} x2={width - R} y1={y(v)} y2={y(v)} stroke="#f3eadb" />
            <text x={L - 8} y={y(v) + 3.5} textAnchor="end" fontSize="11" fill="#6f5241">{format(v)}</text>
          </g>
        ))}
        {labels.map((_, i) => tickEvery(i) && (
          <text key={i} x={x(i)} y={height - 8} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} fontSize="11" fill="#6f5241">{tickEvery(i)}</text>
        ))}
        {band && band.low.length > 1 && (
          <path
            d={`${band.high.map((v, i) => `${i ? "L" : "M"}${x(band.from + i)},${y(v)}`).join(" ")} ${band.low.map((v, i) => `L${x(band.from + i)},${y(v)}`).reverse().join(" ")} Z`}
            fill={COLORS.main} opacity="0.12"
          />
        )}
        {series.map((s, i) => {
          const cut = s.dashedFrom ?? n - 1;
          return (
            <g key={s.name} fill="none" stroke={s.color} strokeWidth="2.25" strokeLinejoin="round" strokeLinecap="round">
              {s.area && <path d={`${path(s.values, 0, cut)} L${x(cut)},${y(lo)} L${x(0)},${y(lo)} Z`} fill={`url(#${id}-${i})`} stroke="none" />}
              <path d={path(s.values, 0, cut)} />
              {cut < n - 1 && <path d={path(s.values, cut)} strokeDasharray="4 5" />}
              {s.dot !== undefined && s.values[s.dot] != null && (
                <circle cx={x(s.dot)} cy={y(s.values[s.dot] as number)} r="5" fill={s.color} stroke="white" strokeWidth="2" />
              )}
            </g>
          );
        })}
        {marker && (
          <g>
            <line x1={x(marker.at)} x2={x(marker.at)} y1={T} y2={height - B} stroke="#2a1d14" strokeDasharray="2 3" />
            <text x={x(marker.at)} y={10} textAnchor={marker.at > n * 0.8 ? "end" : "middle"} fontSize="10" fontWeight="600" fill="#2a1d14">{marker.text}</text>
          </g>
        )}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={T} y2={height - B} stroke="#a58e7d" />
            {series.map((s) => s.values[hover] != null && (
              <circle key={s.name} cx={x(hover)} cy={y(s.values[hover] as number)} r="4.5" fill="white" stroke={s.color} strokeWidth="2.5" />
            ))}
          </g>
        )}
      </svg>
      {hover !== null && (
        <Tooltip
          left={x(hover)} width={width} title={labels[hover]}
          rows={series.flatMap((s) => (s.values[hover] == null ? [] : [[s.color, s.name, format(s.values[hover] as number)] as [string, string, string]]))}
        />
      )}
    </div>
  );
}

export function ColumnChart({ data, format, label, height = 210, threshold, selected, onSelect }: {
  data: { key: string; name: string; value: number; color: string; note?: string }[];
  format: (v: number) => string;
  label: string;
  height?: number;
  threshold?: { value: number; text: string };
  selected?: number;
  onSelect?: (i: number) => void;
}) {
  const [ref, width] = useWidth();
  const [hover, setHover] = useState<number | null>(null);
  const id = useId();
  const ticks = niceTicks(0, Math.max(...data.map((d) => d.value), threshold?.value ?? 0, 1) * 1.08);
  const hi = ticks[ticks.length - 1];
  const slot = (width - L - R) / data.length;
  const bar = Math.min(slot * 0.62, 56);
  const y = (v: number) => T + (1 - v / hi) * (height - T - B);

  return (
    <div ref={ref} className="relative mt-2 w-full">
      <svg width={width} height={height} role="img" aria-label={label} className="block max-w-full" onPointerLeave={() => setHover(null)}>
        {ticks.map((v) => (
          <g key={v}>
            <line x1={L} x2={width - R} y1={y(v)} y2={y(v)} stroke={v === 0 ? "#d9cbb6" : "#f3eadb"} />
            <text x={L - 8} y={y(v) + 3.5} textAnchor="end" fontSize="11" fill="#6f5241">{format(v)}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = L + slot * i + (slot - bar) / 2;
          const h = Math.max(0, y(0) - y(d.value));
          const r = Math.min(4, h);
          const dim = hover !== null ? hover !== i : selected !== undefined && selected !== i;
          return (
            <g key={d.key} onPointerEnter={() => setHover(i)} onClick={() => onSelect?.(i)} className={onSelect ? "cursor-pointer" : undefined}>
              <linearGradient id={`${id}-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={d.color} />
                <stop offset="100%" stopColor={d.color} stopOpacity="0.65" />
              </linearGradient>
              <rect x={L + slot * i} y={T} width={slot} height={height - T - B} fill="transparent" />
              <path
                d={`M${x},${y(0)} v${-(h - r)} q0,${-r} ${r},${-r} h${bar - 2 * r} q${r},0 ${r},${r} v${h - r} Z`}
                fill={`url(#${id}-${i})`} opacity={dim ? 0.55 : 1} style={{ transition: "d .4s, opacity .2s" }}
              />
              {!threshold && (
                <text x={x + bar / 2} y={y(d.value) - 6} textAnchor="middle" fontSize="11" fontWeight="600" fill="#2a1d14">{format(d.value)}</text>
              )}
              <text x={x + bar / 2} y={height - 8} textAnchor="middle" fontSize="11" fill={selected === i ? "#2a1d14" : "#6f5241"} fontWeight={selected === i ? 700 : 400}>{d.name}</text>
            </g>
          );
        })}
        {threshold && (
          <g className="pointer-events-none">
            <line x1={L} x2={width - R} y1={y(threshold.value)} y2={y(threshold.value)} stroke="#2a1d14" strokeDasharray="5 4" />
            <rect x={width - R - 92} y={y(threshold.value) - 18} width="92" height="15" rx="4" fill="#2a1d14" />
            <text x={width - R - 46} y={y(threshold.value) - 7} textAnchor="middle" fontSize="10" fontWeight="600" fill="white">{threshold.text}</text>
          </g>
        )}
      </svg>
      {hover !== null && (
        <Tooltip
          left={L + slot * hover + slot / 2} width={width} title={data[hover].note ?? data[hover].name}
          rows={[[data[hover].color, label.split(" (")[0], format(data[hover].value)]]}
        />
      )}
    </div>
  );
}

// La conclusion, en une phrase.
export function Story({ children }: { children: ReactNode }) {
  return (
    <p className="border-l-4 border-brand bg-white py-2 pl-4 text-base leading-relaxed text-black [&_b]:text-brand [&_strong]:text-brand" aria-live="polite">
      {children}
    </p>
  );
}

// Cent familles : une silhouette par famille, colorée si elle manque de céréales.
export function Families({ short, label }: { short: number; label: string }) {
  return (
    <div role="img" aria-label={`${short} / 100 ${label}`} className="mt-3 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-x-1 gap-y-1.5 sm:grid-cols-[repeat(25,minmax(0,1fr))]">
      {Array.from({ length: 100 }, (_, i) => (
        <svg key={i} viewBox="0 0 12 16" className="mx-auto h-4 w-3 transition-colors duration-500" fill={i < short ? "#e58a5f" : "#9fcb9c"} aria-hidden>
          <circle cx="6" cy="3.6" r="3.2" />
          <path d="M0.8 16c0-5.2 2.2-8.2 5.2-8.2s5.2 3 5.2 8.2z" />
        </svg>
      ))}
    </div>
  );
}

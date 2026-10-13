"use client";

import { useEffect, useRef } from "react";

// Parses a value like "307M", "20.2%", "2,3 Md" into a number + suffix and counts
// up from 0 when it scrolls into view. Respects prefers-reduced-motion and always
// guarantees the correct final value (safety fallback).
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  const match = value.match(/^([\d.,]+)(.*)$/);
  const rawNum = match ? match[1] : value;
  const suffix = match ? match[2] : "";
  // A lone "," or "." followed by 1-2 digits is a decimal mark ("20,2" / "20.2").
  const decimalMatch = rawNum.match(/^\d+([.,])(\d{1,2})$/);
  const sep = decimalMatch ? decimalMatch[1] : ",";
  const decimals = decimalMatch ? decimalMatch[2].length : 0;
  const target = decimalMatch
    ? parseFloat(rawNum.replace(",", "."))
    : parseFloat(rawNum.replace(/[.,]/g, ""));
  const parseable = !Number.isNaN(target);

  const format = (n: number) => n.toFixed(decimals).replace(".", sep) + suffix;
  const finalText = parseable ? format(target) : value;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Re-run on every value change (e.g. language switch EN "$4.7B" -> FR
    // "4,7 Md$"), so the counter re-animates instead of getting stuck at 0.
    started.current = false;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // No animation possible/wanted: show the final value straight away.
    if (!parseable || reduced) {
      el.textContent = finalText;
      return;
    }

    const run = () => {
      if (started.current) return;
      started.current = true;
      const duration = 1600;
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        el.textContent = format(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && run()),
      { threshold: 0 }
    );
    io.observe(el);

    // Already on screen at mount? Start now.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) run();

    // Safety net: never leave a stuck "0,0" — force the final value after 4s.
    const safety = window.setTimeout(() => {
      if (!started.current) el.textContent = finalText;
    }, 4000);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  // Render the final value in the HTML itself (SEO, link previews, no-JS);
  // the animation then starts from 0 once the element is on screen.
  return (
    <span ref={ref} className="tabular-nums">
      {finalText}
    </span>
  );
}

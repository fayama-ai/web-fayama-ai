"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

// Module scope resets on every full page load but survives client-side navigation back to "/".
let playedThisLoad = false;
const SEEN_KEY = "fayama-intro-seen";
const SKIP_LABEL: Record<string, string> = {
  en: "Skip intro",
  fr: "Passer l'intro",
  wo: "Passer l'intro",
  es: "Saltar la intro",
  pt: "Pular a introdução",
  sw: "Ruka utangulizi",
};

// Skip the video when it was already seen this session, when the visitor prefers
// reduced motion, or on Save-Data and slow (2G/3G) connections.
function shouldSkip(): boolean {
  if (playedThisLoad) return true;
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return true;
  } catch {
    // storage unavailable (private mode): fall through
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return Boolean(conn?.saveData || (conn?.effectiveType && /2g|3g/.test(conn.effectiveType)));
}

export function IntroOverlay() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [instant, setInstant] = useState(false);
  const [src, setSrc] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const hide = () => {
    setVisible(false);
    playedThisLoad = true;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    setMounted(true);
    if (shouldSkip()) {
      setInstant(true);
      setVisible(false);
      return;
    }
    // The video is only requested once we know it will be shown.
    setSrc("/videos/intro.mp4");
  }, []);

  useEffect(() => {
    // Autoplay can be blocked (e.g. low-power mode): never trap the visitor behind a black screen.
    if (src) videoRef.current?.play().catch(hide);
  }, [src]);

  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [visible]);

  return (
    <AnimatePresence custom={instant}>
      {visible && (
        <motion.div
          key="intro-video"
          className="fixed inset-0 z-[9999] bg-[#0c130e]"
          initial={{ opacity: 1 }}
          variants={{
            exit: (skip: boolean) => ({ opacity: 0, transition: { duration: skip ? 0 : 1, ease: "easeInOut" } }),
          }}
          exit="exit"
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={src ?? undefined}
            poster="/videos/intro-poster.jpg"
            muted
            playsInline
            preload={src ? "auto" : "none"}
            onEnded={hide}
            onError={hide}
          />
          {mounted && (
            <button
              type="button"
              onClick={hide}
              className="absolute bottom-6 right-6 rounded-full border border-white/30 bg-black/30 px-5 py-2 text-sm font-medium text-white/90 backdrop-blur-sm transition hover:bg-black/50 hover:text-white"
            >
              {SKIP_LABEL[lang] ?? SKIP_LABEL.en}
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

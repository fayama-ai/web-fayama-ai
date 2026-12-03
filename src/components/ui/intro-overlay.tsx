"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

// Module scope resets on every full page load but survives client-side navigation back to "/".
let playedThisLoad = false;

export function IntroOverlay() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [instant, setInstant] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const hide = () => {
    setVisible(false);
    playedThisLoad = true;
  };

  useEffect(() => {
    setMounted(true);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (playedThisLoad || reduceMotion) {
      setInstant(true);
      setVisible(false);
      return;
    }
    // Autoplay can be blocked (e.g. low-power mode): never trap the visitor behind a black screen.
    videoRef.current?.play().catch(hide);
  }, []);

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
            src="/videos/intro.mp4"
            poster="/videos/intro-poster.jpg"
            muted
            playsInline
            preload="auto"
            onEnded={hide}
            onError={hide}
          />
          {mounted && (
            <button
              type="button"
              onClick={hide}
              className="absolute bottom-6 right-6 rounded-full border border-white/30 bg-black/30 px-5 py-2 text-sm font-medium text-white/90 backdrop-blur-sm transition hover:bg-black/50 hover:text-white"
            >
              {lang === "fr" ? "Passer l'intro" : "Skip intro"}
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

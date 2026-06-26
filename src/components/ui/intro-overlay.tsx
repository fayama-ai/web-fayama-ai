"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useContent } from "@/lib/i18n";

export function IntroOverlay() {
  const [phase, setPhase] = useState<"logo" | "text" | "closing" | "done">("logo");
  const c = useContent();

  useEffect(() => {
    // Only show once per session
    if (sessionStorage.getItem("intro-seen")) {
      const t0 = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(t0);
    }
    const t1 = setTimeout(() => setPhase("text"),    800);
    const t2 = setTimeout(() => setPhase("closing"), 1600);
    const t3 = setTimeout(() => {
      setPhase("done");
      sessionStorage.setItem("intro-seen", "1");
    }, 2500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        key="intro"
        className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        style={{
          background:
            phase === "closing"
              ? "#1b5e20"
              : "linear-gradient(135deg, #ffffff 0%, #e8f5e9 100%)",
          transition: "background 0.5s ease",
        }}
      >
        {/* Accent circles */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(67,160,71,.15) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-12 -right-12 h-80 w-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(67,160,71,.12) 0%, transparent 70%)" }}
        />

        {/* ── Scene 1 : Logo ── */}
        <AnimatePresence>
          {phase === "logo" && (
            <motion.div
              key="scene-logo"
              className="flex flex-col items-center gap-6"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <div style={{ filter: "drop-shadow(0 20px 40px rgba(27,94,32,.18))" }}>
                <Image
                  src="/images/logo.png"
                  alt="FAYAMA AI"
                  width={220}
                  height={220}
                  priority
                  style={{ objectFit: "contain" }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Scene 2 : Texte ── */}
        <AnimatePresence>
          {phase === "text" && (
            <motion.div
              key="scene-text"
              className="flex flex-col items-center gap-5 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                style={{ filter: "drop-shadow(0 10px 24px rgba(27,94,32,.12))" }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <Image
                  src="/images/logo.png"
                  alt="FAYAMA AI"
                  width={140}
                  height={140}
                  priority
                  style={{ objectFit: "contain" }}
                />
              </motion.div>

              <motion.h1
                className="font-heading font-extrabold tracking-tight text-brand"
                style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)", lineHeight: 1.05 }}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
              >
                FAYAMA AI
              </motion.h1>

              <motion.p
                className="font-medium text-brand-500"
                style={{ fontSize: "clamp(1rem, 2vw, 1.4rem)", letterSpacing: "0.04em" }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
              >
                Grow Smarter with AI
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Scene 3 : Closing ── */}
        <AnimatePresence>
          {phase === "closing" && (
            <motion.div
              key="scene-closing"
              className="flex flex-col items-center gap-4 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.p
                className="font-heading font-bold text-brand-50"
                style={{ fontSize: "clamp(1.4rem, 3.5vw, 3rem)", letterSpacing: "0.01em" }}
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                {c.footer.tagline}
              </motion.p>
              <motion.div
                className="h-0.5 bg-brand-300 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: 180 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

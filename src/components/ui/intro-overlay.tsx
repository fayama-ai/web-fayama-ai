"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Drone SVG réaliste, style DJI Mavic ─── */
function DroneSVG() {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="dBodyG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#686868" />
          <stop offset="45%" stopColor="#383838" />
          <stop offset="100%" stopColor="#141414" />
        </linearGradient>
        <linearGradient id="dArmG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#505050" />
          <stop offset="100%" stopColor="#202020" />
        </linearGradient>
        <linearGradient id="dShellG" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#2e9e36" />
          <stop offset="100%" stopColor="#1b5e20" />
        </linearGradient>
        <radialGradient id="dPropG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(240,240,240,0.65)" />
          <stop offset="55%" stopColor="rgba(200,200,200,0.2)" />
          <stop offset="100%" stopColor="rgba(200,200,200,0)" />
        </radialGradient>
        <filter id="dShadow">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="rgba(0,0,0,0.75)" />
          <feDropShadow dx="0" dy="2"  stdDeviation="2" floodColor="rgba(0,0,0,0.5)" />
        </filter>
        <filter id="dPropBlur">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="dLed">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="dWhiteGlow">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="rgba(255,255,255,0.35)" />
        </filter>
      </defs>

      <g filter="url(#dShadow)">
        {/* Bras */}
        <line x1="143" y1="92"  x2="58"  y2="44"  stroke="url(#dArmG)" strokeWidth="11" strokeLinecap="round" />
        <line x1="177" y1="92"  x2="262" y2="44"  stroke="url(#dArmG)" strokeWidth="11" strokeLinecap="round" />
        <line x1="143" y1="110" x2="62"  y2="158" stroke="#1a1a1a"      strokeWidth="9"  strokeLinecap="round" />
        <line x1="177" y1="110" x2="258" y2="158" stroke="#1a1a1a"      strokeWidth="9"  strokeLinecap="round" />

        {/* Corps principal */}
        <ellipse cx="160" cy="101" rx="42" ry="28" fill="url(#dBodyG)" />

        {/* Lignes de détail */}
        <line x1="136" y1="97"  x2="184" y2="97"  stroke="#5a5a5a" strokeWidth="0.9" opacity="0.55" />
        <line x1="133" y1="104" x2="187" y2="104" stroke="#5a5a5a" strokeWidth="0.9" opacity="0.55" />

        {/* Coque verte */}
        <ellipse cx="160" cy="94" rx="28" ry="17" fill="url(#dShellG)" />
        {/* Reflet */}
        <ellipse cx="152" cy="89" rx="12" ry="5.5" fill="rgba(255,255,255,0.13)" />

        {/* Cardan caméra */}
        <ellipse cx="160" cy="122" rx="13" ry="9"   fill="#070707" />
        <ellipse cx="160" cy="120" rx="10" ry="7"   fill="#141414" />
        <ellipse cx="160" cy="118" rx="6.5" ry="5"  fill="#1e1e1e" />
        <circle  cx="160" cy="117" r="3.2"           fill="#0a0a0a" stroke="#303030" strokeWidth="0.7" />
        <circle  cx="157.5" cy="115" r="1.3"         fill="rgba(255,255,255,0.2)" />

        {/* LED verte */}
        <circle cx="160" cy="88" r="3"   fill="#22ff55" filter="url(#dLed)" />
        <circle cx="160" cy="88" r="5.5" fill="#00ff44" opacity="0.22" />

        {/* Pattes */}
        <line x1="148" y1="119" x2="145" y2="136" stroke="#1e1e1e" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="172" y1="119" x2="175" y2="136" stroke="#1e1e1e" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="139" y1="135" x2="151" y2="135" stroke="#1e1e1e" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="169" y1="135" x2="181" y2="135" stroke="#1e1e1e" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Disques hélice floutés */}
      <ellipse cx="58"  cy="44"  rx="34" ry="14" fill="url(#dPropG)" filter="url(#dPropBlur)" opacity="0.88" />
      <ellipse cx="262" cy="44"  rx="34" ry="14" fill="url(#dPropG)" filter="url(#dPropBlur)" opacity="0.88" />
      <ellipse cx="62"  cy="158" rx="30" ry="12" fill="url(#dPropG)" filter="url(#dPropBlur)" opacity="0.72" />
      <ellipse cx="258" cy="158" rx="30" ry="12" fill="url(#dPropG)" filter="url(#dPropBlur)" opacity="0.72" />

      {/* Capots moteur */}
      <circle cx="58"  cy="44"  r="9.5" fill="#252525" stroke="#454545" strokeWidth="1.2" />
      <circle cx="262" cy="44"  r="9.5" fill="#252525" stroke="#454545" strokeWidth="1.2" />
      <circle cx="62"  cy="158" r="8.5" fill="#1e1e1e" stroke="#383838" strokeWidth="1" />
      <circle cx="258" cy="158" r="8.5" fill="#1e1e1e" stroke="#383838" strokeWidth="1" />

      {/* Pales (subtiles) */}
      <line x1="38"  y1="44"  x2="78"  y2="44"  stroke="rgba(65,65,65,0.75)" strokeWidth="4" strokeLinecap="round" />
      <line x1="58"  y1="25"  x2="58"  y2="63"  stroke="rgba(65,65,65,0.75)" strokeWidth="4" strokeLinecap="round" />
      <line x1="242" y1="44"  x2="282" y2="44"  stroke="rgba(65,65,65,0.75)" strokeWidth="4" strokeLinecap="round" />
      <line x1="262" y1="25"  x2="262" y2="63"  stroke="rgba(65,65,65,0.75)" strokeWidth="4" strokeLinecap="round" />
      <line x1="43"  y1="158" x2="81"  y2="158" stroke="rgba(55,55,55,0.65)" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="62"  y1="140" x2="62"  y2="176" stroke="rgba(55,55,55,0.65)" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="239" y1="158" x2="277" y2="158" stroke="rgba(55,55,55,0.65)" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="258" y1="140" x2="258" y2="176" stroke="rgba(55,55,55,0.65)" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/* ─── Drone flottant lentement ─── */
/* left = bord gauche du drone (largeur ~300px) → max left 55vw pour rester dans le cadre */
const WAYPOINTS = [
  { x: "5%",  y: "20%" },
  { x: "38%", y: "15%" },
  { x: "48%", y: "32%" },
  { x: "12%", y: "35%" },
  { x: "42%", y: "22%" },
  { x: "8%",  y: "28%" },
];

function FloatingDrone() {
  const [wpIdx, setWpIdx] = useState(0);

  useEffect(() => {
    // change de point toutes les 2.2s → 4-5 déplacements visibles en 10s
    const id = setInterval(() => setWpIdx(i => (i + 1) % WAYPOINTS.length), 2200);
    return () => clearInterval(id);
  }, []);

  const wp = WAYPOINTS[wpIdx];

  return (
    <motion.div
      className="absolute"
      style={{
        width: "clamp(260px, 30vw, 400px)",
        filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.9)) drop-shadow(0 0 18px rgba(255,255,255,0.28))",
      }}
      initial={{ left: "30%", top: "25%", opacity: 0 }}
      animate={{ left: wp.x, top: wp.y, opacity: 1 }}
      transition={{
        left:    { duration: 2.0, ease: [0.25, 0.1, 0.25, 1] },
        top:     { duration: 2.0, ease: [0.25, 0.1, 0.25, 1] },
        opacity: { duration: 1.0, delay: 0.1 },
      }}
    >
      {/* hover flottant séparé */}
      <motion.div
        animate={{ y: [0, -10, 0, -6, 0], rotate: [-1, 1.5, -0.8, 1.2, -1] }}
        transition={{
          y:      { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <DroneSVG />
      </motion.div>
    </motion.div>
  );
}

/* ─── Feuilles réalistes en slow-motion ─── */
const LEAF_SHAPES = [
  "M10 2 C18 0,28 4,32 14 C36 24,32 36,24 42 C18 46,10 46,6 40 C0 34,0 20,4 10 C6 5,8 2,10 2Z",
  "M14 1 C22 0,30 6,32 16 C34 26,28 38,20 44 C14 48,6 44,2 34 C-1 24,2 10,8 4 C10 2,12 1,14 1Z",
  "M12 2 C20-1,30 5,33 16 C36 27,30 40,20 44 C12 47,4 42,2 32 C-1 22,3 8,8 4 C10 3,11 2,12 2Z",
  "M9 2 C15 0,24 6,26 18 C28 28,22 40,15 44 C10 46,4 42,2 30 C0 20,2 8,6 4 C7 3,8 2,9 2Z",
];

const LEAF_COLORS = [
  "#1b5e20","#2e7d32","#43a047","#558b2f",
  "#689f38","#8bc34a","#c8a228","#d4a017",
  "#a8841c","#bf9b2f","#33691e","#4caf50",
  "#f9a825","#daa520",
];

function LeafSVG({ shape, color, size }: { shape: string; color: string; size: number }) {
  const id = `l${color.replace("#", "")}${size | 0}`;
  return (
    <svg width={size} height={size * 1.45} viewBox="0 0 36 52" fill="none" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`lg${id}`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%"   stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.6"  />
        </linearGradient>
        <filter id={`fs${id}`}>
          <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="rgba(0,0,0,0.4)" />
        </filter>
      </defs>
      <path d={shape} fill={`url(#lg${id})`} filter={`url(#fs${id})`} />
      <line x1="12" y1="3"  x2="14" y2="44" stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" strokeLinecap="round" />
      <line x1="12" y1="14" x2="4"  y2="22" stroke="rgba(255,255,255,0.14)" strokeWidth="0.7" strokeLinecap="round" />
      <line x1="13" y1="22" x2="28" y2="28" stroke="rgba(255,255,255,0.14)" strokeWidth="0.7" strokeLinecap="round" />
      <line x1="12" y1="30" x2="5"  y2="36" stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" strokeLinecap="round" />
      <line x1="13" y1="18" x2="27" y2="20" stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" strokeLinecap="round" />
      <line x1="12" y1="44" x2="12" y2="52" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

function FallingLeaves() {
  // positions centrales, dérive faible pour rester dans le cadre
  const leaves = [
    { id: 0, left: 25, delay: 0, duration: 18, size: 58, r0: 20,  r1: 290,  dx: 55,  color: "#2e7d32", shape: LEAF_SHAPES[0] },
    { id: 1, left: 55, delay: 4, duration: 22, size: 48, r0: 140, r1: -130, dx: -50, color: "#d4a017", shape: LEAF_SHAPES[2] },
    { id: 2, left: 72, delay: 9, duration: 16, size: 42, r0: 280, r1: 400,  dx: 40,  color: "#43a047", shape: LEAF_SHAPES[1] },
  ];

  return (
    <>
      <style>{`
        @keyframes leafSlowFall {
          0%   { transform: translateY(-140px) translateX(0px)          rotate(var(--r0)); opacity: 0;   }
          5%   { opacity: 1; }
          20%  { transform: translateY(18vh)   translateX(var(--sway1))  rotate(calc(var(--r0) + 40deg)); }
          40%  { transform: translateY(36vh)   translateX(var(--sway2))  rotate(calc(var(--r0) - 30deg)); }
          60%  { transform: translateY(55vh)   translateX(var(--sway1))  rotate(calc(var(--r0) + 60deg)); }
          80%  { transform: translateY(74vh)   translateX(var(--sway2))  rotate(calc(var(--r0) + 20deg)); }
          95%  { opacity: 0.85; }
          100% { transform: translateY(108vh)  translateX(var(--dx))     rotate(var(--r1)); opacity: 0; }
        }
      `}</style>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {leaves.map(l => (
          <div
            key={l.id}
            style={{
              position: "absolute",
              left: `${l.left}%`,
              top: 0,
              animation: `leafSlowFall ${l.duration}s cubic-bezier(0.37,0,0.63,1) ${l.delay}s infinite`,
              ["--r0"    as string]: `${l.r0}deg`,
              ["--r1"    as string]: `${l.r1}deg`,
              ["--dx"    as string]: `${l.dx}px`,
              ["--sway1" as string]: `${l.dx * 0.3}px`,
              ["--sway2" as string]: `${-l.dx * 0.2}px`,
              willChange: "transform, opacity",
            }}
          >
            <LeafSVG color={l.color} shape={l.shape} size={l.size} />
          </div>
        ))}
      </div>
    </>
  );
}

/* ─── Overlay transparent — la page reste visible ─── */
const DURATION = 20;

export function IntroOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("intro-v3")) {
      setVisible(false);
      return;
    }
    const hide = () => {
      setVisible(false);
      sessionStorage.setItem("intro-v3", "1");
    };
    const timer = setTimeout(hide, DURATION * 1000);
    const onScroll = () => { if (window.scrollY > 10) hide(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[9999] pointer-events-none"
          /* Pas de fond — la page est visible en dessous */
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.4, ease: "easeInOut" } }}
        >
          <FallingLeaves />
          <FloatingDrone />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

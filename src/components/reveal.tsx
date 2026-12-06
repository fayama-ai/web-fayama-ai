"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
}

const ANIMATION = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
} as const;

export function Reveal({ children, delay = 0, ...props }: RevealProps) {
  return (
    <motion.div {...ANIMATION} transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }} {...props}>
      {children}
    </motion.div>
  );
}

interface RevealItemProps extends HTMLMotionProps<"li"> {
  delay?: number;
}

// Same animation for an item of a <ul> or <ol>, so the list keeps a valid structure.
export function RevealItem({ children, delay = 0, ...props }: RevealItemProps) {
  return (
    <motion.li {...ANIMATION} transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }} {...props}>
      {children}
    </motion.li>
  );
}

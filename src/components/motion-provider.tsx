"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// framer-motion animations follow the visitor's "reduce motion" system setting.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

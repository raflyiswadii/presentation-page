"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "./cn";

/** Baris teks yang naik dari balik garis (idiom "masked line reveal"). */
export function MaskedReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <span className={cn("block overflow-hidden", className)}>
      <motion.span
        className="block"
        initial={{ y: reduceMotion ? 0 : "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.55, delay: reduceMotion ? 0 : delay, ease: EASE_OUT }}
      >
        {children}
      </motion.span>
    </span>
  );
}

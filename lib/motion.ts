import type { Variants } from "framer-motion";

// Motion tokens - see DESIGN.md "Motion System".
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_SLIDE: [number, number, number, number] = [0.25, 1, 0.5, 1];

export const DURATION = { fast: 0.2, base: 0.32, slow: 0.48 } as const;

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE_OUT } },
};

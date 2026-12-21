"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "./cn";

const barTone = {
  black: "bg-stijl-black",
  white: "bg-stijl-white",
  red: "bg-stijl-red",
  blue: "bg-stijl-blue",
  yellow: "bg-stijl-yellow",
} as const;

export function MiniWeekChart({
  weeklyTotals,
  tone = "black",
}: {
  weeklyTotals: number[];
  tone?: keyof typeof barTone;
}) {
  const max = Math.max(...weeklyTotals, 1);
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex h-full min-h-0 items-end gap-2" role="img" aria-label="Omzet per minggu">
      {weeklyTotals.map((value, index) => {
        const height = `${Math.max((value / max) * 100, 2)}%`;
        return (
          <div key={index} className="flex h-full min-h-0 flex-1 flex-col items-center gap-1">
            <div className="flex w-full min-h-0 flex-1 items-end">
              <motion.div
                initial={{ height: reduceMotion ? height : 0 }}
                animate={{ height }}
                transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.1 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={cn("w-full border-2 border-stijl-black", barTone[tone])}
              />
            </div>
            <span className="font-mono text-[0.6rem] font-semibold leading-none">M{index + 1}</span>
          </div>
        );
      })}
    </div>
  );
}

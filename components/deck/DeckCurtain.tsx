"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MaskedReveal } from "@/components/ui/MaskedReveal";
import { EASE_OUT } from "@/lib/motion";

// Tirai pembuka: grid Mondrian menutup layar lalu setiap panel keluar ke arah
// berbeda dengan stagger, seperti curtain reveal (lihat DESIGN.md).
const panels = [
  { tone: "bg-stijl-red", exit: { x: "-101%" } },
  { tone: "bg-stijl-yellow", exit: { y: "-101%" } },
  { tone: "bg-stijl-blue", exit: { y: "101%" } },
  { tone: "bg-stijl-white", exit: { x: "101%" } },
];

export default function DeckCurtain({ onDone }: { onDone: () => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setOpen(true), 950);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="fixed inset-0 z-50 grid grid-cols-2 grid-rows-2" aria-hidden="true">
      {panels.map((panel, index) => (
        <motion.div
          key={panel.tone}
          className={`${panel.tone} border-[3px] border-stijl-black`}
          initial={false}
          animate={open ? panel.exit : { x: 0, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: open ? index * 0.07 : 0 }}
          onAnimationComplete={() => {
            if (open && index === panels.length - 1) onDone();
          }}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 flex items-center">
        <motion.div
          className="w-full border-y-[3px] border-stijl-black bg-stijl-black py-5 text-center text-stijl-white md:py-7"
          animate={open ? { y: "-60vh", opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        >
          <MaskedReveal delay={0.15}>
            <span className="font-display text-2xl font-bold uppercase tracking-tighter md:text-4xl">
              Laporan Penjualan
            </span>
          </MaskedReveal>
          <MaskedReveal delay={0.3}>
            <span className="mt-1 inline-block font-mono text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-stijl-white/70">
              2026 · Rio Iswadi
            </span>
          </MaskedReveal>
        </motion.div>
      </div>
    </div>
  );
}

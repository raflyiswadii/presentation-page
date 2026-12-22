"use client";

import { useEffect, useState } from "react";
import { MaskedReveal } from "@/components/ui/MaskedReveal";

// Tirai pembuka: grid Mondrian menutup layar dan baru terbuka saat diklik.
// Keluarnya memakai CSS transition dengan stagger per panel (curtain reveal),
// unmount diatur timer agar deterministik.
const panels = [
  { tone: "bg-stijl-red", exit: "translate-x-[-101%]" },
  { tone: "bg-stijl-yellow", exit: "translate-y-[-101%]" },
  { tone: "bg-stijl-blue", exit: "translate-y-[101%]" },
  { tone: "bg-stijl-white", exit: "translate-x-[101%]" },
];

const EXIT_MS = 1100;

export default function DeckCurtain({ onOpen, onDone }: { onOpen: () => void; onDone: () => void }) {
  const [open, setOpen] = useState(false);

  const openCurtain = () => {
    if (open) return;
    setOpen(true);
    onOpen();
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (["Enter", " ", "ArrowRight"].includes(event.key)) openCurtain();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  useEffect(() => {
    if (!open) return;
    const timeout = setTimeout(onDone, EXIT_MS);
    return () => clearTimeout(timeout);
  }, [open, onDone]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Buka tirai untuk memulai presentasi"
      onClick={openCurtain}
      className={`fixed inset-0 z-50 grid grid-cols-2 grid-rows-2 ${open ? "pointer-events-none" : "cursor-pointer"}`}
    >
      {panels.map((panel, index) => (
        <div
          key={panel.tone}
          className={`${panel.tone} border-[3px] border-stijl-black transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? panel.exit : "translate-x-0 translate-y-0"}`}
          style={{ transitionDelay: open ? `${250 + index * 70}ms` : "0ms" }}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 flex items-center">
        <div
          className={`w-full border-y-[3px] border-stijl-black bg-stijl-black py-5 text-center text-stijl-white transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:py-7 ${
            open ? "-translate-y-[60vh] opacity-0" : "translate-y-0 opacity-100"
          }`}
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
          <div className="mt-3 flex items-center justify-center gap-2 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-stijl-white/60">
            <span className="stijl-blink inline-block h-2 w-2 bg-stijl-yellow" />
            Klik untuk membuka
          </div>
        </div>
      </div>
    </div>
  );
}

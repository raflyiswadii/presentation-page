"use client";

import { motion, type Variants } from "framer-motion";
import { StijlFrame, StijlLabel } from "@/components/ui/StijlBlock";
import type { AnnualReport } from "@/lib/annualReport";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

export default function ClosingSlide({ report }: { report: AnnualReport }) {
  return (
    <div className="h-full min-h-0 p-2 md:p-4">
      <StijlFrame>
        <motion.div variants={container} initial="hidden" animate="show" className="grid min-h-0 flex-1 grid-cols-12 grid-rows-6">
          {/* Judul */}
          <motion.div
            variants={item}
            className="col-span-12 row-span-5 flex flex-col justify-between border-b-2 border-stijl-black bg-stijl-white p-5 md:col-span-8 md:border-r-2 md:p-8"
          >
            <StijlLabel className="text-stijl-grey">Laporan Tahunan {report.year}</StijlLabel>
            <h1 className="font-display text-[clamp(3rem,9vw,8rem)] font-bold uppercase leading-[0.85] tracking-tighter">
              Terima
              <br />
              Kasih.
            </h1>
            <div className="max-w-full self-start bg-stijl-blue px-3 py-2 font-display text-xl font-bold uppercase leading-none text-stijl-white md:text-3xl">
              Rio Iswadi
            </div>
          </motion.div>

          {/* Blok merah */}
          <motion.div
            variants={item}
            className="col-span-4 row-span-3 flex flex-col justify-between border-b-2 border-stijl-black bg-stijl-red p-4 md:p-5"
          >
            <span className="font-mono text-xs font-bold">FIN.</span>
            <p className="font-display text-3xl font-bold leading-none md:text-5xl">{report.year}</p>
          </motion.div>

          {/* Blok kuning */}
          <motion.div
            variants={item}
            className="col-span-4 row-span-2 flex flex-col justify-between bg-stijl-yellow p-4 md:p-5"
          >
            <StijlLabel>Divisi</StijlLabel>
            <p className="font-display text-lg font-bold uppercase leading-none md:text-2xl">Marketing</p>
            <p className="mt-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em]">Area Lampung 1</p>
          </motion.div>

          {/* Strip bawah */}
          <motion.div
            variants={item}
            className="col-span-12 row-span-1 flex items-center justify-between bg-stijl-black px-4 text-stijl-white md:px-6"
          >
            <StijlLabel className="text-stijl-white/70">Presentation by Rio Iswadi</StijlLabel>
            <span className="flex gap-1" aria-hidden="true">
              <span className="h-2 w-6 bg-stijl-red" />
              <span className="h-2 w-2 bg-stijl-yellow" />
              <span className="h-2 w-4 bg-stijl-blue" />
            </span>
          </motion.div>
        </motion.div>
      </StijlFrame>
    </div>
  );
}

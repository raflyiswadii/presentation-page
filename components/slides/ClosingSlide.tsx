"use client";

import { motion, type Variants } from "framer-motion";
import { StijlFrame, StijlLabel } from "@/components/ui/StijlBlock";
import type { AnnualReport } from "@/lib/annualReport";
import { profile } from "@/lib/profile";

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
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid min-h-0 flex-1 grid-cols-12 overflow-y-auto md:grid-rows-6 md:overflow-hidden"
        >
          {/* Judul */}
          <motion.div
            variants={item}
            className="col-span-12 flex flex-col justify-between gap-6 border-b-2 border-stijl-black bg-stijl-white p-5 md:col-span-8 md:row-span-5 md:border-r-2 md:p-8"
          >
            <StijlLabel className="text-stijl-black/70">Laporan Tahunan {report.year}</StijlLabel>
            <h1 className="font-display text-[clamp(2.5rem,9vw,8rem)] font-bold uppercase leading-[0.85] tracking-tighter">
              Terima
              <br />
              Kasih.
            </h1>
            <div className="max-w-full self-start bg-stijl-blue px-3 py-2 font-display text-xl font-bold uppercase leading-none text-stijl-white md:text-3xl">
              {profile.author}
            </div>
          </motion.div>

          {/* Blok merah */}
          <motion.div
            variants={item}
            className="col-span-6 flex min-h-24 flex-col justify-between border-b-2 border-r-2 border-stijl-black bg-stijl-red p-3 sm:p-4 md:col-span-4 md:row-span-3 md:border-r-0 md:p-5"
          >
            <span className="font-mono text-xs font-bold">FIN.</span>
            <p className="font-display text-2xl font-bold leading-none sm:text-3xl md:text-5xl">{report.year}</p>
          </motion.div>

          {/* Blok kuning */}
          <motion.div
            variants={item}
            className="col-span-6 flex min-h-24 flex-col justify-between border-b-2 border-stijl-black bg-stijl-yellow p-3 sm:p-4 md:col-span-4 md:row-span-2 md:p-5"
          >
            <StijlLabel>Divisi</StijlLabel>
            <div>
              <p className="font-display text-base font-bold uppercase leading-none sm:text-lg md:text-2xl">{profile.division}</p>
              <p className="mt-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em]">Area {profile.area}</p>
            </div>
          </motion.div>

          {/* Strip bawah */}
          <motion.div
            variants={item}
            className="col-span-12 flex items-center justify-between bg-stijl-black px-4 py-2 text-stijl-white md:row-span-1 md:px-6 md:py-0"
          >
            <StijlLabel className="text-stijl-white/70">Presentation by {profile.author}</StijlLabel>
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

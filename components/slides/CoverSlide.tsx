"use client";

import { motion, type Variants } from "framer-motion";
import { MaskedReveal } from "@/components/ui/MaskedReveal";
import { StijlFrame, StijlLabel } from "@/components/ui/StijlBlock";
import type { AnnualReport } from "@/lib/annualReport";
import { profile } from "@/lib/profile";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

const marqueeLabels = (year: number) => [`Laporan Penjualan ${year}`, profile.author, profile.division, `Area ${profile.area}`];

export default function CoverSlide({ report }: { report: AnnualReport }) {
  return (
    <div className="h-full min-h-0 p-2 md:p-4">
      <StijlFrame>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid min-h-0 flex-1 grid-cols-12 overflow-y-auto md:grid-rows-6 md:overflow-hidden"
        >
          {/* Bar hitam atas */}
          <motion.div
            variants={item}
            className="col-span-12 flex items-center justify-between border-b-2 border-stijl-black bg-stijl-black px-4 py-2 text-stijl-white md:row-span-1 md:px-6 md:py-0"
          >
            <StijlLabel>Laporan Tahunan {report.year}</StijlLabel>
            <StijlLabel className="hidden text-stijl-white/70 sm:block">
              {profile.division} · {profile.area}
            </StijlLabel>
          </motion.div>

          {/* Blok judul putih */}
          <motion.div
            variants={item}
            className="col-span-12 flex flex-col justify-between gap-6 border-b-2 border-stijl-black bg-stijl-white p-5 md:col-span-8 md:row-span-4 md:border-r-2 md:p-8"
          >
            <h1 className="break-words font-display text-[clamp(2rem,8vw,6rem)] font-bold uppercase leading-[0.85] tracking-tighter">
              <MaskedReveal delay={0.05}>Laporan</MaskedReveal>
              <MaskedReveal delay={0.15}>Penjualan</MaskedReveal>
            </h1>
            <div className="max-w-full self-start bg-stijl-blue px-3 py-2 font-display text-2xl font-bold uppercase leading-none text-stijl-white md:text-4xl">
              {profile.author}
            </div>
          </motion.div>

          {/* Blok merah - tahun */}
          <motion.div
            variants={item}
            className="col-span-6 flex min-h-24 flex-col justify-end border-b-2 border-r-2 border-stijl-black bg-stijl-red p-3 sm:p-4 md:col-span-4 md:row-span-3 md:border-r-0 md:p-5"
          >
            <p className="font-display text-3xl font-bold leading-none sm:text-4xl md:text-6xl">{report.year}</p>
          </motion.div>

          {/* Blok kuning - welcoming */}
          <motion.div
            variants={item}
            className="col-span-6 flex min-h-24 flex-col justify-between gap-4 border-b-2 border-stijl-black bg-stijl-yellow p-3 sm:p-4 md:col-span-4 md:row-span-2 md:p-5"
          >
            <StijlLabel>Selamat datang</StijlLabel>
            <p className="font-display text-sm font-semibold uppercase leading-tight sm:text-base md:text-xl">
              Presentasi laporan penjualan tahunan
            </p>
          </motion.div>
        </motion.div>

        {/* Ticker editorial */}
        <div className="overflow-hidden border-t-2 border-stijl-black bg-stijl-black py-1.5 text-stijl-white" aria-hidden="true">
          <div className="marquee-track flex w-max items-center gap-6 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.2em]">
            {[0, 1].flatMap((dup) =>
              marqueeLabels(report.year).map((label, index) => (
                <span key={`${dup}-${index}`} className="flex items-center gap-6 whitespace-nowrap">
                  {label}
                  <span
                    className={`inline-block h-2 w-2 ${["bg-stijl-red", "bg-stijl-blue", "bg-stijl-yellow"][index % 3]}`}
                  />
                </span>
              )),
            )}
          </div>
        </div>
      </StijlFrame>
    </div>
  );
}

"use client";

import { motion, type Variants } from "framer-motion";
import { CountingNumber } from "@/components/ui/CountingNumber";
import { StijlFrame, StijlLabel } from "@/components/ui/StijlBlock";
import type { AnnualReport } from "@/lib/annualReport";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

const idr = (value: number) => new Intl.NumberFormat("id-ID").format(value);

const quarterStyles = [
  "bg-stijl-red text-stijl-black",
  "bg-stijl-blue text-stijl-white border-l-2 border-stijl-black",
  "bg-stijl-yellow text-stijl-black border-t-2 border-stijl-black",
  "bg-stijl-white text-stijl-black border-l-2 border-t-2 border-stijl-black",
];

export default function YearSummarySlide({ report }: { report: AnnualReport }) {
  const achievement = ((report.achievedAnnual / report.targetAnnual) * 100).toFixed(2).replace(".", ",");
  const individualAnnualTarget = report.targetIndividualMonthly * report.months.length;
  const individualAchievement = ((report.achievedAnnual / individualAnnualTarget) * 100).toFixed(2).replace(".", ",");

  return (
    <div className="h-full min-h-0 p-2 md:p-4">
      <StijlFrame>
        <div className="flex items-center justify-between border-b-2 border-stijl-black bg-stijl-black px-4 py-2 text-stijl-white md:px-6">
          <StijlLabel>Ringkasan Tahun {report.year}</StijlLabel>
          <StijlLabel className="text-stijl-white/70">Target vs realisasi</StijlLabel>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid min-h-0 flex-1 grid-cols-12 grid-rows-[minmax(0,2fr)_minmax(0,1fr)]"
        >
          {/* Total */}
          <motion.section
            variants={item}
            className="col-span-12 row-span-1 flex min-h-0 flex-col justify-between border-b-2 border-stijl-black bg-stijl-black p-5 text-stijl-white md:col-span-5 md:border-r-2 md:p-7"
          >
            <StijlLabel className="text-stijl-white/60">Total realisasi tahun</StijlLabel>
            <p className="font-mono text-3xl font-bold tabular-nums leading-none tracking-tight md:text-5xl">
              <CountingNumber value={report.achievedAnnual} formatString="rupiah" />
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t-2 border-stijl-white/20 pt-3">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-stijl-white/60">
                  Kantor · Rp {idr(report.targetAnnual)}
                </p>
                <p className="mt-1 font-display text-xl font-bold leading-none">{achievement}%</p>
              </div>
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-stijl-white/60">
                  Individu · Rp {idr(report.targetIndividualMonthly)}/bln
                </p>
                <p className="mt-1 font-display text-xl font-bold leading-none">{individualAchievement}%</p>
              </div>
            </div>
          </motion.section>

          {/* Kuartal */}
          <section aria-label="Per kuartal" className="col-span-12 row-span-1 grid grid-cols-2 grid-rows-2 border-b-2 border-stijl-black md:col-span-7">
            {report.quarters.map((quarter, index) => (
              <motion.div
                key={quarter.label}
                variants={item}
                className={`flex flex-col justify-between p-3 md:p-4 ${quarterStyles[index]}`}
              >
                <StijlLabel className="opacity-70">{quarter.label}</StijlLabel>
                <p className="font-mono text-sm font-bold tabular-nums md:text-lg">Rp {idr(quarter.total)}</p>
              </motion.div>
            ))}
          </section>

          {/* Kendala & prospek */}
          <motion.section
            variants={item}
            className="col-span-12 row-span-1 grid min-h-0 grid-cols-1 md:grid-cols-[2fr_3fr]"
          >
            <div className="border-b-2 border-stijl-black bg-stijl-red p-4 md:border-b-0 md:border-r-2 md:p-5">
              <StijlLabel>Kendala</StijlLabel>
              <ul className="mt-2 space-y-1">
                {report.kendala.map((entry) => (
                  <li key={entry} className="font-display text-xs font-semibold leading-snug md:text-sm">
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-stijl-yellow p-4 md:p-5">
              <StijlLabel>Prospek</StijlLabel>
              <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
                {report.prospek.map((entry) => (
                  <li key={entry} className="flex items-baseline gap-2 font-display text-xs font-semibold leading-snug md:text-sm">
                    <span className="h-1.5 w-1.5 shrink-0 bg-stijl-black" aria-hidden="true" />
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </motion.section>
        </motion.div>
      </StijlFrame>
    </div>
  );
}

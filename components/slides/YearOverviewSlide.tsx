"use client";

import { motion, type Variants } from "framer-motion";
import { AnnualChart } from "@/components/ui/AnnualChart";
import { CountingNumber } from "@/components/ui/CountingNumber";
import { StijlFrame, StijlLabel } from "@/components/ui/StijlBlock";
import type { AnnualReport } from "@/lib/annualReport";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

const idr = (value: number) => new Intl.NumberFormat("id-ID").format(value);

export default function YearOverviewSlide({ report }: { report: AnnualReport }) {
  const achievement = ((report.achievedAnnual / report.targetAnnual) * 100).toFixed(2).replace(".", ",");
  const individualAnnualTarget = report.targetIndividualMonthly * report.months.length;
  const individualAchievement = ((report.achievedAnnual / individualAnnualTarget) * 100).toFixed(2).replace(".", ",");
  const best = report.months.reduce((a, b) => (b.total > a.total ? b : a));
  const transactionCount = report.months.reduce((sum, month) => sum + month.count, 0);

  return (
    <div className="h-full min-h-0 p-2 md:p-4">
      <StijlFrame>
        <div className="flex items-stretch border-b-2 border-stijl-black bg-stijl-white">
          <div className="flex items-center px-4 py-2 md:px-6">
            <StijlLabel>Gambaran Tahun {report.year}</StijlLabel>
          </div>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] md:grid-cols-12 md:grid-rows-1"
        >
          {/* Grafik */}
          <motion.section
            variants={item}
            aria-label={`Grafik omzet bulanan ${report.year}`}
            className="row-span-1 flex min-h-0 flex-col border-stijl-black p-3 md:col-span-8 md:border-r-2 md:p-5"
          >
            <div className="mb-2 flex items-end justify-between gap-4">
              <div>
                <StijlLabel className="text-stijl-black/70">Realisasi per bulan</StijlLabel>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">Omzet {report.year}</h2>
              </div>
            </div>
            <div className="min-h-[14rem] flex-1">
              <AnnualChart months={report.months} targetMonthly={report.targetMonthly} year={report.year} />
            </div>
          </motion.section>

          {/* Panel ringkasan */}
          <motion.aside variants={item} className="flex flex-col md:col-span-4">
            <div className="flex flex-1 flex-col justify-between border-b-2 border-stijl-black bg-stijl-black p-4 text-stijl-white md:p-6">
              <StijlLabel className="text-stijl-white/60">Total realisasi</StijlLabel>
              <p className="mt-4 font-mono text-3xl font-bold tabular-nums tracking-tight md:text-4xl">
                <CountingNumber value={report.achievedAnnual} formatString="rupiah" />
              </p>
              <p className="mt-2 font-mono text-xs text-stijl-white/60">
                dari target Rp {idr(report.targetAnnual)} · {achievement}%
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 border-t-2 border-stijl-white/20 pt-3 font-mono">
                <div>
                  <p className="text-[0.6rem] uppercase tracking-[0.16em] text-stijl-white/60">Kantor</p>
                  <p className="mt-1 text-sm font-bold tabular-nums">{achievement}%</p>
                </div>
                <div>
                  <p className="text-[0.6rem] uppercase tracking-[0.16em] text-stijl-white/60">Individu</p>
                  <p className="mt-1 text-sm font-bold tabular-nums">{individualAchievement}%</p>
                </div>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-2">
              <div className="flex flex-col justify-between border-r-2 border-stijl-black bg-stijl-yellow p-4 md:p-5">
                <StijlLabel>Bulan terbaik</StijlLabel>
                <div>
                  <p className="font-display text-lg font-bold uppercase leading-none md:text-2xl">{best.name}</p>
                  <p className="mt-2 font-mono text-[0.7rem] font-semibold tabular-nums">Rp {idr(best.total)}</p>
                </div>
              </div>
              <div className="flex flex-col justify-between bg-stijl-blue p-4 text-stijl-white md:p-5">
                <StijlLabel className="text-stijl-white/70">Transaksi</StijlLabel>
                <p className="font-display text-3xl font-bold leading-none md:text-4xl">{transactionCount}</p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t-2 border-stijl-black bg-stijl-white px-4 py-3 md:px-5">
              <StijlLabel className="text-stijl-black/70">Target / bulan</StijlLabel>
              <p className="font-mono text-xs font-bold tabular-nums">Rp {idr(report.targetMonthly)}</p>
            </div>
          </motion.aside>
        </motion.div>
      </StijlFrame>
    </div>
  );
}

"use client";

import { motion, type Variants } from "framer-motion";
import { CountingNumber } from "@/components/ui/CountingNumber";
import { MaskedReveal } from "@/components/ui/MaskedReveal";
import { MiniWeekChart } from "@/components/ui/MiniWeekChart";
import { StijlFrame, StijlLabel } from "@/components/ui/StijlBlock";
import { annualReport, type MonthReport } from "@/lib/annualReport";
import { EASE_OUT } from "@/lib/motion";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

const idr = (value: number) => new Intl.NumberFormat("id-ID").format(value);

const monthTone = (month: number) => {
  const tones = [
    "bg-stijl-red text-stijl-black",
    "bg-stijl-blue text-stijl-white",
    "bg-stijl-yellow text-stijl-black",
  ];
  return tones[(month - 1) % tones.length];
};

export default function MonthSummarySlide({
  month,
  targetMonthly,
  targetIndividualMonthly,
}: {
  month: MonthReport;
  targetMonthly: number;
  targetIndividualMonthly: number;
}) {
  const tone = monthTone(month.month);
  const officePct = ((month.total / targetMonthly) * 100).toFixed(2).replace(".", ",");
  const individualPct = ((month.total / targetIndividualMonthly) * 100).toFixed(2).replace(".", ",");

  const topHospitals = Object.entries(
    month.transactions.reduce<Record<string, number>>((acc, tx) => {
      acc[tx.hospital] = (acc[tx.hospital] ?? 0) + tx.amount;
      return acc;
    }, {}),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <div className="h-full min-h-0 p-2 md:p-4">
      <StijlFrame>
        <div className="flex items-center justify-between border-b-2 border-stijl-black bg-stijl-black px-4 py-2 text-stijl-white md:px-6">
          <StijlLabel>Bulan {String(month.month).padStart(2, "0")} / {annualReport.months.length}</StijlLabel>
          <StijlLabel className="text-stijl-white/70">{month.count} transaksi</StijlLabel>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid min-h-0 flex-1 grid-cols-12 grid-rows-[auto_minmax(0,1fr)] md:grid-rows-1"
        >
          {/* Blok utama */}
          <motion.section
            variants={item}
            className={`col-span-12 flex flex-col justify-between p-5 md:col-span-7 md:border-r-2 md:p-8 ${tone}`}
          >
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold uppercase leading-[0.85] tracking-tighter">
              <MaskedReveal delay={0.05}>{month.name}</MaskedReveal>
            </h2>
            <div>
              <StijlLabel>Total omzet</StijlLabel>
              <p className="mt-2 font-mono text-[clamp(1.6rem,4.5vw,3.5rem)] font-bold leading-none tabular-nums tracking-tight">
                <CountingNumber value={month.total} formatString="rupiah" />
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs font-semibold uppercase tracking-[0.14em]">
                <span>Kantor {officePct}%</span>
                <span>Individu {individualPct}%</span>
              </div>
            </div>
            <div className="mt-6 flex gap-2" aria-hidden="true">
              <span className="h-3 w-10 border-2 border-stijl-black bg-stijl-black" />
              <span className="h-3 w-3 border-2 border-stijl-black" />
              <span className="h-3 w-6 border-2 border-stijl-black" />
            </div>
          </motion.section>

          {/* Panel kanan */}
          <motion.aside variants={item} className="col-span-12 grid min-h-0 grid-rows-[minmax(0,1fr)_auto] md:col-span-5">
            <motion.div
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT }}
              className="flex min-h-[9rem] flex-col border-stijl-black bg-stijl-white p-4 md:border-b-2 md:p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <StijlLabel className="text-stijl-black/70">Omzet per minggu</StijlLabel>
                <span className="font-mono text-[0.65rem] font-bold">Rp {idr(month.total)}</span>
              </div>
              <div className="min-h-[6rem] flex-1">
                <MiniWeekChart weeklyTotals={month.weeklyTotals} tone="black" />
              </div>
            </motion.div>
            <div className="border-t-2 border-stijl-black bg-stijl-white p-4 md:p-5">
              <StijlLabel className="text-stijl-black/70">Rumah sakit teratas</StijlLabel>
              <ol className="mt-3 space-y-2">
                {topHospitals.map(([hospital, amount], index) => (
                  <li key={hospital} className="flex items-start justify-between gap-3 border-b border-stijl-black/20 pb-1.5">
                    <span className="flex min-w-0 items-baseline gap-2">
                      <span className="font-mono text-[0.65rem] font-bold">{String(index + 1).padStart(2, "0")}</span>
                      <span className="break-words font-display text-xs font-semibold uppercase tracking-tight md:text-sm">{hospital}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[0.65rem] font-semibold tabular-nums">{idr(amount)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.aside>
        </motion.div>
      </StijlFrame>
    </div>
  );
}

"use client";

import { motion, type Variants } from "framer-motion";
import { CountingNumber } from "@/components/ui/CountingNumber";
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

const idr = (value: number) => new Intl.NumberFormat("id-ID").format(value);

export default function CoverSlide({ report }: { report: AnnualReport }) {
  const achievement = ((report.achievedAnnual / report.targetAnnual) * 100).toFixed(2).replace(".", ",");
  const transactionCount = report.months.reduce((sum, month) => sum + month.count, 0);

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
              Laporan
              <br />
              Penjualan
            </h1>
            <div className="max-w-full self-start bg-stijl-blue px-3 py-2 font-display text-2xl font-bold uppercase leading-none text-stijl-white md:text-4xl">
              {profile.author}
            </div>
          </motion.div>

          {/* Blok merah */}
          <motion.div
            variants={item}
            className="col-span-6 flex min-h-24 flex-col justify-between border-b-2 border-r-2 border-stijl-black bg-stijl-red p-3 sm:p-4 md:col-span-4 md:row-span-2 md:border-r-0 md:p-5"
          >
            <span className="font-mono text-xs font-bold">01</span>
            <p className="font-display text-2xl font-bold leading-none sm:text-3xl md:text-5xl">{report.year}</p>
          </motion.div>

          {/* Blok kuning */}
          <motion.div
            variants={item}
            className="col-span-6 flex min-h-24 flex-col justify-between border-b-2 border-stijl-black bg-stijl-yellow p-3 sm:p-4 md:col-span-4 md:row-span-2 md:p-5"
          >
            <StijlLabel>Pencapaian tahun</StijlLabel>
            <p className="font-mono text-sm font-bold tabular-nums sm:text-lg md:text-2xl">
              <CountingNumber value={report.achievedAnnual} formatString="rupiah" />
            </p>
          </motion.div>

          {/* Baris bawah */}
          <motion.div
            variants={item}
            className="col-span-12 flex flex-col justify-center border-b-2 border-stijl-black bg-stijl-blue px-4 py-2 text-stijl-white md:col-span-5 md:row-span-1 md:border-b-0 md:border-r-2 md:px-5 md:py-0"
          >
            <StijlLabel className="text-stijl-white/70">Target tahunan</StijlLabel>
            <p className="font-mono text-xs font-bold tabular-nums sm:text-sm md:text-lg">Rp {idr(report.targetAnnual)}</p>
          </motion.div>
          <motion.div
            variants={item}
            className="col-span-6 flex flex-col justify-center border-b-2 border-r-2 border-stijl-black bg-stijl-white px-4 py-2 md:col-span-4 md:row-span-1 md:border-b-0 md:border-r-2 md:px-5 md:py-0"
          >
            <StijlLabel>Tercapai</StijlLabel>
            <p className="font-display text-lg font-bold leading-none sm:text-xl md:text-3xl">{achievement}%</p>
          </motion.div>
          <motion.div
            variants={item}
            className="col-span-6 flex flex-col justify-center bg-stijl-black px-4 py-2 text-stijl-white md:col-span-3 md:row-span-1 md:px-5 md:py-0"
          >
            <StijlLabel className="text-stijl-white/70">Transaksi</StijlLabel>
            <p className="font-mono text-xs font-bold tabular-nums sm:text-sm md:text-lg">{transactionCount}</p>
          </motion.div>
        </motion.div>
      </StijlFrame>
    </div>
  );
}

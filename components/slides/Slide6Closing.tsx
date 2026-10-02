import { motion, type Variants } from "framer-motion";
import { SlideContainer, SwissGrid } from "../ui/SlideComponents";
import { reportData } from "@/lib/data";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Slide6Closing() {
  return (
    <SlideContainer>
      <SwissGrid className="relative overflow-hidden bg-secondary text-primary">
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent blur-3xl" />
          <div className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-border blur-3xl" />
        </div>
        <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 md:p-16 lg:p-20">
          <div className="flex items-center justify-between border-b border-surface/15 pb-5 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-surface/60">
            <span>Laporan penjualan</span>
            <span>September 2026</span>
          </div>
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-4xl">
            <motion.p variants={itemVariants} className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-surface/60">Penutup</motion.p>
            <motion.h1 variants={itemVariants} className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[0.95] tracking-[-0.07em] text-surface sm:text-7xl lg:text-8xl">Terima Kasih.</motion.h1>
            <motion.div variants={itemVariants} className="mt-8 h-1 w-20 rounded-pill bg-accent" />
            <motion.p variants={itemVariants} className="mt-8 max-w-2xl font-body text-lg leading-relaxed text-primary/80 sm:text-2xl">Setiap transaksi hari ini menjadi langkah baru menuju pertumbuhan yang lebih berarti.</motion.p>
          </motion.div>
          <motion.div variants={itemVariants} initial="hidden" animate="show" className="grid gap-5 border-t border-surface/15 pt-5 font-mono text-xs text-surface/60 sm:grid-cols-3">
            <div><p className="uppercase tracking-[0.16em]">Disusun oleh</p><p className="mt-2 font-display text-lg text-surface">{reportData.header.author}</p></div>
            <div><p className="uppercase tracking-[0.16em]">Divisi</p><p className="mt-2 font-display text-lg text-surface">{reportData.header.division}</p></div>
            <div><p className="uppercase tracking-[0.16em]">Area</p><p className="mt-2 font-display text-lg text-surface">{reportData.header.area}</p></div>
          </motion.div>
        </div>
      </SwissGrid>
    </SlideContainer>
  );
}

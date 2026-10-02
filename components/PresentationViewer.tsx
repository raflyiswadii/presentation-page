"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { reportData } from "@/lib/data";

import Image from "next/image";
import Slide1Intro from "./slides/Slide1Intro";
import Slide2Omset from "./slides/Slide2Omset";
import Slide3OmsetChart from "./slides/Slide3OmsetChart";
import SlideTransactionPage from "./slides/SlideTransactionPage";
import SlideOffers from "./slides/SlideOffers";
import SlideSummary from "./slides/SlideSummary";
import Slide6Closing from "./slides/Slide6Closing";
import { septemberOffers, septemberTransactionPages } from "@/lib/septemberReport";

const slides = [
  { content: <Slide1Intro />, header: null },
  { content: <Slide2Omset />, header: { title: "Omset Penjualan", subtitle: "Rincian Nominal per Minggu" } },
  { content: <Slide3OmsetChart />, header: { title: "Grafik Penjualan", subtitle: "Tren Omset per Minggu" } },
  ...septemberTransactionPages.map((transactions, index) => ({
    content: <SlideTransactionPage transactions={transactions} pageNumber={index + 1} />,
    header: { title: `Rincian Transaksi ${index + 1}`, subtitle: "Transaksi September 2026" },
  })),
  { content: <SlideSummary />, header: { title: "Ringkasan Pencapaian", subtitle: "Target dan omzet September 2026" } },
  { content: <SlideOffers offers={septemberOffers} />, header: { title: "Penawaran Bulan September", subtitle: "Daftar fasilitas kesehatan yang ditawarkan" } },
  { content: <Slide6Closing />, header: null },
];


const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

export default function PresentationViewer() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 1
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 1
    })
  };

  const activeHeader = slides[currentSlide].header;

  return (
    <div className="h-screen min-h-0 bg-background text-text-primary flex flex-col overflow-hidden">
      <div className="flex-shrink-0 w-full px-4 md:px-6 py-3 md:py-4 flex items-center z-20 text-text-primary swiss-border-b">
        <div className="flex w-full items-center justify-between gap-6">
          <div className="flex shrink-0 gap-3 items-center">
            <Image src="/logo-icon.jpg" alt="Hatiga Logo" width={36} height={36} className="rounded-full shadow-sm md:w-12 md:h-12" />
            <h1 className="font-display font-medium uppercase tracking-tighter text-base md:text-xl leading-tight">Laporan<br/>Penjualan.</h1>
          </div>
          {activeHeader && (
            <div className="absolute left-1/2 hidden -translate-x-1/2 text-center md:block">
              <p className="font-display text-lg font-medium uppercase tracking-[-0.04em] text-text-primary md:text-xl">{activeHeader.title}</p>
              <p className="mt-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-text-secondary">{activeHeader.subtitle}</p>
              <span className="absolute -bottom-4 left-1/2 h-0.5 w-8 -translate-x-1/2 bg-accent" />
            </div>
          )}
          <div className="shrink-0 text-right font-mono text-xs uppercase md:text-sm">
            {reportData.header.division} Div<br/>
            {reportData.header.area}
          </div>
        </div>
      </div>

      {/* Main Slide Area — flex-1 mengisi sisa ruang yang tersedia */}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "tween", duration: 0.5, ease: [0.25, 1, 0.5, 1] },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(_, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);

              if (swipe < -swipeConfidenceThreshold) {
                nextSlide();
              } else if (swipe > swipeConfidenceThreshold) {
                prevSlide();
              }
            }}
            className="absolute w-full h-full cursor-grab active:cursor-grabbing"
          >
            {slides[currentSlide].content}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls — flex-shrink-0 agar selalu terlihat di bawah */}
      <div className="flex-shrink-0 w-full z-20 swiss-border-t bg-background">
        <div className="flex">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`flex-1 py-3 md:py-4 uppercase font-display font-medium tracking-widest text-xs md:text-sm flex items-center justify-center gap-2 transition-colors swiss-border-r
              ${currentSlide === 0
                ? "text-text-secondary/30 cursor-not-allowed bg-background"
                : "text-text-primary hover:bg-secondary hover:text-primary"
              }`}
          >
            <ChevronLeft size={16} /> Sebelumnya
          </button>

          <div className="px-6 md:px-8 py-3 md:py-4 flex items-center justify-center font-mono text-sm font-semibold bg-secondary text-primary">
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className={`flex-1 py-3 md:py-4 uppercase font-display font-medium tracking-widest text-xs md:text-sm flex items-center justify-center gap-2 transition-colors swiss-border-l
              ${currentSlide === slides.length - 1
                ? "text-text-secondary/30 cursor-not-allowed bg-background"
                : "text-text-primary hover:bg-secondary hover:text-primary"
              }`}
          >
            Selanjutnya <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

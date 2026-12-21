"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useDragControls, type Variants } from "framer-motion";
import { DeckFooter, DeckHeader } from "./DeckChrome";

export type DeckSlide = {
  key: string;
  section: string;
  title?: string;
  subtitle?: string;
  content: ReactNode;
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => Math.abs(offset) * velocity;

const slideVariants: Variants = {
  enter: (direction: number) => ({ x: direction > 0 ? "100%" : "-100%" }),
  center: { x: 0 },
  exit: (direction: number) => ({ x: direction < 0 ? "100%" : "-100%" }),
};

export default function PresentationViewer({ slides }: { slides: DeckSlide[] }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = slides.length;
  const dragControls = useDragControls();

  const goTo = useCallback(
    (index: number) => {
      setCurrent((prev) => {
        const clamped = Math.min(Math.max(index, 0), total - 1);
        if (clamped !== prev) setDirection(clamped > prev ? 1 : -1);
        return clamped;
      });
    },
    [total],
  );

  const nextSlide = useCallback(() => goTo(current + 1), [current, goTo]);
  const prevSlide = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") nextSlide();
      if (event.key === "ArrowLeft") prevSlide();
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(total - 1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, goTo, total]);

  const slide = slides[current];

  return (
    <div className="flex min-h-[100dvh] flex-col overflow-hidden bg-stijl-white text-stijl-black">
      <DeckHeader slide={slide} index={current} total={total} />

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={slide.key}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ x: { type: "tween", duration: 0.48, ease: [0.25, 1, 0.5, 1] } }}
            drag="x"
            dragControls={dragControls}
            dragListener={false}
            onPointerDownCapture={(event) => {
              const target = event.target as HTMLElement;
              if (!target.closest("[data-no-swipe]")) dragControls.start(event.nativeEvent);
            }}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(_, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold) nextSlide();
              else if (swipe > swipeConfidenceThreshold) prevSlide();
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            {slide.content}
          </motion.div>
        </AnimatePresence>

        {/* Blok hitam menyapu tiap transisi slide */}
        <motion.div
          key={`wipe-${current}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-stijl-black"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          animate={{ clipPath: "inset(0 0 0 100%)" }}
          transition={{ duration: 0.48, ease: [0.25, 1, 0.5, 1] }}
        />
      </div>

      <DeckFooter index={current} total={total} onPrev={prevSlide} onNext={nextSlide} />
    </div>
  );
}

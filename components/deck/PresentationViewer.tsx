"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useDragControls,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { DeckFooter, DeckHeader } from "./DeckChrome";
import DeckCurtain from "./DeckCurtain";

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

type Position = { current: number; direction: number };

export default function PresentationViewer({ slides }: { slides: DeckSlide[] }) {
  const [position, setPosition] = useState<Position>({ current: 0, direction: 1 });
  const [curtain, setCurtain] = useState<"closed" | "opening" | "done">("closed");
  const total = slides.length;
  const dragControls = useDragControls();
  const reduceMotion = useReducedMotion();
  const deckReady = reduceMotion || curtain !== "closed";
  const { current, direction } = position;

  const nextSlide = useCallback(() => {
    setPosition((prev) => (prev.current < total - 1 ? { current: prev.current + 1, direction: 1 } : prev));
  }, [total]);

  const prevSlide = useCallback(() => {
    setPosition((prev) => (prev.current > 0 ? { current: prev.current - 1, direction: -1 } : prev));
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setPosition((prev) => {
        const clamped = Math.min(Math.max(index, 0), total - 1);
        if (clamped === prev.current) return prev;
        return { current: clamped, direction: clamped > prev.current ? 1 : -1 };
      });
    },
    [total],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!deckReady) return;
      // Jangan rebut keyboard dari area scroll (tabel transaksi).
      if ((event.target as HTMLElement)?.closest?.("[data-no-swipe]")) return;
      if (event.key === "ArrowRight") nextSlide();
      if (event.key === "ArrowLeft") prevSlide();
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(total - 1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, goTo, total, deckReady]);

  const slide = slides[current];

  return (
    <MotionConfig reducedMotion="user">
      {!reduceMotion && curtain !== "done" && (
        <DeckCurtain
          onOpen={() => setCurtain((prev) => (prev === "closed" ? "opening" : prev))}
          onDone={() => setCurtain("done")}
        />
      )}

      {deckReady && (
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

            {/* Wipe transisi: blok hitam menyapu keluar, tepi merah menyusul */}
            {!reduceMotion && (
              <>
                <motion.div
                  key={`wipe-red-${current}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-stijl-red"
                  initial={{ clipPath: current === 0 ? "inset(0 0 0 100%)" : "inset(0 0 0 0)" }}
                  animate={{ clipPath: direction > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
                  transition={{ duration: 0.56, ease: [0.25, 1, 0.5, 1] }}
                />
                <motion.div
                  key={`wipe-black-${current}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 bg-stijl-black"
                  initial={{ clipPath: current === 0 ? "inset(0 0 0 100%)" : "inset(0 0 0 0)" }}
                  animate={{ clipPath: direction > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
                  transition={{ duration: 0.42, ease: [0.25, 1, 0.5, 1] }}
                />
              </>
            )}
          </div>

          <DeckFooter index={current} total={total} onPrev={prevSlide} onNext={nextSlide} />
        </div>
      )}
    </MotionConfig>
  );
}

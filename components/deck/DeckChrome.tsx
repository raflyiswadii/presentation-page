import type { DeckSlide } from "./PresentationViewer";

export function DeckHeader({ slide, index, total }: { slide: DeckSlide; index: number; total: number }) {
  return (
    <header className="z-20 flex shrink-0 items-stretch border-b-[3px] border-stijl-black bg-stijl-white">
      <div className="flex items-center px-4 py-3 md:px-6">
        <p className="font-display text-sm font-bold uppercase tracking-tight md:text-base">Laporan Penjualan.</p>
      </div>
      <div className="hidden min-w-0 flex-1 items-center justify-center gap-4 border-l-[3px] border-stijl-black px-4 md:flex">
        {slide.title && (
          <p className="truncate font-display text-lg font-bold uppercase tracking-tight">{slide.title}</p>
        )}
        {slide.subtitle && (
          <p className="truncate font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-stijl-black/70">
            {slide.subtitle}
          </p>
        )}
      </div>
      <div className="flex items-center border-l-[3px] border-stijl-black bg-stijl-black px-4 py-3 font-mono text-xs font-semibold text-stijl-white md:px-6 md:text-sm">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
    </header>
  );
}

export function DeckFooter({
  index,
  total,
  onPrev,
  onNext,
}: {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const base =
    "flex flex-1 items-center justify-center gap-2 py-3 font-display text-xs font-bold uppercase tracking-[0.2em] transition-colors md:py-4 md:text-sm";

  return (
    <footer className="z-20 flex shrink-0 flex-col border-t-[3px] border-stijl-black bg-stijl-white">
      <div className="h-1 w-full bg-stijl-white" aria-hidden="true">
        <div
          data-testid="deck-progress"
          className="h-1 bg-stijl-red transition-[width] duration-300"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>
      <div className="flex items-stretch">
        <button
          type="button"
          onClick={onPrev}
          disabled={index === 0}
          className={`${base} border-r-[3px] border-stijl-black ${
            index === 0 ? "cursor-not-allowed text-stijl-grey/50" : "hover:bg-stijl-red hover:text-stijl-black"
          }`}
        >
          ← Sebelumnya
        </button>

        <div className="flex items-center justify-center bg-stijl-blue px-5 py-3 font-mono text-sm font-bold text-stijl-white md:px-8">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={index === total - 1}
          className={`${base} border-l-[3px] border-stijl-black ${
            index === total - 1 ? "cursor-not-allowed text-stijl-grey/50" : "hover:bg-stijl-yellow hover:text-stijl-black"
          }`}
        >
          Selanjutnya →
        </button>
      </div>
    </footer>
  );
}

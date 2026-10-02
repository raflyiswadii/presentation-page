import { SlideContainer, SwissGrid } from "../ui/SlideComponents";

const formatIDR = (value: number) => new Intl.NumberFormat("id-ID").format(value);

function DonutChart({ value, label }: { value: number; label: string }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value, 100) / 100 * circumference;

  return (
    <div className="flex items-center gap-5" role="img" aria-label={`${label}: ${value}% tercapai`}>
      <div className="relative h-32 w-32 shrink-0">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--color-border)" strokeWidth="10" />
          <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--color-accent)" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${progress} ${circumference - progress}`} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-medium tracking-[-0.06em] text-text-primary">{value}%</span>
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-text-secondary">tercapai</span>
        </div>
      </div>
      <div className="min-w-0">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">{label}</p>
        <div className="mt-3 space-y-2 font-mono text-xs">
          <div className="flex justify-between gap-4"><span className="text-text-secondary">Aktual</span><span className="font-semibold text-text-primary">Rp {formatIDR(totalRevenue)}</span></div>
          <div className="flex justify-between gap-4"><span className="text-text-secondary">Sisa target</span><span className="font-semibold text-text-primary">{value >= 100 ? "—" : `${100 - value}%`}</span></div>
        </div>
      </div>
    </div>
  );
}

const monthTarget = 508_000_000;
const totalRevenue = 497_138_478;
const totalTarget = 2_166_666_667;
const monthPercentage = 97;
const totalPercentage = 23;

export default function SlideSummary() {
  return (
    <SlideContainer>
      <SwissGrid>
        <div className="min-h-0 flex-1 overflow-y-auto bg-surface p-5 sm:p-8 md:p-12">
          <div className="mx-auto grid h-full max-w-6xl gap-4 md:grid-cols-[1.1fr_0.9fr]">
            <section className="flex flex-col justify-between border border-secondary bg-secondary p-6 text-primary md:p-8">
              <div className="flex items-center justify-between font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-surface/60">
                <span>September 2026</span>
                <span className="text-accent">Ringkasan</span>
              </div>
              <div className="my-10">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-surface/60">Total omzet bulan ini</p>
                <p className="mt-3 font-display text-4xl font-medium tracking-[-0.07em] text-surface sm:text-5xl md:text-6xl">Rp {formatIDR(totalRevenue)}</p>
                <p className="mt-3 max-w-sm font-body text-base leading-relaxed text-primary/70">Performa bulan berjalan terhadap target penjualan September.</p>
              </div>
              <div className="mt-8 border-t border-surface/15 pt-6"><p className="font-mono text-xs uppercase tracking-[0.14em] text-surface/60">Pencapaian target bulan</p><p className="mt-2 font-display text-3xl text-surface">{monthPercentage}%</p></div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
              <article className="border border-border bg-background p-5 md:p-6">
                <div className="flex items-start justify-between">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-text-secondary">Target bulan</p>
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </div>
                <p className="mt-8 font-display text-2xl font-medium tracking-[-0.04em] text-text-primary">Rp {formatIDR(monthTarget)}</p>
                <p className="mt-2 font-mono text-xs text-text-secondary">Omzet: Rp {formatIDR(totalRevenue)}</p>
                <div className="mt-5 border-t border-border pt-5"><DonutChart value={monthPercentage} label="Perbandingan aktual" /></div>
              </article>

              <article className="border border-border bg-background p-5 md:p-6">
                <div className="flex items-start justify-between">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-text-secondary">Target total September</p>
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                </div>
                <p className="mt-8 font-display text-2xl font-medium tracking-[-0.04em] text-text-primary">Rp {formatIDR(totalTarget)}</p>
                <p className="mt-2 font-mono text-xs text-text-secondary">Omzet: Rp {formatIDR(totalRevenue)}</p>
                <div className="mt-5 border-t border-border pt-5"><DonutChart value={totalPercentage} label="Perbandingan aktual" /></div>
              </article>
            </section>
          </div>
        </div>
      </SwissGrid>
    </SlideContainer>
  );
}

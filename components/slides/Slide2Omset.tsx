import { SlideContainer, SwissGrid } from "../ui/SlideComponents";
import { septemberWeeklyRevenue } from "@/lib/septemberReport";

const formatIDR = (value: number) => new Intl.NumberFormat("id-ID").format(value);

export default function Slide2Omset() {
  const data = septemberWeeklyRevenue;

  const total = data.reduce((sum, row) => sum + row.value, 0);

  return (
    <SlideContainer>
      <SwissGrid>
        <div className="grid min-h-0 flex-1 gap-6 overflow-y-auto bg-surface p-5 sm:p-8 md:grid-cols-[minmax(14rem,0.8fr)_minmax(0,1.5fr)] md:gap-10 md:p-12">
          <section className="flex min-h-[15rem] flex-col justify-between border border-secondary bg-secondary p-6 text-primary md:min-h-0 md:p-8">
            <div className="flex items-center justify-between font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-surface/60">
              <span>Total bulan berjalan</span>
              <span className="text-accent">01—05</span>
            </div>
            <div>
              <p className="mt-10 font-mono text-xs uppercase tracking-[0.16em] text-surface/60">Akumulasi omzet</p>
              <p className="mt-2 font-display text-4xl font-medium tracking-[-0.06em] text-surface sm:text-5xl md:text-6xl">
                Rp {formatIDR(total)}
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 border-t border-surface/15 pt-4 font-mono text-xs text-surface/60">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>Lima minggu tercatat</span>
            </div>
          </section>

          <section aria-label="Rincian omzet per minggu" className="grid content-start gap-3 sm:grid-cols-2 md:content-center">
            {data.map((row, index) => (
              <article
                key={row.label}
                className="group border border-border bg-background p-5 transition-colors hover:border-accent md:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-text-secondary">
                    0{index + 1}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-accent transition-transform group-hover:scale-150" />
                </div>
                <p className="mt-8 font-display text-xl font-medium text-text-primary md:text-2xl">{row.label}</p>
                <p className="mt-2 font-mono text-lg font-semibold tabular-nums text-text-primary md:text-xl">
                  Rp {formatIDR(row.value)}
                </p>
              </article>
            ))}
          </section>
        </div>
      </SwissGrid>
    </SlideContainer>
  );
}

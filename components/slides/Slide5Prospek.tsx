import { SlideContainer, SwissGrid } from "../ui/SlideComponents";

export default function Slide5Prospek() {
  const prospek = [
    "RSUD. Tubaba",
    "RSUD. Manggala",
    "RSU Mutiara Bunda",
    "RSU Ummi Athaya",
    "PMI Tubaba",
    "RSUD Sumber Sari Bantul",
    "RSU Muhammadiyah",
  ];

  return (
    <SlideContainer>
      <SwissGrid>
        <div className="min-h-0 flex-1 overflow-y-auto bg-surface p-5 sm:p-8 md:p-12">
          <div className="mx-auto grid w-full max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {prospek.map((item, index) => (
              <article
                key={item}
                className="group flex min-h-36 flex-col justify-between border border-border bg-background p-5 transition-colors hover:border-accent md:min-h-44 md:p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-2xl font-semibold tracking-[-0.08em] text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <span className="h-2 w-2 rounded-full bg-accent transition-transform group-hover:scale-150" />
                </div>
                <h3 className="mt-8 max-w-[16rem] font-display text-xl font-medium leading-tight text-text-primary md:text-2xl">{item}</h3>
              </article>
            ))}
            <div className="flex min-h-36 flex-col justify-between border border-dashed border-accent bg-accent/5 p-5 md:min-h-44 md:p-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">Langkah berikutnya</span>
              <p className="max-w-[15rem] font-display text-lg font-medium leading-tight text-text-primary">Bangun percakapan menjadi transaksi.</p>
            </div>
          </div>
        </div>
      </SwissGrid>
    </SlideContainer>
  );
}

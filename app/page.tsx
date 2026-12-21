import PresentationViewer, { type DeckSlide } from "@/components/deck/PresentationViewer";
import { StijlBlock, StijlFrame, StijlLabel } from "@/components/ui/StijlBlock";
import { annualReport } from "@/lib/annualReport";

export const metadata = {
  title: "Laporan Penjualan Rio Iswadi",
  description: "Laporan penjualan tahunan 2026",
};

const idr = (value: number) => new Intl.NumberFormat("id-ID").format(value);

export default function Home() {
  const january = annualReport.months[0];

  const slides: DeckSlide[] = [
    {
      key: "demo-cover",
      section: "Cover",
      title: "Laporan Penjualan 2026",
      content: (
        <StijlFrame className="p-4 md:p-8">
          <StijlBlock tone="red" className="flex flex-1 items-center">
            <h1 className="font-display text-5xl font-bold uppercase leading-none tracking-tighter md:text-8xl">
              Laporan
              <br />
              Penjualan
            </h1>
          </StijlBlock>
          <div className="mt-2 grid flex-1 grid-cols-2 gap-2">
            <StijlBlock tone="blue" className="flex items-end">
              <p className="font-display text-4xl font-bold md:text-6xl">2026</p>
            </StijlBlock>
            <StijlBlock tone="yellow" className="flex items-end">
              <StijlLabel>Rio Iswadi</StijlLabel>
            </StijlBlock>
          </div>
        </StijlFrame>
      ),
    },
    {
      key: "demo-january",
      section: "Januari",
      title: "Januari",
      subtitle: "Ringkasan sementara",
      content: (
        <StijlFrame className="p-4 md:p-8">
          <StijlBlock tone="black" className="flex flex-1 flex-col justify-between">
            <StijlLabel>Total Januari</StijlLabel>
            <p className="font-mono text-4xl font-bold tabular-nums md:text-7xl">Rp {idr(january.total)}</p>
          </StijlBlock>
        </StijlFrame>
      ),
    },
  ];

  return (
    <main className="min-h-[100dvh] bg-stijl-white">
      <PresentationViewer slides={slides} />
    </main>
  );
}

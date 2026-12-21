import PresentationViewer from "@/components/deck/PresentationViewer";
import { annualReport } from "@/lib/annualReport";
import { buildDeck } from "@/lib/deck";

export const metadata = {
  title: "Laporan Penjualan Rio Iswadi",
  description: "Laporan penjualan tahunan 2026",
};

export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-stijl-white">
      <PresentationViewer slides={buildDeck(annualReport)} />
    </main>
  );
}

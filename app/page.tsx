import PresentationViewer, { type DeckSlide } from "@/components/deck/PresentationViewer";
import CoverSlide from "@/components/slides/CoverSlide";
import MonthSummarySlide from "@/components/slides/MonthSummarySlide";
import MonthTransactionsSlide from "@/components/slides/MonthTransactionsSlide";
import ClosingSlide from "@/components/slides/ClosingSlide";
import YearSummarySlide from "@/components/slides/YearSummarySlide";
import YearOverviewSlide from "@/components/slides/YearOverviewSlide";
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
      key: "demo-year-summary",
      section: "Ringkasan",
      title: "Ringkasan Tahunan",
      subtitle: "Target, kuartal, kendala, prospek",
      content: <YearSummarySlide report={annualReport} />,
    },
    {
      key: "demo-closing",
      section: "Penutup",
      title: "Penutup",
      content: <ClosingSlide report={annualReport} />,
    },
    {
      key: "demo-table",
      section: "Agustus",
      title: "Rincian Agustus",
      subtitle: "Uji tabel",
      content: <MonthTransactionsSlide month={annualReport.months[7]} />,
    },
    {
      key: "demo-month",
      section: "Januari",
      title: "Ringkasan Januari",
      subtitle: "Uji layout",
      content: <MonthSummarySlide month={annualReport.months[0]} targetMonthly={annualReport.targetMonthly} />,
    },
    {
      key: "demo-year",
      section: "Tahunan",
      title: "Gambaran Tahun 2026",
      subtitle: "Realisasi vs target",
      content: <YearOverviewSlide report={annualReport} />,
    },

    {
      key: "demo-cover",
      section: "Cover",
      title: "Laporan Penjualan 2026",
      content: <CoverSlide report={annualReport} />,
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

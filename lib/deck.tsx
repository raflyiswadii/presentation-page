import type { DeckSlide } from "@/components/deck/PresentationViewer";
import ClosingSlide from "@/components/slides/ClosingSlide";
import CoverSlide from "@/components/slides/CoverSlide";
import MonthSummarySlide from "@/components/slides/MonthSummarySlide";
import MonthTransactionsSlide from "@/components/slides/MonthTransactionsSlide";
import YearOverviewSlide from "@/components/slides/YearOverviewSlide";
import YearSummarySlide from "@/components/slides/YearSummarySlide";
import type { AnnualReport } from "@/lib/annualReport";

export function buildDeck(report: AnnualReport): DeckSlide[] {
  const monthSlides: DeckSlide[] = report.months.flatMap((month) => [
    {
      key: `month-${month.month}-summary`,
      section: month.name,
      title: `Ringkasan ${month.name}`,
      subtitle: `${month.count} transaksi`,
      content: (
        <MonthSummarySlide
          month={month}
          targetMonthly={report.targetMonthly}
          targetIndividualMonthly={report.targetIndividualMonthly}
        />
      ),
    },
    {
      key: `month-${month.month}-transactions`,
      section: month.name,
      title: `Rincian ${month.name}`,
      subtitle: "Daftar transaksi",
      content: <MonthTransactionsSlide month={month} />,
    },
  ]);

  return [
    { key: "cover", section: "Cover", content: <CoverSlide report={report} /> },
    {
      key: "year-overview",
      section: "Tahunan",
      title: `Gambaran Tahun ${report.year}`,
      subtitle: "Realisasi vs target",
      content: <YearOverviewSlide report={report} />,
    },
    ...monthSlides,
    {
      key: "year-summary",
      section: "Ringkasan",
      title: `Ringkasan Tahun ${report.year}`,
      subtitle: "Target, kuartal, kendala, prospek",
      content: <YearSummarySlide report={report} />,
    },
    { key: "closing", section: "Penutup", content: <ClosingSlide report={report} /> },
  ];
}

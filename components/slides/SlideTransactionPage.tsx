import { SlideContainer, SwissGrid } from "../ui/SlideComponents";
import type { ReportTransaction } from "@/lib/septemberReport";

const formatIDR = (value: number) => new Intl.NumberFormat("id-ID").format(value);

export default function SlideTransactionPage({
  transactions,
  pageNumber,
}: {
  transactions: ReportTransaction[];
  pageNumber: number;
}) {
  return (
    <SlideContainer>
      <SwissGrid>
        <div className="min-h-0 flex-1 overflow-hidden bg-surface p-4 sm:p-6 md:p-10">
          <div className="h-full overflow-auto border border-border bg-background">
            <table className="w-full min-w-[44rem] border-collapse text-sm">
              <caption className="sr-only">Rincian transaksi September 2026 halaman {pageNumber}</caption>
              <thead className="sticky top-0 z-10 bg-secondary text-primary">
                <tr className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-surface/70">
                  <th className="px-4 py-4 text-left font-semibold">No.</th>
                  <th className="px-4 py-4 text-left font-semibold">Rumah Sakit</th>
                  <th className="px-4 py-4 text-left font-semibold">Tanggal</th>
                  <th className="px-4 py-4 text-left font-semibold">Transaksi</th>
                  <th className="px-4 py-4 text-right font-semibold">Nominal</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {transactions.map((row, index) => (
                  <tr key={row.no} className="border-b border-border/70 transition-colors hover:bg-accent/5">
                    <td className="px-4 py-3 text-xs font-semibold text-accent">{String(index + 1).padStart(2, "0")}</td>
                    <td className="max-w-[20rem] px-4 py-3 font-display text-sm font-medium text-text-primary">{row.hospital}</td>
                    <td className="px-4 py-3 text-text-secondary">{row.date} Sep</td>
                    <td className="px-4 py-3 text-xs text-text-secondary">{row.no}</td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums text-text-primary">Rp {formatIDR(row.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SwissGrid>
    </SlideContainer>
  );
}

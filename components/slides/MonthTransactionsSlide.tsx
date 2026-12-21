"use client";

import { StijlFrame, StijlLabel } from "@/components/ui/StijlBlock";
import { TransactionTable } from "@/components/ui/TransactionTable";
import type { MonthReport } from "@/lib/annualReport";

export default function MonthTransactionsSlide({ month }: { month: MonthReport }) {
  return (
    <div className="h-full min-h-0 p-2 md:p-4">
      <StijlFrame>
        <div className="flex items-center justify-between border-b-2 border-stijl-black bg-stijl-black px-4 py-2 text-stijl-white md:px-6">
          <StijlLabel>{month.name} · rincian transaksi</StijlLabel>
          <StijlLabel className="text-stijl-white/70">{String(month.month).padStart(2, "0")} / 12</StijlLabel>
        </div>
        <div className="min-h-0 flex-1 p-3 md:p-5">
          <TransactionTable transactions={month.transactions} total={month.total} />
        </div>
      </StijlFrame>
    </div>
  );
}

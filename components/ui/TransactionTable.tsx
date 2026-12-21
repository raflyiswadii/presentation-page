"use client";

import type { Transaction } from "@/lib/annualReport";

const idr = (value: number) => new Intl.NumberFormat("id-ID").format(value);

export function TransactionTable({ transactions, total }: { transactions: Transaction[]; total: number }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between border-b-2 border-stijl-black bg-stijl-white px-3 py-2">
        <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-stijl-grey">
          {transactions.length} baris · scroll
        </span>
        <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em]">
          Total Rp {idr(total)}
        </span>
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-label="Tabel transaksi"
        data-no-swipe
        className="min-h-0 flex-1 overflow-auto focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-stijl-blue/50"
      >
        <table className="w-full min-w-[44rem] border-collapse text-sm">
          <thead className="sticky top-0 z-10 bg-stijl-black text-stijl-white">
            <tr className="font-mono text-[0.65rem] uppercase tracking-[0.14em]">
              <th className="px-3 py-3 text-left font-semibold">No.</th>
              <th className="px-3 py-3 text-left font-semibold">Rumah Sakit</th>
              <th className="px-3 py-3 text-left font-semibold">Tanggal</th>
              <th className="px-3 py-3 text-left font-semibold">Transaksi</th>
              <th className="px-3 py-3 text-right font-semibold">Nominal</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {transactions.map((row, index) => (
              <tr
                key={`${row.no}-${index}`}
                className="border-b border-stijl-black/15 odd:bg-stijl-white even:bg-[#F4F4F4] hover:bg-stijl-yellow/40"
              >
                <td className="px-3 py-2 text-xs font-bold">{String(index + 1).padStart(2, "0")}</td>
                <td className="max-w-[24rem] px-3 py-2 font-display text-sm font-medium">{row.hospital}</td>
                <td className="whitespace-nowrap px-3 py-2 text-xs">{row.date}</td>
                <td className="whitespace-nowrap px-3 py-2 text-xs text-stijl-grey">{row.no}</td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-semibold tabular-nums">Rp {idr(row.amount)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="sticky bottom-0 z-10 bg-stijl-yellow">
            <tr className="border-t-2 border-stijl-black font-mono text-xs font-bold uppercase">
              <td className="px-3 py-3" colSpan={4}>
                Total {transactions.length} transaksi
              </td>
              <td className="px-3 py-3 text-right tabular-nums">Rp {idr(total)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

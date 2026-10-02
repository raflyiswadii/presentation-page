import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import { SlideContainer, SwissGrid } from "../ui/SlideComponents";
import { septemberWeeklyRevenue } from "@/lib/septemberReport";

type WeeklyRevenue = {
  name: string;
  label: string;
  value: number;
};

const formatIDR = (value: number) => new Intl.NumberFormat("id-ID").format(value);
const formatCompact = (value: number) => new Intl.NumberFormat("id-ID", { notation: "compact", compactDisplay: "short" }).format(value);

function RevenueTooltip({ active, payload }: Partial<TooltipContentProps<number, string>>) {
  const item = payload?.[0];
  if (!active || !item) return null;

  const value = typeof item.value === "number" ? item.value : Number(item.value ?? 0);
  const row = item.payload as WeeklyRevenue;

  return (
    <div className="border border-border bg-surface p-4 font-mono shadow-lg">
      <p className="mb-1 text-xs uppercase tracking-[0.14em] text-text-secondary">{row.label}</p>
      <p className="text-lg font-bold text-text-primary">Rp {formatIDR(value)}</p>
    </div>
  );
}

export default function Slide3OmsetChart() {
  const data = useMemo<WeeklyRevenue[]>(() => septemberWeeklyRevenue.map((row, index) => ({
    name: `M ${index + 1}`,
    ...row,
  })), []);
  const total = data.reduce((sum, row) => sum + row.value, 0);

  return (
    <SlideContainer>
      <SwissGrid>
        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto bg-surface p-5 sm:p-8 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-8 md:p-12">
          <section className="min-h-[20rem] border border-border bg-background p-4 sm:p-6" aria-label="Grafik omzet mingguan">
            <div className="mb-5 flex items-end justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-secondary">Performa periode</p>
                <h3 className="mt-1 font-display text-2xl font-medium text-text-primary">Omzet mingguan</h3>
              </div>
              <span className="hidden font-mono text-xs text-text-secondary sm:block">IDR</span>
            </div>
            <div className="h-[calc(100%-4.5rem)] min-h-[15rem] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="2 6" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "var(--color-text-secondary)", fontFamily: "var(--font-jetbrains)", fontSize: 12 }} axisLine={false} tickLine={false} dy={10} />
                  <YAxis tickFormatter={formatCompact} tick={{ fill: "var(--color-text-secondary)", fontFamily: "var(--font-jetbrains)", fontSize: 11 }} axisLine={false} tickLine={false} width={52} />
                  <Tooltip content={<RevenueTooltip />} cursor={{ fill: "var(--color-accent)", opacity: 0.08 }} />
                  <Bar dataKey="value" fill="var(--color-accent)" radius={[2, 2, 0, 0]} barSize={48} animationDuration={900}>
                    <LabelList dataKey="value" position="top" formatter={(value) => formatCompact(Number(value))} fill="var(--color-text-secondary)" fontSize={11} fontFamily="var(--font-jetbrains)" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
          <aside className="flex flex-col justify-between border border-secondary bg-secondary p-6 text-primary md:p-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-surface/60">Total periode</p>
              <p className="mt-4 font-display text-3xl font-medium tracking-[-0.05em] text-surface md:text-4xl">Rp {formatCompact(total)}</p>
            </div>
            <div className="mt-8 border-t border-surface/15 pt-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-surface/60">Puncak mingguan</p>
              <p className="mt-2 font-display text-xl text-surface">Minggu V</p>
              <p className="mt-1 font-mono text-xs text-surface/60">Rp {formatIDR(data[data.length - 1].value)}</p>
            </div>
          </aside>
        </div>
      </SwissGrid>
    </SlideContainer>
  );
}

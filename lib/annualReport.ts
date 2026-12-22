import data from "./annualReport.json";

export type Transaction = {
  no: string;
  pic: string;
  hospital: string;
  date: string;
  day: number;
  amount: number;
};

export type MonthReport = {
  month: number;
  name: string;
  total: number;
  count: number;
  weeklyTotals: number[];
  transactions: Transaction[];
};

export type QuarterReport = { label: "Q1" | "Q2" | "Q3" | "Q4"; total: number };

export type AnnualReport = {
  year: number;
  targetMonthly: number;
  targetIndividualMonthly: number;
  targetAnnual: number;
  achievedAnnual: number;
  months: MonthReport[];
  quarters: QuarterReport[];
  kendala: string[];
  prospek: string[];
};

export const annualReport: AnnualReport = data as AnnualReport;

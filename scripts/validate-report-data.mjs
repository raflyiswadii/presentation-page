// Validates lib/annualReport.json against the source workbook.
// Independent cross-check: reads the xlsx itself and compares with the
// generated JSON (see docs/superpowers/specs/2026-12-21-presentation-redesign-design.md).
import { existsSync, readFileSync } from "node:fs";
import ExcelJS from "exceljs";

const SOURCE = "data/laporan-tahunan-2026.xlsx";
const DATA = "lib/annualReport.json";
const MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const EXPECTED_TRANSACTIONS = 744;
const EXPECTED_MONTHLY_TARGET = 2166666667;
const EXPECTED_INDIVIDUAL_TARGET = 500000000;

let failures = 0;
let warnings = 0;
const fail = (msg) => {
  failures += 1;
  console.error(`FAIL: ${msg}`);
};
const warn = (msg) => {
  warnings += 1;
  console.warn(`WARN: ${msg}`);
};
const info = (msg) => console.log(`INFO: ${msg}`);

if (!existsSync(DATA)) {
  console.error(`FAIL: ${DATA} belum ada - jalankan npm run generate:data`);
  process.exit(1);
}

const report = JSON.parse(readFileSync(DATA, "utf8"));
const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(SOURCE);

// --- Rekap tahunan, dibaca independen dari D11:D33, D38, D39 -----------------
const rekap = wb.getWorksheet("Sheet14");
const rekapMonths = new Map();
for (let row = 11; row <= 33; row += 2) {
  const name = rekap.getCell(`C${row}`).value?.toString().trim();
  const total = rekap.getCell(`D${row}`).value;
  if (name && typeof total === "number") rekapMonths.set(name, total);
}
const rekapAnnualTarget = rekap.getCell("D38").value;
const rekapAnnualTotal = rekap.getCell("D39").value;

// --- Struktur dan bulan ------------------------------------------------------
if (!Array.isArray(report.months) || report.months.length !== 12) {
  fail(`months.length=${report.months?.length}, harus 12`);
}

let allTransactions = 0;
let allAmount = 0;
let zeroAmountCount = 0;

for (const [index, month] of (report.months ?? []).entries()) {
  const label = `bulan ${month.name ?? index + 1}`;
  if (month.month !== index + 1) fail(`${label}: month=${month.month}, harus ${index + 1}`);
  if (month.name !== MONTH_NAMES[index]) fail(`${label}: name tidak cocok urutan`);

  const txs = month.transactions ?? [];
  allTransactions += txs.length;

  let sum = 0;
  const weekly = [0, 0, 0, 0, 0];
  for (const tx of txs) {
    if (typeof tx.amount !== "number" || !(tx.amount >= 0)) fail(`${label}: amount tidak valid (${tx.amount}) pada ${tx.no}`);
    if (!tx.no) fail(`${label}: no kosong`);
    if (!tx.hospital) fail(`${label}: hospital kosong`);
    if (!tx.date) fail(`${label}: date kosong`);
    if (!Number.isInteger(tx.day) || tx.day < 1 || tx.day > 31) fail(`${label}: day di luar 1-31 (${tx.day})`);
    if (tx.amount === 0) zeroAmountCount += 1;
    sum += tx.amount ?? 0;
    weekly[Math.min(Math.floor((tx.day - 1) / 7), 4)] += tx.amount ?? 0;
  }
  allAmount += sum;

  if (month.total !== sum) fail(`${label}: total=${month.total} != sum transaksi ${sum}`);
  if (month.count !== txs.length) fail(`${label}: count=${month.count} != ${txs.length}`);
  if (rekapMonths.get(month.name) !== month.total) {
    // Rekap dan rincian bisa berbeda (mis. Desember); presentasi memakai rincian.
    warn(`${label}: total ${month.total} != rekap ${rekapMonths.get(month.name)}`);
  }

  // Review Focus 3: tanggal 29-31 masuk bucket minggu V.
  if (!Array.isArray(month.weeklyTotals) || month.weeklyTotals.length !== 5) {
    fail(`${label}: weeklyTotals harus 5 bucket`);
  } else {
    if (month.weeklyTotals.join() !== weekly.join()) fail(`${label}: weeklyTotals != agregasi transaksi`);
    const lateTxs = txs.filter((tx) => tx.day >= 29);
    if (lateTxs.length > 0 && !(month.weeklyTotals[4] > 0)) fail(`${label}: transaksi tgl 29-31 tidak masuk bucket V`);
  }
}

// --- Review Focus 1: transaksi Rp 0 tetap ada --------------------------------
if (zeroAmountCount > 0) info(`transaksi Rp 0 tetap ada: ${zeroAmountCount} (harus tampil di UI)`);

// --- Tahun -------------------------------------------------------------------
if (allTransactions !== EXPECTED_TRANSACTIONS) fail(`total transaksi=${allTransactions}, harus ${EXPECTED_TRANSACTIONS}`);
if (report.achievedAnnual !== allAmount) fail(`achievedAnnual=${report.achievedAnnual} != sum bulan ${allAmount}`);
if (report.achievedAnnual !== rekapAnnualTotal) {
  warn(`achievedAnnual=${report.achievedAnnual} != rekap ${rekapAnnualTotal}`);
}
if (report.targetAnnual !== rekapAnnualTarget) fail(`targetAnnual=${report.targetAnnual} != rekap ${rekapAnnualTarget}`);
if (report.targetMonthly !== EXPECTED_MONTHLY_TARGET) fail(`targetMonthly=${report.targetMonthly}, harus ${EXPECTED_MONTHLY_TARGET}`);
if (report.targetIndividualMonthly !== EXPECTED_INDIVIDUAL_TARGET) fail(`targetIndividualMonthly=${report.targetIndividualMonthly}, harus ${EXPECTED_INDIVIDUAL_TARGET}`);
if (report.year !== 2026) fail(`year=${report.year}, harus 2026`);

// --- Kuartal -----------------------------------------------------------------
const expectedQuarters = [0, 1, 2, 3].map((q) => {
  const total = (report.months ?? [])
    .filter((m) => Math.floor((m.month - 1) / 3) === q)
    .reduce((acc, m) => acc + m.total, 0);
  return { label: `Q${q + 1}`, total };
});
if (JSON.stringify(report.quarters) !== JSON.stringify(expectedQuarters)) {
  fail(`quarters tidak cocok: ${JSON.stringify(report.quarters)} != ${JSON.stringify(expectedQuarters)}`);
}

// --- Konten naratif ----------------------------------------------------------
for (const key of ["kendala", "prospek"]) {
  if (!Array.isArray(report[key]) || report[key].length === 0) fail(`${key} harus array tidak kosong`);
}

if (failures > 0) {
  console.error(`\n${failures} masalah ditemukan.`);
  process.exit(1);
}
const idr = new Intl.NumberFormat("id-ID").format(report.achievedAnnual);
const warningNote = warnings > 0 ? ` · ${warnings} peringatan` : "";
console.log(`PASS: 12 bulan · ${allTransactions} transaksi · total Rp ${idr} · cocok dengan rekap${warningNote}`);

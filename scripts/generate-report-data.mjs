// One-time extractor: data/laporan-tahunan-2026.xlsx -> lib/annualReport.json
// Source workbook: "laporan tahunan (2006).xlsx" (berisi data tahun 2026).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import ExcelJS from "exceljs";

const SOURCE = "data/laporan-tahunan-2026.xlsx";
// Output bisa diarahkan lewat argumen (mis. /tmp di container) lalu disalin keluar.
const OUT = process.argv[2] ?? "lib/annualReport.json";
const MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(SOURCE);

const text = (value) => (value == null ? "" : String(value).trim());

const monthFromHeader = (header) => {
  const lower = header.toLowerCase();
  if (/agust/.test(lower)) return "Agustus"; // sheet menulis "Agustius"
  return MONTH_NAMES.find((name) => lower.includes(name.toLowerCase())) ?? null;
};

// --- 12 sheet bulanan ---------------------------------------------------------
const months = [];
let year = null;

for (const ws of wb.worksheets) {
  if (!ws.rowCount) continue; // Sheet13 kosong
  // Header bulan bisa berada di C2 atau C3 tergantung sheet.
  let header = "";
  for (let row = 1; row <= 5 && !header; row += 1) {
    const value = text(ws.getCell(`C${row}`).value);
    if (monthFromHeader(value)) header = value;
  }
  const name = monthFromHeader(header);
  if (!name) continue;
  if (year == null) {
    const match = header.match(/(\d{4})/);
    if (match) year = Number(match[1]);
  }

  const transactions = [];
  ws.eachRow({ includeEmpty: false }, (row) => {
    const pic = text(row.getCell(2).value);
    const hospital = text(row.getCell(3).value);
    const date = text(row.getCell(4).value);
    const no = text(row.getCell(5).value);
    const amount = row.getCell(6).value;
    // Baris transaksi: nomor transaksi berpola 202601-000023 dan nominal numerik.
    // Baris "Target tahunan/bulanan" dan baris kosong otomatis tertolak.
    if (!/^\d{6}-\d{6}$/.test(no)) return;
    if (typeof amount !== "number" || !Number.isFinite(amount)) return;
    const day = Number.parseInt(date.split("/")[0], 10);
    if (!Number.isInteger(day) || day < 1 || day > 31) return;
    transactions.push({ no, pic, hospital, date, day, amount });
  });

  const total = transactions.reduce((sum, tx) => sum + tx.amount, 0);
  const weeklyTotals = [0, 0, 0, 0, 0];
  for (const tx of transactions) weeklyTotals[Math.min(Math.floor((tx.day - 1) / 7), 4)] += tx.amount;

  months.push({
    month: MONTH_NAMES.indexOf(name) + 1,
    name,
    total,
    count: transactions.length,
    weeklyTotals,
    transactions,
  });
}

months.sort((a, b) => a.month - b.month);

// --- Rekap tahunan (Sheet14) ---------------------------------------------------
const rekap = wb.getWorksheet("Sheet14");
const targetOfficeText = text(rekap.getCell("C8").value); // "Target kantor  2.166.666.667"
const targetMonthly = Number(targetOfficeText.replace(/[^\d]/g, ""));
const targetIndividualText = text(rekap.getCell("C9").value); // "Target Individu   500.000.000"
const targetIndividualMonthly = Number(targetIndividualText.replace(/[^\d]/g, ""));
const targetAnnual = rekap.getCell("D38").value;
// Sumber kebenaran total = rincian transaksi (rekap bisa berbeda; validator memperingatkan).
const achievedAnnual = months.reduce((sum, month) => sum + month.total, 0);

const kendala = [rekap.getCell("C43").value, rekap.getCell("C44").value].map(text).filter(Boolean);
const prospek = [];
for (let row = 52; row <= 56; row += 1) {
  const value = text(rekap.getCell(`C${row}`).value).replace(/^-\s*/, "");
  if (value) prospek.push(value);
}

// --- Kuartal --------------------------------------------------------------------
const quarters = [0, 1, 2, 3].map((q) => ({
  label: `Q${q + 1}`,
  total: months.filter((m) => Math.floor((m.month - 1) / 3) === q).reduce((sum, m) => sum + m.total, 0),
}));

const report = {
  year: year ?? 2026,
  targetMonthly,
  targetIndividualMonthly,
  targetAnnual,
  achievedAnnual,
  months,
  quarters,
  kendala,
  prospek,
};

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `${JSON.stringify(report, null, 2)}\n`);

const count = months.reduce((sum, m) => sum + m.count, 0);
console.log(`12 bulan, ${count} transaksi, total ${months.reduce((sum, m) => sum + m.total, 0)} -> ${OUT}`);

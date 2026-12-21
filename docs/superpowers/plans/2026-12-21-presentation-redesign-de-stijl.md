# Presentation Redesign (De Stijl + Data Tahunan 2026) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ganti seluruh data presentasi dengan data workbook tahunan 2026 dan redesign total UI menjadi De Stijl yang beranimasi.

**Architecture:** Data workbook (xlsx) diekstrak satu kali oleh generator Node menjadi `lib/annualReport.json` (divalidasi terhadap rekap tahunan), lalu dibaca oleh komponen slide React. Satu `PresentationViewer` menampilkan 28 slide (cover, grafik tahunan, 12 bulan x 2, ringkasan, penutup) dengan transisi framer-motion.

**Tech Stack:** Next.js 16.3 (App Router), React 19, Tailwind CSS v4, framer-motion 13, recharts 3, lucide-react, exceljs (dev). Dev berjalan di Podman.

**Spec:** `docs/superpowers/specs/2026-12-21-presentation-redesign-design.md`

## Global Constraints

- Palette De Stijl persis: red `#FF0000`, blue `#0000FF`, yellow `#FFFF00`, black `#0B0B0B`, white `#FFFFFF`, grey `#808080`.
- Radius 0, tanpa shadow, tanpa gradient. Border: 3px frame slide, 2px sel grid, 1px baris tabel.
- Font: Inter (display/body) + JetBrains Mono (angka/label, `tabular-nums`).
- Deck tepat 28 slide: cover, grafik tahunan, 12 bulan x (ringkasan + tabel), ringkasan tahunan, penutup.
- Tabel transaksi: scroll internal di dalam slide, semua baris tersedia, header sticky, footer total.
- Body text/data hanya hitam di atas putih/kuning atau putih di atas hitam/biru; merah hanya blok besar/display/aksen.
- Tidak ada angka hardcoded di komponen: semua dari `lib/annualReport.json`.
- `min-h-[100dvh]`, bukan `h-screen`. Tanpa scroll halaman.
- Setup Podman (`Containerfile.dev`, `compose.yaml`, `scripts/dev.sh`) tidak boleh diubah.
- Semua perintah npm dijalankan di dalam container: `podman exec presentation-page-dev <cmd>` (source tersinkron tiap 2 dtk).
- Deploy statis Vercel; data dibekukan saat build, tanpa server/database.

## Review Focus

1. **Nominal Rp 0** (2 transaksi: RUMAH SAKIT ADVENT 0, RSU BELLEZA 0) harus tetap tampil "Rp 0" dan ikut dihitung - jangan dianggap baris kosong.
2. **Nama RS sangat panjang** (mis. "RUMAH SAKIT KHUSUS IBU DAN ANAK ASIH") tidak boleh overflow di tabel maupun kartu ringkasan.
3. **Tanggal 29-31** harus masuk bucket minggu V, bukan hilang dari agregasi mingguan.
4. **Agustus (79 baris)**: scroll tabel harus bisa mencapai baris terakhir, termasuk lewat keyboard.
5. **Angka miliaran** (Rp 4.851.198.801) di display tidak boleh terpotong/overflow.

---

### Task 1: Data pipeline (xlsx -> JSON + validator)

**Files:**
- Create: `data/laporan-tahunan-2026.xlsx` (salin dari `C:\Users\LENOVO\Downloads\laporan tahunan (2006).xlsx`)
- Create: `scripts/generate-report-data.mjs`
- Create: `scripts/validate-report-data.mjs`
- Create: `lib/annualReport.json` (generated)
- Create: `lib/annualReport.ts`
- Modify: `package.json` (scripts + devDependency `exceljs`)

**Interfaces:**
- Produces: `lib/annualReport.json` dengan shape:
```ts
type AnnualReport = {
  year: 2026;
  targetMonthly: number;   // 2166666667
  targetAnnual: number;    // 26000000000
  achievedAnnual: number;  // 4851198801
  months: {
    month: number;         // 1..12
    name: string;          // "Januari" .. "Desember" (label benar, bukan header sheet)
    total: number;         // sum transaksi bulan
    count: number;
    weeklyTotals: number[]; // 5 bucket: tgl 1-7, 8-14, 15-21, 22-28, 29-31
    transactions: {
      no: string; pic: string; hospital: string;
      date: string;        // "06/01"
      day: number;
      amount: number;
    }[];
  }[];
  quarters: { label: "Q1" | "Q2" | "Q3" | "Q4"; total: number }[];
  kendala: string[];
  prospek: string[];
};
```
- Produces: `lib/annualReport.ts` mengekspor tipe di atas + `export const annualReport: AnnualReport` (import JSON).

- [ ] **Step 1: Salin workbook dan pasang exceljs**

Run:
```powershell
Copy-Item "C:\Users\LENOVO\Downloads\laporan tahunan (2006).xlsx" "C:\Users\LENOVO\Projects\presentation-page\data\laporan-tahunan-2026.xlsx"
podman exec presentation-page-dev npm install -D exceljs
```

- [ ] **Step 2: Tulis validator dulu (red)**

`scripts/validate-report-data.mjs` membaca `data/laporan-tahunan-2026.xlsx` (exceljs) dan `lib/annualReport.json`, lalu gagal (exit 1) bila:
- `months.length !== 12`
- total transaksi seluruh bulan !== 744
- sum transaksi per bulan !== angka rekap bulan itu di sheet rekap (cocokkan per nama bulan)
- `achievedAnnual` !== sum semua bulan !== angka total di rekap
- ada transaksi dengan `amount` bukan number >= 0, `no`/`hospital`/`date` kosong, atau `day` di luar 1-31
- ada transaksi bernominal 0 (Review Focus 1: pastikan tetap ada, cetak peringatan info, bukan gagal)
- bucket mingguan: `weeklyTotals[4]` berisi transaksi bertanggal 29-31 bila ada (Review Focus 3)

Run: `podman exec presentation-page-dev npm run check:data`
Expected: FAIL karena `lib/annualReport.json` belum ada (`npm run check:data` ditambahkan di Step 4; sementara jalankan `node scripts/validate-report-data.mjs`).

- [ ] **Step 3: Implementasi generator**

`scripts/generate-report-data.mjs`: baca 14 sheet via exceljs; untuk tiap sheet bernama bulan di baris pertama (`Bulan(n) <Nama> 2026`), ambil baris transaksi (kolom PIC, RS, tanggal, no, nominal - baris "Target ..." dan baris tanpa nominal dikecualikan); hitung total, count, weeklyTotals; ambil target & total dari sheet rekap; tulis `lib/annualReport.json` dengan urutan bulan Jan-Des.

Run: `podman exec presentation-page-dev node scripts/generate-report-data.mjs`
Expected: "12 bulan, 744 transaksi, total 4851198801".

- [ ] **Step 4: Tambah script npm + tipe TS**

`package.json`: `"generate:data": "node scripts/generate-report-data.mjs"`, `"check:data": "node scripts/validate-report-data.mjs"`.

`lib/annualReport.ts`: tipe `AnnualReport`, `MonthReport`, `Transaction` + `export const annualReport: AnnualReport = data as AnnualReport` (import `./annualReport.json`).

- [ ] **Step 5: Jalankan validator (green)**

Run: `podman exec presentation-page-dev npm run check:data`
Expected: PASS, ringkasan "12 bulan · 744 transaksi · total Rp 4.851.198.801 · cocok dengan rekap".

- [ ] **Step 6: Commit**

```bash
git add data scripts lib/annualReport.json lib/annualReport.ts package.json package-lock.json
git commit -m "feat(data): extract 2026 annual report from workbook with validation"
```

---

### Task 2: Design foundation (tokens, font, primitives)

**Files:**
- Modify: `app/globals.css` (ganti semua token hijau)
- Modify: `app/layout.tsx` (font Inter + JetBrains Mono)
- Create: `components/ui/StijlBlock.tsx`

**Interfaces:**
- Produces: utility classes Tailwind `bg-stijl-red|blue|yellow|black|white|grey`, `text-stijl-*`, `border-stijl-black`.
- Produces di `components/ui/StijlBlock.tsx`:
```tsx
export type StijlTone = "white" | "black" | "red" | "blue" | "yellow";
export function StijlFrame({ children, className }: { children: React.ReactNode; className?: string }): React.JSX.Element; // frame 3px border hitam, h-full
export function StijlBlock({ children, tone, className }: { children: React.ReactNode; tone?: StijlTone; className?: string }): React.JSX.Element; // blok border 2px, tone default "white"
export function StijlLabel({ children, className }: { children: React.ReactNode; className?: string }): React.JSX.Element; // mono uppercase text-[0.65rem] tracking-[0.18em]
```
- Tone mapping: white=`bg-stijl-white text-stijl-black`, black=`bg-stijl-black text-stijl-white`, red=`bg-stijl-red text-stijl-black`, blue=`bg-stijl-blue text-stijl-white`, yellow=`bg-stijl-yellow text-stijl-black`.

- [ ] **Step 1: Tulis `globals.css` baru**

`@import "tailwindcss";` + `@theme` berisi 6 warna `--color-stijl-*` (hex persis), `--font-display/body: var(--font-inter)`, `--font-mono: var(--font-jetbrains)`. Hapus token hijau lama dan kelas `swiss-border-*`. Body: background putih, warna hitam.

- [ ] **Step 2: Ganti font di `layout.tsx`**

Import `Inter`, `JetBrains_Mono` dari `next/font/google`; hapus DM Sans & Playfair. `metadata.title = "Laporan Penjualan Rio Iswadi"`, `description = "Laporan tahunan 2026"`. `viewport.themeColor = "#FFFFFF"`.

- [ ] **Step 3: Tulis `StijlBlock.tsx`** sesuai interface di atas.

- [ ] **Step 4: Verifikasi**

Run: `podman exec presentation-page-dev npx tsc --noEmit`
Expected: PASS (komponen lama yang masih memakai kelas hijau akan gagal typecheck hanya jika kelas itu dihapus dari CSS - hapus kelas lama setelah Task 9 mengganti slide; untuk sementara pertahankan validitas dengan menghapus slide lama di Task 9).

Catatan: karena kelas lama (`bg-background`, dll.) masih dipakai slide lama sampai Task 9, token lama boleh dipertahankan sementara dengan komentar `/* TODO: hapus setelah Task 9 */`. Yang wajib sekarang: token De Stijl baru + font baru.

- [ ] **Step 5: Commit**

```bash
git add app/globals.css app/layout.tsx components/ui/StijlBlock.tsx
git commit -m "feat(design): add De Stijl tokens, fonts and block primitives"
```

---

### Task 3: Deck engine (viewer, chrome, transisi)

**Files:**
- Create: `components/deck/PresentationViewer.tsx`
- Create: `components/deck/DeckChrome.tsx`
- Modify: `app/page.tsx` (render viewer sementara dengan 2 slide contoh: cover placeholder + satu bulan)

**Interfaces:**
- Produces: `type DeckSlide = { key: string; section: string; title?: string; subtitle?: string; content: React.ReactNode }` (export dari `PresentationViewer.tsx`).
- Produces: `export default function PresentationViewer({ slides }: { slides: DeckSlide[] }): React.JSX.Element`.
- Produces: `export function DeckHeader({ slide, index, total }: ...)` dan `export function DeckFooter({ index, total, onPrev, onNext }: ...)` di `DeckChrome.tsx`.

- [ ] **Step 1: Implementasi `PresentationViewer`**

State `current` + `direction`; navigasi keyboard `ArrowLeft`/`ArrowRight`/`Home`/`End`; swipe drag (threshold 10000 seperti versi lama, via `swipePower`); transisi `AnimatePresence` custom direction: enter x ±100%, exit berlawanan, tween 480ms ease `[0.25, 1, 0.5, 1]`; lapisan blok hitam menyapu via `clip-path` inset (keyframe terpisah, durasi 480ms). Tidak ada scroll halaman.

- [ ] **Step 2: Implementasi `DeckChrome`**

Header strip: kiri brand "LAPORAN PENJUALAN.", tengah `title`+`subtitle`, kanan `{index+1}/{total}` + divisi/area (dari `annualReport` bila tersedia; untuk sekarang props `meta` opsional). Footer: tombol Sebelumnya (disabled di slide pertama), counter hitam `NN / TOTAL`, tombol Selanjutnya. Border 3px hitam, radius 0.

- [ ] **Step 3: Wiring sementara di `app/page.tsx`**

Dua slide dummy (cover + bulan Januari dari `annualReport`) memakai `StijlFrame`/`StijlBlock`, untuk membuktikan navigasi & transisi sebelum slide asli dibuat.

- [ ] **Step 4: Verifikasi manual**

`podman compose up -d` (bila belum), buka `http://localhost:3000`, cek: panah kiri/kanan berpindah slide, counter `01 / 02`, transisi mulus, tidak ada scrollbar halaman, tidak ada error di konsol.

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx components/deck
git commit -m "feat(deck): add De Stijl presentation viewer with animated transitions"
```

---

### Task 4: Cover slide

**Files:**
- Create: `components/slides/CoverSlide.tsx`
- Modify: `app/page.tsx` (pakai CoverSlide di slide dummy)

**Interfaces:**
- Consumes: `annualReport` (Task 1), `StijlFrame`/`StijlBlock`/`StijlLabel` (Task 2).
- Produces: `export default function CoverSlide({ report }: { report: AnnualReport }): React.JSX.Element`.

- [ ] **Step 1: Implementasi**

Komposisi Mondrian: grid 12 kolom dengan blok merah/biru/kuning/putih dipisah border hitam 3px. Konten: "LAPORAN PENJUALAN" besar uppercase (baris 2 bisa di-highlight blok biru seperti referensi), "2026", penulis "Rio Iswadi", "Divisi Marketing - Area Lampung 1", dan angka total Rp 4.851.198.801 dengan count-up (`CountingNumber`). Reveal stagger 60-80ms.

- [ ] **Step 2: Verifikasi**

Run: `podman exec presentation-page-dev npx tsc --noEmit`
Buka `http://localhost:3000`: komposisi penuh viewport, tidak overflow, tidak ada teks terpotong di 1366x768.

- [ ] **Step 3: Commit**

```bash
git add components/slides/CoverSlide.tsx app/page.tsx
git commit -m "feat(slide): add De Stijl cover slide"
```

---

### Task 5: Grafik tahunan + slide overview

**Files:**
- Create: `components/ui/AnnualChart.tsx`
- Create: `components/slides/YearOverviewSlide.tsx`

**Interfaces:**
- Produces: `export function AnnualChart({ months, targetMonthly }: { months: MonthReport[]; targetMonthly: number }): React.JSX.Element` (recharts BarChart 12 bulan + `ReferenceLine` target bulanan, warna bar `--color-stijl-black`, highlight `--color-stijl-red` untuk bulan >= target).
- Produces: `export default function YearOverviewSlide({ report }: { report: AnnualReport }): React.JSX.Element` (chart + total tahunan + persen 18,66% + ringkasan 3 angka kunci).

- [ ] **Step 1: Implementasi `AnnualChart`** (recharts 3, `ResponsiveContainer`, tooltip custom De Stijl, animasi bar bawaan).
- [ ] **Step 2: Implementasi `YearOverviewSlide`** (grid asimetris: chart 8 kolom, panel ringkasan biru/hitam 4 kolom).
- [ ] **Step 3: Verifikasi**

`podman exec presentation-page-dev npx tsc --noEmit` lalu buka slide di browser: 12 bar tampil, label bulan terbaca, target line terlihat, angka tidak overflow (Review Focus 5).
- [ ] **Step 4: Commit**

```bash
git add components/ui/AnnualChart.tsx components/slides/YearOverviewSlide.tsx
git commit -m "feat(slide): add annual revenue chart and overview"
```

---

### Task 6: Ringkasan bulan + mini chart mingguan

**Files:**
- Create: `components/ui/MiniWeekChart.tsx`
- Create: `components/slides/MonthSummarySlide.tsx`

**Interfaces:**
- Produces: `export function MiniWeekChart({ weeklyTotals, tone }: { weeklyTotals: number[]; tone?: "red" | "blue" | "yellow" }): React.JSX.Element` (bar CSS murni, tinggi proporsional, label M1-M5).
- Produces: `export default function MonthSummarySlide({ month, targetMonthly }: { month: MonthReport; targetMonthly: number }): React.JSX.Element`.
- Top 3 RS dihitung di slide dari `month.transactions` (group by hospital, sum amount, sort desc, slice 3).

- [ ] **Step 1: Implementasi `MiniWeekChart`.**
- [ ] **Step 2: Implementasi `MonthSummarySlide`**: nama bulan besar, total Rp (count-up), jumlah transaksi, top 3 RS, persentase target bulanan (total/targetMonthly), mini chart. Warna dominan bergilir per bulan (red/blue/yellow - aturan kontras Task 2).
- [ ] **Step 3: Verifikasi**

`npx tsc --noEmit` + buka Januari & Agustus: nama RS panjang wrap (Review Focus 2), total cocok dengan `annualReport.json`, bucket minggu V muncul untuk bulan bertanggal 29-31 (Review Focus 3).
- [ ] **Step 4: Commit**

```bash
git add components/ui/MiniWeekChart.tsx components/slides/MonthSummarySlide.tsx
git commit -m "feat(slide): add monthly summary with weekly mini chart"
```

---

### Task 7: Tabel transaksi bulan

**Files:**
- Create: `components/ui/TransactionTable.tsx`
- Create: `components/slides/MonthTransactionsSlide.tsx`

**Interfaces:**
- Produces: `export function TransactionTable({ transactions, total }: { transactions: Transaction[]; total: number }): React.JSX.Element` - container `tabIndex={0}` `role="region"` `aria-label`, `overflow-auto`, sticky thead hitam, baris zebra border 1px, footer total sticky bottom, hint "N baris - scroll".
- Produces: `export default function MonthTransactionsSlide({ month }: { month: MonthReport }): React.JSX.Element`.

- [ ] **Step 1: Implementasi `TransactionTable`** (kolom: No, Rumah Sakit, Tanggal, No. transaksi, Nominal; nominal `tabular-nums` kanan; Rp 0 tetap tampil "Rp 0").
- [ ] **Step 2: Implementasi `MonthTransactionsSlide`** (header bulan + tabel).
- [ ] **Step 3: Verifikasi**

`npx tsc --noEmit` + buka Agustus (79 baris): scroll dengan wheel dan dengan keyboard (Tab ke tabel lalu PageDown) sampai baris terakhir (Review Focus 4); buka Desember dan cek 2 transaksi Rp 0 tampil (Review Focus 1).
- [ ] **Step 4: Commit**

```bash
git add components/ui/TransactionTable.tsx components/slides/MonthTransactionsSlide.tsx
git commit -m "feat(slide): add scrollable monthly transaction table"
```

---

### Task 8: Ringkasan tahunan + penutup

**Files:**
- Create: `components/slides/YearSummarySlide.tsx`
- Create: `components/slides/ClosingSlide.tsx`

**Interfaces:**
- Produces: `export default function YearSummarySlide({ report }: { report: AnnualReport }): React.JSX.Element` - target vs realisasi, 4 blok kuartal (Q1-Q4), blok Kendala (2 item), blok Prospek (5 item).
- Produces: `export default function ClosingSlide({ report }: { report: AnnualReport }): React.JSX.Element` - "TERIMA KASIH." + penulis/divisi/area, komposisi Mondrian penutup.

- [ ] **Step 1: Implementasi `YearSummarySlide`** (jangan tampilkan sel rekap yang maknanya belum jelas).
- [ ] **Step 2: Implementasi `ClosingSlide`.**
- [ ] **Step 3: Verifikasi**

`npx tsc --noEmit` + buka kedua slide: Q1-Q4 berjumlah 4.851.198.801, teks kendala/prospek sesuai rekap.
- [ ] **Step 4: Commit**

```bash
git add components/slides/YearSummarySlide.tsx components/slides/ClosingSlide.tsx
git commit -m "feat(slide): add annual summary and closing slides"
```

---

### Task 9: Rakit deck 28 slide, bersihkan kode lama, QA final

**Files:**
- Create: `lib/deck.tsx`
- Modify: `app/page.tsx` (render deck penuh)
- Delete: `components/slides/Slide1Intro.tsx`, `Slide2Omset.tsx`, `Slide3OmsetChart.tsx`, `Slide4Details.tsx`, `Slide5Prospek.tsx`, `Slide6Closing.tsx`, `SlideOffers.tsx`, `SlideSummary.tsx`, `SlideTransactionPage.tsx`, `components/ui/SlideComponents.tsx`, `components/PresentationViewer.tsx`
- Delete: `public/next.svg`, `public/vercel.svg`, `public/window.svg`, `public/globe.svg`, `public/file.svg`
- Modify: `app/globals.css` (hapus token lama), `app/layout.tsx` (hapus import tak terpakai)

**Interfaces:**
- Consumes: semua slide Task 4-8, `annualReport` Task 1.
- Produces: `export function buildDeck(report: AnnualReport): DeckSlide[]` - tepat 28 entry berurutan: cover, overview, 12 x (summary, transactions), summary tahunan, closing.

- [ ] **Step 1: Implementasi `lib/deck.tsx`** dengan urutan di atas.
- [ ] **Step 2: Update `app/page.tsx`**: `<PresentationViewer slides={buildDeck(annualReport)} />`, `main` `min-h-[100dvh] bg-stijl-white`, metadata tahun 2026.
- [ ] **Step 3: Hapus file lama** sesuai daftar (cek dulu tidak ada import tersisa: `grep -r "SlideComponents\|Slide1Intro\|Slide4Details" app components lib`).
- [ ] **Step 4: Verifikasi statis**

Run:
```powershell
podman exec presentation-page-dev npm run check:data
podman exec presentation-page-dev npx tsc --noEmit
podman exec presentation-page-dev npm run lint
```
Expected: semua PASS.

- [ ] **Step 5: Build penuh** (dev server harus berhenti agar `.next` tidak bentrok)

Run:
```powershell
podman compose stop web
podman compose run --rm web npm run build
podman compose up -d
```
Expected: build sukses tanpa warning type.

- [ ] **Step 6: QA visual** di `http://localhost:3000` (dev) untuk 28 slide, counter `NN / 28`:
  - 1366x768 dan 1920x1080: tidak ada overflow/teks terpotong.
  - Mobile (~390px): layout stack, tabel scroll horizontal bila perlu.
  - Agustus: scroll tabel sampai baris terakhir.
  - 2 transaksi Rp 0 tampil.
  - Nama RS terpanjang wrap rapi.
  - Cover dan penutup: komposisi Mondrian utuh.
  - Tidak ada error/warning di console browser.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: assemble 28-slide De Stijl annual report deck"
```

---

## Self-Review Notes

- **Spec coverage:** data pipeline (T1), design tokens/primitives (T2), viewer/interaksi (T3), 6 tipe slide (T4-T8), struktur 28 slide + cleanup + QA (T9). Grafik tahunan (T5) dan mini chart (T6) mencakup "ada grafik nya". Ringkasan sebelum penutup = T8.
- **UI testing:** project tidak punya test runner browser; verifikasi UI = `tsc --noEmit` + `lint` + `build` + checklist visual per task (form input divalidasi otomatis di T1). Ini deviasi TDD yang disengaja untuk komponen presentasional murni; logika data yang punya perilaku diuji di validator.
- **Type consistency:** `MonthReport`, `Transaction`, `AnnualReport`, `DeckSlide`, `StijlTone` didefinisikan sekali di task pemiliknya dan dirujuk di Interfaces task berikutnya.

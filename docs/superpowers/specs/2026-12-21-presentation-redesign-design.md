# Design: Redesign De Stijl + Data Tahunan 2026 untuk Presentation Page

- Tanggal: 2026-12-21
- Status: Draft (menunggu builder check dan persetujuan)
- Project: `presentation-page` (Next.js 16.3, React 19, Tailwind v4, deploy Vercel)

## 1. Intent dan alasan

Website ini adalah presentasi laporan penjualan Rio Iswadi yang dibuka di depan orang. Tujuannya: laporan tahunan 2026 terasa seperti presentasi kelas satu - megah ("mahal"), beranimasi, dan jelas dibaca - bukan dashboard biasa.

Dua pekerjaan sekaligus:

1. **Perbarui data**: seluruh angka bersumber dari workbook `laporan tahunan (2006).xlsx` (isi sebenarnya 2026, 14 sheet: 12 bulan + 1 rekap + 1 kosong), menggantikan data yang sekarang tersebar dan sebagian hardcoded.
2. **Redesign total** mengikuti referensi `De Stijl Abstrato` (`DESIGN.md` + `104.png`): palet merah/biru/kuning + hitam/putih, grid garis tebal, sudut tajam, tipografi grotesk tebal, komposisi blok asimetris.

## 2. Goals, non-goals, anti-goals

**Goals**

- Semua 12 bulan (Januari-Desember 2026) tampil, masing-masing 2 halaman: ringkasan+grafik dan tabel transaksi penuh.
- Satu grafik tahunan (12 bulan: realisasi vs target) dan satu halaman ringkasan tahunan sebelum penutup.
- Data bersumber tunggal dari workbook; tidak ada angka hardcoded di komponen.
- Gaya De Stijl konsisten di seluruh deck (cover, header, tabel, navigasi, penutup).
- Animasi halus dan berkelas: transisi slide, reveal berjenjang, angka berhitung, chart tumbuh.
- Tetap responsif dan deploy-able statis di Vercel.

**Non-goals**

- Tidak mengubah alur deploy Vercel yang ada.
- Tidak membuat backend/database; data dibekukan saat build.
- Tidak menambah fitur edit data di UI.
- Tidak mengubah isi transaksi; hanya menampilkan.

**Anti-goals (gagal walau "jalan")**

- Tabel transaksi terpotong/kehilangan angka.
- Total slide tidak cocok dengan rekap tahunan.
- Animasi mengganggu pembacaan (mis. tabel panjang dipaksa animasi lambat).
- Tampilan masih terasa "dashboard hijau lama" dengan tempelan warna primer.

## 3. Constraints

- Next.js 16.3.0 (breaking changes vs versi lama - ikuti docs di `node_modules/next/dist/docs/` bila ada) + Tailwind v4 (`@theme` tokens di `globals.css`).
- Library yang sudah ada: framer-motion 13, recharts 3, lucide-react, clsx, tailwind-merge. Library baru hanya bila benar-benar menambah nilai (user mengizinkan).
- Dev berjalan di Podman lewat `scripts/dev.sh` (jangan rusak setup ini).
- File sumber data berada di luar repo (`C:\Users\LENOVO\Downloads`); salin ke repo agar reproducible.
- Kontras dan keterbacaan tetap tinggi saat diproyeksikan.

## 4. Sumber data dan pipeline

**Fakta data (sudah diverifikasi):**

- 12 sheet bulanan: Januari-Desember 2026. Kolom: PIC, Rumah Sakit, Tanggal (`dd/mm`), No. transaksi, Nominal. Total **744 transaksi** (baris Target tahunan/bulanan di beberapa sheet bukan transaksi dan dikecualikan).
- Jumlah nominal per bulan **persis cocok** dengan rekap tahunan (mis. Jan 375.516.616; Sep 497.138.478; Des 368.021.329). Total Rp 4.851.198.801 = 18,66% dari target tahunan Rp 26.000.000.000. Target bulanan Rp 2.166.666.667.
- Rekap (Sheet14) juga memuat daftar Kendala dan Prospek, plus beberapa sel angka yang belum jelas maknanya (mis. 1.973.921.108 dengan 0.911...) - tidak dipakai sampai dikonfirmasi.

**Pipeline (dipilih: baked TS):**

1. Salin workbook sumber ke `data/laporan-tahunan-2026.xlsx` di repo.
2. `scripts/generate-report-data.mjs` membaca xlsx (devDependency `exceljs`) dan menulis `lib/annualReport.ts` (typed, ter-format). Generator dijalankan manual (`npm run generate:data`), bukan saat build Vercel.
3. `scripts/validate-report-data.mjs` memastikan: 12 bulan ada, sum transaksi per bulan == angka rekap, total tahunan == sum bulanan, dan melaporkan jumlah transaksi.
4. Data rekap (target, kendala, prospek) diekstrak dari sheet yang sama.

**Alternatif yang dipertimbangkan:** (a) parse xlsx saat runtime/build via API route - ditolak: deploy statis, tidak perlu; (b) hardcode manual - ditolak: rawan salah dan sudah terbukti menyebar; (c) baked TS - dipilih: reproducible, typed, bisa divalidasi, zero runtime cost.

## 5. Struktur deck (dipilih: B - 2 halaman per bulan)

Total 28 slide:

| # | Slide |
|---|-------|
| 1 | Cover: judul, periode 2026, penulis, divisi, area - komposisi De Stijl |
| 2 | Gambaran tahunan: bar chart 12 bulan (realisasi vs target bulanan) + total Rp 4,85 M (18,66%) |
| 3-26 | Per bulan Jan-Des (2 halaman tiap bulan): |
| | a. Ringkasan bulan: nama bulan besar, total omzet, jumlah transaksi, top 3 rumah sakit, mini bar chart per minggu (dari tanggal transaksi), persentase target bulanan |
| | b. Tabel transaksi penuh: No, Rumah Sakit, Tanggal, No. transaksi, Nominal; header sticky; footer total; **scroll internal di dalam slide** (tanpa pagination) - semua baris tetap ada, dengan scroll hint ("NN baris") dan container fokusable agar bisa di-scroll keyboard saat presentasi |
| 27 | Ringkasan tahunan: target vs realisasi, per kuartal (Q1-Q4), Kendala, Prospek |
| 28 | Penutup: terima kasih, penulis, divisi, area |

**Alternatif yang dipertimbangkan:** (A) 1 halaman per bulan tabel saja - terlalu datar untuk presentasi; (C) 1 halaman ringkas + tabel hanya beberapa bulan - kehilangan seluruh data; (B) dipilih karena memberi momen visual per bulan sekaligus menyimpan detail lengkap.

Q1-Q4 dihitung dari data: Q1 842.457.910 / Q2 1.266.822.719 / Q3 1.651.927.116 / Q4 1.089.991.056.

## 6. Design system De Stijl

**Tokens (Tailwind v4 `@theme`)**

- Warna: `--stijl-red #FF0000`, `--stijl-blue #0000FF`, `--stijl-yellow #FFFF00`, `--stijl-black #0B0B0B` (off-black sesuai Do/Don't DESIGN.md), `--stijl-white #FFFFFF`, `--stijl-grey #808080`.
- Aturan pemakaian: kanvas putih; garis dan teks hitam; tiap slide maksimal 1 warna dominan + 1 aksen; warna dipakai sebagai blok besar, bukan hiasan kecil.
- Aturan kontras: body text/data hanya hitam di atas putih/kuning, atau putih di atas hitam/biru. Merah hanya untuk blok besar/display/garis aksen - bukan latar teks panjang. Tabel dan angka selalu hitam-putih.
- Radius 0 (sudut tajam), tanpa shadow, tanpa gradient (flat color).
- Border: 3px hitam untuk frame slide, 2px untuk sel grid, 1px untuk baris tabel.

**Tipografi**

- Display/body: Inter (ganti DM Sans/Playfair) - grotesk netral mendekati Helvetica; uppercase + tracking-tight untuk judul besar.
- Angka/label: JetBrains Mono (dipertahankan) dengan `tabular-nums`.
- Skala: hero clamp(2.5rem, 5vw, 4rem); angka omzet besar hingga ~6rem.

**Layout per slide**

- Frame hitam penuh; header strip berisi nomor slide, section label, dan nama bulan/konteks.
- Grid asimetris 12 kolom dengan blok proporsi bervariasi (mis. 7/5, 8/4) - tidak ada 3 kolom sama lebar.
- Cover: komposisi Mondrian murni (grid blok merah/biru/kuning/putih dengan garis hitam).

**Motion (framer-motion yang sudah ada; tidak perlu lib baru)**

- Transisi slide: geser horizontal 480ms ease-out + lapisan blok hitam yang menyapu (clip-path).
- Reveal konten: stagger 60-80ms, fade + translate-Y 16px, durasi 320-420ms - hanya untuk elemen ringkasan; tabel tidak di-stagger per baris (fade sederhana seluruh tabel) agar tidak lambat.
- Angka: count-up (reuse `CountingNumber`).
- Chart: bar tumbuh (recharts animasi bawaan, restyle warna/flat).
- Hover: shift warna blok / underline tebal; tanpa bounce.
- Prefers-reduced-motion: matikan animasi.

## 7. Arsitektur

```
data/laporan-tahunan-2026.xlsx        # sumber, disalin dari Downloads
scripts/generate-report-data.mjs     # xlsx -> lib/annualReport.ts
scripts/validate-report-data.mjs     # cek konsistensi (npm run check:data)
lib/annualReport.ts                  # generated: months, transactions, rekap
components/deck/PresentationViewer.tsx# navigasi (keyboard/swipe/tombol), transisi
components/deck/DeckChrome.tsx        # header + footer navigasi De Stijl
components/slides/CoverSlide.tsx
components/slides/YearOverviewSlide.tsx
components/slides/MonthSummarySlide.tsx
components/slides/MonthTransactionsSlide.tsx
components/slides/YearSummarySlide.tsx
components/slides/ClosingSlide.tsx
components/ui/StijlBlock.tsx          # primitives: blok berbingkai, label, badge
components/ui/AnnualChart.tsx         # recharts 12 bulan
components/ui/MiniWeekChart.tsx       # bar mingguan per bulan (SVG/CSS ringan)
components/ui/TransactionTable.tsx
components/ui/CountingNumber.tsx      # dipertahankan
```

**Dibuang:** `components/slides/*` lama, `SlideComponents.tsx` (SwissHeader), token hijau di `globals.css`, slide yang tidak terpakai (`Slide4Details`, `Slide5Prospek`). Asset publik tak terpakai dibersihkan.

**Dipertahankan:** framer-motion, recharts, lucide-react, clsx, tailwind-merge, setup Podman.

## 8. Interaksi

- Navigasi: tombol bawah (Sebelumnya / counter / Selanjutnya), keyboard (←/→, Home/End), swipe drag di layar sentuh.
- Area tabel: container `tabIndex=0`, wheel/trackpad scroll, PageUp/PageDown saat fokus, scroll hint terlihat; drag-swipe slide dinonaktifkan saat gesture dimulai di area tabel.
- Counter menunjukkan `NN / 28` dan blok warna bergerak mengikuti slide (progress).
- Tidak ada scroll halaman; tiap slide mengisi viewport (`min-h-[100dvh]`, bukan `h-screen`).

## 9. Verifikasi

- `npm run check:data` - konsistensi data (12 bulan, total, per bulan vs rekap).
- `npm run lint` dan `npm run build` - bersih.
- Manual: buka semua 28 slide di dev server; pastikan tabel utuh, angka cocok, animasi halus, layout tidak overflow di 1366×768, 1920×1080, dan mobile.

## 10. Yang diserahkan ke builder

- Detail visual mikro (ukuran blok per slide, kombinasi warna per slide) - mengikuti sistem di atas.
- Nama file/komponen boleh menyesuaikan konvensi yang ada.
- Nomor rekap yang belum jelas maknanya: jangan ditampilkan sampai dikonfirmasi.

## 11. Risiko kunci (dari red-team & pre-mortem)

- **Tabel panjang tak terbaca saat presentasi** (launch-blocking) - mitigasi: scroll hint, container fokusable, uji Agustus (79 baris) di 1366×768.
- **Angka tidak konsisten antar slide** - mitigasi: satu sumber data `lib/annualReport.ts` + validator otomatis.
- **Layout pecah di resolusi proyektor lain** - mitigasi: uji 1366×768 dan 1920×1080.
- **Animasi memperlambat** - mitigasi: tanpa stagger per baris tabel.
- **Regenerasi data tahun depan** - mitigasi: generator manual + README singkat cara menjalankannya.

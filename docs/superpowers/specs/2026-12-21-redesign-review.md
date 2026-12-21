# Review Design Doc: Redesign De Stijl + Data Tahunan 2026

- Tanggal: 2026-12-21
- Metode: strategy-red-team + pre-mortem (self-review)
- Dokumen yang direview: `2026-12-21-presentation-redesign-design.md`

## Red-Team: asumsi yang menanggung beban

### 1. Parser xlsx di Node

- **Claim:** data workbook bisa diekstrak ulang dengan parser Node dan hasilnya sama dengan rekap.
- **Steelman:** konsistensi data sudah terbukti lewat parser independen (openpyxl/Docling + penjumlahan terpisah).
- **Fails if:** parser berbeda (merged cells, tanggal serial, nominal string) atau package usang.
- **Evidence to get this week:** jalankan generator pertama kali lalu `npm run check:data`.
- **Kill criterion:** ada bulan yang sum-nya tidak cocok dengan rekap.
- **Cheapest test:** task pertama plan = generator + validator.
- **Keputusan:** ganti SheetJS (`xlsx` npm 0.18.5, usang) dengan `exceljs` yang dipelihara.

### 2. Tabel penuh via scroll internal saat presentasi live

- **Claim:** presenter bisa mencapai semua baris tanpa pagination.
- **Fails if:** container tidak fokusable / keyboard tidak bisa scroll / scrollbar tak terlihat di proyektor / swipe slide bentrok dengan tabel.
- **Evidence:** prototipe halaman tabel Agustus (79 baris) di 1366×768.
- **Kill criterion:** baris terakhir tidak bisa dicapai dengan keyboard.
- **Cheapest test:** satu slide tabel + uji wheel, PageUp/PageDown, swipe.
- **Keputusan:** container `tabIndex=0`, scroll hint, drag-swipe dinonaktifkan di area tabel.

### 3. Kontras palette De Stijl untuk teks data

- **Claim:** palette penuh tetap terbaca.
- **Fails if:** body text ditempel di atas merah (#FF0000 vs putih ~4:1).
- **Kill criterion:** teks < WCAG AA.
- **Keputusan:** tabel/angka selalu hitam-putih; merah hanya blok besar/display/aksen.

### 4. Animasi stagger pada tabel panjang

- **Claim:** animasi berjenjang terasa "mahal".
- **Fails if:** 79 baris × 60ms = 4,7 dtk sebelum konten terbaca.
- **Keputusan:** stagger hanya untuk elemen ringkasan; tabel fade sederhana.

### 5. Struktur 28 slide

- Sudah diputuskan user (scroll internal). Tidak serang ulang.

### Yang sudah kuat

- Konsistensi data bulanan == rekap (bukti kuat, bukan asumsi).
- Stack existing (framer-motion, recharts) sudah terbukti dipakai project ini.
- Deploy statis Vercel tidak berubah.

### Yang tidak bisa dinilai

- Makna sel angka rekap tertentu (1.973.921.108 dkk).
- Seberapa sering deck dipakai ulang (bulanan/tahunan).

## Pre-Mortem: kalau presentasi ini "gagal" 14 hari setelah dirilis

### Tigers (risiko nyata)

- **T1 (launch-blocking):** tabel panjang tidak terbaca saat presentasi (scroll tersembunyi/terpotong). Mitigasi: scroll hint + fokusable + uji Agustus di 1366×768. Owner: builder. Due: sebelum slide tabel final.
- **T2 (launch-blocking):** angka tidak konsisten antar slide (ringkasan bulan vs grafik tahunan vs rekap). Mitigasi: satu modul data + validator. Due: task pertama.
- **T3:** layout pecah di resolusi proyektor lain. Mitigasi: uji 1366×768 & 1920×1080 + mobile.
- **T4:** animasi memperlambat navigasi. Mitigasi: durasi < 500ms, tanpa stagger tabel, reduced-motion.

### Paper Tigers (khawatir berlebihan)

- "Helvetica tidak tersedia di web" - Inter cukup dekat, konsisten cross-platform.
- "recharts berat" - sudah dipakai sebelumnya; hanya 1 chart tahunan + mini chart ringan.
- "xlsx devDep menambah berat deploy" - generator dijalankan manual; Vercel tidak membutuhkannya saat build.

### Elephants (belum dibahas)

- Pipeline regenerasi data tahun depan harus mudah dipakai user sendiri (README singkat).
- Makna angka rekap yang belum jelas - mungkin penting (piutang?), tapi tidak ditampilkan sampai dikonfirmasi.
- Logo/brand treatment lama (`logo-icon.jpg`) belum ditentukan di era De Stijl.

# Laporan Penjualan Rio Iswadi

Presentasi laporan penjualan tahunan 2026 (De Stijl) - Next.js 16 + React 19 + Tailwind v4.

## Local development (Podman)

```powershell
podman compose up -d    # dev server di container
# buka http://localhost:3000
podman compose down     # hentikan
```

Source di-sync ke container setiap 2 detik oleh `scripts/dev.sh` (bind mount Windows tidak mendukung file watching).

## Data

Data presentasi berasal dari `data/laporan-tahunan-2026.xlsx` (12 sheet bulanan + rekap tahunan), diekstrak jadi `lib/annualReport.json`.

```powershell
npm run generate:data   # xlsx -> lib/annualReport.json
npm run check:data      # validasi terhadap rekap tahunan
```

Jika workbook diperbarui: ganti file di `data/`, jalankan kedua perintah di atas dari container dev (`podman exec presentation-page-dev npm run generate:data`).

## Deploy

Vercel (static build) - `npm run build`.

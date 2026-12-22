# DESIGN.md — Laporan Penjualan 2026

Sistem desain presentasi De Stijl dengan motion editorial. Dokumen ini adalah acuan implementasi
(`components/`, `app/globals.css`), bukan mood board.

- Versi: 1.0 (22 Desember 2026)
- Referensi: `De Stijl Abstrato` (DESIGN.md + 104.png), prinsip kinetic typography web,
  Awwwards Bauhaus-inspired exhibition, Mondrian *Composition II* (1930, domain publik),
  `docs/design/motion-idioms.svg`.

## Prinsip

1. **Grid dulu, dekorasi belakangan.** Semua komposisi lahir dari grid 12 kolom dengan garis hitam tebal.
2. **Warna primer sebagai blok, bukan hiasan.** Merah/biru/kuning hanya untuk bidang besar, garis aksen, atau display.
3. **Motion punya makna.** Setiap animasi menyatakan hierarki: judul masuk dengan mask, angka berhitung, blok tumbuh dari tepi.
4. **Sedikit idiom, konsisten.** Maksimal lima pola gerak dipakai berulang; tidak ada efek acak per slide.
5. **Kontras tinggi, datar.** Tanpa gradient, shadow, blur, atau glow.

## Palette

| Token | Hex | Pemakaian |
|---|---|---|
| `stijl-red` | `#FF0000` | Blok dominan, aksen target, wipe transisi |
| `stijl-blue` | `#0000FF` | Blok sekunder, aksen nama/CTA |
| `stijl-yellow` | `#FFFF00` | Blok sorotan, footer total tabel |
| `stijl-black` | `#0B0B0B` | Garis, teks, panel gelap |
| `stijl-white` | `#FFFFFF` | Kanvas |
| `stijl-grey` | `#808080` | Hanya elemen non-teks (grid chart) |

Aturan kontras: body text hanya hitam di atas putih/kuning atau putih di atas hitam/biru.
Merah hanya untuk blok besar/display/aksen, bukan latar teks panjang.

## Tipografi

- Display/body: **Inter** (`--font-inter`), uppercase untuk label besar, `tracking-tighter` untuk display.
- Angka/label: **JetBrains Mono** (`--font-jetbrains`), `tabular-nums` wajib untuk semua nominal.
- Skala: display `clamp(2rem, 8vw, 6rem)`; angka hero `clamp(1.6rem, 4.5vw, 3.5rem)`; label `0.65rem` uppercase `tracking-[0.18em]`.

## Layout

- Frame slide: border hitam 3px; sel grid 2px; baris tabel 1px.
- Header strip hitam (brand · judul · `NN/28`), footer navigasi dengan progress bar merah.
- Grid asimetris: proporsi seperti 8/4, 7/5, 5/4/3. Tidak pernah tiga kolom sama lebar.
- Sudut tajam (radius 0). Semua slide `min-h-[100dvh]` tanpa scroll halaman.

## Motion System

Token (`lib/motion.ts`):

- Durasi: `fast 200ms`, `base 320ms`, `slow 480ms`.
- Easing: entri `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out); transisi slide `cubic-bezier(0.25, 1, 0.5, 1)`.
- Stagger: 60–80ms antar elemen; maksimal 8 elemen ber-stagger per slide.

Idiom yang dipakai:

0. **Curtain intro** — tirai grid Mondrian menutup layar saat pertama dimuat dan **baru terbuka setelah klik**; band hitam berisi judul + hint, lalu tiap panel keluar ke arah berbeda dengan stagger 70ms (pola *curtain reveal*).
1. **Geometric wipe transition** — saat pindah slide, blok hitam menyapu keluar diikuti tepi merah; arah mengikuti arah navigasi.
2. **Masked line reveal** — judul besar muncul dengan `translateY(110%)` di dalam `overflow-hidden` (per baris, delay 100ms).
3. **Block grow** — panel warna/bar chart tumbuh dari tepi (`scaleY`/`clipPath` inset bawah).
4. **Number ticker** — nominal berhitung dari 0 (`CountingNumber`), monospace tabular agar tidak bergeser.
5. **Hard hover swap** — tombol hover berganti warna blok penuh (merah/kuning), tanpa shadow atau lift.

Larangan motion: spring bounce, parallax berlebihan, animasi per baris tabel, durasi > 600ms untuk konten (transisi slide maksimal 480ms), animasi pada properti layout (`height` untuk teks, `top/left`, `font-size`).

Reduced motion: `MotionConfig reducedMotion="user"`; wipe, bar mingguan, dan count-up dimatikan saat pengguna meminta.

## Data

- Sumber tunggal: `lib/annualReport.json` (digenerate dari `data/laporan-tahunan-2026.xlsx`, divalidasi `npm run check:data`).
- Target kantor Rp 2.166.666.667/bulan · target individu Rp 500.000.000/bulan (dari Sheet14).
- Rincian transaksi adalah sumber kebenaran total; rekap yang berbeda ditampilkan sebagai peringatan validator, bukan dipakai diam-diam.

## Do / Don't

Do: grid tebal, blok primer besar, tipografi tebal, asimetri seimbang, motion singkat dengan easing eksplisit, angka tabular.

Don't: gradient, shadow, blur/glassmorphism, emoji, ilustrasi 3D, bounce, teks abu-abu kecil di atas warna, animasi per baris tabel, copy AI ("Elevate", "Seamless", "Unleash").

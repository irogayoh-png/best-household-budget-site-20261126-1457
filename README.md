# RumahAnggaran — Anggaran Rumah Tangga yang Rapi

[![Make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/irogayoh-png/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/irogayoh-png/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga yang berfungsi penuh, dibuat untuk kompetisi
[Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457)
di make.fun. Satu keluarga (November 2026) mengatur seluruh uangnya di sini:
pemasukan Rp12,9 juta, pengeluaran tercatat, tagihan, tabungan 4 tujuan,
laporan 6 bulan, dan kalkulator 50/30/20 — semua dengan angka nyata dan
semua tombol berfungsi.

## Yang bisa dilakukan

- **Beranda** — ringkasan bulan ini, grafik donat pengeluaran per kategori,
  tagihan yang belum lunas, dan tips hemat.
- **Pemasukan** — daftar sumber pemasukan, tambah sumber baru, hapus baris.
- **Pengeluaran** — 26 transaksi nyata, saring per kategori, cari nama barang,
  catat belanja baru, hapus baris. Total dan grafik ikut berubah.
- **Anggaran** — bilah terpakai vs batas untuk 10 kategori, lengkap dengan
  peringatan bila lewat batas.
- **Tagihan** — 8 kewajiban bulanan; menandai lunas otomatis mencatatnya
  sebagai pengeluaran.
- **Tabungan** — 4 tujuan (dana darurat, pendidikan, liburan, renovasi dapur)
  dengan progres dan setoran tambahan.
- **Laporan** — grafik batang pemasukan vs pengeluaran 6 bulan + insight
  yang dihitung dari data.
- **Kalkulator** — pembagian 50/30/20 dengan penggeser dan kalkulator
  dana darurat 3/6/12 bulan.
- **Panduan** — 6 langkah mengatur uang rumah tangga dengan angka nyata
  keluarga ini.

Data tersimpan di perangkat pengunjung sendiri (localStorage); tombol
"Muat ulang data contoh" di Beranda mengembalikan angka awal.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

Tidak ada build step dan tidak ada request jaringan: seluruh situs adalah
file statis di `app/` (HTML + CSS + modul ES + kanvas yang digambar sendiri).

## Penyerahan (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori keluaran dan
menulis `dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`.

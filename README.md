[![Make the best farming game](https://make.fun/badge/best-farming-game-20261210-0800.svg)](https://make.fun/bounty/best-farming-game-20261210-0800)
[![Rank](https://make.fun/badge/best-farming-game-20261210-0800/bagusmurahdigital/kebun-empat-musim/rank.svg)](https://make.fun/bounty/best-farming-game-20261210-0800)
[![Reward](https://make.fun/badge/best-farming-game-20261210-0800/bagusmurahdigital/kebun-empat-musim/reward.svg)](https://make.fun/bounty/best-farming-game-20261210-0800)
# Kebun Empat Musim

Game farming lengkap yang dimainkan offline di browser desktop: olah 18 petak tanah, tanam 5 benih, siram sampai matang, panen sebanyak mungkin dalam 60 detik — 4 hari, 4 musim.

## Cerita

Di lereng bukit, ada kebun kecil milik seorang petani. Musim di sana berganti cepat: tiap 15 detik, satu hari berlalu dan musim berubah — Semi, Panas, Gugur, Dingin. Setiap musim mengubah cara tanaman tumbuh. Pak Jo si Pedagang Pasar datang tiap pagi membawa tawaran: benih gratis, tukar panen, atau Benih Bintang yang langka. Di antara tanaman, lebah madu terbang dan gulma tumbuh diam-diam.

**Twist: Empat Musim dalam 60 Detik, 4 Hari.** Tiap hari = satu musim. **Semi** (tumbuh normal), **Panas** (tumbuh 1,3x tapi air cepat kering), **Gugur** (angin meniup benih liar ke petak olahan yang kosong), **Dingin** (tumbuh 0,7x, tanaman bisa membeku dan harus dicairkan). Ada juga **Lebah Madu** 🐝 yang mengubah tanaman jadi Tanaman Madu (panen 2x), dan **Pohon Panen** yang tumbuh mengikuti skormu: Tunas → Berbunga → Berbuah Lebat.

**Pola juara (diadopsi dari riset OLD LIGHT & The Salt Clock): peluang terlihat, trade-off, Catatan Kebun.** Bar peluang di bawah HUD menampilkan peluang gulma per petak, Benih Bintang per hari, dan hari berikut beserta hitung mundurnya. Tiap pilihan ada harganya: menanam **Benih Bintang +50 membuat 3 gulma tumbuh** di ladang; memanen **Tanaman Madu memberi poin 2x selama 10 detik tapi gulma tumbuh 2x lebih cepat**; menyiram membuat tanaman tumbuh 2x tapi air cepat kering di musim Panas. Semua perubahan kebun — pergantian hari/musim, paket benih pagi, tawaran Pak Jo, Bintang, Lebah, Madu, gulma, benih liar — tercatat live di panel **📖 Catatan Kebun** di kanan ladang.

## Cara Main

1. Buka `game/index.html` di browser (atau jalankan server statis, lihat bawah).
2. Klik tombol **MULAI BERTANI** di kartu judul.
3. Klik petak untuk menggerakkan petani ke sana dan beraksi:
   - Petak rumput (kosong) → **dicangkul** jadi tanah olahan.
   - Petak olahan → **tanam benih terpilih** (pilih di bar inventory, tombol 1–5, atau klik chip benih).
   - Tanaman tumbuh → **siram** 💧 (tumbuh 2x; di musim Panas air hanya bertahan 4 detik).
   - Tanaman matang (bertanda MATANG!) → **panen** untuk poin.
   - **Gulma** 🌱 di petak → klik untuk mencabut; gulma memperlambat tanaman di petak sebelahnya.
   - Tanaman **beku** 🧊 (musim Dingin) → klik untuk mencairkan, baru bisa tumbuh lagi.
4. Benih: **Wortel 🥕 +10 (6 dtk), Tomat 🍅 +15 (8 dtk), Labu 🎃 +25 (12 dtk), Semangka 🍉 +30 (16 dtk), Bintang ⭐ +50 (10 dtk, langka)**. Benih awal: 🥕×6 🍅×4 🎃×2 🍉×1 ⭐×0; tiap pagi datang paket +2 🥕 +1 🍅.
5. **Pak Jo — Pedagang Pasar** datang tiap pagi dengan satu tawaran (Hari 1: paket gratis; Hari 2: tukar 3 🍅 → 2 🎃; Hari 3: beli 2 🍉 seharga 20 poin; Hari 4: tukar 2 🥕 → 1 ⭐). Terima kalau mampu, tolak kalau belum.
6. Panen beruntun tanpa aksi gagal membangun **combo** — tiap 5 panen beruntun menaikkan pengali skor (x2 di 5, x3 di 10, x4 di 15, x5 di 20).
7. Game berakhir saat 60 detik habis (Hari 4 selesai). Kartu hasil menampilkan skor akhir, tanaman dipanen, combo tertinggi, akurasi, dan peringkat (Petani Andal / Hebat / Legendaris).
8. Klik **BERTANI LAGI** atau tekan **R** untuk bermain lagi. Tekan **P** untuk jeda, **M** atau tombol suara untuk mematikan/menyalakan suara WebAudio. Panah/WASD menggerakkan petani, Spasi beraksi di petak petani, 1–5 memilih benih.

## Yang Terlihat di Screenshot

1. **1-start.jpg** — layar judul "KEBUN EMPAT MUSIM" dengan tombol MULAI BERTANI, daftar 5 benih, dan penjelasan empat musim.
2. **2-play.jpg** — tengah permainan (Hari 2, musim Panas): petak di tahap tumbuh berbeda (benih, tunas, tumbuh, matang), petani bercangkul, lebah madu, gulma, Pohon Panen berbunga, skor 210.
3. **3-dialogue.jpg** — Pak Jo si Pedagang Pasar menawarkan 2 benih Semangka seharga 20 poin (tawaran Hari 3).
4. **4-win.jpg** — kartu hasil dengan skor akhir 210, 14 tanaman dipanen, combo tertinggi x3, akurasi 88%, peringkat Petani Andal.

## Status Tes

Harness `/tmp/farming-test.mjs`: **64/64 PASS, 0 FAIL**. Mencakup cek statis (0 http://, 0 fetch(, ukuran < 100 KiB), aturan murni (hari/musim, combo, peluang), alur permainan (cangkul, tanam, siram, tumbuh, panen, gulma, Bintang, lebah, beku, benih liar, pergantian hari, 4 tawaran pedagang, jeda, gerak petani), endGame + DOM, dan keempat mode `?shot=`. Verifikasi visual Chromium headless 1280×720 dilakukan untuk `?shot=start|play|dialogue|win`. Screenshot JPG deliverable 4/4.

## Cara Menjalankan

```bash
cd game
python3 -m http.server 8000
# buka http://localhost:8000/index.html
```

Atau buka langsung file `game/index.html` di browser. Mode screenshot: tambahkan `?shot=start|play|dialogue|win` di URL.

## Status Bounty

Entri untuk bounty **"Make the best farming game"** ($105,95, 50 tempat, juara 1 $21,64 — naik jadi $156,10 / 66 entri / juara 1 $31,29 pada malam 2026-12-10), buka Kamis 2026-12-10 16:00 WITA, tutup Jumat 2026-12-11 16:00 WITA. Ronde penjurian: ronde 1 tutup 22:00 WITA, ronde 2 jam 04:00, ronde 3 jam 10:00, final 16:00. Biaya masuk $1 USDC sekali per akun (disetujui bos).

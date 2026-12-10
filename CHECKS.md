# CHECKS — Kebun Empat Musim (entri bounty farming)

Bounty: "Make the best farming game" — https://make.fun/bounty/best-farming-game-20261210-0800
Buka: Kamis 2026-12-10 16:00 WITA · Tutup: Jumat 2026-12-11 16:00 WITA
Hadiah saat dibangun: $105,95 (naik jadi $156,10 / 66 entri / juara 1 $31,29 pada malam 2026-12-10)
Ronde penjurian: ronde 1 tutup 22:00 WITA · ronde 2 jam 04:00 · ronde 3 jam 10:00 · final 16:00
Biaya masuk: $1 USDC sekali per akun (disetujui bos)

## 1. Kit bounty (2026-12-10 malam)

- Kit diunduh dari https://make.fun/c/best-farming-game-20261210-0800/kit → `kit.tar.gz` 9.010.814 byte, 24 file terverifikasi di `kit.json`.
- `vendor/makefun-game.ts` disalin dari `starter/vendor/` TANPA diubah; sha256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129` — **cocok persis dengan kit.json**.
- LICENSE MIT disalin dari `starter/LICENSE`.

## 2. Game — ditulis baru di sesi ini (bukan salinan stok)

`game/index.html` 54.663 byte (< 100 KiB), adaptasi Panen Kilat v4 (stok `stock-arcade`, 92/92 tes) menjadi game farming sungguhan. Folder stok TIDAK diubah.

Yang baru dibanding Panen Kilat:
- **Ladang 6×3 = 18 petak** dengan 4 status: rumput → olahan (cangkul) → tanam benih → tumbuh (benih/tunas/tumbuh/matang) → panen. Tiap petak punya laju tumbuh sendiri.
- **Petani 🧑‍🌾 dengan cangkul** — karakter yang bergerak (klik petak / panah / WASD / Spasi), bukan sekadar kursor klik.
- **Inventory benih + panen** (bar DOM di bawah HUD, chip benih bisa diklik, tombol 1–5): 5 benih — Wortel 🥕 +10 (6 dtk), Tomat 🍅 +15 (8 dtk), Labu 🎃 +25 (12 dtk), Semangka 🍉 +30 (16 dtk), Bintang ⭐ +50 (10 dtk, langka). Benih awal 🥕×6 🍅×4 🎃×2 🍉×1 ⭐×0; tiap pagi paket +2 🥕 +1 🍅.
- **Penghitung hari/musim**: 60 detik = 4 hari × 15 detik; tiap hari satu musim (Semi → Panas → Gugur → Dingin) dengan efek tumbuh 1,0 / 1,3 / 1,0 / 0,7. HUD menampilkan "Hari x/4" + musim.
- **Siram 💧**: tanaman disiram tumbuh 2x; di musim Panas air hanya bertahan 4 detik (bukan 8).
- **Gulma 🌱**: tumbuh berkala (tiap 9 dtk, 6 dtk di Gugur, 4,5 dtk saat Madu aktif), memperlambat tanaman di petak sebelah 50%; klik untuk mencabut.
- **Pak Jo — Pedagang Pasar 🧑‍🦳**: datang tiap pagi dengan 1 tawaran (Hari 1: paket gratis +2🥕+1🍅; Hari 2: tukar 3🍅 → 2🎃; Hari 3: beli 2🍉 seharga 20 poin; Hari 4: tukar 2🥕 → 1⭐). Dialog Terima/Tolak menjeda permainan; tawaran yang tidak mampu ditolak dengan pesan.
- **Benih liar Gugur**: tiap 5 detik di musim Gugur, angin menanam benih acak gratis di petak olahan kosong.
- **Beku Dingin**: tanaman yang tumbuh bisa membeku (tumbuh berhenti) — klik untuk mencairkan.
- **Lebah Madu 🐝**: jalur sinus melintasi SEMUA baris petak (diperbaiki saat tes: jalur awal hanya mencapai baris atas); tanaman disentuh jadi Tanaman Madu (panen 2x).
- **Trade-off dipertahankan dari v4**: Bintang +50 → 3 gulma tumbuh saat ditanam; panen Madu → poin 2x 10 detik tapi gulma 2x lebih cepat.
- **Catatan Kebun** (log, max 8 tampil / 30 disimpan): hari/musim, paket pagi, tawaran Pak Jo, Bintang, lebah, Madu, gulma, benih liar, panen selesai.
- **Bar peluang**: gulma %/petak, Bintang %/hari, lebah, hari berikut + hitung mundur, teks trade-off dinamis.
- **Pohon Panen** 3 tahap dari skor (Tunas/Berbunga/Berbuah Lebat), combo x2–x5 tiap 5 panen beruntun, jeda (P), suara WebAudio (M), ulangi (R).

## 3. Harness — /tmp/farming-test.mjs: 64/64 PASS, 0 FAIL (stabil 10x jalan)

Node v24.22.1, DOM/canvas stub + frame nyata dijalankan manual. Yang diuji:
- Statis: 0 http://, 0 https://, 0 fetch(, ukuran 54.663 byte < 100 KiB, 11+ tombol, `node --check` script game lolos.
- Aturan murni: 5 benih + poin, dayFor di batas 15/30/45, musim + laju tumbuh 1,0/1,3/1,0/0,7, comboFor, oddsFor, nextDayInfo, fmtTime, FIELD 6×3.
- Alur: cangkul → tanam (benih berkurang) → siram (watered, laju 2x) → tumbuh lewat frame → panen (+10, petak kembali olahan) → combo x2 setelah 5 panen → tanam tanpa benih gagal + combo reset.
- Gulma: spawn, cabut, tetangga melambat 50%; trade-off Bintang (3 gulma + log); lebah → Madu; panen Madu +30 (15×2) + honeyBoost 10; beku (growthRate 0, klik cairkan); benih liar Gugur.
- Hari: pergantian Hari 2 (musim Panas, paket +2 Wortel, dialog Pak Jo terbuka, frame berhenti saat dialog).
- 4 tawaran pedagang: Hari 1 gratis, Hari 2 butuh 3🍅 lalu tukar, Hari 3 butuh 20 poin lalu beli, Hari 4 tukar 2🥕 → 1⭐; offerText mengganti placeholder.
- Jeda, gerak petani + jepit batas, clickAt di luar ladang false, toggleSound.
- endGame + DOM: skor 210, akurasi 88% (14/16), peringkat "Petani Andal", overlay menang tampil.
- Mode `?shot=`: start/play/dialogue/win semua `__shotReady`; play = skor 210, Hari 2 Panas, petak di 4 tahap + gulma + madu, log 5 entri; dialogue = dialog Pak Jo Hari 3 terbuka; win = over + skor 210.

Perbaikan selama tes (jujur dicatat):
- Jalur lebah awal (y 95–205) tidak pernah mencapai petak baris 1–2 — diubah jadi y 320 ± 160 agar melewati semua baris.
- Dua cek flaky karena gulma acak dari tes Bintang mendarat di petak tes (panen Madu, cairkan es) — bukan bug game (gulma memang harus dicabut dulu); setup tes dibersihkan, lalu 64/64 stabil 10x jalan berturut-turut.

## 4. Penyajian via server statis

`python3 -m http.server 8814` di folder `game/`, lalu `curl`: `index.html?shot=start|play|dialogue|win` dan `index.html` polos — semua **HTTP 200**.

## 5. main.ts end-to-end

`MAKEFUN_OUTPUT_DIR=/tmp/out-farming node main.ts` → **exit 0**, `dossier.json` tertulis (763.281 byte, keys: cover, images, schema, text), `game/` + 4 screenshot tersalin ke output.
Catatan: `node --check main.ts` TIDAK bisa dipakai untuk file ini di Node v24.22.1 (`type DossierCaps` pada import ditolak pemeriksa sintaks) — validasi yang benar adalah menjalankan `node main.ts` (type stripping aktif saat run), yang lolos exit 0 di atas. `node --check serve.ts` lolos.

## 6. Screenshot JPG (4/4) — Chromium headless 1280×720

Playwright Chromium 1148, `--window-size=1280,720`, `--virtual-time-budget=4000`, via server lokal; PNG → JPG kualitas 85 dengan PIL:
- `1-start.jpg` 152.527 byte — kartu judul lengkap, HUD, bar peluang, inventory benih.
- `2-play.jpg` 139.740 byte — Hari 2 musim Panas: petak di tahap benih/tunas/tumbuh/matang, petani bercangkul, lebah, gulma + label GULMA!, 💧 siram, Bintang bercahaya MATANG!, Pohon Panen berbunga, Pak Jo, Catatan Kebun 5 entri. Perbaikan visual: spanduk hari dipindah ke langit atas (y=56) agar tidak menutupi label ladang; di mode play spanduk dimatikan (HUD + log sudah menunjukkan Hari 2).
- `3-dialogue.jpg` 121.597 byte — dialog Pak Jo: "Beli 2 benih 🍉 Semangka seharga 20 poin. Skormu sekarang: 120." + "Kamu mampu — Butuh 20 poin", tombol Terima/Tolak.
- `4-win.jpg` 115.172 byte — kartu "Panen Selesai!", Petani Andal ★, Skor 210 / 14 tanaman / Combo x3 / Akurasi 88%, Pohon Panen Berbunga.
Semua 1280×720, di bawah batas 256 KiB.

## 7. File di ~/workspace/makefun-farming/

game/index.html (54.663 byte) · main.ts · serve.ts · shots.json · README.md · CHECKS.md · SUBMIT-CHECKLIST.md · LICENSE (MIT) · .gitignore · vendor/makefun-game.ts (dari kit, tanpa diubah) · screenshots/ (4 JPG) · best-farming-game-20261210-0800-kit/ · kit.tar.gz

## 8. Yang BELUM / tidak dilakukan (sesuai batas tugas)

Repo GitHub, submit ke make.fun, keypair, sign-in — TIDAK dibuat. Itu langkah Rocky berikutnya (lihat SUBMIT-CHECKLIST.md). Target: masuk ronde 1 (tutup 22:00 WITA malam ini) kalau sempat; kalau tidak, ronde 2 tutup 04:00 WITA.

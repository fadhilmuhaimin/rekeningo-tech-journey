# Evaluasi Tahap 6 · Regional

Dievaluasi 2026-12-24 sampai 2026-12-25 (WITA) oleh subagent evaluasi (skill evaluasi-tahap) yang tidak menulis dan tidak meninjau satu pun halaman Tahap 6. Seed acak: 6. Putaran: 1 (putaran 2 sesudah EVAL6-F1 dan EVAL6-F2 ada di bagian "Putaran 2" di akhir berkas).

Dasar yang dievaluasi: `origin/main` e09ba630 (merge #553, halaman 6.12), 12 halaman 6.1 sampai 6.12, `situs/dist` dibangun dari dasar itu (`bun run --cwd situs build` → 361 halaman, exit 0). Sesudahnya main maju ke 29b66d18 (merge #554, catat batch 45): `git diff --stat e09ba630 29b66d18` = tujuh file di `plan/`, dan `git diff --name-only e09ba630 29b66d18 -- situs labs tools` = 0 file. Jadi hasil di bawah berlaku untuk 29b66d18 juga.

Tahap 6 adalah proyeksi tanpa lab, ERD baru, dan widget baru (keputusan 1700 sampai 1709). W2 di sini adalah telusur label, dan W7 tidak berlaku. Laporan pelaksana dan peninjau diperlakukan sebagai klaim: yang ditulis di bawah dijalankan atau dibuka sendiri, dan yang tidak dijalankan disebut di "Batas evaluasi ini". Skill lain yang dipakai: gaya-bahasa (label, istilah, adegan), analisis-kritis (telusur angka dan klaim universal), visualisasi dan riset-tahap (dibaca sebagian). Skrip bantu ada di `tmp/eval6-*` worktree dan tidak di-commit. Nomor keputusan 1770 dan 1771 dicatat di badan PR.

## Kartu nilai

Hasil: W1 sampai W6 dan W8 YA, W7 tidak berlaku. W1 sampai W4 wajib YA dan terpenuhi. Dua tugas perbaikan disisipkan karena ada informasi yang salah atau interaksi yang rusak di depan pembaca, walau tidak satu pun butir kartu mengukurnya: popover istilah (EVAL6-F1) dan enam kalimat yang bertentangan (EVAL6-F2).

| Butir | Hasil | Bukti (perintah → keluaran, PR, tangkapan) |
| --- | --- | --- |
| W1 | YA | `python3 tools/eval_tahap.py peta 6` → naskah 12 halaman, registry 12 halaman, `ada=True` di 12 baris, exit 0. Run push main atas e09ba630 = 51599252339 success dan atas 29b66d18 = 51603369936 success (11 job success; "pesan commit" dilewati karena hanya untuk PR). 12 PR halaman MERGED, masing-masing 11 check SUCCESS (bagian "Daftar PR halaman"). Dari 40 run push main terakhir (2026-11-03 sampai 2026-12-24) 7 merah, semuanya MACET G2d di halaman Tahap 1 sampai 3, bukan regresi halaman Tahap 6 (bagian (f)) |
| W2 | YA | Tanpa lab, jadi telusur label. `python3 tmp/eval6-hitung.py` → 30 dari 30 angka dari enam halaman (6.10, 6.2, 6.8, 6.5, 6.1, 6.12) cocok dengan rumus dan masukannya, exit 0. Uji diri dengan dua angka diubah → 2 BEDA. Kutipan rekaman Tahap 5 dibuka di file labnya dan cocok. Satu bentuk label tidak seragam (141 pembayaran per detik) dan "Asumsi desain" tidak ada di `/cara-pakai/` (bagian "Telusur angka W2"). Lab tidak diulang dan Docker tidak dijalankan |
| W3 | YA | `python3 tools/audit_bahasa.py --check` → 507 file, 0 error. `python3 tools/test_eval_tahap.py` → 47 dari 47. `python3 tools/cek_id_tampil.py` → bersih. Delapan adegan 6.3 sampai 6.10 dibaca tangan: tidak ada kalimat definisi di dalam adegan. `eval_tahap.py gejala 6` exit 0, tetapi memeriksa 0 halaman (jenisnya `konsep`), jadi keluaran itu bukan bukti (bagian (i)). Sapuan tooltip: 1.793 `<abbr>` di 12 halaman, 0 salah arti (bagian (c)) |
| W4 | YA | `python3 tools/contrast.py` → 987 dari 987, gelap dan terang. `ukur-axe.mjs --awalan /tahap-6/` → axe 4.14.0, uji diri 4 dari 4, 48 run, 0 pelanggaran, 2.836 incomplete color-contrast untuk mata manusia. `layar.mjs` → 11 dari 12 halaman terukur (6.1 tanpa Inti dicetak "info"), 0 gagal, 0 margin tipis; margin terkecil 22 px (6.11, 1366×657), lalu 43 px (6.2 dan 6.9, 1366×657) dan 53 px (6.8, 375×667). Keyboard 6.10 di dua ukuran: 0 tanpa tanda fokus, 0 terlewat, uji diri lolos (rincian di bawah tabel). **Tidak satu pun alat W4 mengukur popover istilah, dan popover itu rusak di HP (bagian (h))** |
| W5 | YA | 11 dari 11 halaman ber-Coba punya tebakan lalu satu kontrol yang bisa diubah, dibaca dari DOM sesudah hidrasi di 375×667 (`tmp/eval6-coba.mjs`, bagian "Lampiran W5"). 6.1 PRD tanpa blok Coba. Ini pertama kalinya sejak Tahap 2. `eval_tahap.py bocor 6` memeriksa 6.3, 6.4, 6.6 → 0 bocor; `tmp/eval6-bocor.mjs` atas tujuh halaman lain → jawabannya tidak tertulis sebelum dibuka |
| W6 | YA | `python3 tools/eval_tahap.py adr 6` → 9 baris (ADR 61 sampai 69), exit 1 hanya karena 6.6 terbaca "opsi 0": tabelnya satu opsi per baris, pola yang sama dengan 5.15. Dibaca tangan: tujuh opsi (A sampai G), pre-mortem 3 penyebab, "Kapan salah" 5 butir. Delapan lainnya "ok" (bagian "Lampiran W6") |
| W7 | tidak berlaku | Naskah tidak meminta ERD Tahap 6. 6.2 memuat `<ErdHalaman id="erd-t6-awal" tahap={[4, 5]} />` sebagai keadaan awal. `python3 tools/erd.py --cek` → lolos untuk Tahap 1 sampai 5, tanpa Tahap 6 |
| W8 | YA | `python3 tools/eval_tahap.py rantai 6` → 12 langkah, 0 hilang, exit 0; sesudah 6.12 Berikutnya menuju `/d-system-design/d4c-laporan-lapangan-offline/` (studi sampingan, bukan halaman lama). `rantai 5` → 32 langkah dan 5.32 menuju `/tahap-6/prd-v6/`. `python3 tools/cek_tautan.py` → 97.827 tautan internal, 0 rusak |

Keyboard 6.10 (`tmp/eval6-keyboard.mjs`, salinan `eval-keyboard.mjs` dengan jeda 150 ms per Tab): 375×667 → 217 Tab, stop pertama "Lewati ke konten", isi di Tab ke-5, Berikutnya di Tab ke-217, 10 blok dibuka dengan Enter. 1366×657 → 489 Tab, isi di Tab ke-281, Berikutnya di Tab ke-489.

**Batas evaluasi ini.** Belum dijalankan: gerbang penuh `cek_situs.sh --layar` secara lokal (CI menjalankannya), lab dan `docker info`, Safari, Firefox, HP sungguhan (sentuhan diemulasi di Chrome sistem), dan pembaca layar. Uji browser memakai Chrome sistem lewat preload karena Chromium Playwright tidak terpasang. Vitest penuh dijalankan atas perubahan `plan/` ini: 7.681 lolos, 1 dilewati.

## Daftar PR halaman

Semua MERGED dengan 11 check SUCCESS di kepala terakhirnya.

| Halaman | PR | Merge | Halaman | PR | Merge |
| --- | --- | --- | --- | --- | --- |
| 6.1 PRD v6 | #541 | c5ab53b4 | 6.7 M56, ADR 65 | #546 | d64bb55d |
| 6.2 Fitur ke teknis | #542 | 38975103 | 6.8 Keamanan 13, ADR 66 | #548 | 32152995 |
| 6.3 M52, ADR 61 | #543 | 42cb2443 | 6.9 M57, ADR 67 | #549 | 0460cdd1 |
| 6.4 M53, ADR 62 | #544 | 26466f82 | 6.10 Tim dan infra, ADR 68 | #550 | 52d3ab7f |
| 6.5 M54, ADR 63 | #545 | 12662f2a | 6.11 ADR 69 | #552 | 6e3f784a |
| 6.6 M55, ADR 64 | #547 | c5413452 | 6.12 Penutup | #553 | e09ba630 |

Pendukung: #537 naskah, #538 T6-siap, #539 istilah, #540 halaman Cerita, #551 catat batch 44, #554 catat batch 45.

## Telusur angka W2

Halaman dipilih dengan `random.seed(6)`: 6.10, 6.2, 6.8, 6.5, 6.1, 6.12. Hasil rumus diberi label masukan terlemahnya. Tiga puluh angka dihitung; tabel ini memuat yang paling menentukan.

| Halaman | Angka di halaman | Masukan dan rumus | Label di halaman | Cocok |
| --- | --- | --- | --- | --- |
| 6.1 | 13.888,9 request per detik puncak | 2.000.000 user aktif × 60 request ÷ 86.400 × 10 | Hitungan atas Asumsi | ya |
| 6.1 | 420 client PgBouncer pada 7 pod, 2,3 kali beban | 6 service × 7 pod × 10; 7 ÷ 3 | Hitungan atas Asumsi desain | ya |
| 6.2 | 694,4 (dengan 2 transaksi: 463,0) transaksi uang per detik | 10.000.000 × 20% × 3 ÷ 86.400 × 10 | Hitungan atas Asumsi | ya |
| 6.2 | 104% dari batas satu akun pada 3.000 km | 34,7 lawan 1 ÷ 0,03 = 33,3 | Hitungan atas Asumsi | ya |
| 6.2 | 1.095 GB `posting` per tahun | 4,38 miliar × 250 byte | Hitungan atas Asumsi | ya |
| 6.2 | 172,5 menit, 3,99 kali anggaran | (1 − 0,999⁴) × 43.200 menit | Hitungan atas Asumsi | ya |
| 6.2 | 47 menit = 108,8% anggaran | 47 ÷ 43,2 | Ilustrasi | ya |
| 6.5 | 106,5% anggaran, laju 1,7 | 46 ÷ 43,2; dibagi 19 ÷ 30 | Hitungan atas Ilustrasi | ya |
| 6.5 | 144 detik untuk 1.000 sampel di langkah 1% | 1.000 ÷ 6,944 | Hitungan atas Asumsi | ya |
| 6.8 | 38 akun satu perangkat | 12 + 14 + 12 | Ilustrasi | ya |
| 6.8 | 33,3 jurnal per detik pada 3.000 km | 1 ÷ 0,03 | Hitungan atas Asumsi | ya |
| 6.10 | 18,2% dan 28,6% waktu jaga | 2 ÷ 11; 2 ÷ 7 saat satu dari delapan cuti | Hitungan atas Asumsi cerita | ya |
| 6.10 | alert sesudah 0,864 menit | 2% × 43,2 | Hitungan atas Asumsi | ya |
| 6.10 | 7,3 dan 1,2 kali laju M54 di dua jendela | 20 × 22 ÷ 60; 20 × 22 ÷ 360 | Hitungan atas Ilustrasi | ya |
| 6.12 | 1,85 kali biaya per transaksi | 2,4 ÷ 1,3 | Hitungan atas Ilustrasi | ya |
| 6.12 | 34% beban primary paling ramai | 141 ÷ 416,7 | Hitungan atas Rekaman lab dan Asumsi | ya |

Kutipan rekaman yang dibuka dan cocok: `labs/t5-gabung/output/panggilan.txt` baris 17 sampai 23 (6 lawan 0 panggilan), `latensi.txt` baris 19 sampai 23 (jeda 10 ms menghasilkan batas bawah 60 ms), `labs/t5-rollout/output/gateway.txt` baris 7 sampai 11 dan `analisis.txt` baris 11 sampai 18, `labs/t5-kms/output/arsip.txt` baris 12 sampai 14 dan `rotasi.txt` baris 128 sampai 131. Penghitung panggilan di `labs/t5-gabung/layanan/layanan.go` hanya naik di fungsi kirim dan terima, dan jeda di `antrean/broker.go` adalah tidur buatan, jadi label "jeda buatan" di halaman tepat.

| Label | Definisi di `/cara-pakai/` | Pemakaian di Tahap 6 | Hasil |
| --- | --- | --- | --- |
| Rekaman lab | output asli program di `labs/` | hanya kutipan rekaman Tahap 1 sampai 5 dengan nama filenya | Sesuai, dengan satu catatan: 6.11 baris 167 menulis 141 pembayaran per detik sebagai "Rekaman lab Tahap 5". Rekamannya (`labs/api-t5/output/beban.txt` baris 9 dan 12) memuat 2.115 pembayaran dalam 15 detik, jadi 141 adalah hasil bagi. 5.29 menulis "Hitungan dari rekaman" untuk angka yang sama |
| Ilustrasi | contoh yang disusun dari konsep | kejadian M52 sampai M57 dan widget | Sesuai |
| Asumsi | angka beban di cerita | beban, RTT, RPO, RTO | Sesuai |
| Tidak dijalankan | kode dicek ke dokumentasi, tidak dijalankan di lab | juga dipakai untuk kejadian dan aturan organisasi (6.1, 6.11) | Lebih luas dari definisinya. 6.1 menjelaskan pemakaiannya sendiri |
| Hitungan atas ..., Penalaran | tidak ada | hampir semua halaman | Pola yang sama dengan Tahap 3 sampai 5, menunggu pemilik |
| Asumsi desain | tidak ada | 10 dari 12 halaman, 65 kali (6.8 15 kali, 6.7 12 kali); tidak di 6.6 dan 6.12 | Hanya 6.7 dan 6.10 mengartikannya. Pembaca yang masuk dari halaman lain tidak punya tempat mencarinya |

## Konsistensi antar halaman

Dibaca: 12 halaman, skenario `t6-*.json`, halaman Cerita Tahap 6, dan halaman ADR 45, 53, 58, 60 yang dirujuk. Yang cocok di semua tempat: 7 pod, 420 client, dan 2,3 kali (6.1, 6.5); 34,7 jurnal per detik (6.2, 6.6, 6.11, 6.12); 43,2 menit; pengubah daftar standby adalah SRE (6.6, 6.10); replica laporan yang dipersempit (6.6, 6.8); empat pecahan dengan ambang tiga (6.8, 6.10); 41% dan 1,40 kali (6.9, 6.12); alasan menolak aktif-aktif (6.1, 6.6, 6.11, 6.12); urutan minggu 2 sampai 21; dua belas butir ADR 60.

Pertentangan yang ditemukan. Nomor baris menunjuk ke file di `situs/src/content/docs/`.

| # | Kalimat A | Kalimat B | Akibat bagi pembaca | Tindak lanjut |
| --- | --- | --- | --- | --- |
| 1 | 6.2 baris 76: "Salinan, ringkasan, dan sinyal hanya untuk dilihat, bukan untuk memutuskan" (satu dari tiga hal yang selalu benar) | 6.9 baris 187 sampai 191: skor memutuskan dari salinan fitur, dan aturan itu dibaca hanya untuk uang dan saldo; 6.10 baris 196: skor ikut menentukan transaksi yang boleh jalan | Prinsip di awal tahap dilanggar ADR 67 tanpa petunjuk. 6.9 menjelaskannya, 6.2 tidak menunjuk ke sana. Baris 228 ("salinan tidak boleh memutuskan uang") sudah lebih sempit dari baris 76 | EVAL6-F2 dan pemilik (TINJAUAN butir 2) |
| 2 | 6.10 Inti baris 18: "waktu jaga tiap orang turun separuh" | 6.10 baris 124 sampai 128: dibanding satu penjaga per tim, waktu jaga tidak turun | Inti hanya benar bila pembandingnya dua penjaga per tim, dan pembanding itu tidak disebut | EVAL6-F2 |
| 3 | 6.3 baris 139 dan 204: rotasi sertifikat "tetap terbuka", "belum ada di Tahap 5", "Belum dijadwalkan" | ADR 53 aturan 6 (`tahap-5/mtls-antar-service.mdx` baris 246): cert-manager memutar otomatis; 6.11 baris 152 dan 180 sampai 196: pekerjaan Platform dengan batas waktu | 6.3 menyangkal keputusan yang sudah ada dan tidak menunjuk ke jawabannya | EVAL6-F2 |
| 4 | 6.11 baris 167: 141 berlabel "Rekaman lab Tahap 5" | 5.29 baris 80 dan 6.12 baris 170: hitungan dari rekaman | Label lebih kuat dari isinya | EVAL6-F2 |
| 5 | 1.38 (`tahap-1/kerangka-estimasi.mdx` baris 37): "Tahap 6 masih proyeksi, jadi belum punya asumsi beban." 2.5 (`tahap-2/skema-data.mdx` baris 119): "Tahap 6 belum punya asumsi" | 6.2 baris 111 sampai 123 dan 6.11 menulis asumsi beban Tahap 6 | Salah sejak Tahap 6 ditulis. Kalimat itu hanya benar tentang kunci `asumsi` di registry, yang tidak dikenal pembaca | EVAL6-F2 |

Polesan yang tidak menjadi tugas: 3,99 kali di 6.2 dan 4,0 kali di 6.5; 8,3 ms di 6.2 dan 8,33 ms di 6.9; nilai K berlabel Ilustrasi di 5.30 dan Asumsi di 6.11; tidak ada halaman yang menyebut wilayah pasangan berada di negara mana, padahal 6.8 baris 287 menyiratkan ia bisa di luar negeri.

## Lampiran W5

Kontrol dibaca dari DOM sesudah hidrasi di 375×667.

| Halaman | Tebakan | Yang bisa diubah |
| --- | --- | --- |
| 6.2 | kalkulator: empat pilihan (10, 3, 6, 0,6 kali) | empat tombol: Tahap 5, Tahap 6, Aktif 10%, Negara pertama |
| 6.3, 6.4, 6.6 | alur: pertanyaan `predict` dengan empat pilihan | kotak centang "Ubah satu hal" |
| 6.5, 6.7, 6.8, 6.10 | lipatan "Tebak dulu" yang tertutup | tiga tombol banding |
| 6.9 | lipatan "Tebak dulu" yang tertutup | lima tombol banding |
| 6.11 | lipatan "Tebak dulu" yang tertutup | lima nilai K |
| 6.12 | kartu "Tunjukkan jawaban" dan lipatan | lima dimensi banding |

Batas: banding memuat hasil tombol pertama saat halaman dibuka, jadi pembaca bisa melihat satu hasil sebelum menebak. Di 6.11 angka 416,7 sudah ada di teks sebelum Coba, jadi 83% bisa dihitung lebih dulu. Lipatan dan kartu tidak mencatat pilihan pembaca, sedangkan alur dan kalkulator mencatatnya.

## Lampiran W6

| Halaman | ADR | Opsi | Pre-mortem | Kapan salah | Tautan sumber |
| --- | --- | --- | --- | --- | --- |
| 6.3 | 61 | 5 | 3 | ada | 7 |
| 6.4 | 62 | 5 | 3 | ada | 5 |
| 6.5 | 63 | 5, ditambah tabel kedua (F, G) | 3 | ada | 8 |
| 6.6 | 64 | 7, dibaca tangan | 3 | ada, 5 butir | 5 |
| 6.7 | 65 | 5 | 3 | ada | 8 |
| 6.8 | 66 | 5, ditambah tabel kedua (F, G) | 3 | ada | 12 |
| 6.9 | 67 | 6 | 3 | ada | 6 |
| 6.10 | 68 | 5 | 3 | ada | 4 |
| 6.11 | 69 | 3 | 3 | ada | 12 |

Isi sumber tidak dibuka ulang ke situs aslinya di evaluasi ini; peninjau tiap halaman menulis tanggal bacanya di badan PR.

## Pertanyaan pembaca

Halaman dari seed 6: 6.10, 6.2, 6.8. Tangkapan 375×667 gelap 6.10 dan 6.8 dibuka; 6.2 dibaca dari DOM.

| Halaman | Di mana | Dari mana | Ke mana |
| --- | --- | --- | --- |
| 6.10 | breadcrumb "Tahap 6", judul bernomor, "Blok 1 dari 5" | Prasyarat 6.9 (M57) dan 5.27 | Berikutnya ke 6.11, di akhir tiap blok |
| 6.2 | breadcrumb "Tahap 6 › Fitur ke teknis", judul bernomor | Prasyarat 6.1 dan 5.3 | Berikutnya ke 6.3 (M52) |
| 6.8 | "Tahap 6 › minggu 17", judul bernomor, "Blok 1 dari 5 · 1 menit" | Prasyarat 6.7 (M56) dan 5.26 | Berikutnya ke 6.9 (M57) |

Ketiganya menjawab dua pertanyaan pertama di layar pertama. "Ke mana selanjutnya" tidak terlihat di layar pertama HP: tombolnya ada di akhir blok, sama dengan tahap lain. Judul H1 memakai tiga baris di 375 px, dan Inti dengan Rantainya tetap utuh di layar pertama.

## Uji baca: 5 hal membingungkan

Pembaca segar (subagent tanpa konteks proyek) membaca ekspor teks 6.2, 6.8, dan 6.10. Kelimanya dicek ke halaman, dan kelimanya benar ada di teks.

1. 6.10: "waktu jaga tiap orang turun separuh" di Inti, lalu "Dibanding bentuk satu penjaga itu, waktu jaga tidak turun" di Paham. Masuk EVAL6-F2.
2. 6.2 menulis salinan bukan untuk memutuskan, sedangkan 6.8 dan 6.10 menulis skor yang membaca salinan ikut menentukan transaksi. Masuk EVAL6-F2 dan TINJAUAN butir 2.
3. 6.8 baris 42 memakai "KEK" di pertanyaan pembuka sebelum mengartikannya, dan kepanjangannya tidak ditulis di halaman. Halaman asalnya 5.26. Polesan.
4. 6.8 baris 287 menulis "pasangannya harus di dalam negeri", padahal tidak ada halaman yang menyebut pasangan berada di negara mana. TINJAUAN butir 8.
5. 6.10 baris 159 menulis alert berbunyi sesudah 0,864 menit dengan tautan ke 5.27, tanpa rumus 2% × 43,2 menit di tempat. Ambang 14,4 baru muncul belakangan. Polesan.

## Pemeriksaan tambahan di luar W1 sampai W8

**(a) Peran.** `t6-prd` (6.1) hanya berperan `mobile` di registry, jadi pembaca Backend, DevOps, dan Security memulai Tahap 6 tanpa PRD-nya. Sudah dicatat di #541, menunggu pemilik.

**(b) Konsistensi antar halaman.** Lima pertentangan, lihat bagian di atas.

**(c) Tooltip salah arti.** `tmp/eval6-sapu.py` dan `tmp/eval6-abbr.py` atas HTML build: 1.793 `<abbr>`, 89 arti unik, 0 untuk "token", "router", "log", "client", "replika", dan "wilayah" dengan arti lain. Uji diri: `situs/data/arti-istilah.json` dikosongkan lalu situs dibangun ulang, dan sapuan seluruh situs berubah (token bawaan 435 menjadi 551, router framework 5 menjadi 25, Token LSN 91 menjadi 0). File dipulihkan dan hasilnya kembali sama. Entri glosarium "Pasangan wilayah" terbalik terhadap "wilayah pasangan" di halaman, jadi tooltipnya tidak pernah menempel (sudah ada di `plan/SETELAH-TAHAP-6.md`).

**(d) Inti dan jawaban tebakan.** `## Inti` ada di 6.2 sampai 6.12. 6.1 berjenis PRD dan memang tanpa Inti.

**(e) Uji baca.** Lihat bagian di atas.

**(f) Apakah alat ukur luapan masih memberi nilai?** Sebagai alat ukur ya, sebagai gerbang CI saat ini tidak. Semua run workflow `cek` sejak alat itu masuk gerbang (2026-10-12 sampai 2026-12-25) diambil dari API GitHub, dan log setiap job yang gagal dibuka (`tmp/eval6-g2d.py`, `tmp/eval6-g2d-hitung.py`).

| Yang dihitung | Jumlah |
| --- | --- |
| Run terdaftar, dan yang selesai (success atau failure) | 1.471 dan 1.233 |
| Job yang merah karena MACET luapan | 64, di 58 run (satu run di antaranya akhirnya dibatalkan) |
| Job yang merah karena luapan nyata (`scrollWidth` lebih besar dari layar atau chip keluar wadah) | 0 |
| Halaman yang MACET | 39 halaman berbeda: Tahap 1 27 kali, Tahap 2 19, Tahap 3 9, istilah 7, Tahap 4 1, Cerita 1. Tahap 6 0 |
| Peluang merah MACET per run selesai | Oktober 15 dari 922 (1,6%); November dan Desember 42 dari 311 (13,5%) |
| Run terjadwal atas satu commit yang sama (26466f82) | 47 run, 10 merah MACET (21%), 1 merah karena unduhan font gagal |

Klaim pengatur terbukti: #550 merah di percobaan pertama pada tiga kepala (b99b12dc, f24a4873, f2a7ed91), #547 merah tiga percobaan beruntun pada 413a9aa3, dan run main 51595595839 (52d3ab7f) merah. Ketujuhnya MACET di halaman istilah atau Tahap 1 sampai 3.

Cacat nyata yang pernah ditangkap: dua halaman pada hari alat itu dibuat, keduanya di mesin lokal (1.4: chip 352 px di wadah 343 px; 1.25: halaman 426 px di layar 375 px; keputusan 356). Transkrip agen di mesin ini memuat 520 ringkasan "0 gagal" dan tidak ada luapan nyata lain, selain mutasi yang sengaja dipasang peninjau. Jadi alatnya terbukti bisa menangkap, tetapi sejak itu 64 kali merah tanpa satu cacat pun.

Sebabnya bisa ditunjuk. Aturan ulang di `situs/tools/lib/jejak.mjs` baris 103 menganggap renderer diam hanya bila CPU **semua** proses browser di bawah 0,2 detik, sedangkan `ukur-luapan.mjs` mengukur sampai 12 halaman bersamaan. Dari 60 log merah yang memuat angka CPU, 0 memenuhi syarat itu (paling kecil 0,21 detik), dan 54 di antaranya punya enam renderer aktif atau lebih. Di delapan run main yang hijau, tiga mencetak ULANG, ketiganya saat tinggal satu renderer, dan ketiganya lolos sesudah diulang. Artinya halaman yang macet hanya diulang bila ia kebetulan yang terakhir di antrean.

Saran: DIRI-6 memperbaikinya, bukan menghapus alatnya. Bentuk paling kecil: saat satu halaman macet, tahan antrean sampai halaman lain selesai, lalu diagnosa dan ulangi sekali di konteks baru. `ULANG_MAKS` 2, penolakan untuk xhr yang tertunda, dan penolakan untuk kode yang berputar tetap. Uji dirinya dua arah: halaman yang macet sekali lolos, dan halaman yang selalu macet tetap merah. Batas hitungan ini: 238 run yang dibatalkan tidak dibuka kecuali punya percobaan ulang, tiga percobaan dan satu log tidak terbaca karena koneksi, dan luapan yang ditangkap di mesin lokal hanya terlihat bila agennya mencetak keluarannya.

**(g) Waktu baca.** Kedua belas halaman di atas 15 menit menurut registry: 17, 22, 23, 24, 21, 26, 21, 23, 25, 25, 26, 20 (6.1 sampai 6.12); sepuluh di atas 20. Kata terlihat dibagi 200 memberi delapan halaman di atas 20 menit. Menunggu pemilik.

**(h) Popover istilah rusak di HP, di semua tahap.** Diuji di 6.12, 6.6, dan `/tahap-3/outbox-worker/` dengan sampai lima istilah berturut-turut (`tmp/eval6-popover.mjs`).

| Cara | Terbuka pada aksi pertama |
| --- | --- |
| Tap di 375×667 | hanya istilah pertama: 1 dari 2, 1 dari 3, 1 dari 5 titik yang tidak tertutup |
| Klik cepat di 1366×657 | 2 dari 4, 1 dari 5, 1 dari 5 |
| Klik sesudah menahan pointer 400 ms | 0 dari 5: hover membuka, lalu klik menutupnya |
| Hover | 4 dari 4, 5 dari 5, 5 dari 5 |
| Fokus keyboard | 5 dari 5; Escape menutup dan fokus tetap; Enter sesudah Escape tidak membuka lagi |

Sebab: di `situs/lama/javascripts/istilah.js` tap memicu `focusin` lebih dulu, dan itu membuka popover. `click` sesudahnya melihat popover sudah terbuka untuk istilah yang sama, lalu menutupnya. Istilah pertama hanya tertolong timer hover 120 ms. Uji sebab: mencatat keadaan popover di `pointerdown` dan membersihkan kedua timer, lewat file yang diganti di browser saja, membuat kelima cara 5 dari 5 di `/tahap-3/outbox-worker/`. Enter sesudah Escape tetap tidak membuka.

Dampak: `/cara-pakai/` menjanjikan istilah bergaris titik-titik "bisa disentuh untuk melihat definisinya", dan tiap halaman Tahap 6 memuat rata-rata 149 istilah. Pembaca HP harus menyentuh dua kali mulai istilah kedua. Batas: Chrome sistem dengan sentuhan yang diemulasi; Safari di iPhone belum diuji. Perbaikannya ada di #555 (EVAL6-F1) dan tidak dinilai di sini.

**(i) Gerbang yang tidak memeriksa Tahap 6.** `tools/cek_situs.sh` baris 123 masih menulis `TAHAP_WAJIB="1 2 3 4 5"`, jadi rantai dan gejala Tahap 6 tidak wajib. `eval_tahap.py gejala 6` lolos dengan 0 halaman. Tidak ada gerbang yang menolak halaman `konsep` tanpa Inti. Bahan DIRI-6.

**(j) Kalimat lama yang kini salah.** 1.38 dan 2.5, lihat pertentangan nomor 5.

**(k) Skill riset-tahap.** Dua dari 12 PR halaman (#552 dan #553) menulis sendiri bahwa pelaksananya tidak membuka skill riset-tahap. PR lain tidak menulis koreksi serupa. Kebenaran laporan skill yang lain tidak bisa dibuktikan dari badan PR.

## Putaran perbaikan

Disisipkan di `plan/ANTREAN.md` sesudah EVAL-6:

- `EVAL6-F1`: popover istilah terbuka pada ketukan pertama (kategori rusak, bagian (h)). Sudah dikerjakan agen lain di #555.
- `EVAL6-F2`: enam tempat yang bertentangan atau salah (pertentangan 1 sampai 5). Hanya kalimat; angka, ADR, dan keputusan tidak berubah.
- `EVAL-6-ulang`: seed 6 yang sama. Menilai ulang popover, enam tempat itu, W3, W4 (axe dan keyboard), dan W8. Uji baca tidak diulang.

Aturan ulang G2d (bagian (f)) dan gerbang (i) dititipkan ke DIRI-6 lewat catatannya, karena tidak menyentuh isi halaman dan butuh beberapa hari run terjadwal untuk dibuktikan. DIRI-6 dikerjakan sesudah `EVAL-6-ulang`: urutannya ditulis di catatannya, karena baris `bergantung` dikunci `situs/src/lib/registri.test.ts` dan evaluasi ini hanya mengubah `plan/`.

## Ke TINJAUAN-PEMILIK

Bagian "Tahap 6" di `plan/TINJAUAN-PEMILIK.md` memuat 14 butir. Ke-17 butir bahan di `plan/PELAJARAN-ARSIP.md` tertampung: arsip 1 di butir 12; 2 di 8; 3 di 6; 4 dan 14 di 9; 5 di 5; 6 di 3 dan 7; 7 dan 9 di 13; 8 dan 17 di 14; 10 di 11; 11 di 3; 12 di 4; 13 di 2; 15 di 1 dan 10; 16 di 10.

## Pelajaran Tahap 6

Bahan untuk DIRI-6. Tiap butir menyebut bukti di atas dan tempat yang bisa berubah.

1. evaluasi-tahap, W4: alat ukur membuktikan fokus terlihat, bukan bahwa interaksinya jalan. Urutan `focus` lalu `click` di `istilah.js` sudah ada sejak 2026-10-08 (7b3d6bfa), jadi cacat popover lolos evaluasi Tahap 2 sampai 5. Usul: W4 menguji beberapa istilah **berturut-turut** dengan tap dan klik, karena istilah pertama selalu lolos.
2. evaluasi-tahap, W3 dan W6: exit 0 dengan 0 halaman bukan bukti (`gejala 6`), dan exit 1 karena parser bukan TIDAK (`adr` pada tabel satu opsi per baris, 4.9, 5.15, dan 6.6). Usul: `gejala` gagal keras bila tidak memeriksa apa pun, dan `adr` membaca kolom Opsi.
3. Gerbang: `TAHAP_WAJIB` memuat 6, dan halaman `konsep` tanpa Inti ditolak.
4. CI: aturan ulang G2d, dengan bentuk dan uji diri di bagian (f). Hitung ulang dengan `tmp/eval6-g2d.py` atau `gh run list --event schedule` sesudah perbaikan.
5. analisis-kritis: prinsip yang ditulis "selalu benar" dicek terhadap setiap ADR sesudahnya di tahap yang sama. ADR 67 mempersempit prinsip 6.2, dan 6.2 ditulis lebih dulu tanpa petunjuk balik.
6. analisis-kritis: kalimat perbandingan ("turun separuh") menyebut pembandingnya di kalimat yang sama. Di Inti kesalahannya paling mahal karena sebagian pembaca berhenti di sana.
7. gaya-bahasa, label: hasil bagi dari rekaman berlabel "Hitungan dari rekaman", bukan "Rekaman lab". "Asumsi desain", "Hitungan", dan "Penalaran" butuh satu tempat rujukan.
8. Menyelesaikan tahap baru membuat kalimat lama salah. Usul: sesudah tahap masuk registry, cari "belum punya", "belum ada", dan "masih proyeksi" bersama nama tahap itu di semua halaman.

## Cara mengulang

Dari root worktree di 29b66d18, sesudah `bun run --cwd situs build` dan preview di port 4324 (`bun run --cwd situs preview --background --port 4324 --host 127.0.0.1`):

```
python3 tools/eval_tahap.py peta 6 ; python3 tools/eval_tahap.py rantai 6 ; python3 tools/eval_tahap.py adr 6
python3 tools/eval_tahap.py coba 6 ; python3 tools/eval_tahap.py bocor 6 ; python3 tools/eval_tahap.py gejala 6
python3 tools/audit_bahasa.py --check ; python3 tools/contrast.py ; python3 tools/cek_tautan.py ; python3 tools/test_eval_tahap.py
cd situs && node --import <preload Chrome sistem> tools/ukur-axe.mjs --url http://127.0.0.1:4324 --semua --awalan /tahap-6/
cd situs && UKUR_HALAMAN=<berkas 12 path> node --import <preload Chrome sistem> tools/layar.mjs --url http://127.0.0.1:4324
cd situs && node --import <preload Chrome sistem> tools/eval-keyboard.mjs --url http://127.0.0.1:4324 --path /tahap-6/tim-infra/ --ukuran 375x667
```

Riwayat G2d: `gh api repos/<repo>/actions/workflows/<id cek>/runs` per rentang tanggal (API memberi paling banyak 1.000 run per pencarian), lalu `/actions/runs/<id>/attempts/<n>/jobs` dan `/actions/jobs/<id>/logs` untuk tiap job gagal; hitung baris `MACET luapan` dan `GAGAL <ukuran> <path>`.

## Putaran 2

Dievaluasi 2026-12-25 (mulai 18.50 WITA) oleh subagent pelaksana EVAL-6-ulang. Ia bukan penulis atau peninjau halaman Tahap 6, bukan pelaksana EVAL-6, dan bukan pelaksana EVAL6-F1 atau EVAL6-F2. Kartu putaran 1 dan badan PR #555 serta #558 diperlakukan sebagai klaim. Seed acak 6, sama dengan putaran 1. Skill: evaluasi-tahap dan gaya-bahasa.

Dasar: `origin/main` 902c90a6 (merge #558), `situs/dist` dibangun ulang dari dasar itu (`bun run --cwd situs build` → 361 halaman, exit 0), preview port 4324, Chrome sistem lewat preload. `git diff --name-only 29b66d18 HEAD -- labs situs/data situs/lama tools situs/src/components situs/src/content` memuat sembilan file: `istilah.js` dan delapan halaman. Lima di antaranya halaman Tahap 6 dengan tujuh baris berubah, semuanya kalimat EVAL6-F2. Skrip bantu `tmp/u6-*` ada di worktree dan tidak di-commit.

### Kartu nilai putaran 2

Tidak ada TIDAK. Tahap 6 dinyatakan selesai (keputusan 1773). Tidak ada putaran ketiga, dan temuan baru di bawah tidak menjadi tugas (keputusan 1774).

| Butir | Hasil | Bukti (perintah → keluaran) |
| --- | --- | --- |
| W1 | YA putaran 1 tetap, dengan satu catatan | `eval_tahap.py peta 6` → 12 halaman, `ada=True` di 12 baris, exit 0. Catatan: run push main terakhir (51773217058, 902c90a6) merah. Satu job gagal: ukur diagram luapan, `MACET luapan 360x740 /tahap-2/skema-data/`, pola G2d. Halaman itu memang diubah #558, jadi dugaan regresi diperiksa: `git diff f923956e 902c90a6` kosong dan CI #558 atas isi yang sama 11 dari 11 SUCCESS, lalu `ukur-luapan.mjs --halaman /tahap-2/skema-data/` tiga kali di lokal → 0 gagal, 0 diulang. Job itu perlu dijalankan ulang oleh pengatur |
| W2 | dilewati, YA putaran 1 tetap | Diff di atas hanya kalimat EVAL6-F2. `python3 tmp/eval6-hitung.py` tetap dijalankan → 30 dari 30 cocok |
| W3 | YA | `audit_bahasa.py --check` → 507 file, 0 error, 570 peringatan. `test_eval_tahap.py` → 47 dari 47. `cek_id_tampil.py` → bersih. Bukti tooltip putaran 1 kosong untuk Tahap 6 dan diganti di sini (bagian "Bukti tooltip W3") |
| W4 | YA | `ukur-axe.mjs --semua --awalan /tahap-6/` → uji diri 4 dari 4, 48 run, 0 pelanggaran, 2.836 incomplete color-contrast (sama dengan putaran 1). `contrast.py` → 987 dari 987. `layar.mjs` atas 12 halaman → 0 gagal, 0 tipis; 6.1 tanpa Inti dicetak "info". Hanya 6.10 yang berubah, karena Inti-nya bertambah satu baris: 375×667 dari 83 ke 53 px, 1366×657 dari 77 ke 43 px, 375×812 dari 228 ke 198 px, 1366×768 dari 188 ke 154 px. Keyboard 6.10: 375×667 → 217 Tab dan 1366×657 → 489 Tab, 0 tanpa tanda fokus, 0 terlewat, uji diri lolos. Popover yang di putaran 1 tidak diukur butir mana pun kini diukur (bagian berikut) |
| W5, W6 | dilewati, YA putaran 1 tetap | Tidak ada blok Coba, data widget, opsi, pre-mortem, atau "Kapan salah" yang berubah |
| W7 | tidak berlaku | Sama dengan putaran 1. `erd.py --cek` lolos untuk Tahap 1 sampai 5 |
| W8 | YA | `eval_tahap.py rantai 6` → 12 langkah, 0 hilang; `rantai 5` → 32 langkah, 0 hilang, dan 5.32 menuju `/tahap-6/prd-v6/`. `cek_tautan.py` → 97.834 tautan internal, 0 rusak (putaran 1: 97.827) |

### Popover istilah (EVAL6-F1)

Skrip putaran 1 (`tmp/eval6-popover.mjs`) dibaca dulu dan punya dua kelemahan. Ia mencetak BUKA tanpa memeriksa popover itu milik istilah yang disentuh, dan mode keyboard memakai `focus()`, bukan Tab. Karena itu `tmp/u6-popover.mjs` ditulis baru. Satu aksi lolos hanya bila judul dan isi popover milik istilah itu, `aria-describedby` terpasang, popover terbuka pada 60 ms dan 700 ms, dan ia tidak sempat menutup sendiri.

Halamannya sama: 6.12, 6.6, dan `/tahap-3/outbox-worker/` (3.9). Tiap halaman diuji dengan lima istilah pertama dan lima istilah berturut-turut lain dari seed, jadi 30 aksi per cara.

| Cara | Kode sekarang (902c90a6) | Kontrol: `istilah.js` 29b66d18 |
| --- | --- | --- |
| Tap, 375×667 | 30 dari 30 | 0 dari 30 |
| Klik cepat, 1366×657 | 30 dari 30 | 0 dari 30 |
| Klik sesudah menahan pointer 450 ms | 30 dari 30 | 0 dari 30 |
| Hover | 30 dari 30 | 30 dari 30 |
| Tab sungguhan, 1366×657 dan 375×667 | 30 dari 30 dan 30 dari 30 | 30 dari 30 dan 30 dari 30 |
| Esc menutup dan fokus tetap, lalu Enter membuka lagi | 60 dari 60 | Enter 0 dari 60 |
| Esc, lalu spasi membuka tanpa menggulir halaman | 60 dari 60 | 0 dari 60 |

- Ketukan kedua menutup 30 dari 30, dan ketukan ketiga membuka lagi 30 dari 30. Klik mouse kedua sengaja tidak menutup (keputusan 1814).
- Tautan di dalam popover: Tab dari istilah masuk ke tautan 60 dari 60, Shift+Tab kembali ke istilah 60 dari 60, Enter membuka halaman yang menjawab 200 60 dari 60, dan Esc dari tautan mengembalikan fokus 60 dari 60.
- Arti per halaman (`tmp/u6-arti.mjs`): 36 dari 36 popover cocok dengan kalimatnya, lewat tap, klik, dan fokus. Kata "token" berarti Token LSN di 5.7 dan Token perangkat di 3.3. Kata "router" berarti Traffic router di 5.23. Pengecualiannya juga benar: "access token" di 3.3, "hitungan token" di 5.31, dan "token" di 5.19 memakai arti bawaan.
- Tes: `istilah-popover.test.mjs` 10 dari 10 lolos. Salinan yang memakai `istilah.js` lama gagal di 4 tes, sesuai klaim #555.
- Sisa: di 375×667 popover menindih istilah berikutnya pada 8 dari 30 titik (5 dari 15 di lima istilah pertama). Ketukan di titik itu mengenai popover, jadi pembaca menutupnya dulu. Mengetuk tempat kosong menutupnya 12 dari 12 kali. Di 1366×657 hal yang sama terjadi pada 4 dari 30 titik.
- Batas: sentuhan diemulasi di Chrome sistem. Safari di iPhone, Firefox, dan pembaca layar tidak diuji.

### Enam tempat dan dua istilah (EVAL6-F2)

Dibaca dari teks HTML build (`tmp/u6-teks.py`) bersama halaman lawannya.

| Tempat | Halaman lawan yang dibaca | Pertentangan hilang? |
| --- | --- | --- |
| 6.2, prinsip kedua | 6.9 bagian "Salinan dipakai skor, bukan saldo", 6.1, 5.1 | Ya, sebagai petunjuk. 6.2 kini menunjuk ke M57 dan menyebut bacaan sempitnya, dan 6.9 menulis hal yang sama. Prinsipnya sendiri tetap ditulis tanpa pengecualian, dan itu keputusan pemilik (TINJAUAN butir 2) |
| 6.10, Inti | 6.10 blok Paham, 6.12, 5.27 | Ya. "Dibanding dua penjaga per tim" cocok dengan tabel 6.10 dan dengan 6.12. Untuk rumpun Platform dan SRE turunnya "kira-kira separuh", dan Paham menulisnya |
| 6.3, paragraf dan tabel rotasi | 5.19 aturan 6, 6.11 aturan 6, 6.12 | Ya. Ketiganya kini menulis hal yang sama: sudah diputuskan, belum dikerjakan, milik Platform |
| 6.11, 141 pembayaran per detik | 5.29, 6.12, `labs/api-t5/output/beban.txt` baris 9 dan 12 | Ya. 2.115 ÷ 15 = 141, berlabel Hitungan atas Rekaman lab Tahap 5. Kalimat berikutnya (34%) tidak berlabel di 6.11, sedangkan 6.12 melabelinya: polesan |
| 1.38, asumsi Tahap 6 | 6.2 "Angka beban Tahap 6" | Ya. Tidak ada halaman lain yang menulis Tahap 6 belum punya asumsi (sapuan 360 halaman) |
| 2.9 (`tahap-2/skema-data`), 20% dan 4,38 miliar posting | 6.2, 5.3 | Ya. 10.000.000 × 20% × 3 × 2 × 365 = 4,38 miliar. Putaran 1 dan PR #558 menulis halaman ini sebagai "2.5"; nomor di registry dan judulnya 2.9, sedangkan 2.5 adalah pencairan warung. Path yang ditulis putaran 1 benar, jadi halaman yang diperbaiki juga benar |
| KEK di 6.8 | 5.26, 6.1 | Ya. Artinya ditulis di pemakaian pertama, dan 5.26 memakai arti yang sama |
| 0,864 menit di 6.10 | 5.27 tabel alert | Ya. 2% × 43,2 = 0,864, sama dengan 5.27 |

Perbaikan itu tidak membuat pertentangan angka atau aturan baru. Dua sisa ditemukan di sekitarnya:

1. **"Belum dijadwalkan" masih salah di halaman Tahap 5 lain.** EVAL6-F2 memperbaiki baris rotasi di 5.19, tetapi kolom "Muncul lagi di" punya kasus sejenis. 5.26 (`arsip-envelope-encryption.mdx` baris 298, 304, dan 306) menulisnya untuk unseal, cadangan KEK, dan enkripsi cadangan database, dan menyebut tempat KEK menunggu pemilik. ADR 66 di 6.8 (baris 233 dan 258, aturan 2) sudah menjawab ketiganya: unseal key dipecah empat dengan ambang tiga, snapshot KMS terenkripsi, dan backup sebagai ciphertext. 5.23 (`progressive-delivery.mdx` baris 290) menulisnya untuk canary 1% dan 25%, padahal ADR 63 di 6.5 (baris 216) memakainya. 5.9 (`rpo-rto-failover.mdx` baris 282) menulisnya untuk fencing, padahal 6.6 aturan 5 membahasnya.
2. **Rotasi sertifikat masih berada di tabel "Yang ditunda".** Baris itu ada di 6.3 dan 5.19 dan kini menunjuk ke 6.11. Di 6.11 judul bagiannya "Rotasi sertifikat tidak ikut ditunda". Isinya sejalan, tetapi nama kolomnya bertentangan dengan judul itu.

### Bukti tooltip W3

Kartu putaran 1 menulis "1.793 `<abbr>` di 12 halaman, 0 salah arti". Buktinya enam kata: token, router, log, client, replika, dan wilayah. Di 12 halaman Tahap 6 keenam kata itu punya **0 tooltip**, jadi angka 0 itu tidak mengukur apa pun. Uji dirinya juga hanya mengubah hitungan di tahap lain.

Pemeriksaan pengganti: 1.796 `<abbr>` (tiga lebih banyak sesudah #558), 89 arti unik. Semua 120 kemunculan dari 21 kata yang bisa berarti dua (mis. commit, snapshot, promosi, trace, proxy, partisi, throughput) dibaca dengan kalimatnya, ditambah 60 kemunculan acak dari seluruhnya (seed 6). Hasilnya 0 salah arti. Dua kata berada di tepi: "Throughput" di 6.10 adalah nama kelompok metrik DORA, dan artinya dijelaskan di halaman. "Trace app per layar" di 6.11 dan 6.12 berarti urutan request di app, bukan perjalanan satu request. W3 tetap YA dengan bukti ini.

### Lima klaim putaran 1 yang diuji

`tmp/u6-klaim.py` memecah kartu putaran 1 menjadi 135 kalimat atau baris yang memuat angka, lalu `random.sample` dengan seed 6. Lima yang pertama adalah kontraknya.

| Klaim | Yang dijalankan | Hasil |
| --- | --- | --- |
| W7: 6.2 memuat `<ErdHalaman id="erd-t6-awal" tahap={[4, 5]} />` sebagai keadaan awal | `grep` di MDX (baris 184), lalu dibuka di Chrome: 30 node, dan 52 node sesudah "Bandingkan dengan Tahap 4". Teksnya menulis "Ia hanya keadaan awal" | Terbukti |
| (h) Hover: 4 dari 4, 5 dari 5, 5 dari 5 | Skrip putaran 1 dijalankan ulang dengan `istilah.js` lama | Terbukti. Lima baris lain tabel itu juga keluar dengan angka yang sama |
| Polesan: 3,99 dan 4,0 kali; 8,3 dan 8,33 ms; label K; letak pasangan tidak disebut | Teks build 6.2, 6.5, 6.9, 5.30, 6.11, dan semua kalimat "pasangan" di 12 halaman | Terbukti, keempatnya masih ada |
| W3: `cek_id_tampil.py` bersih | Dijalankan ulang, `test_cek_id_tampil.py` 61 dari 61, dan salinan 6.12 yang disisipi dua ID ditolak dengan exit 1 | Terbukti |
| W1: `peta 6` 12 dari 12 | Dijalankan ulang, dan judul registry dibandingkan dengan naskah lewat skrip sendiri | Terbukti, 12 judul sama |

Tiga klaim cadangan (13.888,9 request per detik, cakupan uji popover, dan letak ambang 14,4) juga benar. Hitungan run terjadwal di bagian (f) cocok: `gh run list --event schedule` → 47 run atas 26466f82, 11 merah. Jadi angka putaran 1 yang diuji bisa diulang. Dua hal di luar sampel perlu dikoreksi: bukti tooltip di atas (hasilnya benar, pengukurannya kosong), dan nomor halaman "2.5" yang seharusnya 2.9.

### Ke TINJAUAN-PEMILIK (putaran 2)

Tidak ada butir W yang TIDAK. Butir 13 dan 14 di bagian Tahap 6 diperbarui: popover sudah terbukti, KEK dan 0,864 menit sudah diperbaiki, dan "Belum dijadwalkan" di 5.9, 5.23, dan 5.26 ditambahkan.

Bahan tambahan untuk DIRI-6: sapuan tooltip memilih katanya dari tooltip yang benar-benar ada di tahap itu, dan hitungan 0 dari 0 ditulis "tidak terukur". Sesudah satu tahap selesai, kolom "Muncul lagi di" tahap sebelumnya dibaca ulang, karena alat belum memeriksanya.

### Cara mengulang putaran 2

```
python3 tools/eval_tahap.py rantai 6 ; python3 tools/eval_tahap.py rantai 5 ; python3 tools/cek_tautan.py
python3 tools/audit_bahasa.py --check ; python3 tools/test_eval_tahap.py ; python3 tools/contrast.py
cd situs && node --test tests/istilah-popover.test.mjs
cd situs && node --import <preload Chrome sistem> tools/ukur-axe.mjs --url http://127.0.0.1:4324 --semua --awalan /tahap-6/
cd situs && node --import <preload Chrome sistem> tools/ukur-luapan.mjs --url http://127.0.0.1:4324 --halaman /tahap-2/skema-data/
grep -n 'Belum dijadwalkan' situs/src/content/docs/tahap-5/{arsip-envelope-encryption,progressive-delivery,rpo-rto-failover}.mdx
```

Popover diulang di Playwright dengan syarat di atas; kontrolnya mengganti `**/javascripts/istilah.js` dengan `git show 29b66d18:situs/lama/javascripts/istilah.js`.

Atas perubahan ini: Vitest penuh 7.684 lolos dan 1 dilewati, `cek_tabel_plan.py` 0 gagal. Tidak dijalankan di putaran 2: gerbang penuh `cek_situs.sh --layar` secara lokal (CI menjalankannya), lab, Docker, uji baca, dan pembukaan ulang sumber luar.

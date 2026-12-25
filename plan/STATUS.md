# Status

Diperbarui: 2026-12-25 (mode penyelesaian penuh; Tahap 1 sampai 6 selesai, dan `plan/LAPORAN-AKHIR.md` menunggu jawaban pemilik; semula 2026-10-23 Tahap 2–6 dimulai; Tahap 1 selesai, tinjauan pemilik dilewati sampai akhir). Catatan singkat tentang keadaan panduan dan pekerjaan yang masih terbuka. Keputusan dan alasannya ada di [KEPUTUSAN.md](KEPUTUSAN.md).

## Keadaan sekarang

- 60 halaman ada (pembuka, Tahap 1–5, satu studi desain sampingan, enam halaman alat). `tools/cek_batch.sh` lolos: build strict, ID internal, audit bahasa (0 error), 103 tes widget, layar pertama 60 halaman × 4 ukuran.
- 26 lab. Semua lab di database bersama memakai schema sendiri, dan lab gagal keras bila skema, hasil, atau port-nya salah (keputusan 79–81, 95). Log beberapa proses diurutkan menurut waktu tulis (keputusan 96).
- Glosarium punya 98 istilah di bagian "Semua istilah". Rujukan halaman MVCC dan monolith sudah cocok dengan isi halamannya (keputusan 94).
- Istilah teknis ditulis dalam bahasa Inggris, idiom terjemahan literal sudah diganti, dan fragmen kalimat di prosa diberi predikat (keputusan 86, 87, 93). Tabel angka di kelima halaman tahap berlabel asumsi per baris (keputusan 88).
- Halaman Tahap 1 yang memakai materi Tahap 2 punya penjelasan singkat di tempat (keputusan 92).
- Link yang menolak bot sudah diverifikasi lewat API metadata (keputusan 98).

## Arahan baru (keputusan 109)

Urutan kerja dibalik: konten dulu, Tahap 1 sampai tuntas sesuai `plan/CERITA-TAHAP-1.md`.

### Tugas 0 · Siapkan repo (selesai 2026-10-08, kecuali secret Cloudflare)

| Langkah | Keadaan |
|---|---|
| Pemeriksaan di `situs/` | `tools/cek_situs.sh --layar`: registry, istilah, audit bahasa, build strict, ID internal, kontras, tipe strict, Vitest, tes widget lama, layar pertama 4 ukuran (termasuk beranda satu layar), tangkapan dan tema awal (111, 119, 121) |
| MkDocs dan `docs/` | Dihapus; registry di `situs/data/cerita.json`, widget lama di `situs/lama/` (112–114) |
| Cloudflare Pages + preview per PR | Job `deploy` siap; menunggu secret `CLOUDFLARE_API_TOKEN` dan `CLOUDFLARE_ACCOUNT_ID` dari pemilik (115) |
| Dependency | React 19.3, TypeScript 6.0.3, Zod 4.6, Vitest 5 dengan ADR; PGlite menunggu widget SQL pertama (116) |
| Registry v2 | 42 halaman Tahap 1 bernomor 1.1–1.42 sesuai naskah; 18 halaman memakai isi lama (`lama`), 24 menyusul (117) |
| Template | `Blok.astro` + `data/templat.json` untuk enam jenis; kerangka di `situs/templat/` (118) |
| Navigasi | Breadcrumb otomatis, pemilih peran, mode fokus (120); tema gelap default benar-benar berlaku (119) |
| Beranda | Satu layar: Mulai, tiga pintu, peta enam tahap (121) |

### Tugas 1 · Tahap 1 (42 halaman)

| Halaman | Keadaan |
|---|---|
| 1.1 PRD v1 | Ditulis (keputusan 122); T1 lama dihapus |
| 1.2 Dari fitur ke pekerjaan teknis | Ditulis (keputusan 125) |
| 1.3 Apa yang dikerjakan backend | Ditulis ulang dari A1 (keputusan 126, 127) |
| 1.4 ADR 1: Backend sendiri, bukan BaaS | Ditulis ulang dari A4 (keputusan 129) |
| 1.5 Perjalanan satu request | Ditulis ulang dari A2 (keputusan 130) |
| 1.6 Struktur folder pertama | Halaman baru (keputusan 131) |
| 1.7 Fitur: login karyawan | Halaman baru, lab `api-t1` versi naskah (keputusan 132–134) |
| 1.8 Fitur: top-up oleh admin | Halaman baru (keputusan 135, 136) |
| 1.9 Fitur: bayar ke warung | Halaman baru (keputusan 137, 138) |
| 1.10 Fitur: saldo, riwayat, laporan warung | Halaman baru (keputusan 139, 141) |
| 1.11 Pertukaran saldo | Halaman baru, lab `pertukaran.txt`, widget React pertama `jumlah-total` (keputusan 143, 144) |
| 1.12 Data modeling dan relasi | Ditulis ulang dari B2.1 ke tabel v1, lab `relasi.txt` (keputusan 145, 146) |
| 1.13 SQL atau NoSQL | Ditulis ulang dari B2.2, pertanyaan Sinta, banding fitur v1 (keputusan 147) |
| 1.14 M1: Nominal minus lolos | Halaman masalah pertama, mode rentan `-rentan m1` (keputusan 148, 149) |
| 1.15 Validation dua lapis + ADR 2 | Ditulis ulang dari B6, menyerap B1.2 (dihapus) (keputusan 150) |
| 1.16 HTTP: method, status, header | Ditulis ulang dari B1.1, lab `http.txt` + `GET /transfers/{id}` (keputusan 151, 152) |
| 1.17 M2: amount atau nominal | Halaman masalah, lab `m2.txt` (keputusan 153, 154) |
| 1.18 Kontrak OpenAPI + ADR 3 | Ditulis ulang dari B1.4, kontrak `b1-openapi` v1, 400 dengan nama field (keputusan 155, 156) |
| 1.19 M3: Tanda kutip di pencarian | Halaman masalah, lab `m3.txt` + mode rentan m3, widget React cari-bug (keputusan 157, 158, 159) |
| 1.20 Keamanan 1: SQL injection + ADR 4 | Halaman baru, lab `injection.txt` + modul `latihan/` + gosec v2.29.0, widget cari-bug data kedua dengan baris aman (keputusan 160, 161, 162) |
| 1.21 Lapisan dasar: handler tidak tahu SQL | Ditulis ulang dari B7.1, lab `lapisan.txt` + `cek_arah.py`, pilah dari baris lab (keputusan 165, 166) |
| 1.22 M4: Rp70.000 yang hilang | Halaman masalah, mode rentan `m4` + rekaman `m4.txt`, runsql `t1-m4.json` (keputusan 167, 168) |
| 1.23 Transaction | Ditulis ulang dari B3.1, Inti dari `m4.txt`, stackstep b3-stack dengan tab Dart (Serverpod) (keputusan 169) |
| 1.24 ADR 5–6: Transaction di service; tabel koreksi | Lab `DalamTx` + tabel koreksi (keputusan 170), halaman ADR + runsql `t1-adr6.json` (keputusan 171) |
| 1.25 Migration: skema sebagai kode | Lab `b4-migration` ditulis ulang ke skema v1 (keputusan 172), halaman + alur `t1-migration.json` (keputusan 173) |
| 1.26 M5: Angka di URL | Lab mode rentan m5 + `m5.txt` (keputusan 233), halaman masalah + alur `t1-m5.json` + ilustrasi m5 (keputusan 234) |
| 1.27 Authentication | Ditulis ulang dari B5.1 ke sesi acak dari `login.txt`, Rantai + alur `t1-authn.json` (keputusan 236) |
| 1.28 Authorization | Ditulis ulang dari B5.3; lab `authz.txt` (pemilik 404, peran 403, login 401 lebih dulu) dan `b5-rls` ke akun v1, Rantai + alur + pilah `t1-authz` (keputusan 237) |
| 1.29 Keamanan 2: IDOR, enumerasi, token di app + ADR 7–8 | Halaman baru; lab `b5-rls` bagian 5–7 (bayar `UPDATE 0`, `SET` tertinggal di pool, `set_config` lokal) (keputusan 239); Rantai + alur + banding `t1-idor`, ADR 7 dan ADR 8 (keputusan 240) |
| 1.30-lab M6: rekaman prober deploy | Bagian `m6` di `labs/api-t1`, `m6.txt`: prober tiap detik selama deploy v1 ke v2, kolom `transaksi.jumlah` jadi `nominal`; jeda 3 putaran, app 1.0 error, binary v1 tertimpa, v1 di skema baru 500; kolom dikembalikan, v1 melayani app 1.0 tapi tidak app 1.1 (keputusan 241) |
| 1.30 M6: Deploy hari Senin | Halaman masalah dari `m6.txt`: Rantai `t1-m6-deploy`, alur `t1-m6.json` dua HP (varian kembali ke v1: 500, lalu app 1.1 rusak), ilustrasi m6 (keputusan 242) |
| 1.31 Deployment dan rollback + ADR 9 | Ditulis ulang dari C3 ke `tahap-1/deployment-rollback.mdx`, lab `deploy.txt` (image per commit, rollback = tag lama) + Dockerfile, Compose, contoh CI, alur `t1-deploy.json` (keputusan 247) |
| 1.32 Testing: apa dites di level mana | Ditulis ulang dari C1; tes Go nyata di lab `api-t1` dan rekaman `testing.txt`, pilah, stackstep dengan tab Dart (Serverpod) (keputusan 250, 251) |
| 1.33 App versi lama + ADR 10 | Ditulis ulang dari E1 tanpa B4.2; lab `versi.txt` (expand: app 1.0 dan 1.1 sama-sama 200; migration 000008; contract), alur `t1-versi` (keputusan 252, 253) |
| 1.34 M7: `.env` di repo | Lab `m7.txt` (keputusan 259): `.env` di commit minggu 1 tetap terbaca sesudah `git rm --cached`; gitleaks v8.30.1 menemukannya di riwayat (aturan bawaan 1 temuan, aturan URL 2); password lama ditolak sesudah `ALTER ROLE`; pre-commit hook menolak `.env.example` berisi password; halaman `tahap-1/m7-env-di-repo.mdx` dari rekaman yang sama, Rantai `t1-m7-riwayat`, Coba = gitleaks commit terakhir lawan seluruh riwayat (keputusan 260) |
| 1.35 Keamanan 3: secret + ADR 11 | Halaman baru, rekaman m7 bagian I (rotasi `ALTER ROLE` + `pg_terminate_backend`) dan J (`.gitleaksignore`), langkah gitleaks `fetch-depth: 0` di `ci.yml` contoh, 1.31 diselaraskan (keputusan 300, PR #179) |
| 1.36 Tim dan infra Tahap 1 | Halaman tim-infra + lab `cadangan.txt` (pg_dump/pg_restore, VPS mati diperankan `DROP SCHEMA`, latihan lab), alur `t1-cadangan.json`, diagram arsitektur registry (keputusan 302, PR #186) |
| 1.37 M8: Uji coba lolos, PRD v2 datang | Halaman masalah, widget React kalkulator (asumsi dari `tahap[].asumsi`, skenario per tahap, tebak puncak satu jam 3,3), tabel Angka di tahap ini, Rantai `t1-m8-beban` (keputusan 303, PR #191) |
| 1.38 Kerangka berpikir dan estimasi | Ditulis ulang dari D1 ke `tahap-1/kerangka-estimasi.mdx`; Rantai lima langkah, kalkulator 1.37 untuk Tahap 1–5 (tebakan Tahap 5 ±1.400), tabel lintas tahap diperiksa sinkron; D1 lama dan `d1-pilah` dihapus (keputusan 304, PR #194) |
| 1.39 Spesifikasi untuk AI dan review kode AI | Ditulis ulang dari F1 ke `tahap-1/spesifikasi-ai.mdx`, menyerap F2 (dihapus); lab `f2-review` ke tabel v1: gosec 9 baris, 7 tes penerimaan (hanya demo lolos); Rantai + pilah + banding `t1-ai-*` (keputusan 305, PR #197) |
| 1.40 ADR 12: Sengaja belum dilakukan | Halaman ADR baru (`tahap-1/sengaja-belum.mdx`): tanpa cache, queue, service kedua, Kubernetes dengan alasan dari angka Tahap 1 dan pemicu kapan salah; lab `sengaja-belum.txt` (dua Bayar bersamaan: 201 + 500 oleh constraint; Bayar diulang tercatat dua kali), Rantai + alur (keputusan 306, PR #201) |
| 1.41 Yang dibawa keluar dari Tahap 1 | Halaman rekap: 10 kalimat naskah bagian 5 terikat ke kejadian dan rekaman lab, kartu `t1-rekap-kartu.json` (tebak lalu buka), ADR 1–12, Cek diri gabungan 5 soal; frasa "rencana PROPOSAL" di 1.36/1.40 diganti (keputusan 308, PR #207) |
| 1.42 Jembatan: pratinjau PRD v2 | Halaman PRD empat blok: kepala dan tabel v1 ke v2 dari naskah, syarat Pak Hadi, widget React tebak `t1-jembatan-tebak` (ADR 6 dan ADR 5 dibuka lagi, alasan dari naskah bagian 6 dan `sengaja-belum.txt` B–C), pertanyaan terbuka dari rekaman B–E (keputusan 309, PR #209) |
| K1 Crosscheck 1.26–1.30 | `plan/CROSSCHECK-KECIL.md` bagian K1: alur Berikutnya 1.25 → 1.31 dan tautan bersih; 1.27 bcrypt dan 1.29 "103 akun" diperbaiki; tugas K1a (favicon, `title`/`class` menyusul), K1b (batas percobaan login), K1c (ADR 7 butir 4) (keputusan 244) |
| K1c ADR 7 butir 4 dan RLS di ledger | Butir 4 jadi policy per perintah: `SELECT` pemilik, entri dua sisi lewat fungsi `bayar`; lab `b5-rls` bagian 9–10 (keputusan 246) |

Diperbarui 2026-10-12. 42 dari 42 halaman selesai (mode paralel, keputusan 264); jalur konten selesai. Crosscheck K3 (1.36–1.40, keputusan 307) selesai tanpa tugas baru. Crosscheck K2 (1.34–1.35, keputusan 301) selesai; lahir K2a–K2d (jalur teknis). I5c-c (350), I5c-d (351, fallback Satoshi bermetrik: CLS halaman alur di CI 0 di atas 0,1), I5d (352, tween angka), I5e (353, race garis waktu dua client), K2a (354, kontras langkah runsql dilewati; timeout job situs CI 15 → 20 menit), K2b (355, contrast.py memasangkan aturan color/latar/opacity lewat leluhur; ★ jalur inti ke `--k-warn-ink`), K2d (356, chip Rantai membungkus; `ukur-luapan.mjs` memeriksa luapan horizontal seluruh halaman di 360 dan 375), G2 (357, job CI situs dipecah jadi build + tiga job matriks alat ukur: ±15 → ±6,5 menit), I5c-e (358, satu urutan DOM alur di semua ukuran; Berikutnya tetap di layar 1366×657), I5c-f (359, `ukur-cls.mjs` mode font telat; pagar host alur yang sudah hidup sebelum diukur), P3 (310, `/cara-pakai/` ditulis ulang untuk lima blok, tiga pintu, dan navigasi yang ada di kode; ekspor/impor progres belum ada, tugas P7), G2a (360, batas waktu per halaman di alat ukur `situs/tools/lib/batas.mjs`: halaman macet mencetak `MACET <alat> <ukuran> <halaman>` dan exit 1; langkah pasang CI dibungkus `timeout`), I5c-h (361, CLS mode font telat di gerbang CI: `text-rendering: geometricPrecision` mematikan hinting Chromium Linux yang membulatkan lebar glyph; 5 kasus di atas 0,1 → 0), K2c (362, empat baris KEPUTUSAN kembali 5 kolom; `tools/cek_tabel_plan.py` memeriksa semua tabel `plan/*.md` di gerbang, backslash genap sebelum pipe ditolak sebagai ambigu karena GitHub dan micromark berbeda), R1 (311, Inti 1.3, 1.5, 1.6 = kalimat → Rantai ringkas dari rekaman → dua paragraf; Paham mendapat Rantai), R2 (312, sama untuk 1.11, 1.12, 1.13; klaim MongoDB merujuk dokumentasi data-consistency), R3 (313, sama untuk 1.15, 1.16, 1.18; isi ADR 2 dan ADR 3 tidak berubah), G2b (364, `ukur-cls` diberi batas per halaman, jejak CDP saat macet; macet renderer hanya di halaman Tahap 1, diulang sekali di konteks baru sementara sampai G2d), P7 (365, ekspor/impor progres pembaca di `/cara-pakai/`: lima jenis kunci, Zod, Gabungkan atau Ganti, file dari pembaca diperlakukan tak tepercaya), R4 (314, 1.20, 1.21, 1.23; Rantai Inti dua baris di 360/375, Snippet m4 pindah ke Paham), I5c-g (363, tebakan dan varian di kolom detail sesudah penjelasan; jarak paket ke judul detail 56 px, penjelasan utuh 318/318 langkah di 1366×657; fokus keyboard sesudah menebak terlihat 31/31 di 375×667; `ukur-detail-alur.mjs` di gerbang), R5 (315, 1.25; 1.24 sudah memenuhi), P10 (366, CSS `bb-map` tak terpakai dihapus; panah Rantai ringkas tidak lagi menggantung ke gutter di HP; `ukur-rantai.mjs` di gerbang), P8 (316, saran peran di beranda dihitung dari registry; Kartu ulang menyebut batas waktu riset), P9 (317, contoh request dan widget 1.5 dari rekaman `bayar.txt` B), G2d (367, macet renderer di CI ada di pipeline commit/aktivasi/raster Chromium, isi halaman ikut memicu: 28/31 di enam halaman Tahap 1 yang banyak kodenya, juga saat muat tanpa gulir; ulang sekali dipertahankan; risiko pembaca belum diketahui; draf laporan bug Chromium di PR #231), P6 (318, tautan `peta.md` dan skip link `#_top` beranda/404 diperbaiki; `tools/cek_tautan.py` memeriksa 10.922 tautan internal), P5 (320, "halaman selesai" satu definisi untuk halaman lama dan berblok di `situs/src/lib/selesai.ts`; saringan Kartu ulang dan Peta cerita memakainya, menunggu `BB.domSiap`; Peta cerita enam tahap) selesai. Semua worktree `../rjt-*` dihapus 2026-10-13; berikutnya X1 dan X2 di folder utama. Crosscheck K1 (1.26–1.30, keputusan 244) selesai; berikutnya K1a–K1c lalu 1.31. Crosscheck K0 (1.21–1.25, keputusan 218): isi cocok naskah, empat temuan tampilan jadi K0a–K0c. K0a selesai (keputusan 220): Inti 1.21, 1.23, 1.25 memakai Rantai ringkas dari rekaman lab. K0b selesai (keputusan 221): blok Kebutuhan 1.24 punya Rantai dua pertanyaan PRD → ADR 5 dan 6; K0c selesai (keputusan 222): teks ilustrasi M4 di dalam bingkai, diukur `situs/tools/ukur-ilustrasi.mjs`; luapan chip M2 jadi K0e. K0d selesai (keputusan 223): judul dua baris tidak lagi menempel ke baris meta di HP (celah −5,0 → 4,0 px, `situs/tools/ukur-judul.mjs` di gerbang). K0e selesai (keputusan 224): chip ilustrasi M2 di dalam kotaknya; `ukur-ilustrasi.mjs` masuk gerbang. I1 selesai (keputusan 225): situs memakai bun 1.4.2, `dist/` identik dengan build npm; `.devcontainer/postCreate.sh` ikut memakai bun 1.4.2 (keputusan 227). Sesudah loop: #139 (skrip menunggu batas pemakaian pulih, keputusan 226) dan #140 (Dev Container memakai bun, keputusan 227). Laporan pagi tertunda ditulis ulang di `plan/LAPORAN-PAGI.md`; temuannya (margin Peta cerita di desktop) jadi K0f. K0f selesai (keputusan 228): margin Peta cerita 1366×657 kembali 32 px, halaman lain tidak berubah. I2 selesai (keputusan 229, 230): `motion` 14.1.0 dan `@xyflow/react` 12.12.0 terpasang dengan ADR, belum dipakai halaman mana pun. I3 selesai (keputusan 231): fondasi gerak `situs/src/gerak/` (token, MotionProvider, reduced motion mematikan semua gerak), diperiksa `ukur-gerak.mjs` di gerbang; hanya halaman uji `/uji/gerak/` yang memuat motion. I4 selesai (keputusan 232): fondasi diagram arsitektur di atas React Flow (`situs/src/diagram/`), data dari registry dengan skema Zod dan zona, tegak di HP dan mendatar di desktop, kotak dibuka dengan klik atau keyboard, versi statis tanpa JS; diperiksa `ukur-diagram.mjs` di gerbang; hanya halaman uji `/uji/diagram/` yang memuat React Flow. Berikutnya sesuai `python3 tools/antrean.py berikut`. 1.26-lab selesai (keputusan 233): mode rentan m5 dan rekaman `m5.txt` (IDOR dan enumerasi 401–503; versi benar 404 seragam). I5c-a selesai (keputusan 262): kartu saldo mockup HP dan paket alur di mode terang lolos 4,5:1 lewat token `--k-*-padat`; axe color-contrast di 28 halaman alur 78 → 0; `tools/contrast.py` membaca pasangan teks/latar dari tema.css. P2 selesai (keputusan 258): `labs/api-t1-lama` dihapus, tinggal 26 lab. K1a selesai (keputusan 245): favicon tidak lagi 404, `title` tautan menyusul satu kalimat, atribut `class` sidebar tidak lagi ganda. K1b selesai (keputusan 244): batas percobaan login di 1.7, 1.27, dan 1.29 sama-sama Tahap 2, sesuai PROPOSAL baris 686. 1.27-lab selesai (keputusan 243): 401 tanpa token mengirim `WWW-Authenticate: Bearer` tanpa kode error, token yang ditolak tetap `invalid_token` (RFC 6750 §3.1). I5a selesai (keputusan 238): blok lipat dibuka dan ditutup dengan gerak tinggi + opacity dari token (`src/gerak/lipat.ts`, `animate` mini Motion, tanpa React), menggantikan transisi CSS; reduced motion tanpa gerak; diperiksa `ukur-gerak.mjs`; layar pertama tidak bergeser; 28 halaman ber-Blok +2,7 KB gzip. I5b selesai (keputusan 248): peta tahap di beranda memakai DiagramArsitektur; memilih tahap mengganti diagram dengan gerak masuk singkat, jawaban teka-teki muncul dengan gerak yang sama; reduced motion tanpa gerak; React Flow diunduh sesudah peta masuk layar. I5c selesai (keputusan 261): widget alur tanpa React mendapat gerak paket data saat Berikutnya; 28 halaman alur diuji, +767 B gzip per halaman alur; tanpa JavaScript langkahnya tampil sebagai daftar. I5c-b selesai (keputusan 263): widget alur dan diagram arsitektur dirender statis saat build; `ukur-cls.mjs` di gerbang gagal bila host alur statis dan hidup berbeda > 1 px pada tinggi, x, lebar, atau letak elemen sesudahnya (375, 1366, 1440 px). Lokal CLS maks 0,054; di CI 28 halaman `lewat` 0,1 (maks 0,342 di 375, 0,135 di 1366) dengan sumber bagian lain halaman, bukan alur: tugas I5c-d.

Lingkup Tahap 1 dibekukan 2026-10-13 (keputusan 369): hanya perbaikan rusak, aksesibilitas, kontras, dan gerbang yang gagal; polesan di `plan/SETELAH-TAHAP-1.md`.

X1 crosscheck penuh selesai 2026-10-13 (keputusan 370, `plan/LAPORAN-TAHAP-1.md`): gerbang LOLOS, 42/42 halaman menjawab tiga pertanyaan di 4 varian, 39 lolos isi, 3 perlu dibenahi (1.16, 1.19, 1.28); tujuh perbaikan non-polesan jadi XF1–XF6; 25 polesan ke `plan/SETELAH-TAHAP-1.md`. XF1–XF6 selesai 2026-10-13: XF1 (371, m3.txt kini menghitung akun dari database: 3 + 101 = 104, 22 rekaman lain identik), XF2 (372, halaman Cerita ditulis ulang dari naskah Tahap 1, `tokoh.svg` diganti Rantai bertoken), XF3 (1.28 tanpa peran security, jalur Security 6 halaman sesuai naskah), XF4 (beranda "Selesai: 42 halaman" dari registry; live region dipisah dari list), XF5 (1.16 reason phrase "sebaiknya (SHOULD)" sesuai RFC 9112 §4), XF6 (374, checkbox task list disabled `aria-hidden`: 128 → 0 tanpa nama di Tahap 1, 250 → 0 seluruh situs).

Tahap 1: crosscheck selesai (2026-10-13). X2 menutup Tahap 1: `plan/LAPORAN-TAHAP-1.md` memuat apa yang selesai, daftar Setelah Tahap 1 (5 tugas, 47 polesan di `plan/SETELAH-TAHAP-1.md`), 10 hal untuk dilihat pemilik, hasil crosscheck X1, dan cek akhir 8 tangkapan (PR #249). Tahap 1 selesai, menunggu tinjauan pemilik. Tahap 2 tidak dimulai; menunggu `plan/CERITA-TAHAP-2.md`.

## Persiapan Tahap 2 (mode malam 2026-10-13/14)

Naskah `plan/CERITA-TAHAP-2.md` disimpan kata per kata; RINGKAS dan ANTREAN Tahap 2 (55 tugas, gerbang pemilik `T2-mulai` sebelum halaman) di PR #252. ERD1 (#253, keputusan 375): `tools/erd.py`, `situs/data/erd/tahap-1.json`, diagram statis di 1.12. Lab `b3-ledger` (#254, keputusan 400–407): jurnal, posting, tiga invarian, migrasi v1, tutup buku. Lab `api-t2` (#256, keputusan 408–418): api-t1 naik ke ledger lewat expand/migrate/contract, transfer antar karyawan, top-up CSV, riwayat kursor, tutup buku. Lab `b3-race` versi ledger (#257, 430–434). Registry 33 halaman Tahap 2 dengan "segera" (#258, 450). Lab versi ledger: `b3-isolasi` (#259, 440–447), `t2-pencairan` baru (#260, 500–508), `e3-idempotency` (#263, 510–518); rekaman lama untuk halaman versi lama tidak berubah. Lab `b2-query` (#266, 520–526), `b4-skema` (#264, 530–537), `c4-ratelimit` (#268, 540–550); widget ERD bertumbuh di `/uji/erd/` (#262, 460–467); ERD Tahap 2 dari api-t2 (#265, 470–473). Tugas baru dari tinjauan: `lab-api-t2a` (keamanan), `A11y-diagram` (aksesibilitas). Laporan `plan/LAPORAN-PAGI.md`. Halaman 2.x belum ditulis; menunggu tinjauan pemilik atas Tahap 1.

## Mode penyelesaian penuh (sejak 2026-10-23)

Prompt pemilik: Tahap 2 sampai 6 diselesaikan tanpa bertanya, pemilik meninjau di akhir lewat `plan/LAPORAN-AKHIR.md` (keputusan 551–558). Setiap tahap: RISET → NASKAH (3–6) → LAB → ERD → WIDGET → HALAMAN → EVALUASI + perbaikan diri skill. Persiapan: `T2-mulai` selesai tanpa tinjauan (552), skill `riset-tahap` dan `evaluasi-tahap`, `plan/RISET-SKILL.md`, ANTREAN Tahap 2–6 (554).

| Tahap | Riset | Naskah | Lab | ERD | Widget | Halaman | Evaluasi |
|---|---|---|---|---|---|---|---|
| 2 | selesai (#272) | naskah pemilik | 12/12 (lab-api-t2a #294, lab-c4a #304, 2.20-lab #317) | ERD2, ERD-1.12 selesai | semua tugas teknis dan widget Tahap 2 selesai | 33/33 (2.1–2.33); perbaikan EVAL2-F1 (#361) dan DIRI-2 (#359) selesai | EVAL-2 (#356) dan putaran 2 (#363): W1–W4, W6–W8 YA, W5 TIDAK; tahap dinyatakan selesai |
| 3 | selesai (#325) | selesai (#331; konsistensi #360, 63 tambalan) | 8/8 lab di main (api-t3, t3-pool, t3-outbox, t3-instance, t3-cache, t3-offline, t3-mitm, t3-dasbor #355) | ERD3 selesai (#344) | W3-pool, W3-outbox, W3-cache selesai (#352, #354, #358) | 32/32 (3.1–3.32 merge 2026-10-28) | EVAL-3 (#418) dan putaran 2 (#422): W1–W4, W6–W8 YA, W5 TIDAK; DIRI-3 (#423); Tahap 3 selesai 2026-10-29 |
| 4 | selesai (#329) | selesai (#379, 54 tambalan konsistensi; KONSISTENSI-4 #427, 95 tambalan; registry dan ANTREAN #384) | 11/11 (api-t4 #392, webhook #396, integrasi #398, modul #401, storage #405, infra #409, qr #410, ssrf #412 (dipersempit), kartu #415, audit #416, pipeline #420) | ERD4 (#419) selesai | W4-webhook (#425) dan W4-breaker (#426) selesai | 31/31 (4.1–4.31 merge #429–#465) | EVAL-4 (#468): W1–W4 YA, W2 ulang lab sempat tertunda (Docker menunggu izin administrator) lalu selesai 2026-11-04 (#523: lima lab sampel identik dengan rekaman di main), W5 TIDAK; DIRI-4 (#470); Tahap 4 selesai 2026-10-31 |
| 5 | selesai (#330) | selesai (#472, 32 halaman, M40–M51, ADR 46–60; KONSISTENSI-5 menambal ±45 temuan di PR yang sama) | 10/10 di main (api-t5 #479, t5-partisi #480, t5-replika #481, t5-fanout #484, t5-service #489, t5-cicilan #491, t5-waf #494, t5-kms #497, t5-rollout #498, t5-gabung #501); koreksi t5-rollout (#525: bawaan `maxSurge` 25% dari replika, bukan 1) | ERD5 selesai (#482) | W5-zona (#486), W5-lag (#492), dan W5-fanout (#508) selesai; widget `koneksi-pooler` ikut 5.17 (#517) | 32/32, dihitung dari registry `ada: true` (5.1 #477, 5.2 #493, 5.3 #490, 5.4 #483, 5.5 #495, 5.6 #496, 5.7 #500, 5.8 #499, 5.9 #503, 5.10 #485, 5.11 #504, 5.12 #487, 5.13 #505, 5.14 #513, 5.15 #516, 5.16 #515, 5.17 #517, 5.18 #509, 5.19 #518, 5.20 #502, 5.21 #507, 5.22 #506, 5.23 #511, 5.24 #514, 5.25 #519, 5.26 #522, 5.27 #521, 5.28 #476, 5.29 #524, 5.30 #475, 5.31 #527, 5.32 #528); T5-siap (#473); G3-rantai (#529): gerbang `cek_situs.sh` menjalankan rantai dan gejala tiap tahap lengkap dan menuntut Tahap 1 sampai 5 | EVAL-5 (#530, 2026-11-05): W1–W4 dan W6–W8 YA, W5 TIDAK, W2 ulang lima lab sampel identik, 14 butir di `plan/TINJAUAN-PEMILIK.md`; EVAL5-F1 (#532) memperbaiki tooltip token dan router; EVAL-5-ulang (#534) tanpa TIDAK baru, W5 TIDAK tetap (keputusan pemilik); DIRI-5 (#535, keputusan 1693 sampai 1695). Tahap 5 selesai (2026-11-05); ulang W2 EVAL-4 sudah selesai di #523 |
| 6 | selesai (#332) | selesai (#537, 12 halaman, M52–M57, ADR 61–69; peninjau konsistensi menutup 69 temuan di PR yang sama); T6-siap (#538) | tanpa lab | tanpa ERD | tanpa widget baru | 12/12, dihitung dari registry `ada: true` di main e09ba630 (2026-12-24): 6.1 #541, 6.2 #542, 6.3 #543, 6.4 #544, 6.5 #545, 6.6 #547, 6.7 #546, 6.8 #548, 6.9 #549, 6.10 #550, 6.11 #552, 6.12 #553. Seluruh situs 223 dari 223 halaman registry ada. Pendukung: 12 halaman istilah (#539) dan halaman Cerita Tahap 6 (#540) | EVAL-6 (#556, 2026-12-25, tanpa lab): W1–W6 dan W8 YA, W7 tidak berlaku, 14 butir di `plan/TINJAUAN-PEMILIK.md`; EVAL6-F1 (#555) memperbaiki popover istilah di seluruh situs; EVAL6-F2 (#558) menyelaraskan enam tempat yang bertentangan atau salah; putaran 2 (#560) tanpa TIDAK, dengan bukti tooltip putaran 1 yang kosong diganti; GERBANG-6 (#557, #559) mewajibkan Tahap 6 dan Inti di gerbang dan mengubah aturan ulang flake; DIRI-6 (#561, keputusan 1775 sampai 1777); dua belas baris "Belum dijadwalkan" di tujuh halaman Tahap 3 sampai 5 menunjuk ke halaman jawabannya (#562, keputusan 1816). Tahap 6 selesai (2026-12-25). Yang terbuka: keputusan pemilik, dan bukti bahwa flake G2d turun (hitung ulang sesudah ±40 run terjadwal) |

## Sistem kerja otomatis (keputusan 216)

| Bagian | Keadaan |
|---|---|
| `plan/ANTREAN.md` | 46 tugas awal: K0, I1–I4, 1.26–1.42 dengan I5a–I5f dan crosscheck kecil K1–K3, P1–P4, R1–R6, X1–X2 |
| `plan/PROTOKOL-OTOMATIS.md` | Dibaca setiap iterasi; satu tugas per iterasi, maksimal 3 percobaan, parkir, laporan pagi |
| `tools/jalankan-otomatis.sh` | `claude -p` per iterasi, `dontAsk` + allowlist, model Opus 5.5 dengan cadangan Opus 4.8, syarat berhenti, laporan pagi + notifikasi |
| Hemat konteks (235) | Loop CLI dihentikan pemilik 2026-10-10; diganti sesi pengatur + satu subagent per tugas. CLAUDE.md mengimpor `plan/RINGKAS.md`, bukan CERITA/PROPOSAL penuh; MEMORI ≤ 80 baris; PROTOKOL bagian k |
| `tools/antrean.py` | Pemeriksa format (masuk gerbang), pemilih tugas berikutnya, parkir dari skrip |
| Mode paralel (264) | Sejak 2026-10-11: jalur konten `../rjt-konten` (1.35–1.42, K2, K3) dan jalur teknis `../rjt-teknis` (I5c-c, I5c-d, I5d, I5e; lalu I5f, P3, P4, R1–R6); pengatur mencatat dan merge di folder utama |
| Gerbang dan preview (249) | `tools/cek_situs.sh --layar` menghentikan daemon preview worktree ini sebelum mulai dan di trap; gagal keras bila server di port bukan build ini (G1) |

## Redesain tampilan (sesi 2026-10-09, di-merge lewat #120)

Masalah pemilik (pembaca ADHD): kaku, padat, teks kecil, kontras kurang, beranda tanpa aktivitas. PR #120 di-merge 2026-10-09 atas keputusan pemilik (keputusan 217); sisa langkah 5–6 sesi 3 jadi tugas R1–R6 di ANTREAN. Rincian dan langkah berikutnya di MEMORI "Sedang dikerjakan"; ukuran di `plan/AUDIT-TAMPILAN.md`.

| Langkah | Keadaan |
|---|---|
| Ukur sebelum (keputusan 200) | Selesai: teks isi 16/14,7 px (spesifikasi 19 px tidak pernah berlaku), 9 jenis teks UI < 14 px, sekunder 7,83:1, axe `color-contrast` 13 elemen dan `link-in-text-block` |
| Riset bersumber | Selesai (laporan subagen), belum ditulis ke AUDIT-TAMPILAN.md bagian 2 |
| Tipografi + layar pertama (201) | Commit eb8320c; layar pertama 0 gagal, 1 tipis (b3-1 lama) |
| Satu kolom, TOC tersembunyi, sidebar terlipat, menu peran (202) | Commit 227014f |
| Blok tanpa kotak, selesai setelah digulir (203) | Commit a61af02 |
| Berikutnya kecil rata kanan (204) | Commit 7f653df |
| Kepala PRD dua baris (205) | Commit 46229f8 |
| Progres baca, ilustrasi blok cerita, transisi buka (206, 207) | Commit 3a2add4 |
| Beranda baru + widget React tebak (208) | Commit 5cb9df1 |
| Riset bersumber, ukuran sesudah, tangkapan sebelum/sesudah | Commit 0a0b526, `plan/AUDIT-TAMPILAN.md`; gambar di `situs/tangkapan/banding/` (tidak di-commit) |
| PROPOSAL "Desain visual final" dan CLAUDE.md `<tampilan>` | Usulan di AUDIT-TAMPILAN.md bagian 6; menunggu pemilik |
| PR #117 (konten 1024 px, keputusan 163) | Ditutup 2026-10-09 |

## Fase 0 · Fondasi (plan/PROPOSAL.md "Rencana migrasi")

| Langkah | Keadaan |
|---|---|
| `tools/cek_batch.sh` dijalankan apa adanya | Lolos lokal 2026-10-08 (catatan di MEMORI) |
| GitHub Actions `.github/workflows/cek.yml` di tiap PR | Dibuat; hijau di branch `percobaan/ci-fase-0` (keputusan 99) |
| `make lab` + `.devcontainer/` | Dibuat; `make -C labs/b3-race run` terbukti jalan dari nol (keputusan 100, 101) |
| Deploy Cloudflare Pages, Playwright menggantikan CDP, link checker | Pemeriksa tautan internal `tools/cek_tautan.py` di gerbang (keputusan 318); tautan eksternal dan deploy Cloudflare Pages belum |
| Rencana fase 1 untuk 1.11 Transaction | Disetujui, dikerjakan (lihat Fase 1) |

## Fase 1 · Situs baru (`situs/`, Astro 7.3.7 + Starlight 0.42.5, tanpa React)

| Ukuran | Nilai |
|---|---|
| Halaman dipindah | 60 dari 60 (plus 404). Semua halaman dikonversi `situs/tools/konversi.mjs`, dibandingkan `tools/banding.mjs` (teks, heading, link), lolos `tools/layar.mjs` 4 ukuran, dan setiap widget terpasang tanpa error konsol. Beranda `/` masih isi A0 "Cara pakai panduan ini"; beranda satu layar = fase 3 |
| Build | 0 warning, 0 error; `npm test` 5/5; `contrast.py` 125/125 (gelap + terang) |
| Teks artikel lama vs baru (`tools/banding.mjs`) | 1.11: 1185 vs 1185 kata, 0 berbeda; 10 heading sama; 26 vs 26 link. 1.12: 993 vs 992 kata, 1 beda pemenggalan ("token-nya"); 10 heading sama; 22 vs 22 link (16 eksternal identik). 1.13: 958 vs 957 kata, 1 beda pemenggalan; 10 heading sama; 13 vs 13 link. 1.14: 794 vs 794 kata, 0 beda; 7 vs 7 link. 1.15: 985 vs 985 kata, 0 beda; 18 vs 18 link. 1.17: 851 vs 850 kata, beda pemenggalan dan `&`; 10 heading sama. 1.18: 719 vs 717 kata, beda pemenggalan tanda kutip; 10 heading sama. 1.19: 871 vs 871 kata, 0 beda; 24 vs 24 link. Tahap 2 · Ceritanya: 375 vs 375 kata, 0 beda; 9 vs 9 link; ilustrasi SVG tampil dari /assets/cerita. 2.1: 1448 vs 1446 kata, beda pemenggalan; 12 heading sama; 18 vs 18 link. 2.3: 1074 vs 1071 (pemenggalan). 2.4: 739 = 739. 2.6: 838 = 838. 2.8: 1048 = 1048. 2.9: 824 = 824; semua heading dan jumlah link sama. Judul H1 pendek (2.3, 2.9) dipertahankan: konverter memakai H1 badan sebagai title. Tahap 3–4: T3 461/459, 3.1 752/750, 3.2 830/829, 3.3 825=825, 3.6 751/749, 3.7 1028=1028, T4 358=358, 4.1 816/814; semua beda hanya pemenggalan, heading dan link sama |
| CSS widget ditulis ulang | 1.11: 89 aturan menggantikan 121 aturan `widgets.css`. 1.12 menambah widget `alur` + mockup HP: 70 aturan menggantikan 76 aturan lama (hp, alur, rel vertikal). Total 159 aturan widget di `tema.css` dari 302 aturan `widgets.css`; sisanya (race, pilah, banding, kartu, peta, ember, map, ilustrasi) menyusul bersama halamannya |
| Widget lama | tooltip istilah jalan (keputusan 107: remark-abbr + istilah.js lama). Semua 15 jenis widget: `runsql`, `stackstep`, `alur` (+`hp`), `pilah`, `banding`, `race`, `ember`, `kartu`, `peta-cerita`, `indeks-masalah`, `umpan-balik-data`, `arsitektur`, `selesai`, `umpan-balik` jalan tanpa perubahan kode (keputusan 103); diuji Playwright: runsql menghasilkan tabel Before/After, stackstep menyorot 1 baris di tiap tab, alur berjalan 7 langkah dengan mockup HP |
| Tangkapan layar | 1366×657 dan 375×667 × gelap/terang: tanpa scroll horizontal, tanpa error konsol. `tools/layar.mjs` (layar pertama 4 ukuran) lolos dengan margin ≥ 21 px di semua halaman setelah breadcrumb HP dipendekkan |
| Belum | Gerbang fase 1 (PROPOSAL): MkDocs belum dihapus, `cek_batch.sh` tetap gerbang situs lama; ilustrasi SVG cerita masih berlatar terang di mode gelap (token ilustrasi = fase 3); sidebar menampilkan 59 halaman yang belum dipindah dengan kelas `nav-menyusul` (keputusan 104); beranda final, lima blok, Pagefind untuk glosarium = fase 3 |

## Terbuka

| Topik | Catatan |
|---|---|
| Halaman dengan perkiraan waktu baca > 7 menit | Terutama 2.1 dan 1.11, juga 1.7, 1.12, 1.15, 2.3, 2.8, 3.7, 4.1. Menunggu catatan review; jangan dipecah atau diringkas sebelum itu. |
| Istilah lain tanpa entri glosarium | Belum dipindai ulang setelah penambahan 2026-10-07. Kandidat dari pemindaian sebelumnya: DTO, dependency injection, PL/pgSQL, Kubernetes, bottleneck, service mesh, event bus, authorization code, Read Committed. |
| Label pendek di widget pilah | Field "kenapa" di beberapa widget pilah dibuka dengan label tanpa predikat ("Faktor puncak."). Dibiarkan sebagai gaya kartu (keputusan 93). |
| Mode lab berbahasa Indonesia | Nama mode dan file `e3-idempotency` (`kunci-sama`, `kunci-baru`) dan identifier widget `ember` tetap (keputusan 86). |

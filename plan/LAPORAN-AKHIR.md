# Laporan akhir

Ditulis 2026-12-25 oleh sesi pengatur, atas main 2428276c. Laporan ini menutup mode penyelesaian penuh yang dimulai 2026-10-23: Tahap 2 sampai 6 dikerjakan tanpa bertanya, dan kamu meninjau di sini.

## Ringkasan

- **Keenam tahap sudah ditulis.** Ada 182 halaman bernomor: 42, 33, 32, 31, 32, dan 12. Total waktu baca menurut registry 2.567 menit, sekitar 43 jam.
- **Ceritanya lengkap dari PRD v1 sampai penutup:** 57 masalah (M1 sampai M57) dan 69 ADR.
- **Ada 57 folder lab.** Tahap 1 sampai 5 memakai rekaman lab. Tahap 6 adalah proyeksi tanpa lab: angkanya Asumsi, Ilustrasi, atau hitungan, kecuali kutipan rekaman dari tahap sebelumnya.
- **Tiap tahap sudah dievaluasi.** Semua butir yang wajib lolos sudah lolos. Satu butir tetap gagal di Tahap 2 sampai 5 dan menunggu keputusanmu (butir 11).
- **Situs belum online.** Membuka preview dari HP lewat internet menunggu dua secret Cloudflare (butir 1).

Membuka situs di laptop:

```bash
make jalan
```

Membuka dari HP di Wi-Fi yang sama:

```bash
make jalan-hp
```

## Yang perlu kamu putuskan

Urut dari yang terpenting di tiap kelompok. Tidak ada yang menghentikan situs: setiap butir sudah punya pilihan sementara yang tertulis di halamannya. Rinciannya ada di [TINJAUAN-PEMILIK.md](TINJAUAN-PEMILIK.md). Kode seperti "T6-1" berarti Tahap 6 butir 1 di file itu. Beberapa butir di sana sudah selesai dan tidak diulang di sini.

### Supaya situs bisa dipakai

1. **Pasang dua secret Cloudflare.** Buat token dengan izin Account > Cloudflare Pages > Edit, lalu jalankan `gh secret set` untuk `CLOUDFLARE_API_TOKEN` dan `CLOUDFLARE_ACCOUNT_ID`. Tanpa keduanya job deploy selalu dilewati, dan syarat "membuka preview dari HP" belum terpenuhi sejak Tahap 1.
2. **Coba situs di iPhone** (T6-13). Safari, Firefox, HP sungguhan, dan pembaca layar tidak pernah diuji. Semua pengukuran memakai Chrome. Mulai dari mengetuk beberapa istilah bergaris bawah berturut-turut, karena bagian itu baru diperbaiki 25 Desember.

### Isi yang bisa salah

3. **Kemampuan satu database utama belum pernah diukur** (T5-1, T6-1). Naskah Tahap 5 menulis masalahnya "bukan kapasitas", dan 6.11 menunda sharding karena angkanya belum ada. Rekaman terdekat adalah 141 pembayaran per detik di satu laptop, 34% dari kebutuhan negara terbesar. Pilihan: biarkan berlabel, atau ukur di server sungguhan dengan dua salinan sinkron, paling singkat 10 menit.
4. **Letak wilayah kedua di Tahap 6** (T6-8). Tidak ada halaman yang menulis wilayah kedua berada di negara mana, padahal tujuan "data per negara" bergantung padanya. ADR 64 dan 66 ikut berubah kalau jawabannya "di luar negeri". Pembagian user 60/25/15 dan 53 orang juga pilihan draf.
5. **Uang saat server utama mati** (T5-2, T6-3, T6-4). Dua hal belum dijawab: siapa yang mencocokkan transaksi yang hanya ada di server lama, dan siapa dari tim Security yang bisa dihubungi di luar jam kerja. Kunci arsip butuh tiga dari empat pemegang, dan paling sedikit satu dari Security. Pembayaran tidak menunggu kunci itu, tetapi arsip dan backup menunggu. Selain itu, pembayaran satu negara berhenti tiap kali satu server salinan putus, sampai SRE mengubah daftarnya. Itu harga dari "tidak ada uang yang hilang". Pilihan: terima, atau tambah satu server salinan per negara.
6. **Aturan Pak Hadi lawan skor risiko** (T6-2). Aturannya menulis salinan data hanya untuk dilihat, bukan untuk memutuskan. Skor risiko di 6.9 menilai transaksi dari salinan. Pilihan: persempit aturan itu ke uang dan saldo, atau ubah ADR 67.
7. **Uang yang belum punya jawaban** (T2-5, T4-4, T6-5). Belum dijawab: Rp15.000 yang terlanjur keluar ke bank di M15, tagihan atas kartu yang sudah ditolak, dan siapa pemilik akun likuiditas untuk tukar mata uang. Mohon konfirmasi juga: tukar yang ditolak negara tujuan dibalik admin, dan pecahan di bawah Rp1 tinggal di akun likuiditas.
8. **Lubang keamanan yang tertulis tetapi belum ditutup:**
   - Lab `api-t4` gagal gerbang keamanannya sendiri karena Go 1.27.1 (T4-2).
   - Gerbang API publik masih menerima permintaan yang disadap lalu dikirim ulang dalam 5 menit (T5-3).
   - Password sementara di lab `api-t2` mudah ditebak, dan nama orang di keterangan jurnal tidak bisa dihapus (T2-5).
   - Alat rotasi sertifikat antar service menunggu persetujuan; usulnya cert-manager (T6-6).
   - Cara menyamarkan data lintas negara belum ditinjau ahli kriptografi (T6-7).
9. **Kejadian yang tidak memicu alert** (T3-3, T6-9). Notifikasi yang cepat gagal tidak membunyikan alert di Tahap 3, dan sembilan perubahan yang merusak di M54 juga tidak. Pilihan: tambah alert untuk keduanya, atau terima dan tulis alasannya.
10. **Backup harian berarti sampai 24 jam data bisa hilang di Tahap 3** (T3-1), sekitar 7.500 transaksi menurut hitungan atas asumsi. Naskah belum menulis batas yang bisa diterima.

### Pilihan produk dan naskah

11. **Bagian "Coba"** (T2-3, T3-10, T4-5, T5-6, T5-7). Tiga keputusan kecil:
    - Aturan evaluasi (butir W5) meminta pembaca menebak dulu, lalu mengubah satu hal. Di Tahap 2 sampai 5 ada 22 halaman tanpa kontrol untuk mengubahnya: rekap, halaman memilah, dan halaman yang hanya menyuruh membaca. Pilihan: kecualikan, terima, atau tambah kontrol.
    - Tahap 6 lolos dengan bacaan yang lebih longgar: lipatan "Tebak dulu" tanpa pilihan dihitung sebagai tebakan. Kalau kamu tidak setuju, enam halaman Tahap 6 ikut gagal.
    - Inti dan paragraf "Kalau berhenti di sini" sering menulis jawabannya sebelum pembaca menebak. Pilihan: biarkan, tampilkan paragraf itu sesudah memilih, atau ganti Inti dengan pertanyaan.
12. **Panjang halaman** (T5-10, T6-12). 66 dari 182 halaman di atas 15 menit baca, termasuk kedua belas halaman Tahap 6. Terpanjang: 5.13 (29 menit) dan 4.26 (28 menit). Pilihan untuk semua tahap: lipat opsi dan pre-mortem, pecah halaman, atau terima.
13. **Naskah lebih kuat daripada rekaman** (T2-4, T3-4, T4-7, T5-4, T6-11). Halaman selalu mengikuti rekaman. Contoh: naskah M11 menulis 4 detik, dan lab tidak mengulangnya. Naskah tidak saya ubah, dan usulannya ada di badan PR tiap halaman. Pilihan: ubah naskahnya, atau biarkan halaman sebagai versi yang benar.
14. **PROPOSAL lawan naskah** (T2-1, T4-3, T5-5):
    - BFF, yaitu server perantara khusus app: tetap ditunda sampai satu layar butuh lebih dari 3 request berurutan, atau dikerjakan.
    - Database: tiap service punya schema sendiri di satu database (naskah), atau database sendiri (PROPOSAL).
    - Transaksi per user aktif per hari: data situs memakai 2 untuk Tahap 2 dan 5, naskah memakai 3. Samakan ke 3, atau biarkan.
15. **Kartu dan back office** (T4-4). Satu atau dua kill switch untuk kartu, dan peran staf mana yang butuh persetujuan orang kedua.
16. **Kalimat penutup** (T6-10). Tiga pertanyaan penutup di 6.12 dan beberapa alasannya ditulis agen, bukan naskah. Ini kalimat terakhir yang dibaca orang.

### Rumah tangga repo

17. **Izin menghapus halaman lama** (T2-2, T3-11). 29 halaman lama sudah digantikan halaman bernomor tetapi masih ada di sidebar. Lab lama `t3-bayar` dan `t5-skala` hanya dikutip empat halaman lama, jadi hapus bersamaan.
18. **Lab tidak dijaga CI** (T5-11). CI belum punya job untuk lab, jadi rekaman hanya diperiksa saat evaluasi. Pilihan: tambah job yang menjalankan lab yang berubah, atau terima.
19. **Label sumber** (T5-8, T6-14). "Hitungan", "Penalaran", dan "Asumsi desain" dipakai luas, tetapi `/cara-pakai/` hanya menjelaskan lima label. Kalau setuju, ini satu PR kecil.
20. **Lisensi, nama, dan sumber** (T3-8, T3-9, T4-9, T4-10, T5-12). Tetap memakai Redis atau pindah ke Valkey, tetap memakai kata "Passkey" yang sudah ditinggalkan standarnya, dan boleh tidaknya nama Stripe tampil (sekarang di sepuluh halaman). Beberapa klaim masih [perlu verifikasi].

Daftar Tahap 1 ada di [LAPORAN-TAHAP-1.md](LAPORAN-TAHAP-1.md). Yang masih penting dari sana: di lab `api-t1`, akun warung bisa membayar warung lain (butir 10).

## Sepuluh halaman untuk dibaca dulu

| Halaman | Alamat | Kenapa halaman ini |
| --- | --- | --- |
| Beranda | `/` | Kesan pertama, terutama di HP |
| 1.22 Rp70.000 yang hilang | `/tahap-1/m4-rp70000-hilang/` | Rasa cerita: apakah bikin penasaran? |
| 2.7 Ledger double-entry | `/tahap-2/ledger/` | Dasar semua tahap sesudahnya |
| 3.9 Outbox dan worker | `/tahap-3/outbox-worker/` | Dua dari lima keluhan pembaca uji Tahap 3 ada di sini |
| 4.7 Webhook masuk | `/tahap-4/webhook-masuk/` | Contoh halaman konsep dengan widget dan ADR yang lengkap |
| 4.26 Tim dan infra Tahap 4 | `/tahap-4/tim-infra/` | 28 menit: contoh untuk memutuskan panjang halaman |
| 5.9 Failover | `/tahap-5/rpo-rto-failover/` | Janji "tidak ada uang hilang" dan celahnya |
| 6.6 Satu wilayah hilang | `/tahap-6/m55-wilayah-hilang/` | Harga dari janji itu di tiga negara |
| 6.9 Biaya per transaksi | `/tahap-6/m57-biaya-per-transaksi/` | Skor risiko yang berbenturan dengan aturan Pak Hadi |
| 6.12 Penutup | `/tahap-6/penutup/` | Kalimat terakhir yang dibaca orang |

## Keadaan per tahap

Evaluasi memakai delapan butir, W1 sampai W8. W5 adalah "pembaca menebak dulu, lalu mengubah satu hal".

| Tahap | Halaman | Masalah | ADR | Evaluasi | Riset |
| --- | --- | --- | --- | --- | --- |
| 1 Gedung A | 42 | M1 sampai M8 | 1 sampai 12 | [Laporan](LAPORAN-TAHAP-1.md): diperiksa penuh, tujuh perbaikan selesai | Tidak ada file riset sendiri |
| 2 Seluruh kampus | 33 | M9 sampai M17 | 13 sampai 21 | [Evaluasi](EVALUASI-TAHAP-2.md): W5 TIDAK, lainnya YA | [Riset](RISET-TAHAP-2.md) |
| 3 Enam kota | 32 | M18 sampai M28 | 22 sampai 33 | [Evaluasi](EVALUASI-TAHAP-3.md): W5 TIDAK, lainnya YA | [Riset](RISET-TAHAP-3.md) |
| 4 Dibuka ke publik | 31 | M29 sampai M39 | 34 sampai 45 | [Evaluasi](EVALUASI-TAHAP-4.md): W5 TIDAK, lainnya YA | [Riset](RISET-TAHAP-4.md) |
| 5 Satu negara | 32 | M40 sampai M51 | 46 sampai 60 | [Evaluasi](EVALUASI-TAHAP-5.md): W5 TIDAK, lainnya YA | [Riset](RISET-TAHAP-5.md) |
| 6 Tiga negara (proyeksi) | 12 | M52 sampai M57 | 61 sampai 69 | [Evaluasi](EVALUASI-TAHAP-6.md): semua YA, W7 tidak berlaku karena tanpa skema baru | [Riset](RISET-TAHAP-6.md) |

Naskah Tahap 1 dan 2 dari kamu. Naskah Tahap 3 sampai 6 adalah draf otomatis dan belum kamu setujui.

## Yang belum dibuktikan

- Saat evaluasi, sebagian lab diulang dari database bersih: tujuh di Tahap 2, delapan di Tahap 3, lima di Tahap 4, dan lima di Tahap 5. Semuanya identik dengan rekamannya. Sisa lab Tahap 2, 4, dan 5 tidak diulang di evaluasi.
- Kapasitas server tidak pernah diukur di tahap mana pun. Angka beban adalah hitungan dari asumsi.
- Klaim bertanda [perlu verifikasi] belum punya sumber primer. Daftarnya di T2-7, T4-9, dan T5-12.
- Peninjau menemukan cacat di hampir setiap halaman sebelum halaman itu masuk main. Evaluasi terakhir masih menemukan penjelasan istilah yang menutup sendiri di seluruh situs dan lima pertentangan antar halaman. Semuanya sudah diperbaiki (#555, #558), tetapi cacat pertama lolos empat evaluasi sebelumnya. Gerbang hijau bukan bukti bahwa isinya benar.
- CI kadang merah karena Chrome di server GitHub macet, bukan karena halaman. PR #559 membuat alat ukurnya mengulang halaman yang macet dengan benar. Buktinya baru lima run, jadi hitung ulang sesudah sekitar 40 run sebelum menganggapnya selesai.

## Diputuskan tanpa kamu

Yang paling mungkin ingin kamu ubah. Daftar lengkapnya di [DIPUTUSKAN-TANPA-PEMILIK.md](DIPUTUSKAN-TANPA-PEMILIK.md), bagian "Diputuskan tanpa pemilik" di [MEMORI.md](MEMORI.md), dan [KEPUTUSAN.md](KEPUTUSAN.md). Angka dalam kurung adalah nomor keputusan.

| Keputusan | Kalau tidak setuju |
| --- | --- |
| Naskah Tahap 3 sampai 6 ditulis sebagai draf otomatis (554) | Ubah naskahnya, lalu minta halamannya disesuaikan |
| Tahap 6 tanpa ERD baru dan widget baru, selain tanpa lab yang memang kamu minta di PROPOSAL (554) | Tambah per halaman |
| ADR 6 direvisi di 2.8 tanpa nomor baru (723) | Beri nomor baru dan ubah rujukannya |
| Halaman lama dikeluarkan dari urutan baca (1150), tetapi tidak dihapus (605, 638) | Hapus atau kembalikan |
| Riwayat app turun dari 17 ke 3 baris sesudah pindah ke ledger, ditulis terang (815) | Migrasi menyalin transaksi lama |
| BFF tetap "sengaja belum" (ADR 45, ADR 60) | Tambah satu ADR dan satu halaman |
| Pembayaran satu negara menunggu dua server salinan (1730) | Kembali ke satu salinan dan terima risiko kehilangan |
| Pemicu aktif-aktif dan mesh di ADR 69 diganti (1750), dan rotasi sertifikat jadi pekerjaan tim Platform (1752) | Kembalikan ke naskah |

## Setelah rilis

Polesan dan pencegahan yang sengaja tidak dikerjakan karena lingkup tiap tahap dibekukan. Jumlahnya lebih dari 2.000 butir, dan banyak yang berulang: [Tahap 1](SETELAH-TAHAP-1.md), [2](SETELAH-TAHAP-2.md), [3](SETELAH-TAHAP-3.md), [4](SETELAH-TAHAP-4.md), [5](SETELAH-TAHAP-5.md), [6](SETELAH-TAHAP-6.md). Usulan untuk alat dan aturan kerja ada di [USULAN-PERBAIKAN.md](USULAN-PERBAIKAN.md).

Lima yang memperbaiki paling banyak halaman sekaligus:

1. Widget Tebak (27 halaman bernomor di Tahap 1 sampai 5): sesudah memilih, fokus keyboard hilang ke awal halaman, dan pembaca layar membacakan seluruh hasil.
2. Paragraf "Kalau berhenti di sini" yang menulis ulang jawaban tebakan sebelum pembaca memilih.
3. Arti label Hitungan, Penalaran, Simulasi, dan Asumsi desain di `/cara-pakai/`.
4. Penjelasan istilah yang punya dua arti: "log", "token kartu", dan "Pasangan wilayah".
5. Lab `api-t4` naik ke Go 1.27.3, lalu semua rekamannya diulang.

## Perubahan skill

Sesudah tiap tahap, skill di `.claude/skills/` diperbaiki dari bukti tahap itu.

| Sesudah | PR | Yang ditambahkan |
| --- | --- | --- |
| Tahap 2 | #359 | Angka dan label dicek ke rekaman, dan sampel evaluasi dipilih acak |
| Tahap 3 | #423 | Label dicocokkan ke kode yang menjalankan rekaman, istilah diberi arti saat pertama dipakai, dan tes yang mengunci kalimat salah dihindari |
| Tahap 4 | #470 | Kata pelunak dari sumber tidak boleh hilang, kolom tabel dihitung di hasil build, dan keyboard diuji dengan jeda |
| Tahap 5 | #535 | Klaim tentang ADR tahap lain dibaca ke halamannya, satu kata satu arti, dan run main yang merah dihitung |
| Tahap 6 | #561 | Kata "belum" dicek ke semua ADR, kesimpulan dicocokkan dengan tabel di halaman yang sama, dan aturan operasi dihitung untuk keadaan tidak normal |

## Pelajaran untuk proyek berikutnya

Diringkas dari "Pelajaran terkuat" tiap tahap di [USULAN-PERBAIKAN.md](USULAN-PERBAIKAN.md).

1. **Gerbang hijau bukan bukti isi benar.** Tiap tahap punya cacat yang lolos semua pemeriksaan otomatis dan baru ditemukan saat halamannya dibaca.
2. **Kalimat penuh paling sering salah.** "Semua", "tidak pernah", dan "belum" biasanya lebih kuat daripada rekamannya. Kalimat "belum" juga menjadi salah begitu tahap berikutnya ditulis.
3. **Jalankan lab sebelum menulis halamannya.** Di Tahap 2 sampai 5, naskah berkali-kali lebih kuat daripada kode dan rekamannya, dan menjalankan lab lebih dulu menangkapnya.
4. **Alat bersama butuh tesnya sendiri.** Penjelasan istilah yang salah arti dan yang menutup sendiri ada di banyak halaman, tetapi tinjauan halaman demi halaman tidak melihatnya.
5. **Pembaca baru menemukan yang tidak ditemukan audit,** terutama istilah yang dipakai sebelum dijelaskan.
6. **Operasional ikut menentukan jadwal.** Batas pemakaian tiap sekitar lima jam, disk penuh, Docker mati, dan koneksi GitHub yang putus menghabiskan waktu nyata.

## Melanjutkan

- Awal sesi baru: `CLAUDE.md`, lalu [RINGKAS.md](RINGKAS.md), [MEMORI.md](MEMORI.md), dan [STATUS.md](STATUS.md).
- Pekerjaan berikutnya sebaiknya mulai dari jawabanmu atas butir 1 sampai 10, satu PR per keputusan.
- PR #232 masih terbuka sejak sebelum mode ini dan bukan bagian dari pekerjaan ini.

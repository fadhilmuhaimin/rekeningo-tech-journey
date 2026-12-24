// Dibuat oleh tools/build_istilah.py dari situs/src/content/docs/alat/glosarium.mdx. Jangan diedit langsung.
window.ISTILAH = {
 "ACID": {
  "b": "B3.1",
  "d": "Empat jaminan transaction di database relasional: atomicity, consistency, isolation, durability.",
  "n": "1.23 Transaction",
  "s": "istilah-acid",
  "t": "ACID",
  "u": "tahap-1/transaction/"
 },
 "ADR": {
  "b": "t4-modul",
  "d": "Catatan pendek tentang satu keputusan desain: konteks, pilihan, alasan, dan akibatnya.",
  "n": "4.13 Modular monolith",
  "s": "istilah-adr",
  "t": "ADR (Architecture Decision Record)",
  "u": "tahap-4/modular-monolith/"
 },
 "AES-GCM": {
  "b": "t5-kms",
  "d": "Enkripsi AES dengan mode GCM: satu pesan dikunci dan diberi tag pemeriksa keaslian, sehingga satu byte yang berubah ketahuan saat dibuka.",
  "n": "5.26 Arsip dan envelope encryption",
  "s": "istilah-aes-gcm",
  "t": "AES-GCM",
  "u": "tahap-5/arsip-envelope-encryption/"
 },
 "API": {
  "b": "A1",
  "d": "Sekumpulan endpoint yang disediakan server supaya program lain, mis. app Flutter, bisa membaca dan mengubah data.",
  "n": "1.3 Apa yang dikerjakan backend",
  "s": "istilah-api",
  "t": "API (Application Programming Interface)",
  "u": "tahap-1/apa-yang-dikerjakan-backend/"
 },
 "API gateway": {
  "b": "C4",
  "d": "Server di depan beberapa instance atau service yang mengurus hal bersama sebelum request diteruskan, mis. rate limit, authentication, dan routing.",
  "n": "Security dasar dan rate limit (versi lama)",
  "s": "istilah-api-gateway",
  "t": "API gateway",
  "u": "c-operasional/c4-security-dasar/"
 },
 "Akun likuiditas": {
  "b": "t6-m56",
  "d": "Akun milik penyedia likuiditas di satu ledger mata uang, yang menjadi lawan transaksi sebuah tukar. Satu tukar memakai dua akun likuiditas, satu per ledger.",
  "n": "6.7 M56",
  "s": "istilah-akun-likuiditas",
  "t": "Akun likuiditas",
  "u": "tahap-6/m56-jurnal-tukar/"
 },
 "Akun panas": {
  "b": "t6-m55",
  "d": "Akun yang menerima tulisan jauh lebih sering daripada akun lain, mis. akun merchant besar, sehingga banyak tulisan bersaing untuk baris yang sama.",
  "n": "6.6 M55",
  "s": "istilah-akun-panas",
  "t": "Akun panas",
  "u": "tahap-6/m55-wilayah-hilang/"
 },
 "Akun selisih pembulatan": {
  "b": "t6-m56",
  "d": "Akun yang menampung sisa pembulatan satu transaksi tukar. Ini nama pilihan Rekeningo, bukan istilah baku.",
  "n": "6.7 M56",
  "s": "istilah-akun-selisih-pembulatan",
  "t": "Akun selisih pembulatan",
  "u": "tahap-6/m56-jurnal-tukar/"
 },
 "Alamat keluar": {
  "b": "t4-m34",
  "d": "Alamat IP yang dilihat server tujuan saat service memanggilnya; bila tujuan menyimpan daftar alamat yang boleh masuk, alamat keluar yang berubah membuat panggilan ditolak.",
  "h": "istilah/alamat-keluar/",
  "n": "4.16 M34",
  "s": "istilah-alamat-keluar",
  "t": "Alamat keluar",
  "u": "tahap-4/m34-verifikasi-ditolak/"
 },
 "Alert": {
  "b": "t3-tim-infra",
  "d": "Pemberitahuan otomatis ke orang yang sedang jaga saat satu angka melewati ambang, supaya ia bertindak sekarang.",
  "h": "istilah/alert/",
  "n": "3.27 Tim dan infra Tahap 3",
  "s": "istilah-alert",
  "t": "Alert",
  "u": "tahap-3/tim-infra/"
 },
 "Alert TLS": {
  "b": "t5-mtls",
  "d": "Pesan singkat yang dikirim satu pihak TLS ke pihak lain untuk menghentikan handshake dan menyebut sebabnya, mis. certificate required.",
  "n": "5.19 mTLS antar service",
  "s": "istilah-alert-tls",
  "t": "Alert TLS",
  "u": "tahap-5/mtls-antar-service/"
 },
 "Allowlist": {
  "b": "t4-ssrf",
  "d": "Daftar tujuan yang diizinkan; yang tidak ada di daftar ditolak.",
  "n": "4.21 SSRF",
  "s": "istilah-allowlist",
  "t": "Allowlist",
  "u": "tahap-4/ssrf/"
 },
 "Application Programming Interface": {
  "b": "A1",
  "d": "Sekumpulan endpoint yang disediakan server supaya program lain, mis. app Flutter, bisa membaca dan mengubah data.",
  "n": "1.3 Apa yang dikerjakan backend",
  "s": "istilah-api",
  "t": "API (Application Programming Interface)",
  "u": "tahap-1/apa-yang-dikerjakan-backend/"
 },
 "Architecture Decision Record": {
  "b": "t4-modul",
  "d": "Catatan pendek tentang satu keputusan desain: konteks, pilihan, alasan, dan akibatnya.",
  "n": "4.13 Modular monolith",
  "s": "istilah-adr",
  "t": "ADR (Architecture Decision Record)",
  "u": "tahap-4/modular-monolith/"
 },
 "Argon2id": {
  "b": "t2-login-aman",
  "d": "Fungsi hash password yang sengaja lambat dan memakai banyak memori, supaya menebak password dari tabel yang bocor butuh waktu dan RAM besar.",
  "h": "istilah/argon2id/",
  "n": "2.28 Keamanan 4",
  "s": "istilah-argon2id",
  "t": "Argon2id",
  "u": "tahap-2/brute-force/"
 },
 "At-least-once": {
  "b": "t3-at-least-once",
  "d": "Jaminan pengiriman: setiap pesan sampai minimal sekali, jadi bisa sampai dua kali dan penerimanya harus tahan pesan ganda.",
  "h": "istilah/at-least-once/",
  "n": "3.13 At-least-once dan penyaring di app",
  "s": "istilah-at-least-once",
  "t": "At-least-once",
  "u": "tahap-3/at-least-once/"
 },
 "Atomicity": {
  "b": "B3.1",
  "d": "Jaminan bahwa semua perubahan dalam satu transaction terjadi seluruhnya atau tidak sama sekali.",
  "n": "1.23 Transaction",
  "s": "istilah-atomicity",
  "t": "Atomicity",
  "u": "tahap-1/transaction/"
 },
 "Audit log": {
  "b": "t4-audit",
  "d": "Catatan siapa membuka atau mengubah apa, kapan, yang hanya bertambah, supaya pertanyaan siapa yang membuka data ini bisa dijawab.",
  "h": "istilah/audit-log/",
  "n": "4.25 Back office dan audit log berantai",
  "s": "istilah-audit-log",
  "t": "Audit log",
  "u": "tahap-4/audit-log-back-office/"
 },
 "Auth": {
  "b": "B5.1",
  "d": "Proses memastikan siapa yang mengirim request, mis. lewat token login.",
  "n": "1.27 Authentication",
  "s": "istilah-authentication",
  "t": "Authentication",
  "u": "tahap-1/authentication/"
 },
 "Authentication": {
  "b": "B5.1",
  "d": "Proses memastikan siapa yang mengirim request, mis. lewat token login.",
  "n": "1.27 Authentication",
  "s": "istilah-authentication",
  "t": "Authentication",
  "u": "tahap-1/authentication/"
 },
 "Authorization": {
  "b": "B5.3",
  "d": "Proses memastikan user yang sudah dikenal boleh melakukan aksi itu pada data itu.",
  "n": "1.28 Authorization",
  "s": "istilah-authorization",
  "t": "Authorization",
  "u": "tahap-1/authorization/"
 },
 "BFF": {
  "b": "B11.2",
  "d": "Endpoint atau service yang dibentuk khusus untuk satu jenis client, mis. satu endpoint beranda untuk app mobile.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-bff",
  "t": "BFF (Backend for Frontend)",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "BaaS": {
  "b": "A4",
  "d": "Layanan yang menyediakan database, auth, dan API siap pakai, mis. Supabase dan Firebase.",
  "n": "1.4 Backend sendiri, bukan BaaS",
  "s": "istilah-baas",
  "t": "BaaS (Backend-as-a-Service)",
  "u": "tahap-1/adr-1-backend-sendiri/"
 },
 "Backend for Frontend": {
  "b": "B11.2",
  "d": "Endpoint atau service yang dibentuk khusus untuk satu jenis client, mis. satu endpoint beranda untuk app mobile.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-bff",
  "t": "BFF (Backend for Frontend)",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "Backfill": {
  "b": "t2-skema-tanpa-downtime",
  "d": "Script sekali jalan yang mengisi kolom baru untuk baris lama, biasanya bertahap per batch.",
  "h": "istilah/backfill/",
  "n": "2.22 Ubah skema tanpa downtime",
  "s": "istilah-backfill",
  "t": "Backfill",
  "u": "tahap-2/skema-tanpa-downtime/"
 },
 "Backoff": {
  "b": "t2-idempotency",
  "d": "Jeda yang makin panjang di antara percobaan ulang, ditambah keacakan (jitter) supaya banyak app tidak mengulang di detik yang sama.",
  "h": "istilah/backoff/",
  "n": "2.14 Retry dan idempotency key",
  "s": "istilah-backoff",
  "t": "Backoff",
  "u": "tahap-2/retry-idempotency/"
 },
 "Backpressure": {
  "b": "t5-fanout",
  "d": "Pembatasan laju oleh pihak yang lebih lambat terhadap pihak di hulunya, supaya queue di tengah tidak tumbuh tanpa batas dan pihak hilir tidak kewalahan.",
  "h": "istilah/backpressure/",
  "n": "5.15 Fan-out dan event streaming",
  "s": "istilah-backpressure",
  "t": "Backpressure",
  "u": "tahap-5/fan-out/"
 },
 "Backup dan uji pulih": {
  "b": "t4-m33",
  "d": "Salinan isi database dalam satu file, dan pemulihannya ke database lain untuk membuktikan salinan itu bisa dipakai.",
  "h": "istilah/backup-dan-uji-pulih/",
  "n": "4.14 M33",
  "s": "istilah-backup-dan-uji-pulih",
  "t": "Backup dan uji pulih",
  "u": "tahap-4/m33-uji-pulih/"
 },
 "Badai koneksi": {
  "b": "t5-m46",
  "d": "Banyak pool menyambung ke database pada waktu yang sama sampai batas koneksinya terlewati, sehingga sebagian koneksi ditolak.",
  "h": "istilah/badai-koneksi/",
  "n": "5.16 M46",
  "s": "istilah-badai-koneksi",
  "t": "Badai koneksi",
  "u": "tahap-5/m46-failover-semua-error/"
 },
 "Batch": {
  "b": "t5-batch",
  "d": "Satu putaran job yang mengerjakan banyak data sekaligus, mis. semua angsuran yang jatuh tempo hari itu.",
  "n": "5.21 Batch harian tahan crash",
  "s": "istilah-batch",
  "t": "Batch",
  "u": "tahap-5/batch-tahan-crash/"
 },
 "Branch protection": {
  "b": "t2-tim-infra",
  "d": "Aturan di GitHub tentang apa yang boleh masuk ke satu branch: persetujuan wajib, status check wajib, dan larangan force push.",
  "h": "istilah/branch-protection/",
  "n": "2.24 Tim dan infra Tahap 2",
  "s": "istilah-branch-protection",
  "t": "Branch protection",
  "u": "tahap-2/tim-infra/"
 },
 "Brute force": {
  "b": "t2-login-aman",
  "d": "Menebak banyak password untuk satu akun sampai ada yang cocok, biasanya otomatis.",
  "h": "istilah/brute-force/",
  "n": "2.28 Keamanan 4",
  "s": "istilah-brute-force",
  "t": "Brute force",
  "u": "tahap-2/brute-force/"
 },
 "Buku ledger": {
  "b": "t2-ledger",
  "d": "Satu tempat uang dicatat di ledger: milik satu karyawan, satu warung, atau sistem seperti tunjangan; saldonya adalah jumlah posting-nya.",
  "h": "istilah/buku-ledger/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-buku-ledger",
  "t": "Buku ledger",
  "u": "tahap-2/ledger/"
 },
 "Burn rate": {
  "b": "t5-tim-infra",
  "d": "Laju habisnya anggaran kegagalan dibanding laju yang menghabiskannya tepat di akhir periode: laju 1 menghabiskannya tepat di akhir, laju 14,4 menghabiskannya 14,4 kali lebih cepat.",
  "n": "5.27 Tim dan infra Tahap 5",
  "s": "istilah-burn-rate",
  "t": "Burn rate",
  "u": "tahap-5/tim-infra/"
 },
 "CA": {
  "b": "t3-tls-pinning",
  "d": "Pihak yang menandatangani sertifikat. App yang mempercayai sebuah CA ikut mempercayai sertifikat yang ia terbitkan.",
  "n": "3.25 TLS, HSTS, pinning",
  "s": "istilah-ca",
  "t": "CA (Certificate Authority)",
  "u": "tahap-3/tls-pinning/"
 },
 "CDC": {
  "b": "t3-adr-33",
  "d": "Cara mengeluarkan perubahan data dengan membaca log transaksi database, sehingga urutannya sama dengan urutan commit.",
  "h": "istilah/cdc/",
  "n": "3.30 ADR 33",
  "s": "istilah-cdc",
  "t": "CDC (change data capture)",
  "u": "tahap-3/sengaja-belum/"
 },
 "CI": {
  "b": "B1.4",
  "d": "Pemeriksaan otomatis (build, test, lint) yang berjalan di server setiap kali kode dikirim, sebelum perubahan boleh digabung.",
  "n": "1.18 Kontrak OpenAPI dan ADR 3",
  "s": "istilah-ci",
  "t": "CI (Continuous Integration)",
  "u": "tahap-1/kontrak-openapi/"
 },
 "CODEOWNERS": {
  "b": "t2-tim-infra",
  "d": "File yang menunjuk pemilik tiap bagian repo, supaya GitHub meminta mereka me-review PR yang menyentuhnya.",
  "h": "istilah/codeowners/",
  "n": "2.24 Tim dan infra Tahap 2",
  "s": "istilah-codeowners",
  "t": "CODEOWNERS",
  "u": "tahap-2/tim-infra/"
 },
 "COMMIT": {
  "b": "B3.1",
  "d": "Perintah yang membuat semua perubahan dalam transaction menjadi permanen dan terlihat oleh koneksi lain.",
  "n": "1.23 Transaction",
  "s": "istilah-commit",
  "t": "COMMIT",
  "u": "tahap-1/transaction/"
 },
 "CRC": {
  "b": "t4-m35",
  "d": "Angka pendek yang dihitung dari isi data untuk mendeteksi data yang salah terbaca atau rusak saat dikirim; rumusnya terbuka dan tanpa key, jadi bukan bukti keaslian.",
  "h": "istilah/crc/",
  "n": "4.18 M35",
  "s": "istilah-crc",
  "t": "CRC (cyclic redundancy check)",
  "u": "tahap-4/m35-qr-bu-marni/"
 },
 "CRDT": {
  "b": "t3-offline",
  "d": "Jenis data yang dirancang supaya perubahan dari beberapa salinan yang boleh berbeda sementara bisa digabung otomatis.",
  "h": "istilah/crdt/",
  "n": "3.21 Offline-first dan sinkron",
  "s": "istilah-crdt",
  "t": "CRDT (Conflict-free Replicated Data Type)",
  "u": "tahap-3/offline-first/"
 },
 "CSP": {
  "b": "t3-xss-csrf",
  "d": "Header respons yang memberi tahu browser sumber skrip dan sumber lain mana yang boleh dipakai halaman, sehingga skrip yang tidak dikenal ditolak.",
  "h": "istilah/csp/",
  "n": "3.23 XSS, CSRF, cookie sesi, passkey",
  "s": "istilah-csp",
  "t": "CSP (Content Security Policy)",
  "u": "tahap-3/xss-csrf-cookie/"
 },
 "CSRF": {
  "b": "t3-xss-csrf",
  "d": "Serangan yang membuat browser user yang sedang login mengirim permintaan dari halaman lain ke situs yang sama, dengan cookie user ikut terkirim.",
  "h": "istilah/csrf/",
  "n": "3.23 XSS, CSRF, cookie sesi, passkey",
  "s": "istilah-csrf",
  "t": "CSRF (cross-site request forgery)",
  "u": "tahap-3/xss-csrf-cookie/"
 },
 "Cache": {
  "b": "B9",
  "d": "Salinan data di tempat yang lebih cepat dibaca, dengan risiko isinya tertinggal dari data asli.",
  "n": "Caching dan invalidation (versi lama)",
  "s": "istilah-cache",
  "t": "Cache",
  "u": "b-fondasi/b9-caching/"
 },
 "Cache invalidation": {
  "b": "t3-cache",
  "d": "Membuang atau memperbarui entri cache saat data aslinya berubah, supaya salinan tidak tertinggal.",
  "h": "istilah/cache-invalidation/",
  "n": "3.19 Cache dan invalidation",
  "s": "istilah-cache-invalidation",
  "t": "Cache invalidation",
  "u": "tahap-3/cache-invalidation/"
 },
 "Cache-aside": {
  "b": "t3-cache",
  "d": "Cara memakai cache: aplikasi memeriksa cache lebih dulu, membaca database bila entrinya tidak ada, lalu menyimpan hasilnya di cache.",
  "h": "istilah/cache-aside/",
  "n": "3.19 Cache dan invalidation",
  "s": "istilah-cache-aside",
  "t": "Cache-aside",
  "u": "tahap-3/cache-invalidation/"
 },
 "Canary": {
  "b": "t3-adr-33",
  "d": "Rilis perubahan ke sebagian kecil lalu lintas lebih dulu, dengan penilaian baik atau buruk sebelum sisanya mendapat versi baru.",
  "h": "istilah/canary/",
  "n": "3.30 ADR 33",
  "s": "istilah-canary",
  "t": "Canary",
  "u": "tahap-3/sengaja-belum/"
 },
 "Certificate Authority": {
  "b": "t3-tls-pinning",
  "d": "Pihak yang menandatangani sertifikat. App yang mempercayai sebuah CA ikut mempercayai sertifikat yang ia terbitkan.",
  "n": "3.25 TLS, HSTS, pinning",
  "s": "istilah-ca",
  "t": "CA (Certificate Authority)",
  "u": "tahap-3/tls-pinning/"
 },
 "Certificate pinning": {
  "b": "t3-tls-pinning",
  "d": "App atau browser hanya menerima kunci server yang sudah ia simpan, walau sertifikat lain lolos validasi karena CA-nya dipercaya sistem.",
  "h": "istilah/certificate-pinning/",
  "n": "3.25 TLS, HSTS, pinning",
  "s": "istilah-certificate-pinning",
  "t": "Certificate pinning",
  "u": "tahap-3/tls-pinning/"
 },
 "Chaos testing": {
  "b": "t6-m54",
  "d": "Percobaan pada sistem untuk membangun keyakinan bahwa ia tahan gangguan di produksi: gangguan diberikan sengaja, lalu keadaan normal yang terukur diperiksa.",
  "h": "istilah/chaos-testing/",
  "n": "6.5 M54",
  "s": "istilah-chaos-testing",
  "t": "Chaos testing",
  "u": "tahap-6/m54-sembilan-perubahan/"
 },
 "Checksum": {
  "b": "t4-storage",
  "d": "Sidik dari isi file, misalnya SHA-256. Bila satu byte berubah, sidiknya berubah, jadi checksum dipakai untuk mendeteksi file yang rusak atau ditimpa.",
  "n": "4.15 File identitas dan presigned URL",
  "s": "istilah-checksum",
  "t": "Checksum",
  "u": "tahap-4/object-storage-presigned/"
 },
 "Circuit breaker": {
  "b": "t4-breaker",
  "d": "Mekanisme yang berhenti memanggil layanan yang sedang gagal untuk sementara, lalu mencoba lagi setelah jeda.",
  "h": "istilah/circuit-breaker/",
  "n": "4.11 Timeout, retry, breaker, lajur per vendor",
  "s": "istilah-circuit-breaker",
  "t": "Circuit breaker",
  "u": "tahap-4/timeout-retry-breaker/"
 },
 "Connection pool": {
  "b": "t3-pool",
  "d": "Sekumpulan koneksi database yang dibuka sekali lalu dipinjamkan bergantian ke request.",
  "n": "3.8 Connection pool dan Little's Law",
  "s": "istilah-connection-pool",
  "t": "Connection pool",
  "u": "tahap-3/connection-pool/"
 },
 "Constraint": {
  "b": "B2.1",
  "d": "Aturan yang dipaksakan database pada data, mis. UNIQUE, CHECK, atau NOT NULL.",
  "n": "1.12 Data modeling dan relasi",
  "s": "istilah-constraint",
  "t": "Constraint",
  "u": "tahap-1/data-modeling/"
 },
 "Consumer group": {
  "b": "t5-fanout",
  "d": "Kumpulan consumer Kafka yang membaca satu topik bersama, dengan tiap partisi dibaca tepat satu consumer dalam grup itu pada satu waktu.",
  "h": "istilah/consumer-group/",
  "n": "5.15 Fan-out dan event streaming",
  "s": "istilah-consumer-group",
  "t": "Consumer group",
  "u": "tahap-5/fan-out/"
 },
 "Container": {
  "b": "C3",
  "d": "Paket aplikasi beserta semua dependensinya yang berjalan dengan cara sama di laptop maupun server.",
  "n": "1.31 Deployment dan rollback",
  "s": "istilah-container",
  "t": "Container",
  "u": "tahap-1/deployment-rollback/"
 },
 "Content Security Policy": {
  "b": "t3-xss-csrf",
  "d": "Header respons yang memberi tahu browser sumber skrip dan sumber lain mana yang boleh dipakai halaman, sehingga skrip yang tidak dikenal ditolak.",
  "h": "istilah/csp/",
  "n": "3.23 XSS, CSRF, cookie sesi, passkey",
  "s": "istilah-csp",
  "t": "CSP (Content Security Policy)",
  "u": "tahap-3/xss-csrf-cookie/"
 },
 "Continuous Integration": {
  "b": "B1.4",
  "d": "Pemeriksaan otomatis (build, test, lint) yang berjalan di server setiap kali kode dikirim, sebelum perubahan boleh digabung.",
  "n": "1.18 Kontrak OpenAPI dan ADR 3",
  "s": "istilah-ci",
  "t": "CI (Continuous Integration)",
  "u": "tahap-1/kontrak-openapi/"
 },
 "Credential stuffing": {
  "b": "t2-m16",
  "d": "Mencoba pasangan email dan password dari kebocoran situs lain di pintu login, dengan harapan sebagian orang memakai ulang password yang sama.",
  "h": "istilah/credential-stuffing/",
  "n": "2.27 M16",
  "s": "istilah-credential-stuffing",
  "t": "Credential stuffing",
  "u": "tahap-2/m16-akun-terkunci/"
 },
 "DORA": {
  "b": "t6-tim-infra",
  "d": "Lima ukuran kinerja pengiriman software dari penelitian DORA: change lead time, deployment frequency, failed deployment recovery time, change fail rate, dan deployment rework rate.",
  "n": "6.10 Tim dan infra Tahap 6",
  "s": "istilah-dora",
  "t": "DORA",
  "u": "tahap-6/tim-infra/"
 },
 "Daftar akar": {
  "b": "t3-tls-pinning",
  "d": "Daftar CA yang dipercaya app atau sistem operasi. Sertifikat server dianggap sah bila rantainya berujung di salah satu CA itu.",
  "n": "3.25 TLS, HSTS, pinning",
  "s": "istilah-daftar-akar",
  "t": "Daftar akar (root store)",
  "u": "tahap-3/tls-pinning/"
 },
 "Data key": {
  "b": "t5-kms",
  "d": "Kunci yang mengenkripsi satu file atau satu nilai, dan disimpan dalam bentuk yang sudah dibungkus KEK.",
  "n": "5.26 Arsip dan envelope encryption",
  "s": "istilah-data-key",
  "t": "Data key",
  "u": "tahap-5/arsip-envelope-encryption/"
 },
 "Data mesh": {
  "b": "t6-m53",
  "d": "Pendekatan data analitik dengan empat prinsip: data dimiliki domain, data sebagai produk, infrastruktur data self-serve, dan tata kelola terfederasi yang dijalankan komputer.",
  "h": "istilah/data-mesh/",
  "n": "6.4 M53",
  "s": "istilah-data-mesh",
  "t": "Data mesh",
  "u": "tahap-6/m53-laporan-kosong/"
 },
 "Database": {
  "b": "B2.1",
  "d": "Program yang menyimpan data secara permanen dan menjamin aturan seperti constraint dan transaction.",
  "n": "1.12 Data modeling dan relasi",
  "s": "istilah-database",
  "t": "Database",
  "u": "tahap-1/data-modeling/"
 },
 "Database router": {
  "b": "t5-read-replica",
  "d": "Bagian framework web yang memilih koneksi database untuk tiap query, mis. primary untuk tulis dan replica untuk baca. Di Django namanya database router.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-router-database",
  "t": "Router database",
  "u": "tahap-5/read-replica/"
 },
 "Dead-letter queue": {
  "b": "t3-at-least-once",
  "d": "Tempat job yang terus gagal setelah batas retry, supaya bisa diperiksa manusia dan tidak diulang selamanya.",
  "h": "istilah/dead-letter-queue/",
  "n": "3.13 At-least-once dan penyaring di app",
  "s": "istilah-dead-letter-queue",
  "t": "Dead-letter queue",
  "u": "tahap-3/at-least-once/"
 },
 "Deadlock": {
  "b": "t2-race-lock",
  "d": "Dua transaction saling menunggu lock milik yang lain, sehingga database harus membatalkan salah satunya.",
  "h": "istilah/deadlock/",
  "n": "2.11 Race condition",
  "s": "istilah-deadlock",
  "t": "Deadlock",
  "u": "tahap-2/race-lock/"
 },
 "Debit": {
  "b": "t2-ledger",
  "d": "Sisi kiri sebuah jurnal akuntansi; di setiap jurnal total debit sama dengan total kredit, dan akun aset bertambah di sisi debit.",
  "h": "istilah/debit/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-debit",
  "t": "Debit",
  "u": "tahap-2/ledger/"
 },
 "Deny-list": {
  "b": "t4-ssrf",
  "d": "Daftar yang ditolak; yang tidak ada di daftar diterima, jadi daftar itu harus memuat semua yang terlarang.",
  "n": "4.21 SSRF",
  "s": "istilah-deny-list",
  "t": "Deny-list",
  "u": "tahap-4/ssrf/"
 },
 "Double-entry": {
  "b": "t2-ledger",
  "d": "Cara mencatat uang di dua sisi atau lebih: setiap rupiah yang keluar dari satu buku masuk ke buku lain, jadi jumlah catatan satu kejadian selalu nol.",
  "h": "istilah/double-entry/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-double-entry",
  "t": "Double-entry",
  "u": "tahap-2/ledger/"
 },
 "Durable execution": {
  "b": "t5-batch",
  "d": "Cara menjalankan alur panjang dengan mencatat tiap langkah yang selesai, supaya alur dilanjutkan dari titik berhenti sesudah proses mati.",
  "n": "5.21 Batch harian tahan crash",
  "s": "istilah-durable-execution",
  "t": "Durable execution",
  "u": "tahap-5/batch-tahan-crash/"
 },
 "ERD": {
  "b": "t2-skema",
  "d": "Gambar skema database: tabel dengan kolom pentingnya, dan garis untuk setiap foreign key di antara tabel.",
  "h": "istilah/erd/",
  "n": "2.9 Skema data Tahap 2",
  "s": "istilah-erd",
  "t": "ERD (Entity-Relationship Diagram)",
  "u": "tahap-2/skema-data/"
 },
 "ERP": {
  "b": "t2-prd",
  "d": "Perangkat lunak yang mengurus keuangan, pembelian, dan gaji satu perusahaan; di cerita, Nadia datang dari tim ERP Grup Lestari.",
  "n": "2.1 PRD v2",
  "s": "istilah-erp",
  "t": "ERP (Enterprise Resource Planning)",
  "u": "tahap-2/prd-v2/"
 },
 "EXPLAIN": {
  "b": "t2-index",
  "d": "Perintah PostgreSQL yang menampilkan query plan; dengan ANALYZE ia menjalankan query dan mencatat baris dan waktu tiap node.",
  "h": "istilah/explain/",
  "n": "2.17 Index dan query plan",
  "s": "istilah-explain",
  "t": "EXPLAIN",
  "u": "tahap-2/index-query-plan/"
 },
 "Eager loading": {
  "b": "t2-n-plus-1",
  "d": "Memuat data berelasi bersama query induknya, supaya mengakses relasi di dalam loop tidak mengirim query baru.",
  "h": "istilah/eager-loading/",
  "n": "2.16 N+1 query",
  "s": "istilah-eager-loading",
  "t": "Eager loading",
  "u": "tahap-2/n-plus-1/"
 },
 "Endpoint": {
  "b": "B1.1",
  "d": "Pasangan method dan path yang dilayani server, mis. POST /transfers.",
  "n": "1.16 HTTP",
  "s": "istilah-endpoint",
  "t": "Endpoint",
  "u": "tahap-1/http/"
 },
 "Enterprise Resource Planning": {
  "b": "t2-prd",
  "d": "Perangkat lunak yang mengurus keuangan, pembelian, dan gaji satu perusahaan; di cerita, Nadia datang dari tim ERP Grup Lestari.",
  "n": "2.1 PRD v2",
  "s": "istilah-erp",
  "t": "ERP (Enterprise Resource Planning)",
  "u": "tahap-2/prd-v2/"
 },
 "Enumerasi": {
  "b": "t1-idor",
  "d": "Mencoba nilai satu per satu, mis. ID akun 401 sampai 503 atau daftar email, untuk mengetahui data mana yang ada.",
  "n": "1.29 IDOR, enumerasi, dan token di app",
  "s": "istilah-enumerasi",
  "t": "Enumerasi",
  "u": "tahap-1/idor-token-app/"
 },
 "Envelope encryption": {
  "b": "t5-kms",
  "d": "Enkripsi dengan dua kunci: data key mengunci isi file, dan KEK mengunci data key itu. KEK tinggal di KMS, bukan bersama file.",
  "h": "istilah/envelope-encryption/",
  "n": "5.26 Arsip dan envelope encryption",
  "s": "istilah-envelope-encryption",
  "t": "Envelope encryption",
  "u": "tahap-5/arsip-envelope-encryption/"
 },
 "Error budget": {
  "b": "t5-prd",
  "d": "Waktu tidak tersedia yang masih diterima dalam satu periode: 100% dikurangi target ketersediaan, dikalikan lama periode. Target 99,9% per 30 hari memberi 43,2 menit. Anggaran kegagalan adalah nama lain untuk hal yang sama.",
  "n": "5.1 PRD v5",
  "s": "istilah-error-budget",
  "t": "Error budget",
  "u": "tahap-5/prd-v5/"
 },
 "Event sourcing": {
  "b": "t2-adr-ledger",
  "d": "Menyimpan setiap perubahan data sebagai event yang tidak diubah; keadaan sekarang dibangun ulang dari urutan event itu.",
  "h": "istilah/event-sourcing/",
  "n": "2.8 ADR 6 direvisi",
  "s": "istilah-event-sourcing",
  "t": "Event sourcing",
  "u": "tahap-2/adr-ledger/"
 },
 "Eventual consistency": {
  "b": "D3",
  "d": "Data di beberapa tempat boleh berbeda sesaat, tapi akan sama setelah perubahan selesai menyebar.",
  "n": "Replica dan consistency (versi lama)",
  "s": "istilah-eventual-consistency",
  "t": "Eventual consistency",
  "u": "d-system-design/d3-consistency/"
 },
 "Expand-migrate-contract": {
  "b": "E1",
  "d": "Urutan mengubah skema tanpa downtime: tambah yang baru, pindahkan data dan kode, baru hapus yang lama.",
  "h": "istilah/expand-migrate-contract/",
  "n": "1.33 App versi lama",
  "s": "istilah-expand-migrate-contract",
  "t": "Expand-migrate-contract",
  "u": "tahap-1/app-versi-lama/"
 },
 "FCM": {
  "b": "E4",
  "d": "Layanan push notification milik Firebase. Server mengirim pesan ke token perangkat atau ke topic, lalu sistem operasi HP menampilkannya.",
  "n": "Push dan real-time (versi lama)",
  "s": "istilah-fcm",
  "t": "FCM (Firebase Cloud Messaging)",
  "u": "e-mobile/e4-push-real-time/"
 },
 "Failover": {
  "b": "t5-rpo-rto",
  "d": "Memindahkan tugas database utama ke salinannya sesudah primary gagal, termasuk mengenali kegagalan, memutuskan promosi, dan mengarahkan app ke node baru.",
  "n": "5.9 RPO, RTO, dan failover",
  "s": "istilah-failover",
  "t": "Failover",
  "u": "tahap-5/rpo-rto-failover/"
 },
 "Fan-out": {
  "b": "D4b",
  "d": "Menyebarkan satu kejadian ke banyak penerima, mis. satu promo ditulis ke feed setiap pengikut.",
  "n": "Feed dan notifikasi (versi lama)",
  "s": "istilah-fan-out",
  "t": "Fan-out",
  "u": "d-system-design/d4b-feed-notifikasi/"
 },
 "Fencing": {
  "b": "t5-rpo-rto",
  "d": "Menghentikan primary lama sebelum node baru menerima tulisan, supaya tidak ada dua server yang sama-sama merasa primary.",
  "n": "5.9 RPO, RTO, dan failover",
  "s": "istilah-fencing",
  "t": "Fencing",
  "u": "tahap-5/rpo-rto-failover/"
 },
 "FinOps": {
  "b": "t6-m57",
  "d": "Kerangka operasi dan praktik budaya yang memaksimalkan nilai bisnis teknologi lewat kolaborasi tim engineering, keuangan, dan bisnis.",
  "h": "istilah/finops/",
  "n": "6.9 M57",
  "s": "istilah-finops",
  "t": "FinOps",
  "u": "tahap-6/m57-biaya-per-transaksi/"
 },
 "Firebase Cloud Messaging": {
  "b": "E4",
  "d": "Layanan push notification milik Firebase. Server mengirim pesan ke token perangkat atau ke topic, lalu sistem operasi HP menampilkannya.",
  "n": "Push dan real-time (versi lama)",
  "s": "istilah-fcm",
  "t": "FCM (Firebase Cloud Messaging)",
  "u": "e-mobile/e4-push-real-time/"
 },
 "Foreign key": {
  "b": "B2.1",
  "d": "Kolom yang menunjuk primary key tabel lain, dan database menjamin rujukannya ada.",
  "n": "1.12 Data modeling dan relasi",
  "s": "istilah-foreign-key",
  "t": "Foreign key",
  "u": "tahap-1/data-modeling/"
 },
 "GET": {
  "b": "B1.1",
  "d": "Kata kerja request (GET, POST, PUT, PATCH, DELETE) yang menyatakan maksud request terhadap resource.",
  "n": "1.16 HTTP",
  "s": "istilah-http-method",
  "t": "HTTP method",
  "u": "tahap-1/http/"
 },
 "Gateway API": {
  "b": "t5-service",
  "d": "Keluarga jenis API Kubernetes untuk mengatur routing lalu lintas ke service, penerus Ingress API.",
  "h": "istilah/gateway-api/",
  "n": "5.13 Dari modul ke service",
  "s": "istilah-gateway-api",
  "t": "Gateway API",
  "u": "tahap-5/modul-ke-service/"
 },
 "Gateway pembayaran": {
  "b": "t3-jembatan",
  "d": "Layanan pihak ketiga yang menerima pembayaran dari rekening bank, lalu memberi tahu penerimanya bahwa uang sudah masuk.",
  "n": "3.32 Pratinjau PRD v4",
  "s": "istilah-gateway-pembayaran",
  "t": "Gateway pembayaran",
  "u": "tahap-3/jembatan-prd-v4/"
 },
 "GitOps": {
  "b": "t5-tim-infra",
  "d": "Cara mengelola infrastruktur: keadaan yang diinginkan ditulis di repo Git, dan alat menyamakan cluster dengannya.",
  "n": "5.27 Tim dan infra Tahap 5",
  "s": "istilah-gitops",
  "t": "GitOps",
  "u": "tahap-5/tim-infra/"
 },
 "Golden path": {
  "b": "t6-m52",
  "d": "Jalur yang diutamakan dan didukung untuk membangun sesuatu, mis. satu service baru. Halaman 5.27 menyebutnya jalan beraspal.",
  "h": "istilah/golden-path/",
  "n": "6.3 M52",
  "s": "istilah-golden-path",
  "t": "Golden path",
  "u": "tahap-6/m52-template-service/"
 },
 "Golden signals": {
  "b": "t3-observability",
  "d": "Empat angka yang dipantau lebih dulu pada sistem yang dipakai orang: latency, traffic, errors, dan saturation.",
  "h": "istilah/golden-signals/",
  "n": "3.7 Observability",
  "s": "istilah-golden-signals",
  "t": "Golden signals",
  "u": "tahap-3/observability/"
 },
 "Graceful shutdown": {
  "b": "t3-dua-instance",
  "d": "Mematikan proses dengan rapi: berhenti menerima koneksi baru, lalu menunggu request yang sedang jalan selesai sebelum keluar.",
  "n": "3.15 Dua instance di belakang proxy",
  "s": "istilah-graceful-shutdown",
  "t": "Graceful shutdown",
  "u": "tahap-3/dua-instance/"
 },
 "HMAC": {
  "b": "t4-webhook",
  "d": "Nilai yang dihitung dari isi pesan dan rahasia bersama, supaya penerima bisa memeriksa bahwa pesan tidak diubah dan berasal dari pemegang rahasia.",
  "h": "istilah/hmac/",
  "n": "4.7 Webhook masuk",
  "s": "istilah-hmac",
  "t": "HMAC (hash-based message authentication code)",
  "u": "tahap-4/webhook-masuk/"
 },
 "HPA": {
  "b": "t5-service",
  "d": "Pengendali Kubernetes yang menambah atau mengurangi jumlah pod mengikuti metrik, misalnya CPU.",
  "h": "istilah/hpa/",
  "n": "5.13 Dari modul ke service",
  "s": "istilah-hpa",
  "t": "HPA (Horizontal Pod Autoscaler)",
  "u": "tahap-5/modul-ke-service/"
 },
 "HSM": {
  "b": "t5-kms",
  "d": "Perangkat keras yang menyimpan kunci dan menjalankan operasi kunci di dalamnya.",
  "n": "5.26 Arsip dan envelope encryption",
  "s": "istilah-hsm",
  "t": "HSM (hardware security module)",
  "u": "tahap-5/arsip-envelope-encryption/"
 },
 "HSTS": {
  "b": "t3-tls-pinning",
  "d": "Header yang membuat browser memakai https untuk sebuah host selama jangka waktu tertentu, sehingga permintaan http dinaikkan ke https sebelum meninggalkan browser.",
  "h": "istilah/hsts/",
  "n": "3.25 TLS, HSTS, pinning",
  "s": "istilah-hsts",
  "t": "HSTS (HTTP Strict Transport Security)",
  "u": "tahap-3/tls-pinning/"
 },
 "HTTP Strict Transport Security": {
  "b": "t3-tls-pinning",
  "d": "Header yang membuat browser memakai https untuk sebuah host selama jangka waktu tertentu, sehingga permintaan http dinaikkan ke https sebelum meninggalkan browser.",
  "h": "istilah/hsts/",
  "n": "3.25 TLS, HSTS, pinning",
  "s": "istilah-hsts",
  "t": "HSTS (HTTP Strict Transport Security)",
  "u": "tahap-3/tls-pinning/"
 },
 "HTTP method": {
  "b": "B1.1",
  "d": "Kata kerja request (GET, POST, PUT, PATCH, DELETE) yang menyatakan maksud request terhadap resource.",
  "n": "1.16 HTTP",
  "s": "istilah-http-method",
  "t": "HTTP method",
  "u": "tahap-1/http/"
 },
 "Handler": {
  "b": "A2",
  "d": "Fungsi di server yang menerima satu request, memeriksa formatnya, lalu memanggil logika bisnis.",
  "n": "1.5 Perjalanan satu request",
  "s": "istilah-handler",
  "t": "Handler",
  "u": "tahap-1/perjalanan-request/"
 },
 "Handshake TLS": {
  "b": "t3-tls-pinning",
  "d": "Tahap awal koneksi TLS, sebelum byte HTTP pertama: server menunjukkan sertifikatnya dan client memeriksanya.",
  "n": "3.25 TLS, HSTS, pinning",
  "s": "istilah-handshake-tls",
  "t": "Handshake TLS",
  "u": "tahap-3/tls-pinning/"
 },
 "Header": {
  "b": "B1.1",
  "d": "Pasangan nama-nilai di request atau response yang membawa informasi tambahan, mis. token atau tipe konten.",
  "n": "1.16 HTTP",
  "s": "istilah-header",
  "t": "Header",
  "u": "tahap-1/http/"
 },
 "Health check": {
  "b": "t3-dua-instance",
  "d": "Pemeriksaan berkala yang dilakukan proxy atau orkestrator ke tiap instance untuk memutuskan apakah instance itu boleh menerima request.",
  "h": "istilah/health-check/",
  "n": "3.15 Dua instance di belakang proxy",
  "s": "istilah-health-check",
  "t": "Health check",
  "u": "tahap-3/dua-instance/"
 },
 "Hold": {
  "b": "t4-kartu",
  "d": "Dana yang dipisahkan sementara dari saldo untuk satu otorisasi kartu, dicatat sebagai jurnal ke buku sistem dan dilepas saat ditagih, dibatalkan, atau kedaluwarsa.",
  "h": "istilah/hold/",
  "n": "4.23 Kartu virtual",
  "s": "istilah-hold",
  "t": "Hold (dana tertahan)",
  "u": "tahap-4/kartu-virtual/"
 },
 "Horizontal Pod Autoscaler": {
  "b": "t5-service",
  "d": "Pengendali Kubernetes yang menambah atau mengurangi jumlah pod mengikuti metrik, misalnya CPU.",
  "h": "istilah/hpa/",
  "n": "5.13 Dari modul ke service",
  "s": "istilah-hpa",
  "t": "HPA (Horizontal Pod Autoscaler)",
  "u": "tahap-5/modul-ke-service/"
 },
 "IDOR": {
  "b": "t1-idor",
  "d": "Celah saat server memakai ID dari request tanpa bertanya apakah peminta boleh menyentuh data itu. OWASP API Security menyebutnya BOLA.",
  "n": "1.29 IDOR, enumerasi, dan token di app",
  "s": "istilah-idor",
  "t": "IDOR (Insecure Direct Object Reference)",
  "u": "tahap-1/idor-token-app/"
 },
 "IaC": {
  "b": "t4-infra-secret",
  "d": "Infrastruktur, seperti mesin, database, dan alamat jaringan, ditulis sebagai file konfigurasi yang di-review seperti kode, lalu dibuat oleh sebuah alat.",
  "h": "istilah/iac/",
  "n": "4.17 Secret manager, IaC, alamat keluar",
  "s": "istilah-iac",
  "t": "IaC (infrastructure as code)",
  "u": "tahap-4/secret-iac-alamat-keluar/"
 },
 "Idempotency key": {
  "b": "t2-idempotency",
  "d": "Nilai unik yang dibuat app untuk satu aksi, mis. satu kali tekan Bayar, dan dikirim ulang di setiap retry, supaya server mengenali kiriman ulang dan tidak menjalankannya dua kali.",
  "h": "istilah/idempotency-key/",
  "n": "2.14 Retry dan idempotency key",
  "s": "istilah-idempotency-key",
  "t": "Idempotency key",
  "u": "tahap-2/retry-idempotency/"
 },
 "Idempotent": {
  "b": "t2-kursor",
  "d": "Sifat operasi yang hasil akhirnya sama walau dijalankan sekali atau berkali-kali.",
  "n": "2.19 Pagination kursor",
  "s": "istilah-idempotent",
  "t": "Idempotent",
  "u": "tahap-2/pagination-kursor/"
 },
 "Idle in transaction": {
  "b": "t3-observability",
  "d": "Keadaan sesi database yang sudah membuka transaction tetapi sedang tidak menjalankan query, dan menunggu perintah berikutnya dari client.",
  "h": "istilah/idle-in-transaction/",
  "n": "3.7 Observability",
  "s": "istilah-idle-in-transaction",
  "t": "Idle in transaction",
  "u": "tahap-3/observability/"
 },
 "Index sebagian": {
  "b": "t3-skema",
  "d": "Index yang hanya memuat baris yang memenuhi syarat WHERE, sehingga lebih kecil, dan pada unique index hanya baris itu yang dijaga keunikannya.",
  "h": "istilah/index-sebagian/",
  "n": "3.5 Skema data Tahap 3",
  "s": "istilah-index-sebagian",
  "t": "Index sebagian (partial index)",
  "u": "tahap-3/skema-data/"
 },
 "Insecure Direct Object Reference": {
  "b": "t1-idor",
  "d": "Celah saat server memakai ID dari request tanpa bertanya apakah peminta boleh menyentuh data itu. OWASP API Security menyebutnya BOLA.",
  "n": "1.29 IDOR, enumerasi, dan token di app",
  "s": "istilah-idor",
  "t": "IDOR (Insecure Direct Object Reference)",
  "u": "tahap-1/idor-token-app/"
 },
 "Invarian": {
  "b": "C1",
  "d": "Aturan yang harus selalu benar apa pun yang terjadi, mis. transfer tidak mengubah total saldo semua akun.",
  "h": "istilah/invarian/",
  "n": "1.32 Testing",
  "s": "istilah-invarian",
  "t": "Invarian",
  "u": "tahap-1/testing/"
 },
 "Isolation level": {
  "b": "t2-isolation-level",
  "d": "Seberapa banyak perubahan dari transaction lain yang boleh terlihat oleh satu transaction yang sedang berjalan.",
  "h": "istilah/isolation-level/",
  "n": "2.12 Isolation level",
  "s": "istilah-isolation-level",
  "t": "Isolation level",
  "u": "tahap-2/isolation-level/"
 },
 "JSON Web Token": {
  "b": "B5.1",
  "d": "Token berisi data JSON plus signature, sehingga server bisa memeriksa keasliannya tanpa query ke database.",
  "n": "1.27 Authentication",
  "s": "istilah-jwt",
  "t": "JWT (JSON Web Token)",
  "u": "tahap-1/authentication/"
 },
 "JWT": {
  "b": "B5.1",
  "d": "Token berisi data JSON plus signature, sehingga server bisa memeriksa keasliannya tanpa query ke database.",
  "n": "1.27 Authentication",
  "s": "istilah-jwt",
  "t": "JWT (JSON Web Token)",
  "u": "tahap-1/authentication/"
 },
 "Jangkar hash": {
  "b": "t4-audit",
  "d": "Hash dan nomor baris terakhir sebuah log yang disimpan di luar database, supaya pemotongan ekor log bisa ketahuan.",
  "n": "4.25 Back office dan audit log berantai",
  "s": "istilah-jangkar-hash",
  "t": "Jangkar hash",
  "u": "tahap-4/audit-log-back-office/"
 },
 "Jendela tetap": {
  "b": "t3-rate-limit-redis",
  "d": "Cara menghitung batas: hitungan mulai dari nol di awal jendela waktu, naik tiap percobaan, dan dibuang saat jendelanya habis.",
  "h": "istilah/jendela-tetap/",
  "n": "3.17 Rate limit lintas instance dan Redis",
  "s": "istilah-jendela-tetap",
  "t": "Jendela tetap (fixed window)",
  "u": "tahap-3/rate-limit-redis/"
 },
 "Job idempoten": {
  "b": "t2-job-rekonsiliasi",
  "d": "Job yang menghasilkan keadaan akhir yang sama, dijalankan sekali atau berkali-kali dengan input yang sama.",
  "n": "2.26 Job terjadwal dan rekonsiliasi",
  "s": "istilah-job-idempoten",
  "t": "Job idempoten",
  "u": "tahap-2/job-rekonsiliasi/"
 },
 "Job terjadwal": {
  "b": "t2-pencairan",
  "d": "Program di server yang dijalankan jadwal, bukan request user, mis. pencairan warung setiap Jumat 15.00.",
  "h": "istilah/job-terjadwal/",
  "n": "2.5 Fitur pencairan",
  "s": "istilah-job-terjadwal",
  "t": "Job terjadwal",
  "u": "tahap-2/fitur-pencairan/"
 },
 "Jurnal": {
  "b": "t2-ledger",
  "d": "Catatan satu kejadian yang memindahkan uang, berisi dua posting atau lebih (satu baris uang per buku) yang jumlahnya selalu nol.",
  "h": "istilah/jurnal/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-jurnal",
  "t": "Jurnal",
  "u": "tahap-2/ledger/"
 },
 "KEK": {
  "b": "t5-kms",
  "d": "Kunci pembungkus: kunci yang mengenkripsi data key, bukan isi file.",
  "n": "5.26 Arsip dan envelope encryption",
  "s": "istilah-kek",
  "t": "KEK (key encryption key)",
  "u": "tahap-5/arsip-envelope-encryption/"
 },
 "KMS": {
  "b": "t5-kms",
  "d": "Server yang membuat dan menyimpan KEK, dan membuka data key terbungkus bila pemanggilnya punya hak.",
  "h": "istilah/kms/",
  "n": "5.26 Arsip dan envelope encryption",
  "s": "istilah-kms",
  "t": "KMS (key management service)",
  "u": "tahap-5/arsip-envelope-encryption/"
 },
 "Kapasitas worker": {
  "b": "t3-m27",
  "d": "Jumlah baris yang bisa dikirim worker per detik: c pengirim serentak dibagi t detik per pengiriman.",
  "n": "3.26 M27",
  "s": "istilah-kapasitas-worker",
  "t": "Kapasitas worker",
  "u": "tahap-3/m27-hari-promo/"
 },
 "Kebijakan sebagai kode": {
  "b": "t6-residensi",
  "d": "Aturan yang ditulis dalam bahasa deklaratif seperti kode, dengan program yang menanyakan keputusannya ke mesin kebijakan, bukan memuat aturannya sendiri.",
  "h": "istilah/kebijakan-sebagai-kode/",
  "n": "6.8 Keamanan 13",
  "s": "istilah-kebijakan-sebagai-kode",
  "t": "Kebijakan sebagai kode",
  "u": "tahap-6/keamanan-13-data-per-negara/"
 },
 "Kelas queue": {
  "b": "t3-m27",
  "d": "Kolom di baris queue yang menentukan urutan klaim: kelas lebih kecil diklaim lebih dulu, lalu nomor lebih kecil.",
  "n": "3.26 M27",
  "s": "istilah-kelas-queue",
  "t": "Kelas queue",
  "u": "tahap-3/m27-hari-promo/"
 },
 "Kill switch": {
  "b": "t4-kartu",
  "d": "Feature flag yang tugasnya mematikan satu fitur seketika tanpa deploy, mis. menolak semua otorisasi kartu baru.",
  "h": "istilah/kill-switch/",
  "n": "4.23 Kartu virtual",
  "s": "istilah-kill-switch",
  "t": "Kill switch",
  "u": "tahap-4/kartu-virtual/"
 },
 "Kredit": {
  "b": "t2-ledger",
  "d": "Sisi kanan sebuah jurnal akuntansi; di setiap jurnal total kredit sama dengan total debit, dan akun kewajiban bertambah di sisi kredit.",
  "h": "istilah/kredit/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-kredit",
  "t": "Kredit",
  "u": "tahap-2/ledger/"
 },
 "Kubernetes": {
  "b": "t5-service",
  "d": "Sistem yang menjadwalkan pod, yaitu grup container, ke banyak mesin dalam satu cluster.",
  "h": "istilah/kubernetes/",
  "n": "5.13 Dari modul ke service",
  "s": "istilah-kubernetes",
  "t": "Kubernetes",
  "u": "tahap-5/modul-ke-service/"
 },
 "Kunci akun": {
  "b": "t2-m16",
  "d": "Penolakan login sementara pada satu akun sesudah beberapa kali gagal berturut-turut, yang menahan penebak tetapi juga pemilik akun yang sebenarnya.",
  "h": "istilah/kunci-akun/",
  "n": "2.27 M16",
  "s": "istilah-kunci-akun",
  "t": "Kunci akun",
  "u": "tahap-2/m16-akun-terkunci/"
 },
 "Kunci bisnis": {
  "b": "t5-batch",
  "d": "Nilai unik yang dibentuk dari fakta bisnis, mis. jadwal dan nomor angsuran, dan dijaga constraint database tanpa batas umur.",
  "n": "5.21 Batch harian tahan crash",
  "s": "istilah-kunci-bisnis",
  "t": "Kunci bisnis",
  "u": "tahap-5/batch-tahan-crash/"
 },
 "Kuorum": {
  "b": "t6-m55",
  "d": "Jumlah anggota paling sedikit dari satu kelompok yang harus menjawab sebelum sebuah aksi dianggap selesai, mis. n standby pada ANY n di PostgreSQL.",
  "h": "istilah/kuorum/",
  "n": "6.6 M55",
  "s": "istilah-kuorum",
  "t": "Kuorum",
  "u": "tahap-6/m55-wilayah-hilang/"
 },
 "LSN": {
  "b": "t5-lag",
  "d": "Posisi di WAL. Membandingkan LSN primary dan replica menunjukkan apakah replica sudah menerapkan perubahan tertentu.",
  "n": "5.7 Replication lag dan read-your-writes",
  "s": "istilah-lsn",
  "t": "LSN (Log Sequence Number)",
  "u": "tahap-5/replication-lag/"
 },
 "Last-write-wins": {
  "b": "t3-offline",
  "d": "Aturan konflik: dari beberapa perubahan pada hal yang sama, yang tersimpan paling akhir menang dan yang lain dibuang.",
  "h": "istilah/last-write-wins/",
  "n": "3.21 Offline-first dan sinkron",
  "s": "istilah-last-write-wins",
  "t": "Last-write-wins",
  "u": "tahap-3/offline-first/"
 },
 "Latency": {
  "b": "t3-observability",
  "d": "Lama waktu satu request dari dikirim sampai response diterima.",
  "n": "3.7 Observability",
  "s": "istilah-latency",
  "t": "Latency",
  "u": "tahap-3/observability/"
 },
 "Lazy loading": {
  "b": "t2-n-plus-1",
  "d": "Memuat data berelasi baru saat kode pertama kali mengaksesnya, dengan satu query setiap akses.",
  "h": "istilah/lazy-loading/",
  "n": "2.16 N+1 query",
  "s": "istilah-lazy-loading",
  "t": "Lazy loading",
  "u": "tahap-2/n-plus-1/"
 },
 "Lease": {
  "b": "B10.1",
  "d": "Batas waktu satu pekerjaan di queue dipegang satu worker. Kalau worker mati sebelum selesai, pekerjaan diberikan ke worker lain setelah lease habis.",
  "n": "Background job, queue, retry (versi lama)",
  "s": "istilah-lease",
  "t": "Lease",
  "u": "b-fondasi/b10-1-background-job/"
 },
 "Ledger": {
  "b": "t2-saldo-bukan-kolom",
  "d": "Cara mencatat uang dengan menyimpan setiap perpindahan sebagai baris yang tidak diubah; saldo adalah jumlah baris itu, bukan angka yang ditimpa.",
  "h": "istilah/ledger/",
  "n": "2.6 Kenapa saldo bukan kolom",
  "s": "istilah-ledger",
  "t": "Ledger",
  "u": "tahap-2/saldo-bukan-kolom/"
 },
 "Load balancer": {
  "b": "D2",
  "d": "Komponen yang membagi request ke beberapa instance server yang sama.",
  "n": "Scaling (versi lama)",
  "s": "istilah-load-balancer",
  "t": "Load balancer",
  "u": "d-system-design/d2-scaling/"
 },
 "Lock": {
  "b": "t2-race-lock",
  "d": "Tanda di database bahwa satu transaction sedang memakai baris atau tabel, sehingga transaction lain harus menunggu.",
  "h": "istilah/lock/",
  "n": "2.11 Race condition",
  "s": "istilah-lock",
  "t": "Lock",
  "u": "tahap-2/race-lock/"
 },
 "Log": {
  "b": "t3-observability",
  "d": "Catatan kejadian per request atau per peristiwa, ditulis aplikasi untuk dibaca saat menyelidiki masalah.",
  "n": "3.7 Observability",
  "s": "istilah-log",
  "t": "Log",
  "u": "tahap-3/observability/"
 },
 "Log Sequence Number": {
  "b": "t5-lag",
  "d": "Posisi di WAL. Membandingkan LSN primary dan replica menunjukkan apakah replica sudah menerapkan perubahan tertentu.",
  "n": "5.7 Replication lag dan read-your-writes",
  "s": "istilah-lsn",
  "t": "LSN (Log Sequence Number)",
  "u": "tahap-5/replication-lag/"
 },
 "Lost update": {
  "b": "t2-race-lock",
  "d": "Perubahan yang hilang karena dua transaction membaca nilai lama yang sama lalu saling menimpa.",
  "n": "2.11 Race condition",
  "s": "istilah-lost-update",
  "t": "Lost update",
  "u": "tahap-2/race-lock/"
 },
 "MCP": {
  "b": "t4-audit",
  "d": "Protokol tempat sebuah client, misalnya agen berbasis model bahasa, memanggil alat milik server.",
  "h": "istilah/mcp/",
  "n": "4.25 Back office dan audit log berantai",
  "s": "istilah-mcp",
  "t": "MCP (Model Context Protocol)",
  "u": "tahap-4/audit-log-back-office/"
 },
 "MITM": {
  "b": "t3-m26",
  "d": "Penyerang yang berdiri di antara client dan server, lalu membaca atau mengubah lalu lintas di antara keduanya.",
  "n": "3.24 M26",
  "s": "istilah-mitm",
  "t": "MITM (man-in-the-middle)",
  "u": "tahap-3/m26-transfer-bukan-budi/"
 },
 "MVCC": {
  "b": "t2-isolation-level",
  "d": "Cara database menyimpan beberapa versi baris, supaya pembaca tidak perlu menunggu penulis.",
  "n": "2.12 Isolation level",
  "s": "istilah-mvcc",
  "t": "MVCC (Multi-Version Concurrency Control)",
  "u": "tahap-2/isolation-level/"
 },
 "Merchant": {
  "b": "t3-jembatan",
  "d": "Pihak yang menerima pembayaran lewat Rekeningo. Di Tahap 1 sampai 3 merchant adalah warung.",
  "n": "3.32 Pratinjau PRD v4",
  "s": "istilah-merchant",
  "t": "Merchant",
  "u": "tahap-3/jembatan-prd-v4/"
 },
 "Merge queue": {
  "b": "t5-m44",
  "d": "Queue di GitHub yang menggabungkan pull request ke branch yang ramai sesudah pemeriksaannya lolos, dengan memeriksa tiap perubahan bersama perubahan di depannya.",
  "h": "istilah/merge-queue/",
  "n": "5.12 M44",
  "s": "istilah-merge-queue",
  "t": "Merge queue",
  "u": "tahap-5/m44-rilis-menunggu-lima-tim/"
 },
 "Metode idempoten": {
  "b": "t2-kursor",
  "d": "Metode HTTP yang efeknya di server sama untuk satu request atau banyak request identik: PUT, DELETE, dan semua metode safe seperti GET.",
  "h": "istilah/metode-idempoten/",
  "n": "2.19 Pagination kursor",
  "s": "istilah-metode-idempoten",
  "t": "Metode idempoten",
  "u": "tahap-2/pagination-kursor/"
 },
 "Metric": {
  "b": "t3-observability",
  "d": "Angka yang dihitung terus-menerus, mis. jumlah request per detik atau persentase error.",
  "n": "3.7 Observability",
  "s": "istilah-metric",
  "t": "Metric",
  "u": "tahap-3/observability/"
 },
 "Microservice": {
  "b": "B7.2",
  "d": "Gaya arsitektur yang memecah backend jadi beberapa service kecil yang di-deploy terpisah dan saling memanggil lewat jaringan.",
  "n": "Modular monolith (versi lama)",
  "s": "istilah-microservice",
  "t": "Microservice",
  "u": "b-fondasi/b7-2-batas-modul/"
 },
 "Middleware": {
  "b": "B7.1",
  "d": "Fungsi yang dijalankan sebelum atau sesudah semua handler, mis. pemeriksa token atau pencatat log.",
  "n": "1.21 Lapisan dasar",
  "s": "istilah-middleware",
  "t": "Middleware",
  "u": "tahap-1/lapisan-dasar/"
 },
 "Migration": {
  "b": "B4.1",
  "d": "File berurutan yang mengubah skema database, disimpan dan direview seperti kode.",
  "n": "1.25 Migration",
  "s": "istilah-migration",
  "t": "Migration",
  "u": "tahap-1/migration/"
 },
 "Minor unit": {
  "b": "t6-m56",
  "d": "Satuan terkecil sebuah mata uang. Jumlah disimpan sebagai bilangan bulat dalam satuan itu, mis. 1.000 untuk 10,00 pada mata uang dua desimal.",
  "n": "6.7 M56",
  "s": "istilah-minor-unit",
  "t": "Minor unit",
  "u": "tahap-6/m56-jurnal-tukar/"
 },
 "Model Context Protocol": {
  "b": "t4-audit",
  "d": "Protokol tempat sebuah client, misalnya agen berbasis model bahasa, memanggil alat milik server.",
  "h": "istilah/mcp/",
  "n": "4.25 Back office dan audit log berantai",
  "s": "istilah-mcp",
  "t": "MCP (Model Context Protocol)",
  "u": "tahap-4/audit-log-back-office/"
 },
 "Modular monolith": {
  "b": "t4-modul",
  "d": "Satu aplikasi yang di-deploy sebagai satu unit, tapi kodenya dibagi ke modul dengan batas yang tegas.",
  "h": "istilah/modular-monolith/",
  "n": "4.13 Modular monolith",
  "s": "istilah-modular-monolith",
  "t": "Modular monolith",
  "u": "tahap-4/modular-monolith/"
 },
 "Monolith": {
  "b": "A1",
  "d": "Satu aplikasi backend yang memuat semua fitur dan di-deploy sebagai satu unit.",
  "n": "1.3 Apa yang dikerjakan backend",
  "s": "istilah-monolith",
  "t": "Monolith",
  "u": "tahap-1/apa-yang-dikerjakan-backend/"
 },
 "Multi-region": {
  "b": "t6-m55",
  "d": "Menjalankan satu sistem di lebih dari satu wilayah (region), yaitu lokasi geografis dengan pusat data. Pada aktif-pasif satu wilayah melayani dan lainnya menunggu failover; pada aktif-aktif semua melayani.",
  "h": "istilah/multi-region/",
  "n": "6.6 M55",
  "s": "istilah-multi-region",
  "t": "Multi-region",
  "u": "tahap-6/m55-wilayah-hilang/"
 },
 "N+1": {
  "b": "t2-n-plus-1",
  "d": "Pola satu query untuk daftar lalu satu query lagi untuk setiap item di daftar itu.",
  "h": "istilah/n-1-query/",
  "n": "2.16 N+1 query",
  "s": "istilah-n-1-query",
  "t": "N+1 query",
  "u": "tahap-2/n-plus-1/"
 },
 "N+1 query": {
  "b": "t2-n-plus-1",
  "d": "Pola satu query untuk daftar lalu satu query lagi untuk setiap item di daftar itu.",
  "h": "istilah/n-1-query/",
  "n": "2.16 N+1 query",
  "s": "istilah-n-1-query",
  "t": "N+1 query",
  "u": "tahap-2/n-plus-1/"
 },
 "NetworkPolicy": {
  "b": "t5-m47",
  "d": "Sumber daya Kubernetes yang mengatur pod, namespace, dan blok IP mana yang boleh menyambung ke sebuah pod, dan hanya berefek bila jaringan cluster menegakkannya.",
  "h": "istilah/networkpolicy/",
  "n": "5.18 M47",
  "s": "istilah-networkpolicy",
  "t": "NetworkPolicy",
  "u": "tahap-5/m47-pod-membuat-jurnal/"
 },
 "Nonce": {
  "b": "t5-waf",
  "d": "Nilai sekali pakai yang tidak boleh berulang. Di tanda tangan pesan, penerima menolak pesan bila nilainya muncul dua kali. Di AES-GCM, nonce acak 96 bit tidak boleh berulang untuk kunci yang sama.",
  "h": "istilah/nonce/",
  "n": "5.25 Pintu untuk pihak luar",
  "s": "istilah-nonce",
  "t": "Nonce",
  "u": "tahap-5/pintu-mitra-waf/"
 },
 "Nonrepeatable read": {
  "b": "t2-isolation-level",
  "d": "Anomali: baris yang sama dibaca dua kali dalam satu transaction dan nilainya berbeda, karena transaction lain sudah commit perubahan.",
  "n": "2.12 Isolation level",
  "s": "istilah-nonrepeatable-read",
  "t": "Nonrepeatable read",
  "u": "tahap-2/isolation-level/"
 },
 "OAuth 2.0": {
  "b": "B5.2",
  "d": "Standar untuk memberi aplikasi akses terbatas ke akun user di layanan lain tanpa memberikan password.",
  "n": "OAuth dan login sosial (versi lama)",
  "s": "istilah-oauth-2-0",
  "t": "OAuth 2.0",
  "u": "b-fondasi/b5-2-oauth-oidc/"
 },
 "OIDC": {
  "b": "B5.2",
  "d": "Lapisan di atas OAuth 2.0 untuk login, yang memberi tahu aplikasi siapa user-nya.",
  "n": "OAuth dan login sosial (versi lama)",
  "s": "istilah-oidc",
  "t": "OIDC (OpenID Connect)",
  "u": "b-fondasi/b5-2-oauth-oidc/"
 },
 "ORM": {
  "b": "t2-n-plus-1",
  "d": "Library yang memetakan tabel database ke objek di kode, sehingga query ditulis sebagai pemanggilan method, mis. Eloquent di Laravel atau ORM bawaan Django.",
  "h": "istilah/orm/",
  "n": "2.16 N+1 query",
  "s": "istilah-orm",
  "t": "ORM (Object-Relational Mapping)",
  "u": "tahap-2/n-plus-1/"
 },
 "Object storage": {
  "b": "B11.2",
  "d": "Layanan penyimpanan file besar per objek, diakses lewat HTTP, mis. layanan kompatibel S3.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-object-storage",
  "t": "Object storage",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "Offline-first": {
  "b": "t3-offline",
  "d": "Desain app yang menyimpan perubahan di HP dulu, lalu menyinkronkannya ke server saat sinyal ada.",
  "n": "3.21 Offline-first dan sinkron",
  "s": "istilah-offline-first",
  "t": "Offline-first",
  "u": "tahap-3/offline-first/"
 },
 "On-call": {
  "b": "t3-tim-infra",
  "d": "Giliran jaga: satu orang dalam tim menerima alert dan menanganinya selama satu giliran, mis. satu minggu. Rotasi bisa memakai dua penjaga sekaligus, primer dan sekunder.",
  "h": "istilah/on-call/",
  "n": "3.27 Tim dan infra Tahap 3",
  "s": "istilah-on-call",
  "t": "On-call",
  "u": "tahap-3/tim-infra/"
 },
 "On-prem": {
  "b": "t5-onprem",
  "d": "Perangkat dan jaringan milik PT sendiri yang dijalankan di ruang milik PT. Bila ruangnya sewaan, disebut colo.",
  "h": "istilah/on-prem/",
  "n": "5.28 On-prem lawan cloud",
  "s": "istilah-on-prem",
  "t": "On-prem (on-premises)",
  "u": "tahap-5/on-prem-lawan-cloud/"
 },
 "OpenAPI": {
  "b": "B1.4",
  "d": "Format standar untuk menulis kontrak API (endpoint, request, response) yang bisa dibaca manusia dan mesin.",
  "n": "1.18 Kontrak OpenAPI dan ADR 3",
  "s": "istilah-openapi",
  "t": "OpenAPI",
  "u": "tahap-1/kontrak-openapi/"
 },
 "OpenID Connect": {
  "b": "B5.2",
  "d": "Lapisan di atas OAuth 2.0 untuk login, yang memberi tahu aplikasi siapa user-nya.",
  "n": "OAuth dan login sosial (versi lama)",
  "s": "istilah-oidc",
  "t": "OIDC (OpenID Connect)",
  "u": "b-fondasi/b5-2-oauth-oidc/"
 },
 "Optimistic lock": {
  "b": "t2-race-lock",
  "d": "Cara mencegah lost update dengan mengecek nomor versi saat menulis, tanpa mengunci baris saat membaca.",
  "h": "istilah/optimistic-lock/",
  "n": "2.11 Race condition",
  "s": "istilah-optimistic-lock",
  "t": "Optimistic lock",
  "u": "tahap-2/race-lock/"
 },
 "Outbox": {
  "b": "t3-outbox",
  "d": "Tabel tempat event ditulis dalam transaction yang sama dengan perubahan data, lalu dikirim oleh worker.",
  "h": "istilah/outbox/",
  "n": "3.9 Outbox transaksional dan worker",
  "s": "istilah-outbox",
  "t": "Outbox",
  "u": "tahap-3/outbox-worker/"
 },
 "Output encoding": {
  "b": "t3-m25",
  "d": "Mengubah teks yang akan ditulis ke halaman supaya tanda khusus HTML tampil sebagai teks dan tidak dibaca sebagai markup.",
  "n": "3.22 M25",
  "s": "istilah-output-encoding",
  "t": "Output encoding",
  "u": "tahap-3/m25-kotak-peringatan/"
 },
 "Over-fetching": {
  "b": "t2-payload",
  "d": "Response yang mengirim lebih banyak kolom atau baris daripada yang dipakai layar.",
  "h": "istilah/over-fetching/",
  "n": "2.20 Ukuran payload dan kuota HP",
  "s": "istilah-over-fetching",
  "t": "Over-fetching",
  "u": "tahap-2/ukuran-payload/"
 },
 "PATCH": {
  "b": "B1.1",
  "d": "Kata kerja request (GET, POST, PUT, PATCH, DELETE) yang menyatakan maksud request terhadap resource.",
  "n": "1.16 HTTP",
  "s": "istilah-http-method",
  "t": "HTTP method",
  "u": "tahap-1/http/"
 },
 "PKCE": {
  "b": "B5.2",
  "d": "Tambahan pada alur OAuth untuk app mobile yang mencegah authorization code dipakai oleh aplikasi lain.",
  "n": "OAuth dan login sosial (versi lama)",
  "s": "istilah-pkce",
  "t": "PKCE",
  "u": "b-fondasi/b5-2-oauth-oidc/"
 },
 "POST": {
  "b": "B1.1",
  "d": "Kata kerja request (GET, POST, PUT, PATCH, DELETE) yang menyatakan maksud request terhadap resource.",
  "n": "1.16 HTTP",
  "s": "istilah-http-method",
  "t": "HTTP method",
  "u": "tahap-1/http/"
 },
 "PUT": {
  "b": "B1.1",
  "d": "Kata kerja request (GET, POST, PUT, PATCH, DELETE) yang menyatakan maksud request terhadap resource.",
  "n": "1.16 HTTP",
  "s": "istilah-http-method",
  "t": "HTTP method",
  "u": "tahap-1/http/"
 },
 "Pagination": {
  "b": "t2-kursor",
  "d": "Membagi daftar panjang menjadi potongan kecil yang diminta satu per satu.",
  "h": "istilah/pagination/",
  "n": "2.19 Pagination kursor",
  "s": "istilah-pagination",
  "t": "Pagination",
  "u": "tahap-2/pagination-kursor/"
 },
 "Pagination kursor": {
  "b": "t2-kursor",
  "d": "Pagination yang meminta baris sesudah nilai urutan baris terakhir yang sudah tampil, bukan halaman ke-N, jadi tetap stabil saat baris baru masuk.",
  "h": "istilah/pagination-kursor/",
  "n": "2.19 Pagination kursor",
  "s": "istilah-pagination-kursor",
  "t": "Pagination kursor (keyset)",
  "u": "tahap-2/pagination-kursor/"
 },
 "Partisi": {
  "b": "D2",
  "d": "Satu bagian dari kumpulan data yang dibagi supaya tiap bagian dikelola terpisah. Di database: satu bagian tabel besar, mis. per bulan. Di Kafka: satu log berurutan dalam satu topik, dibaca tepat satu consumer dalam tiap consumer group pada satu waktu.",
  "n": "Scaling (versi lama)",
  "s": "istilah-partisi",
  "t": "Partisi",
  "u": "d-system-design/d2-scaling/"
 },
 "Partisi topik": {
  "b": "t5-fanout",
  "d": "Log berurutan di dalam satu topik Kafka, dibaca tepat satu consumer dalam tiap consumer group pada satu waktu.",
  "n": "5.15 Fan-out dan event streaming",
  "s": "istilah-partisi-topik",
  "t": "Partisi topik",
  "u": "tahap-5/fan-out/"
 },
 "Partitioning": {
  "b": "D2",
  "d": "Membagi satu tabel besar jadi beberapa partisi di database yang sama, mis. per bulan, supaya query dan arsip hanya menyentuh sebagian data.",
  "n": "Scaling (versi lama)",
  "s": "istilah-partitioning",
  "t": "Partitioning",
  "u": "d-system-design/d2-scaling/"
 },
 "Pasangan wilayah": {
  "b": "t6-m55",
  "d": "Wilayah kedua yang dipasangkan dengan satu wilayah utama sebagai tempat salinan dan tujuan failover-nya. Ini nama pilihan Rekeningo, bukan istilah baku.",
  "n": "6.6 M55",
  "s": "istilah-pasangan-wilayah",
  "t": "Pasangan wilayah",
  "u": "tahap-6/m55-wilayah-hilang/"
 },
 "Passkey": {
  "b": "t3-xss-csrf",
  "d": "Nama populer untuk kredensial WebAuthn yang disimpan di sisi client dan dipakai login tanpa password: authenticator di perangkat user membuat satu pasang kunci untuk satu situs, dan situs itu mengaitkan kunci publiknya dengan akun.",
  "h": "istilah/passkey/",
  "n": "3.23 XSS, CSRF, cookie sesi, passkey",
  "s": "istilah-passkey",
  "t": "Passkey (WebAuthn)",
  "u": "tahap-3/xss-csrf-cookie/"
 },
 "Payload": {
  "b": "t2-payload",
  "d": "Isi data yang dikirim di body request atau response, biasanya JSON.",
  "n": "2.20 Ukuran payload dan kuota HP",
  "s": "istilah-payload",
  "t": "Payload",
  "u": "tahap-2/ukuran-payload/"
 },
 "PgBouncer": {
  "b": "t3-adr-33",
  "d": "Pooler koneksi PostgreSQL yang menampung banyak koneksi client dan meminjamkan sedikit koneksi ke database, dengan beberapa fitur sesi yang tidak berjalan di mode transaction.",
  "h": "istilah/pgbouncer/",
  "n": "3.30 ADR 33",
  "s": "istilah-pgbouncer",
  "t": "PgBouncer",
  "u": "tahap-3/sengaja-belum/"
 },
 "Phantom read": {
  "b": "t2-isolation-level",
  "d": "Anomali: query yang sama dalam satu transaction mengembalikan kumpulan baris berbeda, karena transaction lain menambah atau menghapus baris.",
  "n": "2.12 Isolation level",
  "s": "istilah-phantom-read",
  "t": "Phantom read",
  "u": "tahap-2/isolation-level/"
 },
 "Polling": {
  "b": "E4",
  "d": "App menanyakan status ke server berulang kali dengan jeda tetap.",
  "n": "Push dan real-time (versi lama)",
  "s": "istilah-polling",
  "t": "Polling",
  "u": "e-mobile/e4-push-real-time/"
 },
 "Posting": {
  "b": "t2-ledger",
  "d": "Satu baris uang di dalam jurnal untuk satu buku: negatif bila uang keluar, positif bila masuk; saldo buku adalah jumlah posting-nya.",
  "h": "istilah/posting/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-posting",
  "t": "Posting",
  "u": "tahap-2/ledger/"
 },
 "Presigned URL": {
  "b": "t4-storage",
  "d": "URL ke satu objek di penyimpanan yang sudah ditandatangani pemilik kredensial, sehingga pemegangnya bisa memakainya sampai umurnya habis.",
  "h": "istilah/presigned-url/",
  "n": "4.15 File identitas dan presigned URL",
  "s": "istilah-presigned-url",
  "t": "Presigned URL",
  "u": "tahap-4/object-storage-presigned/"
 },
 "Primary": {
  "b": "t5-read-replica",
  "d": "Database utama yang menerima semua perintah tulis; replica menyalin perubahan dari primary.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-primary",
  "t": "Primary",
  "u": "tahap-5/read-replica/"
 },
 "Primary key": {
  "b": "B2.1",
  "d": "Kolom yang nilainya unik dan dipakai untuk mengenali satu baris.",
  "n": "1.12 Data modeling dan relasi",
  "s": "istilah-primary-key",
  "t": "Primary key",
  "u": "tahap-1/data-modeling/"
 },
 "Problem Details": {
  "b": "B6",
  "d": "Format error JSON standar dari RFC 9457, dengan field seperti type, title, status, dan detail.",
  "n": "1.15 Validation dua lapis dan format error",
  "s": "istilah-problem-details",
  "t": "Problem Details",
  "u": "tahap-1/validation-error/"
 },
 "Produk data": {
  "b": "t6-m53",
  "d": "Data yang disediakan satu domain untuk tim lain dan dirawat seperti produk, dengan pemakainya diperlakukan seperti pelanggan. Dalam data mesh, istilah ini untuk data analitik.",
  "n": "6.4 M53",
  "s": "istilah-produk-data",
  "t": "Produk data",
  "u": "tahap-6/m53-laporan-kosong/"
 },
 "Promosi": {
  "b": "t5-rpo-rto",
  "d": "Mengubah standby menjadi server yang menerima tulisan, di PostgreSQL dengan pg_promote() atau pg_ctl promote.",
  "n": "5.9 RPO, RTO, dan failover",
  "s": "istilah-promosi",
  "t": "Promosi",
  "u": "tahap-5/rpo-rto-failover/"
 },
 "Proxy": {
  "b": "B11.2",
  "d": "Program perantara yang meneruskan request antara client dan server. Proxy milik backend menambahkan hal yang tidak boleh dipegang client, mis. credential; proxy di laptop penguji dipakai untuk melihat dan mengubah request.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-proxy",
  "t": "Proxy",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "Proxy keluar": {
  "b": "t4-infra-secret",
  "d": "Proxy dengan alamat tetap yang dilewati panggilan keluar ke vendor, supaya vendor yang memakai allowlist selalu melihat satu alamat.",
  "h": "istilah/proxy-keluar/",
  "n": "4.17 Secret manager, IaC, alamat keluar",
  "s": "istilah-proxy-keluar",
  "t": "Proxy keluar (egress proxy)",
  "u": "tahap-4/secret-iac-alamat-keluar/"
 },
 "Pseudonim": {
  "b": "t6-residensi",
  "d": "Pengenal pengganti yang dipasang menggantikan pengenal asli seseorang atau perangkat, supaya identitas aslinya tersembunyi.",
  "h": "istilah/pseudonim/",
  "n": "6.8 Keamanan 13",
  "s": "istilah-pseudonim",
  "t": "Pseudonim",
  "u": "tahap-6/keamanan-13-data-per-negara/"
 },
 "Pull request review": {
  "b": "t2-tim-infra",
  "d": "Satu orang selain penulis membaca perubahan di pull request, lalu menyetujuinya atau meminta perbaikan sebelum perubahan digabung.",
  "h": "istilah/pull-request-review/",
  "n": "2.24 Tim dan infra Tahap 2",
  "s": "istilah-pull-request-review",
  "t": "Pull request review",
  "u": "tahap-2/tim-infra/"
 },
 "QR statis dan dinamis": {
  "b": "t4-qr",
  "d": "QR statis dicetak sekali dan dipakai berulang dengan nominal diisi pembeli; QR dinamis dibuat per pembayaran, nominalnya terikat, dan hanya sekali bayar.",
  "h": "istilah/qr-statis-dan-dinamis/",
  "n": "4.19 QR pembayaran",
  "s": "istilah-qr-statis-dan-dinamis",
  "t": "QR statis dan dinamis",
  "u": "tahap-4/qr-pembayaran/"
 },
 "Query plan": {
  "b": "t2-index",
  "d": "Rencana langkah yang dipilih database untuk menjalankan satu query, dilihat dengan EXPLAIN.",
  "h": "istilah/query-plan/",
  "n": "2.17 Index dan query plan",
  "s": "istilah-query-plan",
  "t": "Query plan",
  "u": "tahap-2/index-query-plan/"
 },
 "Queue": {
  "b": "t3-outbox",
  "d": "Daftar pekerjaan yang menunggu diproses oleh worker, satu per satu atau paralel.",
  "n": "3.9 Outbox transaksional dan worker",
  "s": "istilah-queue",
  "t": "Queue",
  "u": "tahap-3/outbox-worker/"
 },
 "RBAC": {
  "b": "B5.3",
  "d": "Authorization berdasarkan peran, mis. hanya peran admin yang boleh membekukan akun.",
  "n": "1.28 Authorization",
  "s": "istilah-rbac",
  "t": "RBAC (Role-Based Access Control)",
  "u": "tahap-1/authorization/"
 },
 "RLS": {
  "b": "B5.3",
  "d": "Fitur PostgreSQL yang menyaring baris berdasarkan aturan per user, dijalankan di dalam database.",
  "n": "1.28 Authorization",
  "s": "istilah-rls",
  "t": "RLS (Row Level Security)",
  "u": "tahap-1/authorization/"
 },
 "ROLLBACK": {
  "b": "B3.1",
  "d": "Perintah yang membatalkan semua perubahan sejak BEGIN.",
  "n": "1.23 Transaction",
  "s": "istilah-rollback",
  "t": "ROLLBACK",
  "u": "tahap-1/transaction/"
 },
 "RPO": {
  "b": "t5-prd",
  "d": "Titik waktu terakhir yang harus bisa dipulihkan sesudah gangguan, jadi data terakhir yang boleh hilang. RPO nol berarti transaksi yang sudah dijawab sukses tidak boleh hilang.",
  "n": "5.1 PRD v5",
  "s": "istilah-rpo",
  "t": "RPO (recovery point objective)",
  "u": "tahap-5/prd-v5/"
 },
 "RTO": {
  "b": "t5-prd",
  "d": "Lama waktu paling lama yang boleh dipakai sampai sistem pulih sesudah gangguan.",
  "n": "5.1 PRD v5",
  "s": "istilah-rto",
  "t": "RTO (recovery time objective)",
  "u": "tahap-5/prd-v5/"
 },
 "Race condition": {
  "b": "t2-race-lock",
  "d": "Hasil yang bergantung pada urutan dua proses yang berjalan bersamaan.",
  "h": "istilah/race-condition/",
  "n": "2.11 Race condition",
  "s": "istilah-race-condition",
  "t": "Race condition",
  "u": "tahap-2/race-lock/"
 },
 "Rate limit": {
  "b": "C4",
  "d": "Batas jumlah request per waktu dari satu sumber, mis. lima percobaan login per menit.",
  "n": "Security dasar dan rate limit (versi lama)",
  "s": "istilah-rate-limit",
  "t": "Rate limit",
  "u": "c-operasional/c4-security-dasar/"
 },
 "Read Committed": {
  "b": "t2-isolation-level",
  "d": "Isolation level bawaan PostgreSQL: setiap perintah membaca data yang sudah COMMIT saat perintah itu mulai, jadi dua perintah bisa membaca keadaan berbeda.",
  "h": "istilah/read-committed/",
  "n": "2.12 Isolation level",
  "s": "istilah-read-committed",
  "t": "Read Committed",
  "u": "tahap-2/isolation-level/"
 },
 "Read replica": {
  "b": "t5-read-replica",
  "d": "Salinan database yang hanya melayani baca dan bisa tertinggal dari database utama.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-read-replica",
  "t": "Read replica",
  "u": "tahap-5/read-replica/"
 },
 "Read-your-writes": {
  "b": "t5-lag",
  "d": "Jaminan bahwa user langsung melihat perubahan yang baru ditulisnya, walau bacaan biasa dilayani replica yang tertinggal.",
  "n": "5.7 Replication lag dan read-your-writes",
  "s": "istilah-read-your-writes",
  "t": "Read-your-writes",
  "u": "tahap-5/replication-lag/"
 },
 "Rekonsiliasi": {
  "b": "t4-rekonsiliasi",
  "d": "Mencocokkan catatan sendiri dengan catatan pihak lain, order demi order, lalu mencatat selisihnya sebagai insiden bernomor, bukan mengoreksinya dengan tangan.",
  "h": "istilah/rekonsiliasi/",
  "n": "4.9 Rekonsiliasi dengan gateway",
  "s": "istilah-rekonsiliasi",
  "t": "Rekonsiliasi",
  "u": "tahap-4/rekonsiliasi-gateway/"
 },
 "Repeatable Read": {
  "b": "t2-isolation-level",
  "d": "Isolation level yang memakai satu snapshot untuk seluruh transaction, diambil saat perintah pertama; transaction yang menulis bisa ditolak SQLSTATE 40001.",
  "h": "istilah/repeatable-read/",
  "n": "2.12 Isolation level",
  "s": "istilah-repeatable-read",
  "t": "Repeatable Read",
  "u": "tahap-2/isolation-level/"
 },
 "Replication lag": {
  "b": "t5-lag",
  "d": "Jeda antara perubahan di database utama dan munculnya perubahan itu di replica.",
  "n": "5.7 Replication lag dan read-your-writes",
  "s": "istilah-replication-lag",
  "t": "Replication lag",
  "u": "tahap-5/replication-lag/"
 },
 "Residensi data": {
  "b": "t6-residensi",
  "d": "Penetapan wilayah tempat data tertentu boleh disimpan dan diproses, termasuk salinannya seperti standby dan backup. Rumusan penulis, [perlu verifikasi].",
  "h": "istilah/residensi-data/",
  "n": "6.8 Keamanan 13",
  "s": "istilah-residensi-data",
  "t": "Residensi data",
  "u": "tahap-6/keamanan-13-data-per-negara/"
 },
 "Retry": {
  "b": "t2-idempotency",
  "d": "Mengirim ulang request yang gagal atau tidak dijawab.",
  "h": "istilah/retry/",
  "n": "2.14 Retry dan idempotency key",
  "s": "istilah-retry",
  "t": "Retry",
  "u": "tahap-2/retry-idempotency/"
 },
 "Reverse proxy": {
  "b": "B11.2",
  "d": "Server di depan aplikasi yang menerima request dari internet lalu meneruskannya, sambil mengurus hal bersama seperti TLS dan kompresi.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-reverse-proxy",
  "t": "Reverse proxy",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "Rolling deploy": {
  "b": "C3",
  "d": "Mengganti instance satu per satu, supaya selalu ada instance yang melayani request.",
  "n": "1.31 Deployment dan rollback",
  "s": "istilah-rolling-deploy",
  "t": "Rolling deploy",
  "u": "tahap-1/deployment-rollback/"
 },
 "Round trip": {
  "b": "B11.2",
  "d": "Satu kali bolak-balik request dan response antara app dan server. Di jaringan seluler, setiap round trip menambah latency.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-round-trip",
  "t": "Round trip",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "Router": {
  "b": "B1.1",
  "d": "Bagian framework yang mencocokkan method dan path request dengan handler yang tepat.",
  "n": "1.16 HTTP",
  "s": "istilah-router",
  "t": "Router",
  "u": "tahap-1/http/"
 },
 "Router database": {
  "b": "t5-read-replica",
  "d": "Bagian framework web yang memilih koneksi database untuk tiap query, mis. primary untuk tulis dan replica untuk baca. Di Django namanya database router.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-router-database",
  "t": "Router database",
  "u": "tahap-5/read-replica/"
 },
 "Row Level Security": {
  "b": "B5.3",
  "d": "Fitur PostgreSQL yang menyaring baris berdasarkan aturan per user, dijalankan di dalam database.",
  "n": "1.28 Authorization",
  "s": "istilah-rls",
  "t": "RLS (Row Level Security)",
  "u": "tahap-1/authorization/"
 },
 "Rumpun jaga": {
  "b": "t6-tim-infra",
  "d": "Kelompok beberapa tim yang berbagi satu rotasi on-call, jadi orang dalam rotasi lebih banyak daripada satu tim. Ini nama pilihan Rekeningo, bukan istilah baku.",
  "h": "istilah/rumpun-jaga/",
  "n": "6.10 Tim dan infra Tahap 6",
  "s": "istilah-rumpun-jaga",
  "t": "Rumpun jaga",
  "u": "tahap-6/tim-infra/"
 },
 "SAN": {
  "b": "t5-mtls",
  "d": "Daftar nama di sertifikat X.509 yang disahkan CA, misalnya nama DNS, dan dipakai ledger sebagai identitas pemanggil.",
  "h": "istilah/san/",
  "n": "5.19 mTLS antar service",
  "s": "istilah-san",
  "t": "SAN (Subject Alternative Name)",
  "u": "tahap-5/mtls-antar-service/"
 },
 "SELECT FOR UPDATE": {
  "b": "t2-race-lock",
  "d": "Perintah SQL yang membaca baris sekaligus menguncinya sampai transaction selesai, sehingga transaction lain yang mau mengubah atau mengunci baris itu menunggu.",
  "h": "istilah/select-for-update/",
  "n": "2.11 Race condition",
  "s": "istilah-select-for-update",
  "t": "SELECT FOR UPDATE",
  "u": "tahap-2/race-lock/"
 },
 "SKIP LOCKED": {
  "b": "t3-klaim-baris",
  "d": "Opsi FOR UPDATE yang melewati baris yang sudah dikunci transaction lain, bukan menunggunya.",
  "h": "istilah/skip-locked/",
  "n": "3.11 Klaim per baris",
  "s": "istilah-skip-locked",
  "t": "SKIP LOCKED",
  "u": "tahap-3/klaim-per-baris/"
 },
 "SLO": {
  "b": "t5-tim-infra",
  "d": "Target terukur untuk satu service, misalnya ketersediaan 99,9% dalam 30 hari. Selisihnya dengan 100% adalah anggaran kegagalan.",
  "n": "5.27 Tim dan infra Tahap 5",
  "s": "istilah-slo",
  "t": "SLO (service level objective)",
  "u": "tahap-5/tim-infra/"
 },
 "SLO berantai": {
  "b": "t6-m54",
  "d": "Ketersediaan gabungan beberapa service yang dipanggil berurutan. Bila kegagalannya saling bebas, hasilnya hasil kali SLO tiap service.",
  "n": "6.5 M54",
  "s": "istilah-slo-berantai",
  "t": "SLO berantai",
  "u": "tahap-6/m54-sembilan-perubahan/"
 },
 "SSE": {
  "b": "E4",
  "d": "Koneksi HTTP yang dibiarkan terbuka sehingga server bisa mengirim pesan satu arah ke client.",
  "n": "Push dan real-time (versi lama)",
  "s": "istilah-sse",
  "t": "SSE (Server-Sent Events)",
  "u": "e-mobile/e4-push-real-time/"
 },
 "SSRF": {
  "b": "t4-ssrf",
  "d": "Serangan yang membuat server mengirim permintaan ke alamat pilihan pihak lain, dengan hak jaringan server.",
  "h": "istilah/ssrf/",
  "n": "4.21 SSRF",
  "s": "istilah-ssrf",
  "t": "SSRF (server-side request forgery)",
  "u": "tahap-4/ssrf/"
 },
 "Saga": {
  "b": "D3",
  "d": "Pola untuk proses yang melewati beberapa service: setiap langkah punya transaction sendiri, dan kegagalan dibatalkan dengan langkah kompensasi.",
  "n": "Replica dan consistency (versi lama)",
  "s": "istilah-saga",
  "t": "Saga",
  "u": "d-system-design/d3-consistency/"
 },
 "Saldo cache": {
  "b": "t2-saldo-bukan-kolom",
  "d": "Salinan jumlah posting satu buku di kolom buku.saldo_cache, dibaca app supaya cepat dan dicek tiap malam terhadap jumlah posting.",
  "h": "istilah/saldo-cache/",
  "n": "2.6 Kenapa saldo bukan kolom",
  "s": "istilah-saldo-cache",
  "t": "Saldo cache",
  "u": "tahap-2/saldo-bukan-kolom/"
 },
 "Secret manager": {
  "b": "t4-infra-secret",
  "d": "Layanan yang menyimpan secret di luar kode dan file konfigurasi, dan dibaca aplikasi lewat API dengan token saat ia membutuhkannya.",
  "h": "istilah/secret-manager/",
  "n": "4.17 Secret manager, IaC, alamat keluar",
  "s": "istilah-secret-manager",
  "t": "Secret manager",
  "u": "tahap-4/secret-iac-alamat-keluar/"
 },
 "Secure storage": {
  "b": "t1-idor",
  "d": "Penyimpanan terenkripsi milik sistem operasi HP untuk rahasia kecil seperti token sesi: Keychain di iOS, kunci di Android Keystore.",
  "n": "1.29 IDOR, enumerasi, dan token di app",
  "s": "istilah-secure-storage",
  "t": "Secure storage",
  "u": "tahap-1/idor-token-app/"
 },
 "Semantic conflict": {
  "b": "t2-m14",
  "d": "Dua perubahan yang digabung tanpa konflik teks, tetapi gabungannya membuat program berperilaku lain dari yang diharapkan masing-masing.",
  "h": "istilah/semantic-conflict/",
  "n": "2.23 M14",
  "s": "istilah-semantic-conflict",
  "t": "Semantic conflict",
  "u": "tahap-2/m14-batas-harian/"
 },
 "Semaphore": {
  "b": "B8",
  "d": "Penghitung yang membatasi berapa pekerjaan boleh berjalan bersamaan; pekerjaan berikutnya menunggu sampai ada yang selesai.",
  "n": "Concurrency dan async (versi lama)",
  "s": "istilah-semaphore",
  "t": "Semaphore",
  "u": "b-fondasi/b8-concurrency/"
 },
 "Serializable": {
  "b": "t2-isolation-level",
  "d": "Isolation level paling ketat: hasil transaction bersamaan harus sama dengan menjalankannya satu per satu; yang melanggar ditolak SQLSTATE 40001.",
  "h": "istilah/serializable/",
  "n": "2.12 Isolation level",
  "s": "istilah-serializable",
  "t": "Serializable",
  "u": "tahap-2/isolation-level/"
 },
 "Serialization anomaly": {
  "b": "t2-isolation-level",
  "d": "Anomali: hasil beberapa transaction yang berjalan bersamaan tidak sama dengan hasil menjalankannya satu per satu dalam urutan mana pun.",
  "n": "2.12 Isolation level",
  "s": "istilah-serialization-anomaly",
  "t": "Serialization anomaly",
  "u": "tahap-2/isolation-level/"
 },
 "Service catalog": {
  "b": "t6-m52",
  "d": "Sistem terpusat yang mencatat pemilik dan metadata semua software di satu organisasi, mis. service, website, library, dan data pipeline.",
  "h": "istilah/service-catalog/",
  "n": "6.3 M52",
  "s": "istilah-service-catalog",
  "t": "Service catalog",
  "u": "tahap-6/m52-template-service/"
 },
 "Service mesh": {
  "b": "t5-adr-60",
  "d": "Lapisan infrastruktur yang mengurus keamanan, observability, dan lalu lintas antar service lewat proxy di jalur panggilan, tanpa mengubah kode service.",
  "h": "istilah/service-mesh/",
  "n": "5.30 ADR 60",
  "s": "istilah-service-mesh",
  "t": "Service mesh",
  "u": "tahap-5/sengaja-belum/"
 },
 "Sharding": {
  "b": "D2",
  "d": "Membagi data ke beberapa database berdasarkan shard key, mis. per wilayah. Shard key adalah kolom yang menentukan baris masuk ke shard mana, mis. wilayah atau negara tempat akun terdaftar.",
  "n": "Scaling (versi lama)",
  "s": "istilah-sharding",
  "t": "Sharding",
  "u": "d-system-design/d2-scaling/"
 },
 "Signature": {
  "b": "B5.1",
  "d": "Nilai hasil perhitungan kriptografi atas data dan secret, untuk membuktikan data tidak diubah.",
  "n": "1.27 Authentication",
  "s": "istilah-signature",
  "t": "Signature",
  "u": "tahap-1/authentication/"
 },
 "Signed URL": {
  "b": "B11.2",
  "d": "URL berbatas waktu yang memberi akses langsung ke satu file di object storage.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-signed-url",
  "t": "Signed URL",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "Snapshot": {
  "b": "t2-isolation-level",
  "d": "Gambaran data pada satu saat, misalnya isi database yang dilihat satu query atau transaction, dan saldo akhir periode yang disimpan supaya tidak dijumlah ulang.",
  "h": "istilah/snapshot/",
  "n": "2.12 Isolation level",
  "s": "istilah-snapshot",
  "t": "Snapshot",
  "u": "tahap-2/isolation-level/"
 },
 "Source of truth": {
  "b": "A1",
  "d": "Satu tempat yang isinya dianggap benar ketika salinan lain berbeda, mis. database backend untuk saldo; cache dan data di HP hanya salinan.",
  "n": "1.3 Apa yang dikerjakan backend",
  "s": "istilah-source-of-truth",
  "t": "Source of truth",
  "u": "tahap-1/apa-yang-dikerjakan-backend/"
 },
 "Staging": {
  "b": "t3-tim-infra",
  "d": "Lingkungan uji yang dibuat semirip mungkin dengan produksi, tempat perubahan dicoba sebelum user sungguhan menyentuhnya.",
  "h": "istilah/staging/",
  "n": "3.27 Tim dan infra Tahap 3",
  "s": "istilah-staging",
  "t": "Staging",
  "u": "tahap-3/tim-infra/"
 },
 "Stale": {
  "b": "B9",
  "d": "Data yang sudah tidak terbaru, mis. harga lama yang masih tersimpan di cache.",
  "n": "Caching dan invalidation (versi lama)",
  "s": "istilah-stale",
  "t": "Stale",
  "u": "b-fondasi/b9-caching/"
 },
 "Standby": {
  "b": "t5-read-replica",
  "d": "Server PostgreSQL yang menerima WAL dari primary dan memutarnya ulang. Standby yang menjawab query disebut hot standby.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-standby",
  "t": "Standby",
  "u": "tahap-5/read-replica/"
 },
 "Standby sinkron": {
  "b": "t5-rpo-rto",
  "d": "Standby yang ditunggu primary saat COMMIT, jadi jawaban sukses baru dikirim sesudah standby menyimpan commit-nya.",
  "n": "5.9 RPO, RTO, dan failover",
  "s": "istilah-standby-sinkron",
  "t": "Standby sinkron",
  "u": "tahap-5/rpo-rto-failover/"
 },
 "Stateless": {
  "b": "D2",
  "d": "Server tidak menyimpan keadaan antar-request di memorinya, jadi request mana pun bisa dilayani instance mana pun.",
  "n": "Scaling (versi lama)",
  "s": "istilah-stateless",
  "t": "Stateless",
  "u": "d-system-design/d2-scaling/"
 },
 "Status code": {
  "b": "B1.1",
  "d": "Angka tiga digit di response yang menyatakan hasil request, mis. 201 berhasil dibuat atau 401 belum login.",
  "n": "1.16 HTTP",
  "s": "istilah-status-code",
  "t": "Status code",
  "u": "tahap-1/http/"
 },
 "Subject Alternative Name": {
  "b": "t5-mtls",
  "d": "Daftar nama di sertifikat X.509 yang disahkan CA, misalnya nama DNS, dan dipakai ledger sebagai identitas pemanggil.",
  "h": "istilah/san/",
  "n": "5.19 mTLS antar service",
  "s": "istilah-san",
  "t": "SAN (Subject Alternative Name)",
  "u": "tahap-5/mtls-antar-service/"
 },
 "TTL": {
  "b": "B9",
  "d": "Masa berlaku sebuah data di cache sebelum dianggap kedaluwarsa.",
  "n": "Caching dan invalidation (versi lama)",
  "s": "istilah-ttl",
  "t": "TTL (Time To Live)",
  "u": "b-fondasi/b9-caching/"
 },
 "Tail sampling": {
  "b": "t5-tim-infra",
  "d": "Memilih trace yang disimpan sesudah melihat semua atau sebagian besar span-nya, sehingga trace berkesalahan bisa selalu disimpan.",
  "n": "5.27 Tim dan infra Tahap 5",
  "s": "istilah-tail-sampling",
  "t": "Tail sampling",
  "u": "tahap-5/tim-infra/"
 },
 "Tes integrasi": {
  "b": "t2-tim-infra",
  "d": "Tes yang menjalankan kode bersama komponen sungguhan di sekitarnya, misalnya database, bukan tiruannya.",
  "h": "istilah/tes-integrasi/",
  "n": "2.24 Tim dan infra Tahap 2",
  "s": "istilah-tes-integrasi",
  "t": "Tes integrasi",
  "u": "tahap-2/tim-infra/"
 },
 "Testcontainers": {
  "b": "t2-tim-infra",
  "d": "Pustaka yang menyalakan container, misalnya PostgreSQL, dari dalam kode tes dan menunggu sampai siap dipakai.",
  "h": "istilah/testcontainers/",
  "n": "2.24 Tim dan infra Tahap 2",
  "s": "istilah-testcontainers",
  "t": "Testcontainers",
  "u": "tahap-2/tim-infra/"
 },
 "Throughput": {
  "b": "t3-observability",
  "d": "Jumlah pekerjaan yang selesai per satuan waktu, mis. request per detik.",
  "n": "3.7 Observability",
  "s": "istilah-throughput",
  "t": "Throughput",
  "u": "tahap-3/observability/"
 },
 "Time To Live": {
  "b": "B9",
  "d": "Masa berlaku sebuah data di cache sebelum dianggap kedaluwarsa.",
  "n": "Caching dan invalidation (versi lama)",
  "s": "istilah-ttl",
  "t": "TTL (Time To Live)",
  "u": "b-fondasi/b9-caching/"
 },
 "Timeout": {
  "b": "B11",
  "d": "Batas waktu menunggu sebelum sebuah panggilan dianggap gagal.",
  "n": "Integrasi pihak ketiga (versi lama)",
  "s": "istilah-timeout",
  "t": "Timeout",
  "u": "b-fondasi/b11-integrasi-pihak-ketiga/"
 },
 "Token": {
  "b": "B5.1",
  "d": "String yang dibawa request sebagai bukti siapa pengirimnya, mis. token login di header Authorization; siapa pun yang memegangnya bisa memakainya. Di token bucket, token berarti satu jatah request.",
  "n": "1.27 Authentication",
  "s": "istilah-token",
  "t": "Token",
  "u": "tahap-1/authentication/"
 },
 "Token LSN": {
  "b": "t5-lag",
  "d": "Posisi primary di WAL sesudah satu COMMIT. Server mengirimnya ke app di kepala X-Lsn-Tulis, dan app mengembalikannya di bacaan berikutnya. Isinya posisi di log, bukan bukti siapa pengirimnya.",
  "n": "5.7 Replication lag dan read-your-writes",
  "s": "istilah-token-lsn",
  "t": "Token LSN",
  "u": "tahap-5/replication-lag/"
 },
 "Token bucket": {
  "b": "C4",
  "d": "Algoritma rate limit: setiap key (IP atau akun) punya bucket berisi token yang terisi ulang dengan laju tetap, dan setiap request memakai satu token.",
  "n": "Security dasar dan rate limit (versi lama)",
  "s": "istilah-token-bucket",
  "t": "Token bucket",
  "u": "c-operasional/c4-security-dasar/"
 },
 "Token passthrough": {
  "b": "t4-audit",
  "d": "Pola yang dilarang di server MCP: menerima token yang tidak diterbitkan untuknya, lalu meneruskannya ke API hilir.",
  "n": "4.25 Back office dan audit log berantai",
  "s": "istilah-token-passthrough",
  "t": "Token passthrough",
  "u": "tahap-4/audit-log-back-office/"
 },
 "Token perangkat": {
  "b": "t3-notifikasi",
  "d": "Pengenal satu HP yang diberikan layanan push ke app. Server menyimpannya dan memakainya sebagai alamat saat mengirim pemberitahuan ke HP itu.",
  "h": "istilah/token-perangkat/",
  "n": "3.3 Fitur notifikasi push",
  "s": "istilah-token-perangkat",
  "t": "Token perangkat",
  "u": "tahap-3/fitur-notifikasi/"
 },
 "Trace": {
  "b": "t3-observability",
  "d": "Rekaman perjalanan satu request melewati beberapa komponen, lengkap dengan durasi tiap bagian.",
  "n": "3.7 Observability",
  "s": "istilah-trace",
  "t": "Trace",
  "u": "tahap-3/observability/"
 },
 "Trade-off": {
  "b": "D1",
  "d": "Pilihan yang memberi satu kelebihan dengan membayar satu kekurangan.",
  "n": "1.38 Kerangka berpikir dan estimasi",
  "s": "istilah-trade-off",
  "t": "Trade-off",
  "u": "tahap-1/kerangka-estimasi/"
 },
 "Traffic router": {
  "b": "t5-rollout",
  "d": "Komponen yang menggeser lalu lintas antar versi aplikasi menurut bobot, mis. 5% ke versi baru. Di Kubernetes, ingress controller atau service mesh menjalankan peran itu.",
  "n": "5.23 Progressive delivery dan kill switch",
  "s": "istilah-traffic-router",
  "t": "Traffic router",
  "u": "tahap-5/progressive-delivery/"
 },
 "Transaction": {
  "b": "B3.1",
  "d": "Sekelompok perintah database yang berhasil semua atau batal semua.",
  "n": "1.23 Transaction",
  "s": "istilah-transaction",
  "t": "Transaction",
  "u": "tahap-1/transaction/"
 },
 "Tutup buku": {
  "b": "t2-tutup-buku",
  "d": "Pemeriksaan akhir periode: untuk setiap buku, saldo awal ditambah mutasi harus sama dengan saldo akhir, dan seluruh jurnal harus seimbang.",
  "h": "istilah/tutup-buku/",
  "n": "2.4 Fitur tutup buku",
  "s": "istilah-tutup-buku",
  "t": "Tutup buku",
  "u": "tahap-2/fitur-tutup-buku/"
 },
 "Umur notifikasi tertua": {
  "b": "t3-m27",
  "d": "Berapa detik baris tertua yang masih menunggu di queue sudah menunggu; nol bila tidak ada yang menunggu.",
  "n": "3.26 M27",
  "s": "istilah-umur-notifikasi-tertua",
  "t": "Umur notifikasi tertua",
  "u": "tahap-3/m27-hari-promo/"
 },
 "WAF": {
  "b": "t5-waf",
  "d": "Penyaring di depan API yang memeriksa isi permintaan HTTP dengan aturan seperti OWASP CRS, lalu menolak permintaan yang cocok dengan pola serangan.",
  "h": "istilah/waf/",
  "n": "5.25 Pintu untuk pihak luar",
  "s": "istilah-waf",
  "t": "WAF (web application firewall)",
  "u": "tahap-5/pintu-mitra-waf/"
 },
 "WAL": {
  "b": "t5-read-replica",
  "d": "Log perubahan yang ditulis PostgreSQL sebelum data diubah. Replica menyalin perubahan dengan membaca WAL dari primary.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-wal",
  "t": "WAL (Write-Ahead Log)",
  "u": "tahap-5/read-replica/"
 },
 "WebAuthn": {
  "b": "t3-xss-csrf",
  "d": "Nama populer untuk kredensial WebAuthn yang disimpan di sisi client dan dipakai login tanpa password: authenticator di perangkat user membuat satu pasang kunci untuk satu situs, dan situs itu mengaitkan kunci publiknya dengan akun.",
  "h": "istilah/passkey/",
  "n": "3.23 XSS, CSRF, cookie sesi, passkey",
  "s": "istilah-passkey",
  "t": "Passkey (WebAuthn)",
  "u": "tahap-3/xss-csrf-cookie/"
 },
 "WebSocket": {
  "b": "E4",
  "d": "Koneksi dua arah yang tetap terbuka antara app dan server.",
  "n": "Push dan real-time (versi lama)",
  "s": "istilah-websocket",
  "t": "WebSocket",
  "u": "e-mobile/e4-push-real-time/"
 },
 "Webhook": {
  "b": "t4-webhook",
  "d": "HTTP request yang dikirim sistem lain ke API kita saat ada kejadian, mis. pembayaran berhasil.",
  "n": "4.7 Webhook masuk",
  "s": "istilah-webhook",
  "t": "Webhook",
  "u": "tahap-4/webhook-masuk/"
 },
 "Worker": {
  "b": "t3-outbox",
  "d": "Proses terpisah yang mengambil pekerjaan dari queue dan mengerjakannya di luar jalur request. Di server web seperti WSGI, worker juga berarti satu proses yang melayani request.",
  "h": "istilah/worker/",
  "n": "3.9 Outbox transaksional dan worker",
  "s": "istilah-worker",
  "t": "Worker",
  "u": "tahap-3/outbox-worker/"
 },
 "XSS": {
  "b": "t3-m25",
  "d": "Celah di halaman web yang membuat browser menjalankan skrip dari data yang ditampilkan, mis. catatan pembayaran yang ditulis ke halaman tanpa di-encode.",
  "h": "istilah/xss/",
  "n": "3.22 M25",
  "s": "istilah-xss",
  "t": "XSS (cross-site scripting)",
  "u": "tahap-3/m25-kotak-peringatan/"
 },
 "akun likuiditas": {
  "b": "t6-m56",
  "d": "Akun milik penyedia likuiditas di satu ledger mata uang, yang menjadi lawan transaksi sebuah tukar. Satu tukar memakai dua akun likuiditas, satu per ledger.",
  "n": "6.7 M56",
  "s": "istilah-akun-likuiditas",
  "t": "Akun likuiditas",
  "u": "tahap-6/m56-jurnal-tukar/"
 },
 "akun panas": {
  "b": "t6-m55",
  "d": "Akun yang menerima tulisan jauh lebih sering daripada akun lain, mis. akun merchant besar, sehingga banyak tulisan bersaing untuk baris yang sama.",
  "n": "6.6 M55",
  "s": "istilah-akun-panas",
  "t": "Akun panas",
  "u": "tahap-6/m55-wilayah-hilang/"
 },
 "akun selisih pembulatan": {
  "b": "t6-m56",
  "d": "Akun yang menampung sisa pembulatan satu transaksi tukar. Ini nama pilihan Rekeningo, bukan istilah baku.",
  "n": "6.7 M56",
  "s": "istilah-akun-selisih-pembulatan",
  "t": "Akun selisih pembulatan",
  "u": "tahap-6/m56-jurnal-tukar/"
 },
 "alamat keluar": {
  "b": "t4-m34",
  "d": "Alamat IP yang dilihat server tujuan saat service memanggilnya; bila tujuan menyimpan daftar alamat yang boleh masuk, alamat keluar yang berubah membuat panggilan ditolak.",
  "h": "istilah/alamat-keluar/",
  "n": "4.16 M34",
  "s": "istilah-alamat-keluar",
  "t": "Alamat keluar",
  "u": "tahap-4/m34-verifikasi-ditolak/"
 },
 "alert": {
  "b": "t3-tim-infra",
  "d": "Pemberitahuan otomatis ke orang yang sedang jaga saat satu angka melewati ambang, supaya ia bertindak sekarang.",
  "h": "istilah/alert/",
  "n": "3.27 Tim dan infra Tahap 3",
  "s": "istilah-alert",
  "t": "Alert",
  "u": "tahap-3/tim-infra/"
 },
 "alert TLS": {
  "b": "t5-mtls",
  "d": "Pesan singkat yang dikirim satu pihak TLS ke pihak lain untuk menghentikan handshake dan menyebut sebabnya, mis. certificate required.",
  "n": "5.19 mTLS antar service",
  "s": "istilah-alert-tls",
  "t": "Alert TLS",
  "u": "tahap-5/mtls-antar-service/"
 },
 "allowlist": {
  "b": "t4-ssrf",
  "d": "Daftar tujuan yang diizinkan; yang tidak ada di daftar ditolak.",
  "n": "4.21 SSRF",
  "s": "istilah-allowlist",
  "t": "Allowlist",
  "u": "tahap-4/ssrf/"
 },
 "argon2id": {
  "b": "t2-login-aman",
  "d": "Fungsi hash password yang sengaja lambat dan memakai banyak memori, supaya menebak password dari tabel yang bocor butuh waktu dan RAM besar.",
  "h": "istilah/argon2id/",
  "n": "2.28 Keamanan 4",
  "s": "istilah-argon2id",
  "t": "Argon2id",
  "u": "tahap-2/brute-force/"
 },
 "at-least-once": {
  "b": "t3-at-least-once",
  "d": "Jaminan pengiriman: setiap pesan sampai minimal sekali, jadi bisa sampai dua kali dan penerimanya harus tahan pesan ganda.",
  "h": "istilah/at-least-once/",
  "n": "3.13 At-least-once dan penyaring di app",
  "s": "istilah-at-least-once",
  "t": "At-least-once",
  "u": "tahap-3/at-least-once/"
 },
 "atomicity": {
  "b": "B3.1",
  "d": "Jaminan bahwa semua perubahan dalam satu transaction terjadi seluruhnya atau tidak sama sekali.",
  "n": "1.23 Transaction",
  "s": "istilah-atomicity",
  "t": "Atomicity",
  "u": "tahap-1/transaction/"
 },
 "audit log": {
  "b": "t4-audit",
  "d": "Catatan siapa membuka atau mengubah apa, kapan, yang hanya bertambah, supaya pertanyaan siapa yang membuka data ini bisa dijawab.",
  "h": "istilah/audit-log/",
  "n": "4.25 Back office dan audit log berantai",
  "s": "istilah-audit-log",
  "t": "Audit log",
  "u": "tahap-4/audit-log-back-office/"
 },
 "auth": {
  "b": "B5.1",
  "d": "Proses memastikan siapa yang mengirim request, mis. lewat token login.",
  "n": "1.27 Authentication",
  "s": "istilah-authentication",
  "t": "Authentication",
  "u": "tahap-1/authentication/"
 },
 "authentication": {
  "b": "B5.1",
  "d": "Proses memastikan siapa yang mengirim request, mis. lewat token login.",
  "n": "1.27 Authentication",
  "s": "istilah-authentication",
  "t": "Authentication",
  "u": "tahap-1/authentication/"
 },
 "authorization": {
  "b": "B5.3",
  "d": "Proses memastikan user yang sudah dikenal boleh melakukan aksi itu pada data itu.",
  "n": "1.28 Authorization",
  "s": "istilah-authorization",
  "t": "Authorization",
  "u": "tahap-1/authorization/"
 },
 "backfill": {
  "b": "t2-skema-tanpa-downtime",
  "d": "Script sekali jalan yang mengisi kolom baru untuk baris lama, biasanya bertahap per batch.",
  "h": "istilah/backfill/",
  "n": "2.22 Ubah skema tanpa downtime",
  "s": "istilah-backfill",
  "t": "Backfill",
  "u": "tahap-2/skema-tanpa-downtime/"
 },
 "backoff": {
  "b": "t2-idempotency",
  "d": "Jeda yang makin panjang di antara percobaan ulang, ditambah keacakan (jitter) supaya banyak app tidak mengulang di detik yang sama.",
  "h": "istilah/backoff/",
  "n": "2.14 Retry dan idempotency key",
  "s": "istilah-backoff",
  "t": "Backoff",
  "u": "tahap-2/retry-idempotency/"
 },
 "backpressure": {
  "b": "t5-fanout",
  "d": "Pembatasan laju oleh pihak yang lebih lambat terhadap pihak di hulunya, supaya queue di tengah tidak tumbuh tanpa batas dan pihak hilir tidak kewalahan.",
  "h": "istilah/backpressure/",
  "n": "5.15 Fan-out dan event streaming",
  "s": "istilah-backpressure",
  "t": "Backpressure",
  "u": "tahap-5/fan-out/"
 },
 "backup dan uji pulih": {
  "b": "t4-m33",
  "d": "Salinan isi database dalam satu file, dan pemulihannya ke database lain untuk membuktikan salinan itu bisa dipakai.",
  "h": "istilah/backup-dan-uji-pulih/",
  "n": "4.14 M33",
  "s": "istilah-backup-dan-uji-pulih",
  "t": "Backup dan uji pulih",
  "u": "tahap-4/m33-uji-pulih/"
 },
 "badai koneksi": {
  "b": "t5-m46",
  "d": "Banyak pool menyambung ke database pada waktu yang sama sampai batas koneksinya terlewati, sehingga sebagian koneksi ditolak.",
  "h": "istilah/badai-koneksi/",
  "n": "5.16 M46",
  "s": "istilah-badai-koneksi",
  "t": "Badai koneksi",
  "u": "tahap-5/m46-failover-semua-error/"
 },
 "batch": {
  "b": "t5-batch",
  "d": "Satu putaran job yang mengerjakan banyak data sekaligus, mis. semua angsuran yang jatuh tempo hari itu.",
  "n": "5.21 Batch harian tahan crash",
  "s": "istilah-batch",
  "t": "Batch",
  "u": "tahap-5/batch-tahan-crash/"
 },
 "branch protection": {
  "b": "t2-tim-infra",
  "d": "Aturan di GitHub tentang apa yang boleh masuk ke satu branch: persetujuan wajib, status check wajib, dan larangan force push.",
  "h": "istilah/branch-protection/",
  "n": "2.24 Tim dan infra Tahap 2",
  "s": "istilah-branch-protection",
  "t": "Branch protection",
  "u": "tahap-2/tim-infra/"
 },
 "brute force": {
  "b": "t2-login-aman",
  "d": "Menebak banyak password untuk satu akun sampai ada yang cocok, biasanya otomatis.",
  "h": "istilah/brute-force/",
  "n": "2.28 Keamanan 4",
  "s": "istilah-brute-force",
  "t": "Brute force",
  "u": "tahap-2/brute-force/"
 },
 "buku ledger": {
  "b": "t2-ledger",
  "d": "Satu tempat uang dicatat di ledger: milik satu karyawan, satu warung, atau sistem seperti tunjangan; saldonya adalah jumlah posting-nya.",
  "h": "istilah/buku-ledger/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-buku-ledger",
  "t": "Buku ledger",
  "u": "tahap-2/ledger/"
 },
 "burn rate": {
  "b": "t5-tim-infra",
  "d": "Laju habisnya anggaran kegagalan dibanding laju yang menghabiskannya tepat di akhir periode: laju 1 menghabiskannya tepat di akhir, laju 14,4 menghabiskannya 14,4 kali lebih cepat.",
  "n": "5.27 Tim dan infra Tahap 5",
  "s": "istilah-burn-rate",
  "t": "Burn rate",
  "u": "tahap-5/tim-infra/"
 },
 "cache": {
  "b": "B9",
  "d": "Salinan data di tempat yang lebih cepat dibaca, dengan risiko isinya tertinggal dari data asli.",
  "n": "Caching dan invalidation (versi lama)",
  "s": "istilah-cache",
  "t": "Cache",
  "u": "b-fondasi/b9-caching/"
 },
 "cache invalidation": {
  "b": "t3-cache",
  "d": "Membuang atau memperbarui entri cache saat data aslinya berubah, supaya salinan tidak tertinggal.",
  "h": "istilah/cache-invalidation/",
  "n": "3.19 Cache dan invalidation",
  "s": "istilah-cache-invalidation",
  "t": "Cache invalidation",
  "u": "tahap-3/cache-invalidation/"
 },
 "cache-aside": {
  "b": "t3-cache",
  "d": "Cara memakai cache: aplikasi memeriksa cache lebih dulu, membaca database bila entrinya tidak ada, lalu menyimpan hasilnya di cache.",
  "h": "istilah/cache-aside/",
  "n": "3.19 Cache dan invalidation",
  "s": "istilah-cache-aside",
  "t": "Cache-aside",
  "u": "tahap-3/cache-invalidation/"
 },
 "canary": {
  "b": "t3-adr-33",
  "d": "Rilis perubahan ke sebagian kecil lalu lintas lebih dulu, dengan penilaian baik atau buruk sebelum sisanya mendapat versi baru.",
  "h": "istilah/canary/",
  "n": "3.30 ADR 33",
  "s": "istilah-canary",
  "t": "Canary",
  "u": "tahap-3/sengaja-belum/"
 },
 "certificate pinning": {
  "b": "t3-tls-pinning",
  "d": "App atau browser hanya menerima kunci server yang sudah ia simpan, walau sertifikat lain lolos validasi karena CA-nya dipercaya sistem.",
  "h": "istilah/certificate-pinning/",
  "n": "3.25 TLS, HSTS, pinning",
  "s": "istilah-certificate-pinning",
  "t": "Certificate pinning",
  "u": "tahap-3/tls-pinning/"
 },
 "chaos testing": {
  "b": "t6-m54",
  "d": "Percobaan pada sistem untuk membangun keyakinan bahwa ia tahan gangguan di produksi: gangguan diberikan sengaja, lalu keadaan normal yang terukur diperiksa.",
  "h": "istilah/chaos-testing/",
  "n": "6.5 M54",
  "s": "istilah-chaos-testing",
  "t": "Chaos testing",
  "u": "tahap-6/m54-sembilan-perubahan/"
 },
 "checksum": {
  "b": "t4-storage",
  "d": "Sidik dari isi file, misalnya SHA-256. Bila satu byte berubah, sidiknya berubah, jadi checksum dipakai untuk mendeteksi file yang rusak atau ditimpa.",
  "n": "4.15 File identitas dan presigned URL",
  "s": "istilah-checksum",
  "t": "Checksum",
  "u": "tahap-4/object-storage-presigned/"
 },
 "circuit breaker": {
  "b": "t4-breaker",
  "d": "Mekanisme yang berhenti memanggil layanan yang sedang gagal untuk sementara, lalu mencoba lagi setelah jeda.",
  "h": "istilah/circuit-breaker/",
  "n": "4.11 Timeout, retry, breaker, lajur per vendor",
  "s": "istilah-circuit-breaker",
  "t": "Circuit breaker",
  "u": "tahap-4/timeout-retry-breaker/"
 },
 "connection pool": {
  "b": "t3-pool",
  "d": "Sekumpulan koneksi database yang dibuka sekali lalu dipinjamkan bergantian ke request.",
  "n": "3.8 Connection pool dan Little's Law",
  "s": "istilah-connection-pool",
  "t": "Connection pool",
  "u": "tahap-3/connection-pool/"
 },
 "constraint": {
  "b": "B2.1",
  "d": "Aturan yang dipaksakan database pada data, mis. UNIQUE, CHECK, atau NOT NULL.",
  "n": "1.12 Data modeling dan relasi",
  "s": "istilah-constraint",
  "t": "Constraint",
  "u": "tahap-1/data-modeling/"
 },
 "consumer group": {
  "b": "t5-fanout",
  "d": "Kumpulan consumer Kafka yang membaca satu topik bersama, dengan tiap partisi dibaca tepat satu consumer dalam grup itu pada satu waktu.",
  "h": "istilah/consumer-group/",
  "n": "5.15 Fan-out dan event streaming",
  "s": "istilah-consumer-group",
  "t": "Consumer group",
  "u": "tahap-5/fan-out/"
 },
 "container": {
  "b": "C3",
  "d": "Paket aplikasi beserta semua dependensinya yang berjalan dengan cara sama di laptop maupun server.",
  "n": "1.31 Deployment dan rollback",
  "s": "istilah-container",
  "t": "Container",
  "u": "tahap-1/deployment-rollback/"
 },
 "credential stuffing": {
  "b": "t2-m16",
  "d": "Mencoba pasangan email dan password dari kebocoran situs lain di pintu login, dengan harapan sebagian orang memakai ulang password yang sama.",
  "h": "istilah/credential-stuffing/",
  "n": "2.27 M16",
  "s": "istilah-credential-stuffing",
  "t": "Credential stuffing",
  "u": "tahap-2/m16-akun-terkunci/"
 },
 "daftar akar": {
  "b": "t3-tls-pinning",
  "d": "Daftar CA yang dipercaya app atau sistem operasi. Sertifikat server dianggap sah bila rantainya berujung di salah satu CA itu.",
  "n": "3.25 TLS, HSTS, pinning",
  "s": "istilah-daftar-akar",
  "t": "Daftar akar (root store)",
  "u": "tahap-3/tls-pinning/"
 },
 "data key": {
  "b": "t5-kms",
  "d": "Kunci yang mengenkripsi satu file atau satu nilai, dan disimpan dalam bentuk yang sudah dibungkus KEK.",
  "n": "5.26 Arsip dan envelope encryption",
  "s": "istilah-data-key",
  "t": "Data key",
  "u": "tahap-5/arsip-envelope-encryption/"
 },
 "data mesh": {
  "b": "t6-m53",
  "d": "Pendekatan data analitik dengan empat prinsip: data dimiliki domain, data sebagai produk, infrastruktur data self-serve, dan tata kelola terfederasi yang dijalankan komputer.",
  "h": "istilah/data-mesh/",
  "n": "6.4 M53",
  "s": "istilah-data-mesh",
  "t": "Data mesh",
  "u": "tahap-6/m53-laporan-kosong/"
 },
 "database": {
  "b": "B2.1",
  "d": "Program yang menyimpan data secara permanen dan menjamin aturan seperti constraint dan transaction.",
  "n": "1.12 Data modeling dan relasi",
  "s": "istilah-database",
  "t": "Database",
  "u": "tahap-1/data-modeling/"
 },
 "database router": {
  "b": "t5-read-replica",
  "d": "Bagian framework web yang memilih koneksi database untuk tiap query, mis. primary untuk tulis dan replica untuk baca. Di Django namanya database router.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-router-database",
  "t": "Router database",
  "u": "tahap-5/read-replica/"
 },
 "dead-letter queue": {
  "b": "t3-at-least-once",
  "d": "Tempat job yang terus gagal setelah batas retry, supaya bisa diperiksa manusia dan tidak diulang selamanya.",
  "h": "istilah/dead-letter-queue/",
  "n": "3.13 At-least-once dan penyaring di app",
  "s": "istilah-dead-letter-queue",
  "t": "Dead-letter queue",
  "u": "tahap-3/at-least-once/"
 },
 "deadlock": {
  "b": "t2-race-lock",
  "d": "Dua transaction saling menunggu lock milik yang lain, sehingga database harus membatalkan salah satunya.",
  "h": "istilah/deadlock/",
  "n": "2.11 Race condition",
  "s": "istilah-deadlock",
  "t": "Deadlock",
  "u": "tahap-2/race-lock/"
 },
 "debit": {
  "b": "t2-ledger",
  "d": "Sisi kiri sebuah jurnal akuntansi; di setiap jurnal total debit sama dengan total kredit, dan akun aset bertambah di sisi debit.",
  "h": "istilah/debit/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-debit",
  "t": "Debit",
  "u": "tahap-2/ledger/"
 },
 "deny-list": {
  "b": "t4-ssrf",
  "d": "Daftar yang ditolak; yang tidak ada di daftar diterima, jadi daftar itu harus memuat semua yang terlarang.",
  "n": "4.21 SSRF",
  "s": "istilah-deny-list",
  "t": "Deny-list",
  "u": "tahap-4/ssrf/"
 },
 "double-entry": {
  "b": "t2-ledger",
  "d": "Cara mencatat uang di dua sisi atau lebih: setiap rupiah yang keluar dari satu buku masuk ke buku lain, jadi jumlah catatan satu kejadian selalu nol.",
  "h": "istilah/double-entry/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-double-entry",
  "t": "Double-entry",
  "u": "tahap-2/ledger/"
 },
 "durable execution": {
  "b": "t5-batch",
  "d": "Cara menjalankan alur panjang dengan mencatat tiap langkah yang selesai, supaya alur dilanjutkan dari titik berhenti sesudah proses mati.",
  "n": "5.21 Batch harian tahan crash",
  "s": "istilah-durable-execution",
  "t": "Durable execution",
  "u": "tahap-5/batch-tahan-crash/"
 },
 "eager loading": {
  "b": "t2-n-plus-1",
  "d": "Memuat data berelasi bersama query induknya, supaya mengakses relasi di dalam loop tidak mengirim query baru.",
  "h": "istilah/eager-loading/",
  "n": "2.16 N+1 query",
  "s": "istilah-eager-loading",
  "t": "Eager loading",
  "u": "tahap-2/n-plus-1/"
 },
 "endpoint": {
  "b": "B1.1",
  "d": "Pasangan method dan path yang dilayani server, mis. POST /transfers.",
  "n": "1.16 HTTP",
  "s": "istilah-endpoint",
  "t": "Endpoint",
  "u": "tahap-1/http/"
 },
 "enumerasi": {
  "b": "t1-idor",
  "d": "Mencoba nilai satu per satu, mis. ID akun 401 sampai 503 atau daftar email, untuk mengetahui data mana yang ada.",
  "n": "1.29 IDOR, enumerasi, dan token di app",
  "s": "istilah-enumerasi",
  "t": "Enumerasi",
  "u": "tahap-1/idor-token-app/"
 },
 "envelope encryption": {
  "b": "t5-kms",
  "d": "Enkripsi dengan dua kunci: data key mengunci isi file, dan KEK mengunci data key itu. KEK tinggal di KMS, bukan bersama file.",
  "h": "istilah/envelope-encryption/",
  "n": "5.26 Arsip dan envelope encryption",
  "s": "istilah-envelope-encryption",
  "t": "Envelope encryption",
  "u": "tahap-5/arsip-envelope-encryption/"
 },
 "error budget": {
  "b": "t5-prd",
  "d": "Waktu tidak tersedia yang masih diterima dalam satu periode: 100% dikurangi target ketersediaan, dikalikan lama periode. Target 99,9% per 30 hari memberi 43,2 menit. Anggaran kegagalan adalah nama lain untuk hal yang sama.",
  "n": "5.1 PRD v5",
  "s": "istilah-error-budget",
  "t": "Error budget",
  "u": "tahap-5/prd-v5/"
 },
 "event sourcing": {
  "b": "t2-adr-ledger",
  "d": "Menyimpan setiap perubahan data sebagai event yang tidak diubah; keadaan sekarang dibangun ulang dari urutan event itu.",
  "h": "istilah/event-sourcing/",
  "n": "2.8 ADR 6 direvisi",
  "s": "istilah-event-sourcing",
  "t": "Event sourcing",
  "u": "tahap-2/adr-ledger/"
 },
 "eventual consistency": {
  "b": "D3",
  "d": "Data di beberapa tempat boleh berbeda sesaat, tapi akan sama setelah perubahan selesai menyebar.",
  "n": "Replica dan consistency (versi lama)",
  "s": "istilah-eventual-consistency",
  "t": "Eventual consistency",
  "u": "d-system-design/d3-consistency/"
 },
 "expand-migrate-contract": {
  "b": "E1",
  "d": "Urutan mengubah skema tanpa downtime: tambah yang baru, pindahkan data dan kode, baru hapus yang lama.",
  "h": "istilah/expand-migrate-contract/",
  "n": "1.33 App versi lama",
  "s": "istilah-expand-migrate-contract",
  "t": "Expand-migrate-contract",
  "u": "tahap-1/app-versi-lama/"
 },
 "failover": {
  "b": "t5-rpo-rto",
  "d": "Memindahkan tugas database utama ke salinannya sesudah primary gagal, termasuk mengenali kegagalan, memutuskan promosi, dan mengarahkan app ke node baru.",
  "n": "5.9 RPO, RTO, dan failover",
  "s": "istilah-failover",
  "t": "Failover",
  "u": "tahap-5/rpo-rto-failover/"
 },
 "fan-out": {
  "b": "D4b",
  "d": "Menyebarkan satu kejadian ke banyak penerima, mis. satu promo ditulis ke feed setiap pengikut.",
  "n": "Feed dan notifikasi (versi lama)",
  "s": "istilah-fan-out",
  "t": "Fan-out",
  "u": "d-system-design/d4b-feed-notifikasi/"
 },
 "fencing": {
  "b": "t5-rpo-rto",
  "d": "Menghentikan primary lama sebelum node baru menerima tulisan, supaya tidak ada dua server yang sama-sama merasa primary.",
  "n": "5.9 RPO, RTO, dan failover",
  "s": "istilah-fencing",
  "t": "Fencing",
  "u": "tahap-5/rpo-rto-failover/"
 },
 "foreign key": {
  "b": "B2.1",
  "d": "Kolom yang menunjuk primary key tabel lain, dan database menjamin rujukannya ada.",
  "n": "1.12 Data modeling dan relasi",
  "s": "istilah-foreign-key",
  "t": "Foreign key",
  "u": "tahap-1/data-modeling/"
 },
 "gateway pembayaran": {
  "b": "t3-jembatan",
  "d": "Layanan pihak ketiga yang menerima pembayaran dari rekening bank, lalu memberi tahu penerimanya bahwa uang sudah masuk.",
  "n": "3.32 Pratinjau PRD v4",
  "s": "istilah-gateway-pembayaran",
  "t": "Gateway pembayaran",
  "u": "tahap-3/jembatan-prd-v4/"
 },
 "golden path": {
  "b": "t6-m52",
  "d": "Jalur yang diutamakan dan didukung untuk membangun sesuatu, mis. satu service baru. Halaman 5.27 menyebutnya jalan beraspal.",
  "h": "istilah/golden-path/",
  "n": "6.3 M52",
  "s": "istilah-golden-path",
  "t": "Golden path",
  "u": "tahap-6/m52-template-service/"
 },
 "golden signals": {
  "b": "t3-observability",
  "d": "Empat angka yang dipantau lebih dulu pada sistem yang dipakai orang: latency, traffic, errors, dan saturation.",
  "h": "istilah/golden-signals/",
  "n": "3.7 Observability",
  "s": "istilah-golden-signals",
  "t": "Golden signals",
  "u": "tahap-3/observability/"
 },
 "graceful shutdown": {
  "b": "t3-dua-instance",
  "d": "Mematikan proses dengan rapi: berhenti menerima koneksi baru, lalu menunggu request yang sedang jalan selesai sebelum keluar.",
  "n": "3.15 Dua instance di belakang proxy",
  "s": "istilah-graceful-shutdown",
  "t": "Graceful shutdown",
  "u": "tahap-3/dua-instance/"
 },
 "gzip": {
  "b": "t2-payload",
  "d": "Format kompresi yang dipakai HTTP: client menyebutnya di Accept-Encoding, dan server yang memilih lalu menjawab dengan Content-Encoding: gzip.",
  "h": "istilah/gzip/",
  "n": "2.20 Ukuran payload dan kuota HP",
  "s": "istilah-gzip",
  "t": "gzip",
  "u": "tahap-2/ukuran-payload/"
 },
 "handler": {
  "b": "A2",
  "d": "Fungsi di server yang menerima satu request, memeriksa formatnya, lalu memanggil logika bisnis.",
  "n": "1.5 Perjalanan satu request",
  "s": "istilah-handler",
  "t": "Handler",
  "u": "tahap-1/perjalanan-request/"
 },
 "header": {
  "b": "B1.1",
  "d": "Pasangan nama-nilai di request atau response yang membawa informasi tambahan, mis. token atau tipe konten.",
  "n": "1.16 HTTP",
  "s": "istilah-header",
  "t": "Header",
  "u": "tahap-1/http/"
 },
 "health check": {
  "b": "t3-dua-instance",
  "d": "Pemeriksaan berkala yang dilakukan proxy atau orkestrator ke tiap instance untuk memutuskan apakah instance itu boleh menerima request.",
  "h": "istilah/health-check/",
  "n": "3.15 Dua instance di belakang proxy",
  "s": "istilah-health-check",
  "t": "Health check",
  "u": "tahap-3/dua-instance/"
 },
 "hold": {
  "b": "t4-kartu",
  "d": "Dana yang dipisahkan sementara dari saldo untuk satu otorisasi kartu, dicatat sebagai jurnal ke buku sistem dan dilepas saat ditagih, dibatalkan, atau kedaluwarsa.",
  "h": "istilah/hold/",
  "n": "4.23 Kartu virtual",
  "s": "istilah-hold",
  "t": "Hold (dana tertahan)",
  "u": "tahap-4/kartu-virtual/"
 },
 "idempotency key": {
  "b": "t2-idempotency",
  "d": "Nilai unik yang dibuat app untuk satu aksi, mis. satu kali tekan Bayar, dan dikirim ulang di setiap retry, supaya server mengenali kiriman ulang dan tidak menjalankannya dua kali.",
  "h": "istilah/idempotency-key/",
  "n": "2.14 Retry dan idempotency key",
  "s": "istilah-idempotency-key",
  "t": "Idempotency key",
  "u": "tahap-2/retry-idempotency/"
 },
 "idempotent": {
  "b": "t2-kursor",
  "d": "Sifat operasi yang hasil akhirnya sama walau dijalankan sekali atau berkali-kali.",
  "n": "2.19 Pagination kursor",
  "s": "istilah-idempotent",
  "t": "Idempotent",
  "u": "tahap-2/pagination-kursor/"
 },
 "idle in transaction": {
  "b": "t3-observability",
  "d": "Keadaan sesi database yang sudah membuka transaction tetapi sedang tidak menjalankan query, dan menunggu perintah berikutnya dari client.",
  "h": "istilah/idle-in-transaction/",
  "n": "3.7 Observability",
  "s": "istilah-idle-in-transaction",
  "t": "Idle in transaction",
  "u": "tahap-3/observability/"
 },
 "index sebagian": {
  "b": "t3-skema",
  "d": "Index yang hanya memuat baris yang memenuhi syarat WHERE, sehingga lebih kecil, dan pada unique index hanya baris itu yang dijaga keunikannya.",
  "h": "istilah/index-sebagian/",
  "n": "3.5 Skema data Tahap 3",
  "s": "istilah-index-sebagian",
  "t": "Index sebagian (partial index)",
  "u": "tahap-3/skema-data/"
 },
 "invarian": {
  "b": "C1",
  "d": "Aturan yang harus selalu benar apa pun yang terjadi, mis. transfer tidak mengubah total saldo semua akun.",
  "h": "istilah/invarian/",
  "n": "1.32 Testing",
  "s": "istilah-invarian",
  "t": "Invarian",
  "u": "tahap-1/testing/"
 },
 "isolation level": {
  "b": "t2-isolation-level",
  "d": "Seberapa banyak perubahan dari transaction lain yang boleh terlihat oleh satu transaction yang sedang berjalan.",
  "h": "istilah/isolation-level/",
  "n": "2.12 Isolation level",
  "s": "istilah-isolation-level",
  "t": "Isolation level",
  "u": "tahap-2/isolation-level/"
 },
 "jangkar hash": {
  "b": "t4-audit",
  "d": "Hash dan nomor baris terakhir sebuah log yang disimpan di luar database, supaya pemotongan ekor log bisa ketahuan.",
  "n": "4.25 Back office dan audit log berantai",
  "s": "istilah-jangkar-hash",
  "t": "Jangkar hash",
  "u": "tahap-4/audit-log-back-office/"
 },
 "jendela tetap": {
  "b": "t3-rate-limit-redis",
  "d": "Cara menghitung batas: hitungan mulai dari nol di awal jendela waktu, naik tiap percobaan, dan dibuang saat jendelanya habis.",
  "h": "istilah/jendela-tetap/",
  "n": "3.17 Rate limit lintas instance dan Redis",
  "s": "istilah-jendela-tetap",
  "t": "Jendela tetap (fixed window)",
  "u": "tahap-3/rate-limit-redis/"
 },
 "job idempoten": {
  "b": "t2-job-rekonsiliasi",
  "d": "Job yang menghasilkan keadaan akhir yang sama, dijalankan sekali atau berkali-kali dengan input yang sama.",
  "n": "2.26 Job terjadwal dan rekonsiliasi",
  "s": "istilah-job-idempoten",
  "t": "Job idempoten",
  "u": "tahap-2/job-rekonsiliasi/"
 },
 "job terjadwal": {
  "b": "t2-pencairan",
  "d": "Program di server yang dijalankan jadwal, bukan request user, mis. pencairan warung setiap Jumat 15.00.",
  "h": "istilah/job-terjadwal/",
  "n": "2.5 Fitur pencairan",
  "s": "istilah-job-terjadwal",
  "t": "Job terjadwal",
  "u": "tahap-2/fitur-pencairan/"
 },
 "jurnal": {
  "b": "t2-ledger",
  "d": "Catatan satu kejadian yang memindahkan uang, berisi dua posting atau lebih (satu baris uang per buku) yang jumlahnya selalu nol.",
  "h": "istilah/jurnal/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-jurnal",
  "t": "Jurnal",
  "u": "tahap-2/ledger/"
 },
 "kapasitas worker": {
  "b": "t3-m27",
  "d": "Jumlah baris yang bisa dikirim worker per detik: c pengirim serentak dibagi t detik per pengiriman.",
  "n": "3.26 M27",
  "s": "istilah-kapasitas-worker",
  "t": "Kapasitas worker",
  "u": "tahap-3/m27-hari-promo/"
 },
 "kebijakan sebagai kode": {
  "b": "t6-residensi",
  "d": "Aturan yang ditulis dalam bahasa deklaratif seperti kode, dengan program yang menanyakan keputusannya ke mesin kebijakan, bukan memuat aturannya sendiri.",
  "h": "istilah/kebijakan-sebagai-kode/",
  "n": "6.8 Keamanan 13",
  "s": "istilah-kebijakan-sebagai-kode",
  "t": "Kebijakan sebagai kode",
  "u": "tahap-6/keamanan-13-data-per-negara/"
 },
 "kelas queue": {
  "b": "t3-m27",
  "d": "Kolom di baris queue yang menentukan urutan klaim: kelas lebih kecil diklaim lebih dulu, lalu nomor lebih kecil.",
  "n": "3.26 M27",
  "s": "istilah-kelas-queue",
  "t": "Kelas queue",
  "u": "tahap-3/m27-hari-promo/"
 },
 "kill switch": {
  "b": "t4-kartu",
  "d": "Feature flag yang tugasnya mematikan satu fitur seketika tanpa deploy, mis. menolak semua otorisasi kartu baru.",
  "h": "istilah/kill-switch/",
  "n": "4.23 Kartu virtual",
  "s": "istilah-kill-switch",
  "t": "Kill switch",
  "u": "tahap-4/kartu-virtual/"
 },
 "kredit": {
  "b": "t2-ledger",
  "d": "Sisi kanan sebuah jurnal akuntansi; di setiap jurnal total kredit sama dengan total debit, dan akun kewajiban bertambah di sisi kredit.",
  "h": "istilah/kredit/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-kredit",
  "t": "Kredit",
  "u": "tahap-2/ledger/"
 },
 "kubernetes": {
  "b": "t5-service",
  "d": "Sistem yang menjadwalkan pod, yaitu grup container, ke banyak mesin dalam satu cluster.",
  "h": "istilah/kubernetes/",
  "n": "5.13 Dari modul ke service",
  "s": "istilah-kubernetes",
  "t": "Kubernetes",
  "u": "tahap-5/modul-ke-service/"
 },
 "kunci akun": {
  "b": "t2-m16",
  "d": "Penolakan login sementara pada satu akun sesudah beberapa kali gagal berturut-turut, yang menahan penebak tetapi juga pemilik akun yang sebenarnya.",
  "h": "istilah/kunci-akun/",
  "n": "2.27 M16",
  "s": "istilah-kunci-akun",
  "t": "Kunci akun",
  "u": "tahap-2/m16-akun-terkunci/"
 },
 "kunci bisnis": {
  "b": "t5-batch",
  "d": "Nilai unik yang dibentuk dari fakta bisnis, mis. jadwal dan nomor angsuran, dan dijaga constraint database tanpa batas umur.",
  "n": "5.21 Batch harian tahan crash",
  "s": "istilah-kunci-bisnis",
  "t": "Kunci bisnis",
  "u": "tahap-5/batch-tahan-crash/"
 },
 "kuorum": {
  "b": "t6-m55",
  "d": "Jumlah anggota paling sedikit dari satu kelompok yang harus menjawab sebelum sebuah aksi dianggap selesai, mis. n standby pada ANY n di PostgreSQL.",
  "h": "istilah/kuorum/",
  "n": "6.6 M55",
  "s": "istilah-kuorum",
  "t": "Kuorum",
  "u": "tahap-6/m55-wilayah-hilang/"
 },
 "last-write-wins": {
  "b": "t3-offline",
  "d": "Aturan konflik: dari beberapa perubahan pada hal yang sama, yang tersimpan paling akhir menang dan yang lain dibuang.",
  "h": "istilah/last-write-wins/",
  "n": "3.21 Offline-first dan sinkron",
  "s": "istilah-last-write-wins",
  "t": "Last-write-wins",
  "u": "tahap-3/offline-first/"
 },
 "latency": {
  "b": "t3-observability",
  "d": "Lama waktu satu request dari dikirim sampai response diterima.",
  "n": "3.7 Observability",
  "s": "istilah-latency",
  "t": "Latency",
  "u": "tahap-3/observability/"
 },
 "lazy loading": {
  "b": "t2-n-plus-1",
  "d": "Memuat data berelasi baru saat kode pertama kali mengaksesnya, dengan satu query setiap akses.",
  "h": "istilah/lazy-loading/",
  "n": "2.16 N+1 query",
  "s": "istilah-lazy-loading",
  "t": "Lazy loading",
  "u": "tahap-2/n-plus-1/"
 },
 "lease": {
  "b": "B10.1",
  "d": "Batas waktu satu pekerjaan di queue dipegang satu worker. Kalau worker mati sebelum selesai, pekerjaan diberikan ke worker lain setelah lease habis.",
  "n": "Background job, queue, retry (versi lama)",
  "s": "istilah-lease",
  "t": "Lease",
  "u": "b-fondasi/b10-1-background-job/"
 },
 "ledger": {
  "b": "t2-saldo-bukan-kolom",
  "d": "Cara mencatat uang dengan menyimpan setiap perpindahan sebagai baris yang tidak diubah; saldo adalah jumlah baris itu, bukan angka yang ditimpa.",
  "h": "istilah/ledger/",
  "n": "2.6 Kenapa saldo bukan kolom",
  "s": "istilah-ledger",
  "t": "Ledger",
  "u": "tahap-2/saldo-bukan-kolom/"
 },
 "load balancer": {
  "b": "D2",
  "d": "Komponen yang membagi request ke beberapa instance server yang sama.",
  "n": "Scaling (versi lama)",
  "s": "istilah-load-balancer",
  "t": "Load balancer",
  "u": "d-system-design/d2-scaling/"
 },
 "lock": {
  "b": "t2-race-lock",
  "d": "Tanda di database bahwa satu transaction sedang memakai baris atau tabel, sehingga transaction lain harus menunggu.",
  "h": "istilah/lock/",
  "n": "2.11 Race condition",
  "s": "istilah-lock",
  "t": "Lock",
  "u": "tahap-2/race-lock/"
 },
 "lock_timeout": {
  "b": "t2-skema-tanpa-downtime",
  "d": "Batas waktu menunggu lock di PostgreSQL; bila lewat, perintah menyerah dengan galat 55P03, bukan antre tanpa batas.",
  "h": "istilah/lock-timeout/",
  "n": "2.22 Ubah skema tanpa downtime",
  "s": "istilah-lock-timeout",
  "t": "lock_timeout",
  "u": "tahap-2/skema-tanpa-downtime/"
 },
 "log": {
  "b": "t3-observability",
  "d": "Catatan kejadian per request atau per peristiwa, ditulis aplikasi untuk dibaca saat menyelidiki masalah.",
  "n": "3.7 Observability",
  "s": "istilah-log",
  "t": "Log",
  "u": "tahap-3/observability/"
 },
 "lost update": {
  "b": "t2-race-lock",
  "d": "Perubahan yang hilang karena dua transaction membaca nilai lama yang sama lalu saling menimpa.",
  "n": "2.11 Race condition",
  "s": "istilah-lost-update",
  "t": "Lost update",
  "u": "tahap-2/race-lock/"
 },
 "mTLS": {
  "b": "t5-mtls",
  "d": "TLS dua arah: selain client memeriksa sertifikat server, server meminta dan memeriksa sertifikat dari client.",
  "h": "istilah/mtls/",
  "n": "5.19 mTLS antar service",
  "s": "istilah-mtls",
  "t": "mTLS (mutual TLS)",
  "u": "tahap-5/mtls-antar-service/"
 },
 "merchant": {
  "b": "t3-jembatan",
  "d": "Pihak yang menerima pembayaran lewat Rekeningo. Di Tahap 1 sampai 3 merchant adalah warung.",
  "n": "3.32 Pratinjau PRD v4",
  "s": "istilah-merchant",
  "t": "Merchant",
  "u": "tahap-3/jembatan-prd-v4/"
 },
 "merge queue": {
  "b": "t5-m44",
  "d": "Queue di GitHub yang menggabungkan pull request ke branch yang ramai sesudah pemeriksaannya lolos, dengan memeriksa tiap perubahan bersama perubahan di depannya.",
  "h": "istilah/merge-queue/",
  "n": "5.12 M44",
  "s": "istilah-merge-queue",
  "t": "Merge queue",
  "u": "tahap-5/m44-rilis-menunggu-lima-tim/"
 },
 "metode idempoten": {
  "b": "t2-kursor",
  "d": "Metode HTTP yang efeknya di server sama untuk satu request atau banyak request identik: PUT, DELETE, dan semua metode safe seperti GET.",
  "h": "istilah/metode-idempoten/",
  "n": "2.19 Pagination kursor",
  "s": "istilah-metode-idempoten",
  "t": "Metode idempoten",
  "u": "tahap-2/pagination-kursor/"
 },
 "metric": {
  "b": "t3-observability",
  "d": "Angka yang dihitung terus-menerus, mis. jumlah request per detik atau persentase error.",
  "n": "3.7 Observability",
  "s": "istilah-metric",
  "t": "Metric",
  "u": "tahap-3/observability/"
 },
 "microservice": {
  "b": "B7.2",
  "d": "Gaya arsitektur yang memecah backend jadi beberapa service kecil yang di-deploy terpisah dan saling memanggil lewat jaringan.",
  "n": "Modular monolith (versi lama)",
  "s": "istilah-microservice",
  "t": "Microservice",
  "u": "b-fondasi/b7-2-batas-modul/"
 },
 "middleware": {
  "b": "B7.1",
  "d": "Fungsi yang dijalankan sebelum atau sesudah semua handler, mis. pemeriksa token atau pencatat log.",
  "n": "1.21 Lapisan dasar",
  "s": "istilah-middleware",
  "t": "Middleware",
  "u": "tahap-1/lapisan-dasar/"
 },
 "migration": {
  "b": "B4.1",
  "d": "File berurutan yang mengubah skema database, disimpan dan direview seperti kode.",
  "n": "1.25 Migration",
  "s": "istilah-migration",
  "t": "Migration",
  "u": "tahap-1/migration/"
 },
 "minor unit": {
  "b": "t6-m56",
  "d": "Satuan terkecil sebuah mata uang. Jumlah disimpan sebagai bilangan bulat dalam satuan itu, mis. 1.000 untuk 10,00 pada mata uang dua desimal.",
  "n": "6.7 M56",
  "s": "istilah-minor-unit",
  "t": "Minor unit",
  "u": "tahap-6/m56-jurnal-tukar/"
 },
 "modular monolith": {
  "b": "t4-modul",
  "d": "Satu aplikasi yang di-deploy sebagai satu unit, tapi kodenya dibagi ke modul dengan batas yang tegas.",
  "h": "istilah/modular-monolith/",
  "n": "4.13 Modular monolith",
  "s": "istilah-modular-monolith",
  "t": "Modular monolith",
  "u": "tahap-4/modular-monolith/"
 },
 "monolith": {
  "b": "A1",
  "d": "Satu aplikasi backend yang memuat semua fitur dan di-deploy sebagai satu unit.",
  "n": "1.3 Apa yang dikerjakan backend",
  "s": "istilah-monolith",
  "t": "Monolith",
  "u": "tahap-1/apa-yang-dikerjakan-backend/"
 },
 "multi-region": {
  "b": "t6-m55",
  "d": "Menjalankan satu sistem di lebih dari satu wilayah (region), yaitu lokasi geografis dengan pusat data. Pada aktif-pasif satu wilayah melayani dan lainnya menunggu failover; pada aktif-aktif semua melayani.",
  "h": "istilah/multi-region/",
  "n": "6.6 M55",
  "s": "istilah-multi-region",
  "t": "Multi-region",
  "u": "tahap-6/m55-wilayah-hilang/"
 },
 "mutual TLS": {
  "b": "t5-mtls",
  "d": "TLS dua arah: selain client memeriksa sertifikat server, server meminta dan memeriksa sertifikat dari client.",
  "h": "istilah/mtls/",
  "n": "5.19 mTLS antar service",
  "s": "istilah-mtls",
  "t": "mTLS (mutual TLS)",
  "u": "tahap-5/mtls-antar-service/"
 },
 "n+1 query": {
  "b": "t2-n-plus-1",
  "d": "Pola satu query untuk daftar lalu satu query lagi untuk setiap item di daftar itu.",
  "h": "istilah/n-1-query/",
  "n": "2.16 N+1 query",
  "s": "istilah-n-1-query",
  "t": "N+1 query",
  "u": "tahap-2/n-plus-1/"
 },
 "nonce": {
  "b": "t5-waf",
  "d": "Nilai sekali pakai yang tidak boleh berulang. Di tanda tangan pesan, penerima menolak pesan bila nilainya muncul dua kali. Di AES-GCM, nonce acak 96 bit tidak boleh berulang untuk kunci yang sama.",
  "h": "istilah/nonce/",
  "n": "5.25 Pintu untuk pihak luar",
  "s": "istilah-nonce",
  "t": "Nonce",
  "u": "tahap-5/pintu-mitra-waf/"
 },
 "nonrepeatable read": {
  "b": "t2-isolation-level",
  "d": "Anomali: baris yang sama dibaca dua kali dalam satu transaction dan nilainya berbeda, karena transaction lain sudah commit perubahan.",
  "n": "2.12 Isolation level",
  "s": "istilah-nonrepeatable-read",
  "t": "Nonrepeatable read",
  "u": "tahap-2/isolation-level/"
 },
 "object storage": {
  "b": "B11.2",
  "d": "Layanan penyimpanan file besar per objek, diakses lewat HTTP, mis. layanan kompatibel S3.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-object-storage",
  "t": "Object storage",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "offline-first": {
  "b": "t3-offline",
  "d": "Desain app yang menyimpan perubahan di HP dulu, lalu menyinkronkannya ke server saat sinyal ada.",
  "n": "3.21 Offline-first dan sinkron",
  "s": "istilah-offline-first",
  "t": "Offline-first",
  "u": "tahap-3/offline-first/"
 },
 "on-call": {
  "b": "t3-tim-infra",
  "d": "Giliran jaga: satu orang dalam tim menerima alert dan menanganinya selama satu giliran, mis. satu minggu. Rotasi bisa memakai dua penjaga sekaligus, primer dan sekunder.",
  "h": "istilah/on-call/",
  "n": "3.27 Tim dan infra Tahap 3",
  "s": "istilah-on-call",
  "t": "On-call",
  "u": "tahap-3/tim-infra/"
 },
 "on-prem": {
  "b": "t5-onprem",
  "d": "Perangkat dan jaringan milik PT sendiri yang dijalankan di ruang milik PT. Bila ruangnya sewaan, disebut colo.",
  "h": "istilah/on-prem/",
  "n": "5.28 On-prem lawan cloud",
  "s": "istilah-on-prem",
  "t": "On-prem (on-premises)",
  "u": "tahap-5/on-prem-lawan-cloud/"
 },
 "optimistic lock": {
  "b": "t2-race-lock",
  "d": "Cara mencegah lost update dengan mengecek nomor versi saat menulis, tanpa mengunci baris saat membaca.",
  "h": "istilah/optimistic-lock/",
  "n": "2.11 Race condition",
  "s": "istilah-optimistic-lock",
  "t": "Optimistic lock",
  "u": "tahap-2/race-lock/"
 },
 "outbox": {
  "b": "t3-outbox",
  "d": "Tabel tempat event ditulis dalam transaction yang sama dengan perubahan data, lalu dikirim oleh worker.",
  "h": "istilah/outbox/",
  "n": "3.9 Outbox transaksional dan worker",
  "s": "istilah-outbox",
  "t": "Outbox",
  "u": "tahap-3/outbox-worker/"
 },
 "output encoding": {
  "b": "t3-m25",
  "d": "Mengubah teks yang akan ditulis ke halaman supaya tanda khusus HTML tampil sebagai teks dan tidak dibaca sebagai markup.",
  "n": "3.22 M25",
  "s": "istilah-output-encoding",
  "t": "Output encoding",
  "u": "tahap-3/m25-kotak-peringatan/"
 },
 "over-fetching": {
  "b": "t2-payload",
  "d": "Response yang mengirim lebih banyak kolom atau baris daripada yang dipakai layar.",
  "h": "istilah/over-fetching/",
  "n": "2.20 Ukuran payload dan kuota HP",
  "s": "istilah-over-fetching",
  "t": "Over-fetching",
  "u": "tahap-2/ukuran-payload/"
 },
 "p50": {
  "b": "t3-observability",
  "d": "Persentil latency: 95% request selesai lebih cepat dari angka p95, dan separuh request lebih cepat dari p50 (median).",
  "n": "3.7 Observability",
  "s": "istilah-p95-p50",
  "t": "p95 / p50",
  "u": "tahap-3/observability/"
 },
 "p95": {
  "b": "t3-observability",
  "d": "Persentil latency: 95% request selesai lebih cepat dari angka p95, dan separuh request lebih cepat dari p50 (median).",
  "n": "3.7 Observability",
  "s": "istilah-p95-p50",
  "t": "p95 / p50",
  "u": "tahap-3/observability/"
 },
 "pagination": {
  "b": "t2-kursor",
  "d": "Membagi daftar panjang menjadi potongan kecil yang diminta satu per satu.",
  "h": "istilah/pagination/",
  "n": "2.19 Pagination kursor",
  "s": "istilah-pagination",
  "t": "Pagination",
  "u": "tahap-2/pagination-kursor/"
 },
 "pagination kursor": {
  "b": "t2-kursor",
  "d": "Pagination yang meminta baris sesudah nilai urutan baris terakhir yang sudah tampil, bukan halaman ke-N, jadi tetap stabil saat baris baru masuk.",
  "h": "istilah/pagination-kursor/",
  "n": "2.19 Pagination kursor",
  "s": "istilah-pagination-kursor",
  "t": "Pagination kursor (keyset)",
  "u": "tahap-2/pagination-kursor/"
 },
 "partisi": {
  "b": "D2",
  "d": "Satu bagian dari kumpulan data yang dibagi supaya tiap bagian dikelola terpisah. Di database: satu bagian tabel besar, mis. per bulan. Di Kafka: satu log berurutan dalam satu topik, dibaca tepat satu consumer dalam tiap consumer group pada satu waktu.",
  "n": "Scaling (versi lama)",
  "s": "istilah-partisi",
  "t": "Partisi",
  "u": "d-system-design/d2-scaling/"
 },
 "partisi topik": {
  "b": "t5-fanout",
  "d": "Log berurutan di dalam satu topik Kafka, dibaca tepat satu consumer dalam tiap consumer group pada satu waktu.",
  "n": "5.15 Fan-out dan event streaming",
  "s": "istilah-partisi-topik",
  "t": "Partisi topik",
  "u": "tahap-5/fan-out/"
 },
 "partitioning": {
  "b": "D2",
  "d": "Membagi satu tabel besar jadi beberapa partisi di database yang sama, mis. per bulan, supaya query dan arsip hanya menyentuh sebagian data.",
  "n": "Scaling (versi lama)",
  "s": "istilah-partitioning",
  "t": "Partitioning",
  "u": "d-system-design/d2-scaling/"
 },
 "pasangan wilayah": {
  "b": "t6-m55",
  "d": "Wilayah kedua yang dipasangkan dengan satu wilayah utama sebagai tempat salinan dan tujuan failover-nya. Ini nama pilihan Rekeningo, bukan istilah baku.",
  "n": "6.6 M55",
  "s": "istilah-pasangan-wilayah",
  "t": "Pasangan wilayah",
  "u": "tahap-6/m55-wilayah-hilang/"
 },
 "passkey": {
  "b": "t3-xss-csrf",
  "d": "Nama populer untuk kredensial WebAuthn yang disimpan di sisi client dan dipakai login tanpa password: authenticator di perangkat user membuat satu pasang kunci untuk satu situs, dan situs itu mengaitkan kunci publiknya dengan akun.",
  "h": "istilah/passkey/",
  "n": "3.23 XSS, CSRF, cookie sesi, passkey",
  "s": "istilah-passkey",
  "t": "Passkey (WebAuthn)",
  "u": "tahap-3/xss-csrf-cookie/"
 },
 "payload": {
  "b": "t2-payload",
  "d": "Isi data yang dikirim di body request atau response, biasanya JSON.",
  "n": "2.20 Ukuran payload dan kuota HP",
  "s": "istilah-payload",
  "t": "Payload",
  "u": "tahap-2/ukuran-payload/"
 },
 "phantom read": {
  "b": "t2-isolation-level",
  "d": "Anomali: query yang sama dalam satu transaction mengembalikan kumpulan baris berbeda, karena transaction lain menambah atau menghapus baris.",
  "n": "2.12 Isolation level",
  "s": "istilah-phantom-read",
  "t": "Phantom read",
  "u": "tahap-2/isolation-level/"
 },
 "polling": {
  "b": "E4",
  "d": "App menanyakan status ke server berulang kali dengan jeda tetap.",
  "n": "Push dan real-time (versi lama)",
  "s": "istilah-polling",
  "t": "Polling",
  "u": "e-mobile/e4-push-real-time/"
 },
 "posting": {
  "b": "t2-ledger",
  "d": "Satu baris uang di dalam jurnal untuk satu buku: negatif bila uang keluar, positif bila masuk; saldo buku adalah jumlah posting-nya.",
  "h": "istilah/posting/",
  "n": "2.7 Ledger double-entry",
  "s": "istilah-posting",
  "t": "Posting",
  "u": "tahap-2/ledger/"
 },
 "primary": {
  "b": "t5-read-replica",
  "d": "Database utama yang menerima semua perintah tulis; replica menyalin perubahan dari primary.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-primary",
  "t": "Primary",
  "u": "tahap-5/read-replica/"
 },
 "primary key": {
  "b": "B2.1",
  "d": "Kolom yang nilainya unik dan dipakai untuk mengenali satu baris.",
  "n": "1.12 Data modeling dan relasi",
  "s": "istilah-primary-key",
  "t": "Primary key",
  "u": "tahap-1/data-modeling/"
 },
 "produk data": {
  "b": "t6-m53",
  "d": "Data yang disediakan satu domain untuk tim lain dan dirawat seperti produk, dengan pemakainya diperlakukan seperti pelanggan. Dalam data mesh, istilah ini untuk data analitik.",
  "n": "6.4 M53",
  "s": "istilah-produk-data",
  "t": "Produk data",
  "u": "tahap-6/m53-laporan-kosong/"
 },
 "promosi": {
  "b": "t5-rpo-rto",
  "d": "Mengubah standby menjadi server yang menerima tulisan, di PostgreSQL dengan pg_promote() atau pg_ctl promote.",
  "n": "5.9 RPO, RTO, dan failover",
  "s": "istilah-promosi",
  "t": "Promosi",
  "u": "tahap-5/rpo-rto-failover/"
 },
 "proxy": {
  "b": "B11.2",
  "d": "Program perantara yang meneruskan request antara client dan server. Proxy milik backend menambahkan hal yang tidak boleh dipegang client, mis. credential; proxy di laptop penguji dipakai untuk melihat dan mengubah request.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-proxy",
  "t": "Proxy",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "proxy keluar": {
  "b": "t4-infra-secret",
  "d": "Proxy dengan alamat tetap yang dilewati panggilan keluar ke vendor, supaya vendor yang memakai allowlist selalu melihat satu alamat.",
  "h": "istilah/proxy-keluar/",
  "n": "4.17 Secret manager, IaC, alamat keluar",
  "s": "istilah-proxy-keluar",
  "t": "Proxy keluar (egress proxy)",
  "u": "tahap-4/secret-iac-alamat-keluar/"
 },
 "pseudonim": {
  "b": "t6-residensi",
  "d": "Pengenal pengganti yang dipasang menggantikan pengenal asli seseorang atau perangkat, supaya identitas aslinya tersembunyi.",
  "h": "istilah/pseudonim/",
  "n": "6.8 Keamanan 13",
  "s": "istilah-pseudonim",
  "t": "Pseudonim",
  "u": "tahap-6/keamanan-13-data-per-negara/"
 },
 "pull request review": {
  "b": "t2-tim-infra",
  "d": "Satu orang selain penulis membaca perubahan di pull request, lalu menyetujuinya atau meminta perbaikan sebelum perubahan digabung.",
  "h": "istilah/pull-request-review/",
  "n": "2.24 Tim dan infra Tahap 2",
  "s": "istilah-pull-request-review",
  "t": "Pull request review",
  "u": "tahap-2/tim-infra/"
 },
 "query plan": {
  "b": "t2-index",
  "d": "Rencana langkah yang dipilih database untuk menjalankan satu query, dilihat dengan EXPLAIN.",
  "h": "istilah/query-plan/",
  "n": "2.17 Index dan query plan",
  "s": "istilah-query-plan",
  "t": "Query plan",
  "u": "tahap-2/index-query-plan/"
 },
 "queue": {
  "b": "t3-outbox",
  "d": "Daftar pekerjaan yang menunggu diproses oleh worker, satu per satu atau paralel.",
  "n": "3.9 Outbox transaksional dan worker",
  "s": "istilah-queue",
  "t": "Queue",
  "u": "tahap-3/outbox-worker/"
 },
 "race condition": {
  "b": "t2-race-lock",
  "d": "Hasil yang bergantung pada urutan dua proses yang berjalan bersamaan.",
  "h": "istilah/race-condition/",
  "n": "2.11 Race condition",
  "s": "istilah-race-condition",
  "t": "Race condition",
  "u": "tahap-2/race-lock/"
 },
 "rate limit": {
  "b": "C4",
  "d": "Batas jumlah request per waktu dari satu sumber, mis. lima percobaan login per menit.",
  "n": "Security dasar dan rate limit (versi lama)",
  "s": "istilah-rate-limit",
  "t": "Rate limit",
  "u": "c-operasional/c4-security-dasar/"
 },
 "read replica": {
  "b": "t5-read-replica",
  "d": "Salinan database yang hanya melayani baca dan bisa tertinggal dari database utama.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-read-replica",
  "t": "Read replica",
  "u": "tahap-5/read-replica/"
 },
 "read-your-writes": {
  "b": "t5-lag",
  "d": "Jaminan bahwa user langsung melihat perubahan yang baru ditulisnya, walau bacaan biasa dilayani replica yang tertinggal.",
  "n": "5.7 Replication lag dan read-your-writes",
  "s": "istilah-read-your-writes",
  "t": "Read-your-writes",
  "u": "tahap-5/replication-lag/"
 },
 "rekonsiliasi": {
  "b": "t4-rekonsiliasi",
  "d": "Mencocokkan catatan sendiri dengan catatan pihak lain, order demi order, lalu mencatat selisihnya sebagai insiden bernomor, bukan mengoreksinya dengan tangan.",
  "h": "istilah/rekonsiliasi/",
  "n": "4.9 Rekonsiliasi dengan gateway",
  "s": "istilah-rekonsiliasi",
  "t": "Rekonsiliasi",
  "u": "tahap-4/rekonsiliasi-gateway/"
 },
 "replication lag": {
  "b": "t5-lag",
  "d": "Jeda antara perubahan di database utama dan munculnya perubahan itu di replica.",
  "n": "5.7 Replication lag dan read-your-writes",
  "s": "istilah-replication-lag",
  "t": "Replication lag",
  "u": "tahap-5/replication-lag/"
 },
 "residensi data": {
  "b": "t6-residensi",
  "d": "Penetapan wilayah tempat data tertentu boleh disimpan dan diproses, termasuk salinannya seperti standby dan backup. Rumusan penulis, [perlu verifikasi].",
  "h": "istilah/residensi-data/",
  "n": "6.8 Keamanan 13",
  "s": "istilah-residensi-data",
  "t": "Residensi data",
  "u": "tahap-6/keamanan-13-data-per-negara/"
 },
 "retry": {
  "b": "t2-idempotency",
  "d": "Mengirim ulang request yang gagal atau tidak dijawab.",
  "h": "istilah/retry/",
  "n": "2.14 Retry dan idempotency key",
  "s": "istilah-retry",
  "t": "Retry",
  "u": "tahap-2/retry-idempotency/"
 },
 "reverse proxy": {
  "b": "B11.2",
  "d": "Server di depan aplikasi yang menerima request dari internet lalu meneruskannya, sambil mengurus hal bersama seperti TLS dan kompresi.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-reverse-proxy",
  "t": "Reverse proxy",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "rolling deploy": {
  "b": "C3",
  "d": "Mengganti instance satu per satu, supaya selalu ada instance yang melayani request.",
  "n": "1.31 Deployment dan rollback",
  "s": "istilah-rolling-deploy",
  "t": "Rolling deploy",
  "u": "tahap-1/deployment-rollback/"
 },
 "round trip": {
  "b": "B11.2",
  "d": "Satu kali bolak-balik request dan response antara app dan server. Di jaringan seluler, setiap round trip menambah latency.",
  "n": "Proxy dan BFF (versi lama)",
  "s": "istilah-round-trip",
  "t": "Round trip",
  "u": "b-fondasi/b11-2-proxy-bff/"
 },
 "router": {
  "b": "B1.1",
  "d": "Bagian framework yang mencocokkan method dan path request dengan handler yang tepat.",
  "n": "1.16 HTTP",
  "s": "istilah-router",
  "t": "Router",
  "u": "tahap-1/http/"
 },
 "router database": {
  "b": "t5-read-replica",
  "d": "Bagian framework web yang memilih koneksi database untuk tiap query, mis. primary untuk tulis dan replica untuk baca. Di Django namanya database router.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-router-database",
  "t": "Router database",
  "u": "tahap-5/read-replica/"
 },
 "rumpun jaga": {
  "b": "t6-tim-infra",
  "d": "Kelompok beberapa tim yang berbagi satu rotasi on-call, jadi orang dalam rotasi lebih banyak daripada satu tim. Ini nama pilihan Rekeningo, bukan istilah baku.",
  "h": "istilah/rumpun-jaga/",
  "n": "6.10 Tim dan infra Tahap 6",
  "s": "istilah-rumpun-jaga",
  "t": "Rumpun jaga",
  "u": "tahap-6/tim-infra/"
 },
 "saga": {
  "b": "D3",
  "d": "Pola untuk proses yang melewati beberapa service: setiap langkah punya transaction sendiri, dan kegagalan dibatalkan dengan langkah kompensasi.",
  "n": "Replica dan consistency (versi lama)",
  "s": "istilah-saga",
  "t": "Saga",
  "u": "d-system-design/d3-consistency/"
 },
 "saldo cache": {
  "b": "t2-saldo-bukan-kolom",
  "d": "Salinan jumlah posting satu buku di kolom buku.saldo_cache, dibaca app supaya cepat dan dicek tiap malam terhadap jumlah posting.",
  "h": "istilah/saldo-cache/",
  "n": "2.6 Kenapa saldo bukan kolom",
  "s": "istilah-saldo-cache",
  "t": "Saldo cache",
  "u": "tahap-2/saldo-bukan-kolom/"
 },
 "secret manager": {
  "b": "t4-infra-secret",
  "d": "Layanan yang menyimpan secret di luar kode dan file konfigurasi, dan dibaca aplikasi lewat API dengan token saat ia membutuhkannya.",
  "h": "istilah/secret-manager/",
  "n": "4.17 Secret manager, IaC, alamat keluar",
  "s": "istilah-secret-manager",
  "t": "Secret manager",
  "u": "tahap-4/secret-iac-alamat-keluar/"
 },
 "secure storage": {
  "b": "t1-idor",
  "d": "Penyimpanan terenkripsi milik sistem operasi HP untuk rahasia kecil seperti token sesi: Keychain di iOS, kunci di Android Keystore.",
  "n": "1.29 IDOR, enumerasi, dan token di app",
  "s": "istilah-secure-storage",
  "t": "Secure storage",
  "u": "tahap-1/idor-token-app/"
 },
 "semantic conflict": {
  "b": "t2-m14",
  "d": "Dua perubahan yang digabung tanpa konflik teks, tetapi gabungannya membuat program berperilaku lain dari yang diharapkan masing-masing.",
  "h": "istilah/semantic-conflict/",
  "n": "2.23 M14",
  "s": "istilah-semantic-conflict",
  "t": "Semantic conflict",
  "u": "tahap-2/m14-batas-harian/"
 },
 "semaphore": {
  "b": "B8",
  "d": "Penghitung yang membatasi berapa pekerjaan boleh berjalan bersamaan; pekerjaan berikutnya menunggu sampai ada yang selesai.",
  "n": "Concurrency dan async (versi lama)",
  "s": "istilah-semaphore",
  "t": "Semaphore",
  "u": "b-fondasi/b8-concurrency/"
 },
 "serializable": {
  "b": "t2-isolation-level",
  "d": "Isolation level paling ketat: hasil transaction bersamaan harus sama dengan menjalankannya satu per satu; yang melanggar ditolak SQLSTATE 40001.",
  "h": "istilah/serializable/",
  "n": "2.12 Isolation level",
  "s": "istilah-serializable",
  "t": "Serializable",
  "u": "tahap-2/isolation-level/"
 },
 "serialization anomaly": {
  "b": "t2-isolation-level",
  "d": "Anomali: hasil beberapa transaction yang berjalan bersamaan tidak sama dengan hasil menjalankannya satu per satu dalam urutan mana pun.",
  "n": "2.12 Isolation level",
  "s": "istilah-serialization-anomaly",
  "t": "Serialization anomaly",
  "u": "tahap-2/isolation-level/"
 },
 "service catalog": {
  "b": "t6-m52",
  "d": "Sistem terpusat yang mencatat pemilik dan metadata semua software di satu organisasi, mis. service, website, library, dan data pipeline.",
  "h": "istilah/service-catalog/",
  "n": "6.3 M52",
  "s": "istilah-service-catalog",
  "t": "Service catalog",
  "u": "tahap-6/m52-template-service/"
 },
 "service mesh": {
  "b": "t5-adr-60",
  "d": "Lapisan infrastruktur yang mengurus keamanan, observability, dan lalu lintas antar service lewat proxy di jalur panggilan, tanpa mengubah kode service.",
  "h": "istilah/service-mesh/",
  "n": "5.30 ADR 60",
  "s": "istilah-service-mesh",
  "t": "Service mesh",
  "u": "tahap-5/sengaja-belum/"
 },
 "sharding": {
  "b": "D2",
  "d": "Membagi data ke beberapa database berdasarkan shard key, mis. per wilayah. Shard key adalah kolom yang menentukan baris masuk ke shard mana, mis. wilayah atau negara tempat akun terdaftar.",
  "n": "Scaling (versi lama)",
  "s": "istilah-sharding",
  "t": "Sharding",
  "u": "d-system-design/d2-scaling/"
 },
 "signature": {
  "b": "B5.1",
  "d": "Nilai hasil perhitungan kriptografi atas data dan secret, untuk membuktikan data tidak diubah.",
  "n": "1.27 Authentication",
  "s": "istilah-signature",
  "t": "Signature",
  "u": "tahap-1/authentication/"
 },
 "snapshot": {
  "b": "t2-isolation-level",
  "d": "Gambaran data pada satu saat, misalnya isi database yang dilihat satu query atau transaction, dan saldo akhir periode yang disimpan supaya tidak dijumlah ulang.",
  "h": "istilah/snapshot/",
  "n": "2.12 Isolation level",
  "s": "istilah-snapshot",
  "t": "Snapshot",
  "u": "tahap-2/isolation-level/"
 },
 "source of truth": {
  "b": "A1",
  "d": "Satu tempat yang isinya dianggap benar ketika salinan lain berbeda, mis. database backend untuk saldo; cache dan data di HP hanya salinan.",
  "n": "1.3 Apa yang dikerjakan backend",
  "s": "istilah-source-of-truth",
  "t": "Source of truth",
  "u": "tahap-1/apa-yang-dikerjakan-backend/"
 },
 "staging": {
  "b": "t3-tim-infra",
  "d": "Lingkungan uji yang dibuat semirip mungkin dengan produksi, tempat perubahan dicoba sebelum user sungguhan menyentuhnya.",
  "h": "istilah/staging/",
  "n": "3.27 Tim dan infra Tahap 3",
  "s": "istilah-staging",
  "t": "Staging",
  "u": "tahap-3/tim-infra/"
 },
 "stale": {
  "b": "B9",
  "d": "Data yang sudah tidak terbaru, mis. harga lama yang masih tersimpan di cache.",
  "n": "Caching dan invalidation (versi lama)",
  "s": "istilah-stale",
  "t": "Stale",
  "u": "b-fondasi/b9-caching/"
 },
 "standby": {
  "b": "t5-read-replica",
  "d": "Server PostgreSQL yang menerima WAL dari primary dan memutarnya ulang. Standby yang menjawab query disebut hot standby.",
  "n": "5.5 Read replica dan model baca",
  "s": "istilah-standby",
  "t": "Standby",
  "u": "tahap-5/read-replica/"
 },
 "standby sinkron": {
  "b": "t5-rpo-rto",
  "d": "Standby yang ditunggu primary saat COMMIT, jadi jawaban sukses baru dikirim sesudah standby menyimpan commit-nya.",
  "n": "5.9 RPO, RTO, dan failover",
  "s": "istilah-standby-sinkron",
  "t": "Standby sinkron",
  "u": "tahap-5/rpo-rto-failover/"
 },
 "stateless": {
  "b": "D2",
  "d": "Server tidak menyimpan keadaan antar-request di memorinya, jadi request mana pun bisa dilayani instance mana pun.",
  "n": "Scaling (versi lama)",
  "s": "istilah-stateless",
  "t": "Stateless",
  "u": "d-system-design/d2-scaling/"
 },
 "status code": {
  "b": "B1.1",
  "d": "Angka tiga digit di response yang menyatakan hasil request, mis. 201 berhasil dibuat atau 401 belum login.",
  "n": "1.16 HTTP",
  "s": "istilah-status-code",
  "t": "Status code",
  "u": "tahap-1/http/"
 },
 "tail sampling": {
  "b": "t5-tim-infra",
  "d": "Memilih trace yang disimpan sesudah melihat semua atau sebagian besar span-nya, sehingga trace berkesalahan bisa selalu disimpan.",
  "n": "5.27 Tim dan infra Tahap 5",
  "s": "istilah-tail-sampling",
  "t": "Tail sampling",
  "u": "tahap-5/tim-infra/"
 },
 "tes integrasi": {
  "b": "t2-tim-infra",
  "d": "Tes yang menjalankan kode bersama komponen sungguhan di sekitarnya, misalnya database, bukan tiruannya.",
  "h": "istilah/tes-integrasi/",
  "n": "2.24 Tim dan infra Tahap 2",
  "s": "istilah-tes-integrasi",
  "t": "Tes integrasi",
  "u": "tahap-2/tim-infra/"
 },
 "testcontainers": {
  "b": "t2-tim-infra",
  "d": "Pustaka yang menyalakan container, misalnya PostgreSQL, dari dalam kode tes dan menunggu sampai siap dipakai.",
  "h": "istilah/testcontainers/",
  "n": "2.24 Tim dan infra Tahap 2",
  "s": "istilah-testcontainers",
  "t": "Testcontainers",
  "u": "tahap-2/tim-infra/"
 },
 "throughput": {
  "b": "t3-observability",
  "d": "Jumlah pekerjaan yang selesai per satuan waktu, mis. request per detik.",
  "n": "3.7 Observability",
  "s": "istilah-throughput",
  "t": "Throughput",
  "u": "tahap-3/observability/"
 },
 "timeout": {
  "b": "B11",
  "d": "Batas waktu menunggu sebelum sebuah panggilan dianggap gagal.",
  "n": "Integrasi pihak ketiga (versi lama)",
  "s": "istilah-timeout",
  "t": "Timeout",
  "u": "b-fondasi/b11-integrasi-pihak-ketiga/"
 },
 "token": {
  "b": "B5.1",
  "d": "String yang dibawa request sebagai bukti siapa pengirimnya, mis. token login di header Authorization; siapa pun yang memegangnya bisa memakainya. Di token bucket, token berarti satu jatah request.",
  "n": "1.27 Authentication",
  "s": "istilah-token",
  "t": "Token",
  "u": "tahap-1/authentication/"
 },
 "token LSN": {
  "b": "t5-lag",
  "d": "Posisi primary di WAL sesudah satu COMMIT. Server mengirimnya ke app di kepala X-Lsn-Tulis, dan app mengembalikannya di bacaan berikutnya. Isinya posisi di log, bukan bukti siapa pengirimnya.",
  "n": "5.7 Replication lag dan read-your-writes",
  "s": "istilah-token-lsn",
  "t": "Token LSN",
  "u": "tahap-5/replication-lag/"
 },
 "token bucket": {
  "b": "C4",
  "d": "Algoritma rate limit: setiap key (IP atau akun) punya bucket berisi token yang terisi ulang dengan laju tetap, dan setiap request memakai satu token.",
  "n": "Security dasar dan rate limit (versi lama)",
  "s": "istilah-token-bucket",
  "t": "Token bucket",
  "u": "c-operasional/c4-security-dasar/"
 },
 "token passthrough": {
  "b": "t4-audit",
  "d": "Pola yang dilarang di server MCP: menerima token yang tidak diterbitkan untuknya, lalu meneruskannya ke API hilir.",
  "n": "4.25 Back office dan audit log berantai",
  "s": "istilah-token-passthrough",
  "t": "Token passthrough",
  "u": "tahap-4/audit-log-back-office/"
 },
 "token perangkat": {
  "b": "t3-notifikasi",
  "d": "Pengenal satu HP yang diberikan layanan push ke app. Server menyimpannya dan memakainya sebagai alamat saat mengirim pemberitahuan ke HP itu.",
  "h": "istilah/token-perangkat/",
  "n": "3.3 Fitur notifikasi push",
  "s": "istilah-token-perangkat",
  "t": "Token perangkat",
  "u": "tahap-3/fitur-notifikasi/"
 },
 "trace": {
  "b": "t3-observability",
  "d": "Rekaman perjalanan satu request melewati beberapa komponen, lengkap dengan durasi tiap bagian.",
  "n": "3.7 Observability",
  "s": "istilah-trace",
  "t": "Trace",
  "u": "tahap-3/observability/"
 },
 "traceparent": {
  "b": "t3-observability",
  "d": "Header HTTP standar W3C yang membawa trace-id perjalanan satu request, supaya komponen yang berbeda bisa menyambung trace yang sama.",
  "h": "istilah/traceparent/",
  "n": "3.7 Observability",
  "s": "istilah-traceparent",
  "t": "traceparent",
  "u": "tahap-3/observability/"
 },
 "trade-off": {
  "b": "D1",
  "d": "Pilihan yang memberi satu kelebihan dengan membayar satu kekurangan.",
  "n": "1.38 Kerangka berpikir dan estimasi",
  "s": "istilah-trade-off",
  "t": "Trade-off",
  "u": "tahap-1/kerangka-estimasi/"
 },
 "traffic router": {
  "b": "t5-rollout",
  "d": "Komponen yang menggeser lalu lintas antar versi aplikasi menurut bobot, mis. 5% ke versi baru. Di Kubernetes, ingress controller atau service mesh menjalankan peran itu.",
  "n": "5.23 Progressive delivery dan kill switch",
  "s": "istilah-traffic-router",
  "t": "Traffic router",
  "u": "tahap-5/progressive-delivery/"
 },
 "transaction": {
  "b": "B3.1",
  "d": "Sekelompok perintah database yang berhasil semua atau batal semua.",
  "n": "1.23 Transaction",
  "s": "istilah-transaction",
  "t": "Transaction",
  "u": "tahap-1/transaction/"
 },
 "tutup buku": {
  "b": "t2-tutup-buku",
  "d": "Pemeriksaan akhir periode: untuk setiap buku, saldo awal ditambah mutasi harus sama dengan saldo akhir, dan seluruh jurnal harus seimbang.",
  "h": "istilah/tutup-buku/",
  "n": "2.4 Fitur tutup buku",
  "s": "istilah-tutup-buku",
  "t": "Tutup buku",
  "u": "tahap-2/fitur-tutup-buku/"
 },
 "umur notifikasi tertua": {
  "b": "t3-m27",
  "d": "Berapa detik baris tertua yang masih menunggu di queue sudah menunggu; nol bila tidak ada yang menunggu.",
  "n": "3.26 M27",
  "s": "istilah-umur-notifikasi-tertua",
  "t": "Umur notifikasi tertua",
  "u": "tahap-3/m27-hari-promo/"
 },
 "webhook": {
  "b": "t4-webhook",
  "d": "HTTP request yang dikirim sistem lain ke API kita saat ada kejadian, mis. pembayaran berhasil.",
  "n": "4.7 Webhook masuk",
  "s": "istilah-webhook",
  "t": "Webhook",
  "u": "tahap-4/webhook-masuk/"
 },
 "worker": {
  "b": "t3-outbox",
  "d": "Proses terpisah yang mengambil pekerjaan dari queue dan mengerjakannya di luar jalur request. Di server web seperti WSGI, worker juga berarti satu proses yang melayani request.",
  "h": "istilah/worker/",
  "n": "3.9 Outbox transaksional dan worker",
  "s": "istilah-worker",
  "t": "Worker",
  "u": "tahap-3/outbox-worker/"
 }
};

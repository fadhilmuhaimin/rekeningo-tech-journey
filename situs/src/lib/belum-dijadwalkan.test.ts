// Penjaga keputusan 1816: baris tabel "Sengaja belum dilakukan" yang sudah dijawab halaman sesudahnya menunjuk halaman itu.
// Baris-baris ini dulu bertuliskan "Belum dijadwalkan", karena halaman jawabannya belum ada saat ditulis.
// Halaman jawaban dibaca lewat tautan di kolom terakhir, bukan lewat nama file di sini. Jadi tes gagal bila label lama kembali,
// bila tautannya berpindah ke halaman lain, atau bila jawabannya hilang dari halaman yang ditunjuk.
import { describe, expect, test } from "vitest";
import fs from "node:fs";
import path from "node:path";
import cerita from "../../data/cerita.json";

const docs = path.resolve(__dirname, "../content/docs");
const baca = (rel: string): string => fs.readFileSync(path.join(docs, rel), "utf8");
const hal = cerita.halaman as unknown as { id: string; path: string }[];
const urutan = (id: string): number => hal.findIndex((h) => h.id === id);
const halaman = (id: string): string => {
  const h = hal.find((x) => x.id === id);
  if (!h) throw new Error(`registry: ${id} tidak ada`);
  return baca(h.path.replace(/\.md$/, ".mdx"));
};

const sel = (baris: string): string[] => baris.split(/(?<!\\)\|/).slice(1, -1).map((s) => s.trim());
const tabelTunda = (mdx: string): string[][] => {
  const mulai = mdx.indexOf("| Yang ditunda | Kenapa ditunda | Muncul lagi di |");
  expect(mulai, "tabel Sengaja belum dilakukan").toBeGreaterThan(-1);
  return mdx.slice(mulai).split("\n\n")[0]!.split("\n").slice(2).map(sel);
};

// [halaman, yang ditunda, kolom "Muncul lagi di", kalimat di halaman yang ditunjuk]
const DIJAWAB: [string, string, string, string[]][] = [
  ["t3-pool", "Circuit breaker", "[[t4-breaker]]", ["4. Jalur queue dijaga breaker per `tujuan` yang menjeda klaim lajur."]],
  ["t4-skema", "Database fisik terpisah per modul", "[[t5-adr-60]]", ["| 3. Database terpisah per service | Dua service saling memperlambat di cluster yang sama, terbaca dari L per schema |"]],
  ["t4-modul", "Database fisik terpisah per modul", "[[t5-adr-60]]", ["| 3. Database terpisah per service | Dua service saling memperlambat di cluster yang sama, terbaca dari L per schema |"]],
  ["t4-modul", "TLS antar service dan rotasi kunci layanan", "[[t5-mtls]]", [
    "8. Pemeriksa kunci bersama `X-Layanan-Kunci` dicabut dari jalur ke ledger sesudah semua pemanggilnya memakai sertifikat.",
    "Ketiga, rotasi: satu nilai bersama diganti di semua pemegangnya, sedangkan tiap service punya sertifikat dan umur sendiri (penalaran, rotasi Tidak dijalankan).",
  ]],
  ["t4-tim-infra", "Atestasi app", "[[t5-adr-60]]", ["| 10. Provenance SLSA, HTTP Message Signatures, atestasi app | Pihak luar atau auditor memintanya |"]],
  ["t4-tim-infra", "Tempat flag kill switch kartu di luar proses", "[[t5-rollout]]", ["5. Kill switch kartu adalah satu sakelar `kartu_aktif` di tabel `sakelar` di primary, dibaca semua pod"]],
  ["t4-tim-infra", "Rilis kartu bertahap 1%, 5%, 25%, 100%", "[[t5-rollout]]", ["1. Rilis kartu memakai Argo Rollouts v1.10.1 dengan canary 1%, 5%, 25%, 100% (Asumsi naskah)"]],
  ["t4-tim-infra", "Pemindai kunci produksi atas seluruh konfigurasi staging dan state IaC", "[[t5-tim-infra]]", [
    "menutup satu butir \"Sengaja belum\" di [[t4-tim-infra]], yaitu pemindai kunci atas state IaC.",
    "4. Pemindai kunci berjalan atas repo konfigurasi dan state IaC, selain file konfigurasi staging di ADR 44.",
  ]],
  ["t5-kms", "OpenBao mode produksi: penyimpanan persisten, unseal, audit, dan cadangan KEK", "[[t6-residensi]] untuk unseal dan cadangan KEK. Sisanya belum dijadwalkan", [
    "| Cadangan KEK | Wilayah pasangan yang diizinkan | Snapshot terenkripsi, kunci pembukanya di tempat lain |",
    "Unseal key dipecah empat dengan ambang tiga, dua pecahan untuk Security dan dua untuk SRE (Asumsi desain).",
  ]],
  ["t5-kms", "Enkripsi cadangan database", "[[t6-residensi]]", ["| File arsip dan backup database | Sama dengan data identitas | Ciphertext, dengan data key terbungkus KEK |"]],
  ["t5-rollout", "Langkah 1% dan 25%, dan promosi manual", "[[t6-m54]] untuk langkah 1% dan 25%. Promosi manual belum dijadwalkan", ["2. Tiap rilis lewat canary golden path ([[t6-m52]]) dengan langkah 1%, 5%, 25%, dan 100%."]],
  ["t5-rpo-rto", "Fencing dan `pg_rewind`", "[[t6-m55]] untuk fencing antar wilayah. Fencing satu mesin dan `pg_rewind` belum dijadwalkan", [
    "ADR 48 aturan 3 tetap untuk satu mesin di dalam satu wilayah. Fencing dimulai sebelum promosi. Wilayah yang tidak terjangkau tidak bisa dimatikan dari luar, jadi fencing-nya empat langkah",
  ]],
];

describe("baris yang ditunda menunjuk halaman yang menjawabnya", () => {
  test.each(DIJAWAB)("%s · %s", (id, ditunda, muncul, bukti) => {
    const baris = tabelTunda(halaman(id)).filter((r) => r[0] === ditunda);
    expect(baris, "satu baris di tabel").toHaveLength(1);
    expect(baris[0]![2]).toBe(muncul);
    const tujuan = muncul.match(/^\[\[([^\]]+)\]\]/)![1]!;
    expect(urutan(tujuan), `${tujuan} sesudah ${id} di registry`).toBeGreaterThan(urutan(id));
    for (const b of bukti) expect(halaman(tujuan), `jawaban di ${tujuan}`).toContain(b);
  });

  test("bagian yang tidak dijawab halaman lain tetap ditulis belum dijadwalkan", () => {
    expect(halaman("t6-residensi"), "audit OpenBao dan penyimpanan persisten").not.toMatch(/persisten|audit OpenBao|audit device/i);
    expect(halaman("t6-m54"), "promosi manual").not.toMatch(/promosi manual|jeda manual/i);
    for (const h of hal.filter((x) => x.id.startsWith("t6-"))) expect(halaman(h.id), `pg_rewind di ${h.id}`).not.toContain("pg_rewind");
  });

  // 5.30 menulis nasib lima dari sebelas butir 4.26. Yang dikerjakan menunjuk halaman yang sama di kedua tabel.
  test("lima butir 4.26 yang dibawa ke Tahap 5 menurut 5.30 tidak lagi bertanda belum dijadwalkan di 4.26", () => {
    const h530 = halaman("t5-adr-60");
    const lima = h530.slice(h530.indexOf("| Butir di 4.26 |")).split("\n\n")[0]!.split("\n").slice(2).map(sel);
    expect(lima).toHaveLength(5);
    const t426 = tabelTunda(halaman("t4-tim-infra"));
    for (const [butir, nasib, tempat] of lima) {
      const r = t426.find((x) => x[0] === butir);
      expect(r, butir).toBeDefined();
      expect(r![2], butir).toMatch(/^\[\[[^\]]+\]\]$/);
      if (nasib!.startsWith("Dikerjakan")) expect(tempat, butir).toContain(r![2]);
    }
  });
});

describe("kalimat lain di halaman yang sama tidak membantah tabelnya", () => {
  test("4.13: database fisik terpisah punya pemicu di 5.30, dan pool per modul tetap belum dijadwalkan seperti di 4.29 dan 4.5", () => {
    const h = halaman("t4-modul");
    expect(h).toContain("Database fisik terpisah punya pemicunya di [[t5-adr-60]], dan pool per modul belum dijadwalkan.");
    expect(h).not.toMatch(/database fisik terpisah belum dijadwalkan/i);
    expect(halaman("t4-adr-45")).toContain("pool per modul belum dijadwalkan ([[t4-modul]])");
    for (const id of ["t4-modul", "t4-skema"]) expect(tabelTunda(halaman(id)).find((r) => r[0] === "Satu pool koneksi per modul")![2], id).toBe("Belum dijadwalkan");
  });

  test("4.17: pemindai di 4.26 hanya atas file konfigurasi staging, dan 5.27 memperluasnya ke state IaC", () => {
    expect(halaman("t4-infra-secret")).toContain("[[t4-tim-infra]] menjalankan pemindai atas file konfigurasi staging di pipeline, dan [[t5-tim-infra]] memperluasnya ke state IaC.");
    expect(halaman("t4-tim-infra")).toContain("4. Pemindai kunci produksi berjalan di PR atas file konfigurasi staging. Memindai state IaC dan seluruh repositori Tidak dijalankan");
    expect(halaman("t5-tim-infra")).toContain("ADR 58 memperluasnya ke repo konfigurasi dan state IaC.");
  });

  test("5.26: ADR 66 menjawab sebagian pertanyaan pertama, dan dua pertanyaan lain tetap terbuka", () => {
    const h = halaman("t5-kms");
    expect(h).toContain("**Yang akan merevisinya.** ADR 66 di [[t6-residensi]] menjawab sebagian pertanyaan pertama: tiap negara punya KEK di KMS wilayahnya (Tidak dijalankan). Sisanya menunggu keputusan pemilik.");
    expect(h).toContain("Pertama, tempat KEK dan tempat file arsip di produksi supaya satu salinan tidak membawa keduanya. Kedua, tempat jangkar yang tidak bisa ditulis pihak yang menulis database. Ketiga, hak `UPDATE` dua kolom untuk role aplikasi, dan job yang menjalankan `rewrap`.");
    const h68 = halaman("t6-residensi");
    expect(h68).toContain("2. Tiap negara punya KEK di KMS wilayahnya, dengan pola ADR 57.");
    expect(h68).toContain("ADR 57 menulis pemisahan itu sebagai pertanyaan terbuka.");
    expect(h68, "jangkar dan hak UPDATE tidak dijawab 6.8").not.toMatch(/jangkar|`UPDATE`/i);
  });
});

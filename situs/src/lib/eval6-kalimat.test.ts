// Penjaga keputusan 1815 untuk dua halaman lama yang tidak punya penjaga sendiri: 1.38 dan 2.5.
// Keduanya menulis Tahap 6 "belum punya asumsi". Kalimat itu benar sampai 6.2 terbit, dan sesudahnya menyesatkan pembaca.
// Asumsinya dibaca dari 6.2, supaya 2.5 dan 6.2 tidak bisa berbeda lagi. Kalimat lain dari keputusan 1815 dijaga di tes halamannya
// (fitur-teknis-t6, tim-infra-t6, m52, mtls, sengaja-belum-t6, keamanan-13).
import { describe, expect, test } from "vitest";
import fs from "node:fs";
import path from "node:path";

const docs = path.resolve(__dirname, "../content/docs");
const baca = (rel: string): string => fs.readFileSync(path.join(docs, rel), "utf8");
const hal62 = baca("tahap-6/fitur-ke-teknis.mdx");
const hal138 = baca("tahap-1/kerangka-estimasi.mdx");
const hal25 = baca("tahap-2/skema-data.mdx");

describe("asumsi beban Tahap 6 ada di 6.2, dan halaman lama menunjuk ke sana", () => {
  const [, user, persen] = hal62.match(/Masukan tabel ini semuanya Asumsi: ([\d.]+) user terdaftar, aktif (\d+)%/)!;
  const posting = hal62.match(/([\d.]+) × 3 × 2 × 365 = ([\d,]+) miliar posting/)!;

  test("1.38 menunjuk ke 6.2 untuk asumsi beban Tahap 6", () => {
    expect(hal138).toContain("sekarang untuk Tahap 1 sampai 5. Tahap 6 adalah proyeksi, dan asumsi bebannya ada di [[t6-fitur-teknis]].");
  });

  test("2.5: persen aktif dan jumlah posting Tahap 6 sama dengan 6.2, dan bulat ke angka di tabelnya", () => {
    const aktif = Number(user!.replaceAll(".", "")) * (Number(persen) / 100);
    expect(aktif).toBe(Number(posting[1]!.replaceAll(".", "")));
    const miliar = (aktif * 3 * 2 * 365) / 1e9;
    expect(miliar.toFixed(2).replace(".", ",")).toBe(posting[2]);
    const bulat = miliar.toFixed(1).replace(".", ",");
    expect(hal25).toContain(`| 6 (proyeksi) | 10 juta | ${persen}% | per negara | \`posting\` ±${bulat} miliar |`);
    expect(hal25).toContain(`Untuk Tahap 6, ${persen}% adalah asumsi di [[t6-fitur-teknis]], dan hasilnya ${posting[2]} miliar posting, ditulis ±${bulat} miliar.`);
  });

  test("tidak ada halaman yang menulis Tahap 6 belum punya asumsi", () => {
    const semua = (fs.readdirSync(docs, { recursive: true }) as string[]).filter((f) => /\.mdx?$/.test(f));
    expect(semua.length).toBeGreaterThan(200);
    for (const f of semua) expect(baca(f), f).not.toMatch(/Tahap 6[^.\n]*belum punya asumsi/i);
  });
});

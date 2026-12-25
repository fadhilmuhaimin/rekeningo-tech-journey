// Penjaga halaman 6.11 (keputusan 1750 sampai 1752, ditinjau 1753): angka, hitungan, ID, nomor ADR, tautan, label sumber, rentang Snippet, klaim "tidak ada",
// diagram Rantai t6-adr69-inti.json, data widget t6-adr69-banding.json, kartu Cek diri, dan baris riset di sengaja-belum.mdx (tahap-6).
// Nilai diturunkan dari naskah Tahap 6 (tabel angka beban, tabel pemicu ADR 60, baris ADR 69, tabel Yang tidak bisa dibuktikan tanpa lab, tabel tim),
// PROPOSAL, registry, halaman 5.17, 5.29, 5.30, 6.1, dan 6.2, rekaman labs/t5-gabung/output, kode labs/api-t5, dan baris riset R6-160 sampai R6-164.
// Tiga lapis: (1) nilai turunan dan kalimat berangka dihitung ulang dari sumbernya; (2) tabel per sel dan kalimat penentu ditulis tangan sesudah dibaca
// ke sumbernya, dan PERBARUI_KUNCI tidak menimpanya; (3) kata halaman, JSON, dan kartu dikunci per baris di sengaja-belum-t6.halaman.nilai.ts. Lapis 3
// bisa dimatikan (TANPA_KUNCI=1, TANPA_SIDIK=1) untuk mutasi, dan dibuat ulang sesudah teks sengaja diubah:
// PERBARUI_KUNCI=1 vitest run src/lib/sengaja-belum-t6.halaman.test.ts.
// Penjaga tidak menangkap SALAHNYA kalimat yang terkunci. Halaman ini tanpa lab: kapasitas satu primary, jaringan antar wilayah dan antar host, request per
// layar, dan umur event tertua tidak pernah diukur. Halaman 6.10 belum merge saat ini ditulis, jadi kalimatnya tidak dikunci di sini.
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import rantaiMentah from "../../data/diagram/t6-adr69-inti.json";
import registry from "../../data/cerita.json";
import { DataRantai } from "./rantai";
import { daftarBlok, cekTemplat } from "./blok";
import { KALIMAT_TERKUNCI, KUNCI_JSON, SIDIK } from "./sengaja-belum-t6.halaman.nilai";

const akar = path.resolve(__dirname, "../../..");
const baca = (rel: string): string => fs.readFileSync(path.join(akar, rel), "utf8");
interface Banding {
  judul: string;
  opsi: { id: string; nama: string; baris: { id: string; label: string; sub?: string }[][]; judulBaris?: string[] }[];
  fitur: { label: string; sorot: Record<string, string[]>; catatan: Record<string, string>; nada?: Record<string, string> }[];
}
interface H { id: string; judul: string; tahap: number | string; nomor?: string; ada?: boolean; jenis?: string; inti?: boolean; menit?: number; prasyarat?: string[]; peran?: string[]; adr?: number[]; path?: string; masalah?: string }
interface Kartu { id: string; halaman: string; judul: string; url: string; tanya: string; jawab: string }

const halaman = baca("situs/src/content/docs/tahap-6/sengaja-belum.mdx");
const badan = halaman.slice(halaman.indexOf("<Blok"));
const frontmatter = halaman.split(/^---\n/m)[1]!;
const banding = JSON.parse(baca("situs/lama/widgets/data/t6-adr69-banding.json")) as Banding;
const kartuT6 = (JSON.parse(baca("situs/lama/widgets/data/kartu.json")) as Kartu[]).filter((x) => x.halaman === "t6-adr-69");
const naskah = baca("plan/CERITA-TAHAP-6.md");
const proposal = baca("plan/PROPOSAL.md");
const riset6 = baca("plan/RISET-TAHAP-6.md");
const hal517 = baca("situs/src/content/docs/tahap-5/pooler-koneksi.mdx");
const hal515 = baca("situs/src/content/docs/tahap-5/fan-out.mdx");
const hal519 = baca("situs/src/content/docs/tahap-5/mtls-antar-service.mdx");
const hal529 = baca("situs/src/content/docs/tahap-5/m51-prd-v6.mdx");
const hal530 = baca("situs/src/content/docs/tahap-5/sengaja-belum.mdx");
const hal330 = baca("situs/src/content/docs/tahap-3/sengaja-belum.mdx");
const hal231 = baca("situs/src/content/docs/tahap-2/sengaja-belum.mdx");
const hal314 = baca("situs/src/content/docs/tahap-3/m21-satu-proses-mati.mdx");
const hal61 = baca("situs/src/content/docs/tahap-6/prd-v6.mdx");
const hal62 = baca("situs/src/content/docs/tahap-6/fitur-ke-teknis.mdx");
const hal66 = baca("situs/src/content/docs/tahap-6/m55-wilayah-hilang.mdx");
const hal68 = baca("situs/src/content/docs/tahap-6/keamanan-13-data-per-negara.mdx");
const hal69 = baca("situs/src/content/docs/tahap-6/m57-biaya-per-transaksi.mdx");
const panggilan = baca("labs/t5-gabung/output/panggilan.txt").split("\n");
const latensi = baca("labs/t5-gabung/output/latensi.txt").split("\n");
const outboxGo = baca("labs/api-t5/internal/repo/outbox.go").split("\n");
const antrean = baca("labs/t5-fanout/output/antrean.txt").split("\n");
const tanpaKunci = process.env.TANPA_KUNCI === "1";
const tanpaSidik = process.env.TANPA_SIDIK === "1";

const hal = registry.halaman as unknown as H[];
const dari = (id: string): H => {
  const h = hal.find((x) => x.id === id);
  if (!h) throw new Error(`registry: ${id} tidak ada`);
  return h;
};
const cari = (pola: RegExp, teks: string, nama: string): RegExpMatchArray => {
  const m = teks.match(pola);
  if (!m) throw new Error(`sumber: ${nama} tidak ditemukan`);
  return m;
};
const hitung = (teks: string, potong: string): number => teks.split(potong).length - 1;
const sekali = (k: string, teks = badan): void => expect(hitung(teks, k), k).toBe(1);
const pecahBaris = (b: string): string[] => b.replaceAll("\\|", "¦").split("|").slice(1, -1).map((x) => x.trim().replaceAll("¦", "\\|"));
const tabelDari = (teks: string, awalan: string): string[][] => {
  const i = teks.indexOf(awalan);
  if (i < 0) throw new Error(`tabel tidak ada: ${awalan}`);
  const keluar: string[][] = [];
  for (const b of teks.slice(i).split("\n")) { if (!b.startsWith("|")) break; keluar.push(pecahBaris(b)); }
  return keluar;
};
const barisRiset = (id: string): string => riset6.split("\n").find((b) => b.startsWith(`| ${id} |`)) ?? "";
const nilaiAngka = (s: string): number => Number(s.replace(/\./g, "").replace(",", "."));
const bulat = (x: number, d = 0): number => Math.floor(x * 10 ** d + 0.5 + 1e-9) / 10 ** d; // setengah ke atas seperti pembaca
const f = (x: number, d = 0): string => {
  const [i, p] = bulat(x, d).toFixed(d).split(".");
  const ribu = i!.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return p ? `${ribu},${p}` : ribu;
};
const persen = (a: number, b: number, d = 0): string => `${f((a / b) * 100, d)}%`;
const blok = (nama: string): string => {
  const i = badan.indexOf(`<Blok nama="${nama}"`);
  if (i < 0) throw new Error(`blok ${nama}`);
  return badan.slice(i, badan.indexOf("</Blok>", i));
};
const KATA: Record<number, string> = { 1: "satu", 2: "dua", 3: "tiga", 4: "empat", 5: "lima", 6: "enam", 7: "tujuh", 8: "delapan", 10: "sepuluh", 11: "sebelas", 12: "dua belas", 17: "tujuh belas" };
const kata = (n: number): string => { const k = KATA[n]; if (!k) throw new Error(`kata bilangan ${n}`); return k; };
const besar = (s: string): string => s.replace(/^./, (c) => c.toUpperCase());

// --- masukan dari naskah bagian 3 (Asumsi)
const beban = naskah.slice(naskah.indexOf("### Angka beban Tahap 6"), naskah.indexOf("## 3b."));
const barisBeban = (nama: string): string => beban.split("\n").find((b) => b.startsWith(`| ${nama} |`)) ?? "";
const USER = nilaiAngka(cari(/Isinya ([\d.]+) user terdaftar/, beban, "user")[1]!);
const AKTIF_PERSEN = Number(cari(/user terdaftar, aktif (\d+)%/, beban, "aktif")[1]);
const REQ = Number(cari(/(\d+) request per user aktif per hari/, beban, "request")[1]);
const PUNCAK = Number(cari(/faktor puncak (\d+), dan 86\.400/, beban, "puncak")[1]);
const TRX = Number(cari(/Transaksi uang (\d) per user aktif per hari/, beban, "trx")[1]);
const TRX2 = Number(cari(/Registry Tahap 5 memakai (\d)/, beban, "trx registry")[1]);
const TOPUP = nilaiAngka(cari(/2\.000\.000 × (0,\d+)\)/, barisBeban("Notifikasi uang"), "top-up")[1]!);
const BAGI = cari(/negara (\d+)%, (\d+)%, dan (\d+)%/, beban, "pembagian negara").slice(1).map((x) => Number(x) / 100) as [number, number, number];
const HARI = 86400;
const aktif = (USER * AKTIF_PERSEN) / 100;
const perDetik = (perUser: number): number => ((aktif * perUser) / HARI) * PUNCAK;
const rps = perDetik(REQ);
const uang = perDetik(TRX);
const uang2 = perDetik(TRX2);
const notif = perDetik(TRX + TOPUP);
const notif2 = perDetik(TRX2 + TOPUP);
const W = nilaiAngka(cari(/13\.888,9 × (0,\d+) detik/, barisBeban("Koneksi database"), "W")[1]!);
const TERSEDIA = Number(cari(/koneksi tertahan lawan (\d+) tersedia dan server pool (\d+)/, barisBeban("Koneksi database"), "koneksi")[1]);
const POOL_SERVER = Number(cari(/server pool (\d+) di ADR 52/, barisBeban("Koneksi database"), "server pool")[1]);
const merchant = uang * (Number(cari(/(\d+)% dari puncak seluruh negara/, barisBeban("Akun panas"), "persen merchant")[1]) / 100);
const merchant2 = merchant * (uang2 / uang);
const RTT = [1000, 3000].map((km) => (2 * km) / 200000); // detik; ±200.000 km per detik di serat (Asumsi naskah)
const batasAkun = 1 / RTT[0]!;
const ANGGARAN = nilaiAngka(cari(/(43,2), 21,6/, barisBeban("Anggaran kegagalan"), "anggaran")[1]!);
const MATI = Number(cari(/(\d+) menit \(Ilustrasi, M55\)/, barisBeban("Hilang satu wilayah"), "menit mati")[1]);
const RTO = Number(cari(/\((\d+) menit RTO wilayah: 69,4%\)/, barisBeban("Hilang satu wilayah"), "RTO wilayah")[1]);
const PANGGILAN = Number(cari(/^(\d+) panggilan per skor|(\d+) panggilan per skor/, barisBeban("Skor risiko"), "panggilan")[2]);
const SERVICE = 6;
const NEGARA = BAGI.length;
const ORANG = (nama: string): number => Number(cari(new RegExp(`^\\| ${nama} \\| (\\d+) \\|`, "m"), naskah, `tim ${nama}`)[1]);
const jaga = ORANG("Platform") + ORANG("SRE");
const NILAI_K = [50, 100, 300, 500, 1000];
const h = dari("t6-adr-69");
const T = "2026-12-24";

describe("estimasi: delapan baris dihitung ulang dari masukan naskah, dan sama dengan tabel 6.2", () => {
  const t = tabelDari(badan, "| Besaran di puncak |");
  test("masukan naskah dan kalimat masukan halaman", () => {
    expect([USER, AKTIF_PERSEN, REQ, PUNCAK, TRX, TRX2, TOPUP, BAGI, W, TERSEDIA, POOL_SERVER, ANGGARAN, MATI, RTO, PANGGILAN]).toEqual([10000000, 20, 60, 10, 3, 2, 0.25, [0.6, 0.25, 0.15], 0.02, 97, 60, 43.2, 47, 30, 6]);
    sekali(`Masukannya Asumsi: ${f(USER)} user terdaftar, ${AKTIF_PERSEN}% aktif per hari, dan faktor puncak ${PUNCAK}. Tiap user aktif membuat ${REQ} request, ${TRX} transaksi uang, dan ${f(TOPUP, 2)} top-up per hari. Angka dalam kurung memakai ${TRX2} transaksi, angka registry Tahap 5 ([[t5-prd]]). Negara terbesar memegang ${BAGI[0] * 100}% beban (Asumsi cerita).`);
    expect((registry.tahap as unknown as { asumsi: { trx: number } }[])[4]!.asumsi.trx).toBe(TRX2);
  });
  test("kepala tabel, nama delapan baris, dan butir yang memakainya", () => {
    expect(t[0]).toEqual(["Besaran di puncak", "Hitungan di 6.2", "Sesudah ADR Tahap 6", "Dipakai butir"]);
    expect(t.slice(2).map((r) => [r[0], r[3]])).toEqual([["Request per detik", "3"], ["Transaksi uang per detik", "4 dan 9"], ["Notifikasi uang per detik", "8"], ["Koneksi tertahan", "3"], ["Satu merchant besar per detik", "2 dan 4"], ["RTT antar wilayah", "2 dan 7"], ["Wilayah mati lawan anggaran 43,2 menit", "2"], ["Panggilan skor risiko per detik", "7"]]);
    expect(t.slice(2)).toHaveLength(8);
    sekali(`Tabel ini memuat ${kata(8)} besaran yang dipakai ${kata(12)} butir, sebagai pemicu atau sebagai alasan menunda. Tabel lengkapnya, ${kata(17)} baris, ada di 6.2.`);
    expect(tabelDari(hal62, "| Besaran | Rumus |").slice(2)).toHaveLength(17);
  });
  test("tiap sel dihitung ulang", () => {
    const aktifT = f(aktif);
    expect(t.slice(2).map((r) => r.slice(1, 3))).toEqual([
      [`${aktifT} × ${REQ} ÷ ${f(HARI)} × ${PUNCAK} = ${f(rps, 1)}`, `Negara terbesar: ${f(rps * BAGI[0], 1)}`],
      [`${aktifT} × ${TRX} ÷ ${f(HARI)} × ${PUNCAK} = ${f(uang, 1)} (${f(uang2, 1)})`, `Primary paling ramai: ${f(uang * BAGI[0], 1)} (${f(uang2 * BAGI[0], 1)}), karena tiap negara punya database sendiri (ADR 66)`],
      [`(${f(aktif * TRX)} + ${f(aktif * TOPUP)}) ÷ ${f(HARI)} × ${PUNCAK} = ${f(notif, 1)} (${f(notif2, 1)})`, `Relay negara terbesar: ${f(notif * BAGI[0], 1)} (${f(notif2 * BAGI[0], 1)})`],
      [`${f(rps, 1)} × ${f(W, 2)} = ${f(rps * W, 1)}`, `Negara terbesar: ${f(rps * BAGI[0], 1)} × ${f(W, 2)} = ${f(rps * BAGI[0] * W, 1)}, lawan ${TERSEDIA} tersedia di Tahap 5`],
      [`5% × ${f(uang, 1)} = ${f(merchant, 1)} (${f(merchant2, 1)})`, `${f(merchant, 1)} ÷ ${f(batasAkun)} = ${persen(merchant, batasAkun)} (${persen(merchant2, batasAkun)}) dari batas satu akun pada 1.000 km (ADR 64)`],
      [`${f(RTT[0]! * 1000)} ms pada 1.000 km, ${f(RTT[1]! * 1000)} ms pada 3.000 km`, `Paling sedikit ${f(RTT[0]! * 1000)} ms di tiap commit (ADR 64)`],
      [`${MATI} ÷ ${f(ANGGARAN, 1)} = ${persen(MATI, ANGGARAN, 1)} (M55, Ilustrasi)`, `${RTO} ÷ ${f(ANGGARAN, 1)} = ${persen(RTO, ANGGARAN, 1)} bila RTO wilayah tercapai`],
      [`${PANGGILAN} × ${f(uang, 1)} = ${f(PANGGILAN * bulat(uang, 1), 1)} (${f(PANGGILAN * bulat(uang2, 1), 1)})`, "0 saat skor dihitung (ADR 67)"],
    ]);
    sekali(`Hasilnya dihitung dari nilai tepat, jadi ${PANGGILAN} × ${f(uang, 1)} dari nilai tepat ${f(PANGGILAN * uang, 1)}.`);
    sekali("Seluruh tabel adalah Hitungan atas Asumsi.");
  });
  test("angka yang sama tertulis di 6.2 dan di naskah", () => {
    for (const x of [rps, uang, uang2, notif, notif2, rps * W, rps * BAGI[0] * W, merchant, uang * BAGI[0], uang * BAGI[1], uang * BAGI[2], PANGGILAN * bulat(uang, 1)].map((v) => f(v, 1))) { expect(hal62, x).toContain(x); expect(beban, x).toContain(x); }
    expect(hal530).toContain("Semua nilai K di tabel ini adalah Ilustrasi.");
    expect(ANGGARAN).toBe(bulat(43200 * 0.001, 1));
    expect(naskah).toContain("RTO untuk hilangnya satu wilayah: 30 menit (Asumsi produk)");
  });
  test("asal angka: lima butir di bawah tabel", () => {
    const awal = badan.indexOf("Asal angka yang belum dijelaskan di atas:");
    const butir = badan.slice(awal, badan.indexOf("Baris Skor risiko bersandar")).split("\n").filter((b) => b.startsWith("- "));
    expect(butir).toEqual([
      "- *RTT* (round-trip time) adalah waktu satu pesan pergi dan pulang antara dua wilayah.",
      "- Merchant besar menerima 5% dari puncak ketiga negara (Asumsi cerita). Batas satu akun adalah 1 ÷ RTT, dan rumusnya Penalaran [perlu verifikasi] ([[t6-m55]]).",
      `- Lama satu request memegang koneksi, ${f(W, 2)} detik, berasal dari [[t5-prd]], dan ${TERSEDIA} koneksi tersedia dari [[t5-pooler]]. Hitungan koneksi menganggap semua request sampai ke primary.`,
      `- Anggaran ${f(ANGGARAN, 1)} menit berasal dari SLO 99,9% per 30 hari, dan RTO wilayah ${RTO} menit dari [[t6-prd]].`,
      "- *Relay* adalah proses yang mengirim baris outbox keluar dari database. Tiap database negara punya outbox sendiri, jadi relay-nya juga per negara (Penalaran).",
    ]);
  });
  test("ADR 52: 7 pod adalah jumlah pod pertama yang melewati 400, sama dengan 6.1", () => {
    const pool = 10; const maks = Number(cari(/dari bawaan 100 ke (\d+) per instance/, hal517, "max_client_conn")[1]);
    let pod = 1; while (SERVICE * pod * pool <= maks) pod++;
    expect(pod).toBe(7);
    sekali(`Batas koneksi dari pod ke pooler di ADR 52 juga sudah terlewati. ${besar(kata(pod))} pod tiap service memberi ${SERVICE} × ${pod} × ${pool} = ${SERVICE * pod * pool} koneksi, lawan ${maks} per instance pooler ([[t6-prd]], Hitungan atas Asumsi). Perbaikannya mengubah nilai, bukan memasang komponen baru (Penalaran).`);
    expect(hal61).toContain(`${SERVICE} × ${pod} × ${pool} = ${SERVICE * pod * pool} client`);
  });
  test("tiga kesimpulan sama arahnya dengan 6.2: koneksi melewati batas Tahap 5, kapasitas belum diukur, batas tanpa pemilik", () => {
    const k = badan.slice(badan.indexOf("**Tiga kesimpulan.**"), badan.indexOf("Estimasi ini tidak memilih komponen.")).split("\n").filter((b) => /^\d\. /.test(b));
    expect(k).toEqual([
      `1. Request naik 10 kali, dan koneksi tertahan melewati batas Tahap 5: ${f(rps * BAGI[0] * W, 1)} lawan ${TERSEDIA}. Angka ${TERSEDIA} ikut berubah bila servernya diganti. Batas yang tidak ikut berubah datang dari jarak (30 ms), orang (40% waktu jaga per tim), dan kegagalan beruntun (99,6%). Ketiganya dihitung di [[t6-fitur-teknis]].`,
      `2. Tidak ada hitungan di halaman ini yang menunjukkan satu primary tidak sanggup menulis ${f(uang * BAGI[0], 1)} transaksi uang per detik. Tidak ada juga yang menunjukkan ia sanggup.`,
      "3. Yang berbahaya adalah batas yang tidak punya pemilik dan jarak yang tidak dihitung, bukan banyaknya request.",
    ]);
    expect(hal62).toContain("Batas yang tidak ikut berubah dengan ukuran server bergantung pada jarak (30 ms dan 33,3 per detik), orang (40% jaga), dan kegagalan beruntun (99,6%).");
    sekali("Estimasi ini tidak memilih komponen. Ia memberi pembanding untuk pemicu di tabel berikut.");
  });
});

describe("rekaman Tahap 5 di baris Skor risiko, dan query umur event tertua", () => {
  test("Snippet sama dengan 6.2: panggilan.txt bagian B dan latensi.txt bagian B, tanpa baris lain", () => {
    const awalB = panggilan.findIndex((b) => b.startsWith("# --- B. Panggilan jaringan antar proses per transaksi")) + 1;
    const akhirB = panggilan.findIndex((b) => /panggilan per transaksi \(dibawa pesan\): 6 pada/.test(b)) + 1;
    const awalL = latensi.findIndex((b) => b.startsWith("# --- B. Anggaran 50 ms")) + 1;
    const akhirL = latensi.findIndex((b) => b.startsWith("jeda 10 ms: batas bawah 60 ms")) + 1;
    const s = `<Snippet files={["labs/t5-gabung/output/panggilan.txt:${awalB}:${akhirB}", "labs/t5-gabung/output/latensi.txt:${awalL}:${akhirL}"]} title="Rekaman lab Tahap 5: labs/t5-gabung/output/panggilan.txt bagian B, dan latensi.txt bagian B (jeda buatan per panggilan)" />`;
    sekali(s);
    expect(hal62).toContain(s);
    expect(panggilan[awalB + 2]).toContain("0 pada 400 dari 400 transaksi");
    expect(hal69).toMatch(new RegExp(`${PANGGILAN} × ${f(uang, 1)} = ${f(PANGGILAN * bulat(uang, 1), 1)}`)); // bentuk angka yang sama dengan 6.9
    expect(hal69).toMatch(/p95 skor antar host \|/); // 6.9 menunjuk ke halaman ini untuk pengukuran itu
    sekali(`Satu skor lewat tiga proses memakai ${PANGGILAN} panggilan, dan satu proses memakai 0:`);
    sekali("Jeda 10 ms di rekaman adalah jeda buatan (Asumsi lab), bukan RTT antar wilayah dan bukan jaringan antar host. Skor di lab adalah peraga, bukan model risiko.");
    sekali("Baris Skor risiko bersandar pada rekaman Tahap 5.");
  });
  test("query umur event tertua: rentang baris diturunkan dari kode, dan hanya rekaman Tahap 3 yang memuat hasilnya", () => {
    const i = outboxGo.findIndex((b) => b.includes("min(dibuat)")) + 1;
    expect(outboxGo.slice(0, i).reverse().find((b) => b.startsWith("func "))).toContain("RingkasOutbox");
    sekali(`<Snippet file="labs/api-t5/internal/repo/outbox.go" lines="${i - 1}:${i + 1}" lang="go" title="Kode lab: labs/api-t5/internal/repo/outbox.go, fungsi RingkasOutbox (umur baris outbox tertua)" />`);
    expect(outboxGo[i - 1]).toContain("status = 'menunggu'");
    expect(baca("labs/api-t3/internal/repo/outbox.go")).toContain(outboxGo[i - 1]!.trim());
    const keluaran = fs.readdirSync(path.join(akar, "labs")).filter((d) => /^(api-t5|t5-)/.test(d) && fs.existsSync(path.join(akar, "labs", d, "output")));
    for (const d of keluaran) for (const x of fs.readdirSync(path.join(akar, "labs", d, "output")).filter((x) => x.endsWith(".txt"))) expect(baca(`labs/${d}/output/${x}`), `${d}/${x}`).not.toContain("tertua_detik");
    expect(baca("labs/api-t3/output/outbox.txt")).toContain('"tertua_detik":<detik>');
    // satu-satunya batas umur outbox di rekaman Tahap 5: notifikasi uang di t5-fanout, pada versi yang laju pengumumannya dibatasi (keputusan 1753)
    const umur = keluaran.flatMap((d) => fs.readdirSync(path.join(akar, "labs", d, "output")).filter((x) => x.endsWith(".txt")).filter((x) => /umur notifikasi uang tertua/.test(baca(`labs/${d}/output/${x}`))).map((x) => `labs/${d}/output/${x}`));
    expect(umur).toEqual(["labs/t5-fanout/output/antrean.txt"]);
    const awalFan = antrean.findIndex((b) => b.startsWith("# --- B. Pengumuman lewat Kafka dan uang lewat outbox"));
    const bagianB = antrean.slice(awalFan, antrean.findIndex((b) => b.startsWith("-- mode rentan:")));
    const bayarLab = Number(cari(/(\d+) pembayaran Rp5\.000/, bagianB.join("\n"), "pembayaran di t5-fanout")[1]);
    const batasLab = Number(cari(/umur notifikasi uang tertua yang masih menunggu, diukur tiap 100 ms, tidak pernah melebihi (\d+) detik \(batas lab\): ya/, bagianB.join("\n"), "batas umur")[1]);
    expect(bagianB.join("\n")).toContain("versi benar: tiap consumer dibatasi 200 pesan per detik");
    expect(baca("labs/t5-fanout/run.py")).toContain("extract(epoch FROM now() - min(dibuat)), 0) FROM outbox WHERE tujuan = 'push' AND kelas = 0 AND status = 'menunggu'");
    expect(hal515).toContain(`umur uang tertua tidak melewati ${batasLab} detik (batas lab, Asumsi)`);
    sekali(`Rekaman lab Tahap 3 memuat hasil query yang sama sebagai \`<detik>\`, karena angkanya bergantung pada mesin (\`labs/api-t3/output/outbox.txt\`). Rekaman lab Tahap 5 hanya memuat batas untuk notifikasi uang (\`${umur[0]}\` bagian B). Pada ${bayarLab} pembayaran, dengan laju pengumuman dibatasi, yang tertua tidak melewati ${batasLab} detik (batas lab, Asumsi). Itu satu laptop, bukan ${f(notif * BAGI[0], 1)} per detik.`);
    sekali("**Query yang sudah ada.** Alat ukur baris 8 adalah umur event tertua yang masih menunggu. Kode lab Tahap 5 sudah memuatnya:");
  });
  test("komponen yang tidak ada: sembilan nama tidak ditemukan di sebelas folder lab Tahap 5, grpc dan protobuf hanya tidak langsung", () => {
    const folder = fs.readdirSync(path.join(akar, "labs")).filter((d) => /^(api-t5|t5-)/.test(d) && fs.statSync(path.join(akar, "labs", d)).isDirectory());
    let berkas = execSync("git ls-files labs/api-t5 'labs/t5-*'", { cwd: akar, maxBuffer: 1 << 26 }).toString().split("\n").filter(Boolean);
    if (berkas.length === 0) { // salinan kerja di luar git (uji mutasi): telusuri folder, tanpa cache alat
      const jalan = (d: string): string[] => fs.readdirSync(path.join(akar, d), { withFileTypes: true }).flatMap((e) => (e.name.startsWith(".") ? [] : e.isDirectory() ? jalan(`${d}/${e.name}`) : [`${d}/${e.name}`]));
      berkas = folder.flatMap((d) => jalan(`labs/${d}`));
    }
    const pilih = berkas.filter((x) => /\.(go|mod|sql|py|ya?ml)$/.test(x) || path.basename(x) === "Makefile");
    const dilihat = new Set(pilih.map((x) => x.split("/")[1]!));
    expect(dilihat.size).toBe(11);
    expect([...dilihat].filter((x) => x.startsWith("t5-"))).toHaveLength(10);
    sekali(`di ${kata(11)} folder: \`api-t5\` dan ${kata(10)} \`t5-*\`.`);
    const nama = cari(/^Nama (.+), dan (\w+) tidak ditemukan\./m, badan, "daftar nama"); // daftar dibaca dari halaman, lalu dipindai satu per satu
    const daftar = [...nama[1]!.split(", "), nama[2]!];
    expect(daftar).toEqual(["istio", "linkerd", "envoy", "debezium", "tigerbeetle", "temporal", "openfeature", "flagd", "graphql"]);
    for (const x of pilih) {
      const isi = baca(x).toLowerCase();
      for (const n of daftar) expect(isi.includes(n), `${n} di ${x}`).toBe(false);
      for (const b of isi.split("\n").filter((b) => /grpc|protobuf/.test(b))) expect([path.extname(x), b.includes("// indirect")], `${x}: ${b}`).toEqual([".mod", true]);
    }
    sekali("Nama grpc dan protobuf hanya muncul sebagai dependency tidak langsung di `go.mod`. Klaim ini hanya untuk folder dan jenis file itu.");
    sekali("Tahap 6 tidak punya kode, jadi yang dipindai adalah lab Tahap 5. Tes halaman ini membaca kode Go, `go.mod`, SQL, Python, YAML, dan Makefile");
  });
});

describe("dua belas butir: naskah, 5.30, 6.2, dan dua tabel halaman", () => {
  const naskahPemicu = tabelDari(naskah, "| Butir ADR 60 | Pemicu yang ditulis (5.30) |").slice(2);
  const kapan530 = tabelDari(hal530, "| Komponen | Salah saat |").slice(2);
  const baca62 = tabelDari(hal62, "| Butir ADR 60 | Pemicu yang ditulis di ADR 60 |").slice(2);
  const ulang = tabelDari(badan, "| Butir | Pemicu di ADR 60 |").slice(2);
  const kapan = tabelDari(badan, "| Yang ditunda | Salah saat |").slice(2);
  const status = ulang.map((r) => r[3]!);
  const kunci = ["service mesh", "multi-region", "database terpisah per service", "sharding", "bff", "login sosial", "grpc", "cdc", "tigerbeetle", "slsa", "event sourcing", "openfeature"];
  test("dua belas baris bernomor 1 sampai 12 di naskah, 5.30, 6.2, dan kedua tabel, dengan nama yang sama", () => {
    for (const t of [naskahPemicu, kapan530, baca62, ulang, kapan]) expect(t.map((r) => Number(r[0]!.match(/^(\d+)\. /)![1]))).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    kunci.forEach((k, i) => {
      for (const t of [kapan530, baca62, ulang]) expect(t[i]![0]!.toLowerCase(), `${k} ${i}`).toContain(k);
      if (i !== 1) expect(kapan[i]![0]!.toLowerCase(), k).toContain(k);
    });
    expect(kapan[1]![0]).toBe("2. Aktif-aktif");
    const isi69 = cari(/^\| 69 \| Sengaja belum \(Tahap 6\): (.*?)\. Tiap butir punya pemicu/m, naskah, "ADR 69")[1]!.split("; ");
    expect(isi69).toHaveLength(12);
    expect(isi69[0]).toBe("service mesh penuh");
    expect(isi69[1]).toBe("multi-region aktif-aktif");
    expect(isi69[4]).toBe("BFF terpisah dan GraphQL");
    expect(kapan[4]![0]).toBe("5. BFF terpisah dan GraphQL");
  });
  test("pemicu di tabel pertama memakai kata 5.30", () => {
    const norm = (x: string): string => x.toLowerCase().replace(/[`,.]/g, "");
    ulang.forEach((r, i) => {
      const asli = norm(kapan530[i]![1]!);
      const di = norm(r[1]!);
      expect(asli.startsWith(di) || asli === di || asli.includes(di), `butir ${i + 1}: ${di} | ${asli}`).toBe(true);
    });
  });
  test("status: dua terpenuhi sebagian, enam belum terukur, tiga tidak diminta, satu belum terpenuhi, sama dengan hitungan naskah", () => {
    expect(status).toEqual(["Terpenuhi sebagian", "Terpenuhi sebagian", "Belum terukur", "Belum terukur", "Belum terukur", "Tidak diminta", "Belum terukur", "Belum terukur", "Belum terukur", "Tidak diminta", "Tidak diminta", "Belum terpenuhi"]);
    const n = (s: string): number => status.filter((x) => x === s).length;
    const [seb, uk, minta, penuh] = [n("Terpenuhi sebagian"), n("Belum terukur"), n("Tidak diminta"), n("Belum terpenuhi")];
    expect(naskah).toContain("Enam belum terukur (butir 3, 4, 5, 7, 8, 9), tiga tidak diminta (butir 6, 10, 11), dan satu belum terpenuhi (butir 12).");
    expect(status.map((s, i) => (s === "Belum terukur" ? i + 1 : 0)).filter(Boolean)).toEqual([3, 4, 5, 7, 8, 9]);
    sekali(`${besar(kata(seb))} terpenuhi sebagian, ${kata(uk)} belum terukur, ${kata(minta)} tidak diminta, dan ${kata(penuh)} belum terpenuhi: ${seb} + ${uk} + ${minta} + ${penuh} = ${seb + uk + minta + penuh}. Di akhir Tahap 5 tak satu pun terpenuhi ([[t5-adr-60]]).`);
    expect(kapan530.map((r) => r[4]).filter((x) => /^Terpenuhi/.test(x!))).toHaveLength(0);
    sekali(`Dari ${kata(12)} butir yang ditunda ADR 60, ${kata(seb)} dikerjakan sebagian dan ${kata(12 - seb)} tetap ditunda.`);
    sekali(`${besar(kata(uk))} butir ditunda karena angkanya belum ada, bukan karena terbukti tidak perlu.`);
    const d = DataRantai.parse(rantaiMentah);
    expect(d.baris.map((b) => [b.label, b.sub])).toEqual([["Dibuka", "dua butir, masing-masing sebagian"], ["Ditunda", "sepuluh butir lain"]]);
    expect(d.baris.map((b) => b.simpul.map((s) => [s.teks, s.sub, s.nada]))).toEqual([
      [["Identitas service", "butir 1, di template dan tanpa mesh penuh", "good"], ["Aktif-pasif", "butir 2, tanpa aktif-aktif", "good"]],
      [[`${uk} belum terukur`, "alat ukurnya belum menghasilkan angka", "warn"], [`${minta + penuh} menunggu`, "tiga tidak diminta PRD v6, satu baru memenuhi satu dari dua syarat", "biasa"]],
    ]);
    expect([d.id, d.judul, d.sumber.jenis, d.sumber.teks, d.catatan]).toEqual(["t6-adr69-inti", "Dua belas butir ADR 60 dengan angka Tahap 6", "asumsi", "Hitungan atas Asumsi naskah Tahap 6", `Dua dikerjakan sebagian, enam belum terukur, tiga tidak diminta, dan satu belum terpenuhi: ${seb} + ${uk} + ${minta} + ${penuh} = 12.`]);
    expect(badan).toContain("<Rantai data={intiDiagram} ringkas />");
  });
  test("tabel pertama per sel, sesudah dibaca ke naskah dan 5.30", () => {
    expect(ulang.map((r) => [r[0], r[2]])).toEqual([
      ["1. Service mesh penuh: proxy di jalur tiap panggilan", "Empat tujuan: ledger, skor risiko, kebijakan, katalog data (Ilustrasi). Identitasnya dikerjakan di template ([[t6-m52]])"],
      ["2. Multi-region", `PRD v6 memintanya, dan M55 menulis ${MATI} menit (Ilustrasi). Aktif-pasif dikerjakan ([[t6-m55]])`],
      ["3. Database terpisah per service", "L per schema, yaitu koneksi yang ditahan tiap service, belum terbaca. Database per negara bukan database per service"],
      ["4. Sharding: satu data dipecah ke beberapa database", `${f(uang * BAGI[0], 1)} transaksi uang per detik di primary paling ramai. Kapasitasnya belum diukur`],
      ["5. BFF terpisah: satu backend per jenis antarmuka", "Belum dihitung tim Akun"],
      ["6. Login sosial", "PRD v6 tidak memintanya"],
      ["7. gRPC: format lain untuk panggilan antar service", "Jaringan antar host belum diukur"],
      ["8. CDC dengan Debezium: event dibaca dari WAL", "Umur event tertua di relay belum punya angka"],
      ["9. TigerBeetle dan Temporal: mesin khusus untuk ledger dan alur panjang", "Tulis belum terukur. Jenis alur ada dua: cicilan dan tabungan, dan tukar antar negara ([[t6-m56]])"],
      ["10. Provenance SLSA, HTTP Message Signatures, atestasi app", "PRD v6 tidak memuat permintaan itu"],
      ["11. Event sourcing penuh", "PRD v6 tidak memuatnya"],
      ["12. OpenFeature dan flagd: standar dan mesin untuk flag", "Spesifikasinya masih v0.9.0. Flag aktif lebih dari satu sejak [[t6-m54]] (Ilustrasi)"],
    ]);
    expect(naskahPemicu[0]![3]).toContain("Empat tujuan kritis: ledger tiga negara, skor risiko, kebijakan, katalog data (Ilustrasi)");
    expect(naskahPemicu[8]![3]).toContain("Satu alur panjang (cicilan dan tabungan, satu mesin status) dan satu saga pendek (tukar lintas negara, penalaran)");
    sekali("Terpenuhi berarti keadaan Tahap 6 sama dengan pemicu yang ditulis, bukan bahwa komponennya terbukti perlu. Arti lengkap tiap komponen ada di [[t5-adr-60]].");
  });
  test("tabel Kapan keputusan ini salah per sel, dengan angka yang dihitung ulang", () => {
    const [n1, n12] = [f(uang * BAGI[0], 1), f(uang2 * BAGI[0], 1)];
    const relay = bulat(notif * BAGI[0], 1);
    expect(tabelDari(badan, "| Yang ditunda | Salah saat |")[0]).toEqual(["Yang ditunda", "Salah saat", "Alat ukur", "Angka Tahap 6", "Dibaca tim"]);
    expect(kapan).toEqual([
      ["1. Service mesh penuh", "Satu tujuan kritis butuh identitas atau retry yang tidak bisa diberi template, dan service memakai cara kedua", "Cara memuat sertifikat tiap service, di service catalog", "Empat tujuan kritis dan satu cara di template (Ilustrasi). Sebelum ADR 61 ada tiga cara", "Platform"],
      ["2. Aktif-aktif", "PRD meminta RTO wilayah yang lebih pendek daripada waktu latihan failover terbaik", "Catatan waktu latihan tiap kuartal (ADR 64)", `PRD v6 menulis aktif-aktif di luar lingkup. RTO wilayah ${RTO} menit (Asumsi produk), dan latihannya belum pernah dicatat`, "SRE"],
      ["3. Database terpisah per service", "Dua service saling memperlambat di satu database negara, terbaca dari L per schema", "`pg_stat_statements` per role", `L per schema belum terbaca. Seluruh request negara terbesar menahan ${f(rps * BAGI[0] * W, 1)} koneksi (Hitungan atas Asumsi)`, "Platform"],
      ["4. Sharding di dalam satu negara", `Satu primary tidak menampung tulis ${n1} transaksi uang per detik (2 transaksi: ${n12})`, "`pgbench` di server sungguhan. `make beban` di lab hanya memberi batas di laptop", "Belum terukur", "Ledger dan Tabungan"],
      ["5. BFF terpisah dan GraphQL", "Satu layar app butuh lebih dari 3 request berurutan", "Trace app per layar", "Belum diukur", "Akun"],
      ["6. Login sosial", "PRD memintanya", "Isi PRD berikutnya", "PRD v6 tidak memintanya", "Akun"],
      ["7. gRPC", "Tambahan p95 satu lompatan HTTP melewati 50 ms antar host, dan sebabnya bukan jarak", "p95 panggilan service ke ledger antar host, dengan TLS", "Belum diukur. Antar wilayah RTT saja sudah 10 sampai 30 ms, dan format panggilan tidak mengubahnya (Penalaran)", "Platform"],
      ["8. CDC dengan Debezium", "Relay outbox tertinggal lebih dari 30 detik terus-menerus", "Umur event tertua di relay, tiap menit", `Belum diukur. Di puncak negara terbesar, 30 detik berarti paling sedikit ${f(relay, 1)} × 30 = ${f(relay * 30)} event, dari notifikasi uang saja (Hitungan atas Asumsi)`, "Notifikasi"],
      ["9. TigerBeetle dan Temporal", "Ledger di PostgreSQL tidak menampung tulis, atau jenis alur panjang lebih dari tiga", "Load test baris 4, dan daftar jenis alur", "Tulis belum terukur. Dua jenis alur (Asumsi cerita)", "Ledger dan Tabungan"],
      ["10. Provenance SLSA, HTTP Message Signatures, atestasi app", "Pihak luar atau auditor memintanya", "Permintaan tertulis dari pihak itu", "PRD v6 tidak memuatnya", "Security"],
      ["11. Event sourcing penuh", "PRD atau auditor meminta keadaan entitas selain saldo pada titik waktu mana pun, yang tidak terjawab posting, snapshot saldo, dan `audit_log`", "Daftar permintaan di PRD dan pertanyaan auditor", "PRD v6 tidak memuatnya. Riwayat sinyal risiko dijawab tabel append-only (Penalaran)", "Pelaporan"],
      ["12. OpenFeature dan flagd", "Spesifikasi OpenFeature mencapai 1.0 dan flag aktif lebih dari satu", "Tag rilis spesifikasi dan daftar flag aktif", `v0.9.0, terbit 2026-07-29 ([rilis spesifikasi](https://github.com/open-feature/spec/releases), dibuka ${T}). Flag aktif lebih dari satu: satu dari dua syarat`, "Platform"],
    ]);
    // tim di kolom terakhir ada di tabel tim naskah; pemicu yang diteruskan sama dengan 5.30
    for (const r of kapan) expect(naskah, r[4]).toMatch(new RegExp(`^\\| ${r[4]} \\| \\d \\|`, "m"));
    for (const i of [4, 5, 7, 8, 9, 10, 11]) expect(kapan[i]![1], `butir ${i + 1}`).toBe(kapan530[i]![1]);
    expect(hal61).toContain("**Bukan lingkup v6:** negara keempat, kartu fisik, pinjaman atau bunga, dan pindah ke aktif-aktif.");
    expect(naskah).toContain("tiga cara memuat sertifikat mTLS di sebelas tim (Ilustrasi)");
    sekali("Kolom terakhir adalah tim yang memeriksanya tiap kuartal (Asumsi desain). Ambang 3 request, 50 ms, 30 detik, dan tiga jenis alur diteruskan dari ADR 60 (Asumsi naskah).");
    sekali("Baris 4 hanya untuk memecah satu negara karena kapasitas. Tiga database negara sudah memenuhi definisi sharding di [[t5-adr-60]]: skemanya sama, datanya berbeda, dan negara menjadi shard key. Alasannya residensi data ([[t6-residensi]]), jadi pemicu kapasitasnya belum dibuka.");
    sekali("Baris 7 dan 8 butuh sebabnya diperiksa lebih dulu. gRPC tidak memperpendek jarak, dan CDC tidak mempercepat Kafka atau penerima event yang lambat (Penalaran).");
    sekali("Kelima pengukuran di blok Wujud di kode dan L per schema masih kosong. Sampai angkanya ada, enam baris yang belum terukur hanya bisa dibuka oleh kejadian.");
  });
});

describe("opsi, keputusan, dan opsi A yang dihitung dengan asumsi yang sama", () => {
  const server = 3; // satu primary dan dua standby sinkron (ADR 64)
  const sekarang = NEGARA * server;
  const opsiA = SERVICE * NEGARA * server;
  test("database per service: 18 database, 54 server lawan 9, dan server per orang", () => {
    expect([jaga, sekarang, opsiA]).toEqual([11, 9, 54]);
    sekali(`- **Baris 3, server database.** Enam service di tiga negara berarti ${SERVICE} × ${NEGARA} = ${SERVICE * NEGARA} database. ADR 64 memakai satu primary dan dua standby sinkron, jadi ${SERVICE * NEGARA} × ${server} = ${opsiA} server, lawan ${NEGARA} × ${server} = ${sekarang} sekarang. Untuk ${jaga} orang di Platform dan SRE, itu ${opsiA} ÷ ${jaga} = ${f(opsiA / jaga, 1)} server per orang, lawan ${sekarang} ÷ ${jaga} = ${f(sekarang / jaga, 1)}. Tiap server boleh lebih kecil, tetapi jumlah yang dirawat tidak berubah.`);
    expect(naskah).toContain("satu standby sinkron tetap di wilayah yang sama untuk RTO satu mesin");
    expect(naskah).toContain("memuat paling sedikit satu standby di wilayah pasangan");
    // fakta ADR 64 dan ADR 66 yang dipakai di sini, dibaca longgar supaya suntingan kalimat di 6.6 dan 6.8 tidak mematahkan tes ini
    expect(hal66).toMatch(/`ANY 2 \(lokal, pasangan\)`/);
    expect(hal66).toMatch(/failover wilayah tiap kuartal/);
    expect(hal66).toMatch(new RegExp(`${f(merchant, 1)} ÷ ${f(batasAkun)} = ${persen(merchant, batasAkun)}`));
    expect(hal66).toMatch(/Aktif-aktif \| Batas satu akunnya sama dengan aktif-pasif/);
    expect(hal68).toMatch(/Tiap negara punya server database sendiri/);
    sekali(`${SERVICE} service × ${NEGARA} negara × ${server} server = ${opsiA}, lawan ${sekarang} sekarang. Tiga server berarti satu primary dan dua standby sinkron seperti di ADR 64. Itu batas bawah karena service baru Tahap 6 dan replica laporan tidak dihitung (Hitungan atas Asumsi).`);
  });
  test("proxy, aktif-aktif, dan sharding: tiga baris lain opsi A", () => {
    const pod = Number(cari(/3 × 10 = (\d+) pod tiap service/, hal61, "pod")[1]);
    sekali(`- **Baris 1, proxy.** Mode sidecar Istio menaruh satu proxy Envoy di samping tiap pod ([Istio: data plane modes](https://istio.io/latest/docs/overview/dataplane-modes/), dibuka ${T}). Dengan ${pod} pod tiap service, itu ${SERVICE} × ${pod} = ${SERVICE * pod} proxy. Mode ambient memakai satu proxy per node, ditambah proxy Envoy per kelompok service (namespace) bila fitur di tingkat HTTP dibutuhkan. Jumlah node tidak ditulis di cerita.`);
    sekali(`- **Baris 2, aktif-aktif.** Merchant besar tetap memakai ${persen(merchant, batasAkun)} batas satu akun pada 1.000 km. Supaya tidak ada pembayaran yang tertimpa, dua wilayah harus sepakat dulu atas urutan tulisan ke akun yang sama. Tiap commit tetap menunggu RTT yang sama ([[t6-m55]]). Yang membaik adalah waktu pindah wilayah, dan yang bertambah adalah kerja menangani konflik tulis.`);
    sekali(`- **Baris 4, sharding di dalam satu negara.** Beban satu primary terbagi, tetapi merchant besar tetap satu baris di satu shard, ${f(merchant, 1)} per detik. Azure menyarankan menimbang ulang shard key, atau cocok tidaknya sharding, bila beban butuh integritas transaksi yang kuat antar shard ([Azure: pola Sharding](https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding), dibuka ${T}). Transfer antar akun di dua shard termasuk beban seperti itu.`);
    sekali(`Semuanya Hitungan atas Asumsi dan Penalaran, Tidak dijalankan. Enam service berasal dari Tahap 5, dan ${pod} pod dari [[t6-prd]] (Asumsi desain). Service baru Tahap 6 tidak dihitung, jadi angkanya batas bawah.`);
    sekali("Opsi A kalah bila angkanya memang lebih buruk, bukan karena terdengar berat. Empat baris bisa dihitung dengan masukan yang sama:");
  });
  test("tabel opsi per sel: tiga opsi, lima baris", () => {
    expect(tabelDari(badan, "| | A. Pasang semuanya |")).toEqual([
      ["", "A. Pasang semuanya", "B. Tunda tanpa pemicu", "C. Tunda dengan pemicu dan alat ukur"],
      ["---", "---", "---", "---"],
      ["Cara kerja", "Dua belas baris dipasang sekarang", "Daftar tidak ditulis. Tiap komponen ditolak saat ada yang mengusulkannya", "Tiap baris punya pemicu, alat ukur, dan satu tim yang membacanya"],
      ["Kelebihan", `Bila kapasitas satu primary ternyata di bawah ${f(uang * BAGI[0], 1)} transaksi uang per detik, pecahannya sudah ada`, "Tidak ada pekerjaan tambahan sekarang", "Yang dipasang menjawab keadaan yang terbaca, dan yang ditunda punya alasan tertulis"],
      ["Kekurangan", "Enam baris dipasang tanpa angka, dan aktif-aktif tidak menaikkan batas satu akun", "Tak ada yang tahu kapan membukanya lagi, dan alasannya hilang bersama orang yang menolak", "Pemicu bisa datang tanpa ada yang mengerjakannya, seperti pemicu ADR 21 sebelum [[t3-m21\\|M21]]"],
      ["Biaya operasional", `Server PostgreSQL naik dari ${sekarang} ke ${opsiA} karena baris 3 saja`, "Nol sekarang, dan perdebatan yang sama berulang", "Lima pengukuran, dan satu pembacaan tiap kuartal"],
      ["Bukti", "Tidak dijalankan: Hitungan atas Asumsi, dokumentasi Istio dan Azure", "Tidak dijalankan: Penalaran", "Tidak dijalankan: riwayat ADR 21, 45, dan 60 di cerita (Ilustrasi)"],
    ]);
  });
  test("tujuh aturan dan tepat tiga penyebab pre-mortem", () => {
    const b = blok("Yang dipilih dan kenapa");
    const aturan = b.slice(b.indexOf("**Keputusan: opsi C.** Tujuh aturan berikut"), b.indexOf("**Kenapa C, bukan A.**")).split("\n").filter((x) => /^\d\. /.test(x));
    expect(aturan).toEqual([
      '1. Dua belas baris di tabel "Kapan keputusan ini salah" tidak dipasang di Tahap 6. Bagian butir 1 dan 2 yang sudah dikerjakan tetap milik ADR 61 dan ADR 64.',
      "2. Tiap baris dibaca satu tim. Ia dibaca tiap kuartal bersama latihan failover wilayah, dan tiap ada PRD baru.",
      "3. Pemicu yang terpenuhi membuka ADR baru dengan angka. Ia tidak otomatis memasang komponennya.",
      "4. Kapasitas satu primary diukur di server sungguhan dengan dua standby sinkron seperti di ADR 64, paling singkat 10 menit. Sebelum itu tidak ada dokumen yang menulis satu primary cukup atau tidak cukup.",
      "5. Satu komponen per masalah, dengan urutan [[t2-adr-21]]: query dan index, kerja lambat keluar dari request, cache baca, lalu instance. Sharding dan aktif-aktif ada di luar urutan itu.",
      "6. Rotasi sertifikat bukan butir tunda. Ia pekerjaan terbuka tim Platform di template golden path, dan batas waktunya tanggal habis sertifikat pertama.",
      "7. Semua ambang berlabel Asumsi sampai ada ukuran dasar, seperti aturan 6 ADR 60.",
    ]);
    expect(hal530).toContain("6. Semua ambang berlabel Asumsi sampai ada ukuran dasar.");
    expect(hal530).toContain("perbaiki query dan index, keluarkan kerja lambat, cache baca, lalu tambah instance");
    expect(naskah).toContain("dilatih tiap kuartal, RTO wilayah 30 menit");
    const pre = b.slice(b.indexOf("**Pre-mortem.**")).split("\n").filter((x) => /^\d\. /.test(x));
    expect(pre).toEqual([
      "1. Pemicunya datang, dan tidak ada yang mengerjakannya. Itu sudah terjadi pada ADR 21. Pencegahannya aturan 2: satu tim per baris dan jadwal kuartalan.",
      "2. Kapasitas diukur di keadaan yang salah, misalnya tanpa standby sinkron atau hanya beberapa detik. Angkanya terlalu tinggi, dan pemicu sharding tidak pernah terbaca. Pencegahannya aturan 4.",
      "3. Rotasi sertifikat hilang di antara ADR 61 dan ADR 69, dan sertifikat pertama yang habis menghentikan panggilan ke ledger. Pencegahannya aturan 6, ditambah alert untuk sisa umur sertifikat.",
    ]);
    sekali("Bayangkan keputusan ini gagal 6 bulan lagi. Tiga penyebab yang paling mungkin:");
  });
  test("riwayat ADR 21, 45, dan 60 dibaca ke halamannya", () => {
    expect(tabelDari(hal231, "| Komponen | Salah saat |").slice(2)).toHaveLength(4);
    const dipasang = tabelDari(hal330, "| Yang dipasang | Bentuknya di Tahap 3 |").slice(2).map((r) => r[0]);
    for (const k of tabelDari(hal231, "| Komponen | Salah saat |").slice(2).map((r) => r[0])) expect(dipasang, k).toContain(k);
    const adr45 = tabelDari(hal530, "| Komponen ADR 45 |").slice(2);
    expect([adr45.length, adr45.filter((r) => r[4] !== "Tetap di sini").length]).toEqual([11, 7]);
    sekali("**Daftar seperti ini pernah dipakai.** Keempat komponen yang ditunda ADR 21 dipasang di Tahap 3 ([[t3-adr-33]]), dan tujuh dari sebelas baris ADR 45 dilanjutkan di Tahap 5 ([[t5-adr-60]]). Dari dua belas butir ADR 60, dua dikerjakan sebagian di Tahap 6. Riwayat itu berasal dari cerita (Ilustrasi), bukan ukuran bahwa cara ini lebih baik.");
    // ADR 33 juga daftar tunda: 5.30 menyebutnya sebagai pendahulu bersama ADR 21 dan ADR 45 (keputusan 1753)
    expect(hal530).toContain("ADR ini menulis ulang daftar tertunda dari [[t4-adr-45]], [[t3-adr-33]], dan [[t2-adr-21]]");
    expect(hal314).toContain("Di cerita, tidak ada pekerjaan yang dijadwalkan untuknya sampai Rabu itu (Ilustrasi).");
    sekali("**Kenapa C, bukan B.** ADR 21 menulis pemicu server kedua, dan PRD v3 memenuhinya. Tidak ada pekerjaan yang dijadwalkan sampai satu proses mati menghentikan pembayaran ([[t3-m21]], Ilustrasi). Pemicu yang tertulis saja bisa terlambat dikerjakan, apalagi yang tidak tertulis (Penalaran), dan itu alasan aturan 2.");
    sekali(`**Kenapa C, bukan A.** Enam baris belum punya angka, jadi memasangnya berarti membayar jawaban sebelum pertanyaannya diukur. A benar di satu keadaan: kapasitas satu primary ternyata di bawah ${f(uang * BAGI[0], 1)}, dan memecah database memakan waktu berbulan-bulan. Satu load test bisa menunjukkan keadaan itu dengan biaya lebih kecil daripada dua belas pemasangan (Penalaran).`);
  });
  test("aturan 4 ADR 60 tidak dipenuhi, ditulis terang, dan 141 pembayaran per detik bukan batas", () => {
    expect(hal530).toContain("4. Kapasitas tulis satu primary diukur di server sungguhan sebelum PRD v6 dikerjakan.");
    sekali("### Aturan yang tidak dipenuhi: ADR 60 nomor 4");
    sekali("ADR 60 menulis bahwa kapasitas tulis satu primary diukur di server sungguhan sebelum PRD v6 dikerjakan. Itu tidak terjadi. Naskah Tahap 6 tidak memuat pengukurannya, dan repo ini tidak punya server sungguhan atau lab Tahap 6.");
    sekali("Akibatnya, pemicu baris 4 dan 9 tidak punya ambang untuk dibandingkan. ADR 64 dan ADR 66 juga memilih satu primary per negara tanpa angka itu. Keduanya bersandar pada RPO dan residensi data, bukan pada bukti bahwa satu primary cukup.");
    const n = Number(cari(/2\.115 ÷ 15 = (\d+) per detik/, hal529, "pembayaran per detik")[1]);
    expect(hal529).toContain("Databasenya bersih dan tanpa replica");
    // Keputusan 1815: rekamannya memuat jumlah dan lama, jadi 141 adalah hitungan (sama dengan 5.29 dan 6.12), bukan keluaran lab.
    const beban = baca("labs/api-t5/output/beban.txt");
    const bayar = Number(cari(/^status: 200 x\d+, 201 x(\d+) /m, beban, "pembayaran di rekaman")[1]);
    const lama = Number(cari(/^# --- A\. (\d+) detik pada /m, beban, "lama beban")[1]);
    expect(bayar / lama).toBe(n);
    expect(halaman).not.toMatch(/141[^.]*\(\[\[t5-m51\]\], Rekaman lab/);
    sekali(`Rekaman terdekat adalah ${n} pembayaran per detik yang selesai di satu laptop, yaitu ${f(bayar, 0)} pembayaran selama ${lama} detik ([[t5-m51]], Hitungan atas Rekaman lab Tahap 5). Itu ${n} ÷ ${f(uang * BAGI[0], 1)} = ${persen(n, bulat(uang * BAGI[0], 1))} dari beban primary paling ramai. Rekaman itu menulis apa yang selesai, bukan batasnya, dan databasenya berjalan tanpa replica.`);
    expect(fs.readdirSync(path.join(akar, "labs")).filter((d) => /^(api-t6|t6-)/.test(d))).toEqual([]);
  });
});

describe("empat hal di PROPOSAL, rotasi sertifikat, dan lima pengukuran", () => {
  test("empat hal: daftar PROPOSAL, dan tiap hal punya kapan", () => {
    expect(proposal).toContain('service mesh (Istio/Linkerd), multi-region aktif-aktif, event sourcing penuh untuk semua domain, dan GraphQL. Keempatnya disebut di Tahap 6 sebagai "ada, dan ini kapan kamu akan butuh", tanpa lab.');
    sekali("### Empat hal yang ada, dan kapan kamu akan butuh");
    sekali("Service mesh penuh, aktif-aktif, event sourcing penuh, dan GraphQL disebut di Tahap 6 tanpa lab. Keempatnya ada dan punya dokumentasi. Yang ditulis di sini adalah kapan kamu akan membutuhkannya (Penalaran, kecuali kalimat bersumber).");
    const b = badan.slice(badan.indexOf("### Empat hal yang ada"), badan.indexOf("### Rotasi sertifikat tidak ikut ditunda")).split("\n").filter((x) => x.startsWith("- **"));
    expect(b).toEqual([
      `- **Service mesh penuh.** Saat template tidak cukup, misalnya satu service ditulis dalam bahasa selain Go sehingga pustaka di template tidak bisa dipakai. Istio menulis bahwa mesh memberi keamanan, observability, dan pengaturan lalu lintas tanpa mengubah kode ([Istio: service mesh](https://istio.io/latest/about/service-mesh/), dibuka ${T}).`,
      `- **Aktif-aktif.** Saat PRD meminta pindah wilayah yang lebih cepat daripada latihan failover terbaik. AWS menulis bahwa waktu pulihnya dapat mendekati nol untuk kebanyakan bencana, bila teknologi dan implementasinya tepat. AWS juga menyebutnya pendekatan paling kompleks dan paling besar biayanya ([AWS: opsi pemulihan bencana](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html), dibuka ${T}). Akun panas bukan alasannya.`,
      "- **Event sourcing penuh.** Saat auditor bertanya, misalnya, tingkat verifikasi satu user pada tanggal tertentu, dan `audit_log` tidak bisa menjawabnya. Riwayat saldo sudah dijawab posting di ledger ([[t2-ledger]]).",
      `- **GraphQL.** Saat satu layar butuh banyak request berurutan, dan tiap antarmuka butuh bentuk data yang berbeda. GraphQL adalah bahasa query dan mesin eksekusi untuk aplikasi client-server ([spesifikasi GraphQL edisi September 2026](https://spec.graphql.org/September2026/), dibuka ${T}). Azure menulis bahwa mekanisme query-nya menghilangkan kebutuhan lapisan BFF terpisah ([Azure: Backends for Frontends](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends), dibuka ${T}). Harganya pindah ke server: satu query bersarang bisa memicu [[t2-n-plus-1|N+1 query]] ([GraphQL: Performance](https://graphql.org/learn/performance/), dibuka ${T}).`,
    ]);
    expect(naskah).toContain("satu bahasa (Go di backend, Dart di app)");
    sekali("Kalau layar app-mu memanggil tiga endpoint, periksa dulu apakah ketiganya bisa berjalan bersamaan. Request paralel bukan pemicu baris 5.");
    expect(hal530).toContain("Request paralel bukan pemicunya");
  });
  test("rotasi sertifikat: bukan butir ke-13, dua jalan bersumber, dan yang belum ada", () => {
    expect(hal519).toContain("- Saat sertifikat kedaluwarsa tanpa rotasi otomatis, karena semua panggilan dari service pemegangnya gagal di handshake.");
    expect(hal519).toContain("`GetCertificate` membaca sertifikat server dari file tiap handshake, jadi file yang diganti berlaku tanpa restart.");
    // aturan 6 dan kalimat "lebih ringan" dibaca ke halaman ADR 53, bukan ke 6.3 (keputusan 1753)
    expect(hal519).toContain("6. Sertifikat berasal dari CA internal dan diputar otomatis. Naskah menulis cert-manager v1.21.3, dan jenis issuer-nya belum ditentukan (Tidak dijalankan).");
    expect(hal519).toContain("mesh atau SPIFFE lebih ringan daripada rotasi dengan tangan.");
    const b = badan.slice(badan.indexOf("### Rotasi sertifikat tidak ikut ditunda"), badan.indexOf("**Pre-mortem.**")).trim().split("\n\n").slice(1);
    expect(b).toEqual([
      "[[t6-m52]] meninggalkan satu hal terbuka. ADR 61 menulis cara memuat sertifikat, bukan cara merotasinya. *Rotasi* berarti mengganti sertifikat dan kuncinya sebelum masa berlakunya habis.",
      "ADR 53 aturan 6 sudah menulis bahwa sertifikat diputar otomatis dengan cert-manager. Issuer-nya, yaitu penerbit sertifikat, belum ditentukan, dan lab tidak menjalankannya ([[t5-mtls]]). Jadi yang terbuka adalah mengerjakannya, bukan memutuskannya.",
      "Rotasi tidak cocok menjadi butir ke-13. Dua belas butir menunggu pemicu yang mungkin tidak pernah datang, sedangkan sertifikat punya tanggal habis. ADR 53 juga menulis akibatnya: semua panggilan dari service pemegangnya gagal di handshake.",
      `Dua jalan ada di dokumentasi, dan keduanya Tidak dijalankan. cert-manager memperbarui sertifikat otomatis, secara bawaan sesudah dua pertiga masa berlakunya ([cert-manager: Certificate](https://cert-manager.io/docs/usage/certificate/), dibuka ${T}). Istio merotasi kunci dan sertifikat lewat agen di sebelah tiap proxy ([Istio: Security](https://istio.io/latest/docs/concepts/security/), dibuka ${T}).`,
      "Jalan pertama tidak butuh mesh, jadi rotasi saja bukan alasan membuka baris 1 (Penalaran). ADR 53 menyebut mesh atau SPIFFE, standar identitas untuk service, lebih ringan, tetapi pembandingnya rotasi dengan tangan. Kode lab Tahap 5 sudah membaca file sertifikat server di tiap handshake, jadi file yang diganti berlaku tanpa restart ([[t5-mtls]]). Yang belum ada adalah alat yang menggantinya.",
    ]);
  });
  test("lima pengukuran: naskah ADR 69, tabel per sel, dan L per schema di luar daftar", () => {
    expect(naskah).toContain("Isinya kapasitas tulis satu primary, jaringan antar wilayah, jaringan antar host, request berurutan per layar app, dan umur event tertua di relay.");
    const t = tabelDari(badan, "| Pengukuran | Dipakai baris |");
    expect(t).toEqual([
      ["Pengukuran", "Dipakai baris", "Alat ukur", "Yang membuat angkanya salah"],
      ["---", "---", "---", "---"],
      ["Kapasitas tulis satu primary", "4 dan 9", "`pgbench` dengan skrip transaksi sendiri, di server sungguhan", "Laptop, tanpa standby sinkron, atau tes beberapa detik"],
      ["Jaringan antar wilayah", "2, sebagai alasan menunda: batas satu akun di ADR 64", "RTT antar dua wilayah, lalu transaksi ke satu baris dengan standby sinkron di wilayah pasangan", "Memakai 10 ms dari hitungan, padahal itu batas bawah fisik"],
      ["Jaringan antar host", "7, dan anggaran 50 ms satu skor ([[t6-m57]])", "p95 panggilan service ke ledger antar host, dengan TLS, dan p95 satu skor", "Localhost, seperti tes latensi di lab Tahap 4 ([[t5-adr-60]])"],
      ["Request berurutan per layar app", "5", "Trace app per layar, lalu hitung request yang menunggu request lain", "Ikut menghitung request paralel"],
      ["Umur event tertua di relay", "8", "Query di atas tiap menit, lalu bandingkan dengan 30 detik", "Membaca sekali di jam sepi"],
    ]);
    const bukti = naskah.slice(naskah.indexOf("### Yang tidak bisa dibuktikan tanpa lab"));
    for (const k of ["`pgbench` dengan skrip transaksi sendiri di server sungguhan", "Ukur RTT antar dua wilayah", "Trace app per layar di tim Akun", "Ukur umur event tertua di relay tiap menit, lalu bandingkan dengan 30 detik"]) expect(bukti, k).toContain(k);
    expect(hal530).toContain("Tes itu berjalan di localhost satu mesin.");
    expect(hal530).toContain("Jaringan antar host dipakai butir 7 dan L per schema butir 3.");
    sekali("Tak satu pun dijalankan di repo ini, dan halaman ini tidak menjanjikan rekamannya (Tidak dijalankan).");
    sekali(`Alatnya sudah ada (Tidak dijalankan). \`ping\` menghitung RTT, dan p95 antar host dibaca dari trace tiap lompatan. Network view di Flutter DevTools menampilkan tiap request HTTP app beserta waktunya ([Flutter: Network View](https://docs.flutter.dev/tools/devtools/network), dibuka ${T}).`);
    sekali("Baris 3 butuh satu angka lagi, yaitu L per schema dari `pg_stat_statements` per role. Daftar lima pengukuran di [[t5-adr-60]] memuatnya dan belum memuat jaringan antar wilayah. Di sini keduanya bertukar tempat mengikuti naskah Tahap 6, jadi L per schema ditulis terpisah.");
  });
  test("perintah pgbench: laju dari 416,7, sesi dari ADR 52, dan opsi dari baris riset", () => {
    const laju = Math.ceil(uang * BAGI[0]);
    sekali(`\`\`\`bash\npgbench -n -f bayar.sql -c ${POOL_SERVER} -j 4 -T 600 -R ${laju} -P 10 ledger\n\`\`\`\n\nContoh ini Ilustrasi dan Tidak dijalankan.`);
    const b = blok("Wujud di kode");
    const butir = b.split("\n").filter((x) => x.startsWith("- `-"));
    expect(butir).toEqual([
      "- `-n` melewati vacuum untuk tabel bawaan `pgbench` yang tidak dipakai di sini, `-j 4` memakai empat thread, dan `ledger` adalah nama database uji.",
      `- \`-R ${laju}\` menjadwalkan ${laju} transaksi per detik, yaitu ${f(uang * BAGI[0], 1)} dibulatkan ke atas.`,
      `- \`-T 600\` menjalankannya ${600 / 60} menit. Dokumentasinya menulis jangan percaya tes yang hanya berjalan beberapa detik.`,
      `- \`-c ${POOL_SERVER}\` membuka ${POOL_SERVER} sesi, sama dengan server pool di ADR 52 ([[t5-pooler]]).`,
      "- `-P 10` mencetak latensi tiap 10 detik. Dengan `-R`, latensi itu dihitung dari jadwal, jadi ketertinggalan ikut terlihat.",
    ]);
    const r = barisRiset("R6-162");
    for (const k of ['"never believe any test that runs for only a few seconds"', "`-P` di bawah `-R` menghitung latensi dari jadwal, termasuk schedule lag", '"can itself become the bottleneck when trying to test a large number of client sessions"', "`-n` perlu untuk skenario tanpa tabel standar"]) expect(r, k).toContain(k);
    sekali("Contoh ini Ilustrasi dan Tidak dijalankan. File `bayar.sql` kamu tulis sendiri, dengan perintah yang sama seperti fungsi `Bayar` di lab. Dalam satu transaction isinya lock dua buku, satu jurnal, dua posting, saldo dua buku, dan satu baris outbox. Tanpa lock dan outbox, angkanya terlalu tinggi (Penalaran).");
    sekali("Bila latensinya terus naik sepanjang tes, laju itu tidak tercapai dengan jumlah sesi dan thread yang dipilih. Laju tertinggi yang latensinya tidak terus naik adalah kapasitas K di blok berikut. Jalankan `pgbench` dari mesin lain. Dokumentasinya menulis bahwa alat itu sendiri bisa menjadi penghambat saat menguji banyak sesi.");
    sekali(`**Perintah yang belum dijalankan.** Kapasitas satu primary bisa dicari dengan \`pgbench\`, alat bawaan PostgreSQL. Ia menjalankan urutan perintah SQL yang sama berulang lewat beberapa sesi, lalu menghitung rata-rata transaksi per detik ([PostgreSQL 17: pgbench](https://www.postgresql.org/docs/17/pgbench.html), dibuka ${T}).`);
    const go = baca("labs/api-t5/internal/repo/ledger.go");
    const fn = go.slice(go.indexOf("CatatJurnal("), go.indexOf("[end:catat-jurnal]"));
    for (const k of ["INSERT INTO jurnal", "INSERT INTO posting", "UPDATE buku b SET saldo_cache"]) expect(fn, k).toContain(k);
    const bayarGo = baca("labs/api-t5/internal/service/bayar.go"); // isi bayar.sql dibaca dari fungsi Bayar (keputusan 1753)
    const fb = bayarGo.slice(bayarGo.indexOf("[start:bayar]"), bayarGo.indexOf("[end:bayar]"));
    const urut = ["s.repo.DalamTx(", "tx.KunciBukuAkun(", "tx.CatatJurnal(", "s.beritahu("].map((k) => fb.indexOf(k));
    expect(urut.every((x) => x > 0)).toBe(true);
    expect(urut).toEqual([...urut].sort((a, b) => a - b));
    expect(go.slice(go.indexOf("KunciBukuAkun("), go.indexOf("[end:kunci-buku]"))).toContain("FOR UPDATE");
    expect(baca("labs/api-t5/internal/service/notif.go")).toContain("return tx.TulisOutbox(");
  });
});

describe("Coba: widget K, lipatan, dan noscript dihitung ulang", () => {
  const n = BAGI.map((b) => bulat(uang * b, 1)) as [number, number, number];
  const t5 = bulat(uang / 10, 1); // Tahap 5: user sepersepuluh, masukan lain sama
  const t5dua = bulat(uang2 / 10, 1);
  const semua = bulat(uang, 1);
  const n1dua = bulat(uang2 * BAGI[0], 1);
  test("opsi dan simpul widget", () => {
    expect(hal530).toContain(`${f(t5, 1)} per detik (dua transaksi: ${f(t5dua, 1)})`);
    expect(banding.judul).toBe("Kapasitas K satu primary: beban Tahap 5 lawan Tahap 6");
    expect(banding.opsi.map((o) => [o.id, o.nama, o.judulBaris])).toEqual([["tahap5", "Tahap 5 · satu primary untuk satu negara", undefined], ["tahap6", "Tahap 6 · satu primary per negara", ["", "Primary tiap negara"]]]);
    expect(banding.opsi.map((o) => o.baris.map((b) => b.map((s) => [s.id, s.label, s.sub])))).toEqual([
      [[["beban", `${f(t5, 1)} transaksi uang per detik`, "puncak, 1.000.000 user terdaftar"], ["primary", "Satu primary", `menerima seluruh ${f(t5, 1)}`]]],
      [[["beban", `${f(semua, 1)} transaksi uang per detik`, `puncak ketiga negara, ${f(USER)} user terdaftar`]], [["n1", `Negara pertama: ${f(n[0], 1)}`, "60% beban"], ["n2", `Negara kedua: ${f(n[1], 1)}`, "25% beban"], ["n3", `Negara ketiga: ${f(n[2], 1)}`, "15% beban"]]],
    ]);
  });
  test("lima nilai K sama dengan 5.30; persen, sorot, dan nada dihitung dari beban ÷ K", () => {
    expect(tabelDari(hal530, "| Kapasitas K |").slice(2).map((r) => nilaiAngka(r[0]!))).toEqual(NILAI_K);
    expect(banding.fitur.map((x) => x.label)).toEqual(NILAI_K.map((k) => `K = ${f(k)}`));
    const H = "(Hitungan atas Asumsi).";
    banding.fitur.forEach((x, i) => {
      const K = NILAI_K[i]!;
      const lewat5 = t5 > K;
      const lewat = n.map((v) => v > K);
      expect(x.sorot, x.label).toEqual({ tahap5: ["primary"], tahap6: lewat.some(Boolean) ? ["n1", "n2", "n3"].filter((_, j) => lewat[j]) : ["n1"] });
      expect(x.nada ?? {}, x.label).toEqual({ ...(lewat5 ? { tahap5: "warn" } : {}), ...(lewat.some(Boolean) ? { tahap6: "warn" } : {}) });
      const p5 = `${f(t5, 1)} ÷ ${f(K)} = ${persen(t5, K)}`;
      expect(x.catatan.tahap5, x.label).toBe(lewat5 ? `${p5}: beban Tahap 5 sudah melewati K. Dengan 2 transaksi: ${persen(t5dua, K)}, jadi di bawah K ${H}` : `${p5}: masih di bawah K ${H}`);
      const semuaT = `Satu primary untuk ketiganya: ${persen(semua, K)} ${H}`;
      const [p1, p2, p3] = n.map((v) => persen(v, K));
      const jumlah = lewat.filter(Boolean).length;
      const p1dua = persen(n1dua, K);
      const harap = jumlah === 3 ? `Ketiga primary melewati K: ${p1}, ${p2}, dan ${p3}. Negara pertama dengan 2 transaksi: ${p1dua}. ${semuaT}`
        : jumlah === 1 ? `Hanya negara pertama yang melewati K: ${f(n[0], 1)} ÷ ${f(K)} = ${p1}. Dengan 2 transaksi: ${p1dua}, jadi di bawah K. Dua negara lain: ${p2} dan ${p3}. ${semuaT}`
          : `Tidak ada primary yang melewati K. Negara pertama paling dekat: ${f(n[0], 1)} ÷ ${f(K)} = ${p1}, atau ${p1dua} dengan 2 transaksi. Dua negara lain: ${p2} dan ${p3}. ${semuaT}`;
      expect(x.catatan.tahap6, x.label).toBe(harap);
      if (jumlah === 1) expect(n1dua).toBeLessThan(K);
    });
    expect(t5dua).toBeLessThan(NILAI_K[0]!);
  });
  test("lipatan tebak: 139% menjadi 83% pada K = 500, dan jawabannya tidak tertulis sebelum lipatan, di deskripsi, atau sesudah widget", () => {
    const K = 500;
    const b = blok("Coba keduanya");
    sekali(`<summary>Tebak dulu: load test memberi K = ${K} transaksi uang per detik (Asumsi). ADR 60 menghitung ${f(semua, 1)} ÷ ${K} = ${persen(semua, K)}, jadi pemicunya terlewati. Sesudah tiap negara punya database sendiri, apakah primary paling ramai masih melewati K?</summary>`);
    expect(tabelDari(hal530, "| Kapasitas K |").find((r) => r[0] === String(K))).toEqual([String(K), persen(t5, K), persen(semua, K), "Terlewati di PRD v6"]);
    sekali(`Tidak. Primary negara terbesar menerima ${f(n[0], 1)}, jadi ${f(n[0], 1)} ÷ ${K} = ${persen(n[0], K)} (2 transaksi: ${persen(n1dua, K)}). Angka ${persen(semua, K)} di ADR 60 menganggap semua user memakai satu primary (Hitungan atas Asumsi).`);
    sekali("Database dipisah karena residensi data, dan beban tiap primary ikut turun. Itu akibat sampingan, bukan alasan keputusannya.");
    const jawab = persen(n[0], K);
    const awal = badan.indexOf('<details class="question">\n<summary>Tebak dulu');
    const sebelum = badan.slice(0, awal);
    expect(sebelum).not.toContain(jawab);
    expect(frontmatter).not.toContain(jawab);
    const sesudah = b.slice(b.indexOf("</details>"), b.indexOf("<noscript>"));
    expect(sesudah).not.toContain(jawab);
    expect(sesudah).not.toMatch(/tidak (lagi )?melewati|tidak terlewati/i);
    expect(b.indexOf("</details>")).toBeLessThan(b.indexOf("<WidgetLama"));
    sekali('<WidgetLama nama="banding" src="data/t6-adr69-banding.json" />');
    sekali('<SkripLama daftar={["banding"]} />');
    // fitur pertama yang dibuka widget bukan K di soal
    expect(banding.fitur[0]!.label).not.toBe(`K = ${K}`);
    sekali("Pemicu sharding bergantung pada K, yaitu kapasitas tulis satu primary dalam transaksi uang per detik. Semua nilai K di sini Asumsi, bukan ukuran. Tebak dulu, lalu pilih K di widget.");
    sekali("**Ubah satu hal:** ganti K, dan lihat primary negara mana yang ditandai lebih dulu. Persen di atas 100% berarti beban melewati K. Itu membuka ADR baru, dan tidak otomatis memilih sharding.");
  });
  test("noscript memuat ketiga deret", () => {
    const deret = (v: number): string[] => NILAI_K.map((K) => persen(v, K));
    const [a, b2, c, d, e] = deret(t5);
    sekali(`<p>Tanpa JavaScript widget perbandingan tidak tampil. Beban Tahap 5 (${f(t5, 1)}) dibagi K: ${a} pada K = 50, ${b2} pada 100, ${c} pada 300, ${d} pada 500, dan ${e} pada 1.000 (Hitungan atas Asumsi).</p>`);
    const g = (v: number): string => { const x = deret(v); return `${x.slice(0, 4).join(", ")}, dan ${x[4]}`; };
    sekali(`<p>Primary paling ramai di Tahap 6 (${f(n[0], 1)}) dibagi K: ${g(n[0])}. Bila satu primary menerima ketiga negara (${f(semua, 1)}): ${g(semua)} (Hitungan atas Asumsi).</p>`);
  });
});

describe("registry, templat, tautan, label, Cek diri, dan riset", () => {
  test("registry: ada, jenis adr, prasyarat, peran, nomor, dan menit dari baris meta", () => {
    expect([h.ada, h.jenis, h.nomor, h.adr, h.prasyarat, h.path, h.inti]).toEqual([true, "adr", "6.11", [69], ["t6-tim-infra", "t5-adr-60"], "tahap-6/sengaja-belum.md", true]);
    const m = cari(/^<p class="meta">Baca (\d+) menit · coba (\d+) menit · Prasyarat: \[\[t6-tim-infra\]\], \[\[t5-adr-60\]\] · Jalur inti<\/p>$/m, halaman, "meta");
    expect(h.menit).toBe(Number(m[1]) + Number(m[2]));
    expect(frontmatter).toContain(`title: "6.11 ${h.judul}"`);
    expect(frontmatter).toContain("description: ADR 69. Beban Tahap 6 dihitung ulang sesudah ADR 61 sampai 68, lalu dua belas butir ditunda dengan pemicu, alat ukur, dan satu tim yang membacanya. Kapasitas tulis satu primary dan empat pengukuran lain tetap belum ada.");
  });
  test("templat adr: enam blok, dua pertama terbuka, dan Inti di blok pertama", () => {
    expect(cekTemplat("adr", daftarBlok(halaman))).toEqual([]);
    expect(blok("Kebutuhan").split("\n").filter((b) => b.startsWith("## "))).toEqual(["## Inti"]);
    expect(badan.split("\n").filter((b) => /^#{2,5} /.test(b))).toEqual(["## Inti", "### Estimasi: angka yang berubah sesudah ADR 61 sampai 68", "### Dua belas pemicu ADR 60, dibaca ulang", "### Opsi A dihitung dengan asumsi yang sama", "### Aturan yang tidak dipenuhi: ADR 60 nomor 4", "### Empat hal yang ada, dan kapan kamu akan butuh", "### Rotasi sertifikat tidak ikut ditunda", "### Lima pengukuran untuk kamu", "### Cek diri", "### Saat me-review kode AI, cek ini", "### Bacaan lanjut"]);
  });
  test("tiap tautan [[id]] ada di registry, dan jumlah per id tetap", () => {
    const id = [...badan.matchAll(/\[\[([^\]|\\]+)(?:\\?\|[^\]]+)?\]\]/g)].map((m) => m[1]!);
    for (const x of new Set(id)) if (x !== "berikutnya") expect(hal.some((y) => y.id === x), x).toBe(true);
    const n: Record<string, number> = {}; for (const x of id) n[x] = (n[x] ?? 0) + 1;
    expect(n).toEqual({ "t5-adr-60": 8, berikutnya: 1, "t6-fitur-teknis": 2, "t5-prd": 2, "t6-m55": 3, "t5-pooler": 2, "t6-prd": 3, "t6-m57": 2, "t6-m52": 2, "t6-m56": 1, "t6-m54": 1, "t2-adr-21": 2, "t4-adr-45": 1, "t3-m21": 2, "t3-adr-33": 2, "t5-m51": 1, "t2-ledger": 1, "t2-n-plus-1": 1, "t5-mtls": 2, "t6-residensi": 1, "t6-penutup": 1 });
  });
  test("tiap nomor ADR di halaman ada pemiliknya di registry", () => {
    const nomor = new Set([...badan.matchAll(/ADR (\d+)/g)].map((m) => Number(m[1])));
    expect([...nomor].sort((a, b) => a - b)).toEqual([21, 45, 52, 53, 60, 61, 64, 66, 67, 68, 69]);
    for (const n of nomor) expect(hal.some((x) => x.adr?.includes(n)), `ADR ${n}`).toBe(true);
  });
  test("tautan luar: tiap sumber bertanggal hari dibuka, dan Bacaan lanjut hanya mengulang sumber yang dirujuk", () => {
    const luar = [...badan.matchAll(/\]\((https:\/\/[^)]+)\)(, dibuka (\d{4}-\d{2}-\d{2}))?/g)].map((m) => [m[1]!, m[3] ?? ""]);
    const bertanggal = luar.filter((x) => x[1]);
    expect(new Set(bertanggal.map((x) => x[1]))).toEqual(new Set([T]));
    expect(bertanggal).toHaveLength(12);
    const bacaan = badan.slice(badan.indexOf("### Bacaan lanjut")).split("\n").filter((b) => b.startsWith("- ["));
    expect(bacaan).toHaveLength(8);
    for (const b of bacaan) expect(bertanggal.map((x) => x[0]), b).toContain(b.match(/\((https[^)]+)\)/)![1]);
    expect(luar).toHaveLength(20);
  });
  test("label: dua label turunan diberi arti di Inti, tidak ada ID riset, dan tidak ada label Rekaman lab untuk Tahap 6", () => {
    sekali("Tahap 6 tidak punya lab. Kelima label sumber dijelaskan di [Label sumber](/cara-pakai/#label-sumber), dan dua label turunan dipakai berdampingan dengannya:");
    sekali("- **Hitungan:** angka yang dihitung dari angka lain di halaman ini. Labelnya ikut masukan yang paling lemah.");
    sekali("- **Penalaran:** kesimpulan dari sumber atau angka di halaman, tanpa menjalankan apa pun, jadi labelnya Tidak dijalankan.");
    sekali("Kata sesudah Asumsi menyebut asalnya: *desain* dari ADR, *produk* dari PRD v6, *cerita* dan *naskah* dari cerita, dan *lab* dari lab Tahap 5.");
    for (const m of badan.matchAll(/\(Asumsi (\w+)/g)) expect(["cerita", "desain", "lab", "naskah", "produk"], badan.slice(m.index - 30, m.index + 30)).toContain(m[1]);
    for (const x of [halaman, JSON.stringify(rantaiMentah), JSON.stringify(banding), JSON.stringify(kartuT6)]) expect(x).not.toMatch(/\bR\d-\d+|keputusan \d{3,4}|#\d{3}\b/);
    for (const m of halaman.matchAll(/Rekaman lab( Tahap (\d))?/g)) expect(["3", "5"], halaman.slice(m.index - 30, m.index + 40)).toContain(m[2]);
    for (const m of badan.matchAll(/Hitungan (\S+) (\S+)/g)) if (!["di", "koneksi"].includes(m[1]!)) expect([m[1], /^(Asumsi|Rekaman)/.test(m[2]!)], badan.slice(m.index - 40, m.index + 40)).toEqual(["atas", true]);
  });
  test("paragraf Inti, sisa butir 1 dan 2, dan status", () => {
    for (const k of [
      "*Butir* adalah komponen atau cara kerja yang sengaja belum dipasang, misalnya service mesh atau sharding. [[t5-adr-60]] menulis dua belas butir itu di akhir Tahap 5. Tiap butir punya *pemicu*, yaitu keadaan yang membuka lagi keputusannya, dan halaman ini membaca pemicu yang sama dengan angka Tahap 6.",
      "Yang paling menentukan adalah kapasitas tulis satu primary, yaitu database utama yang menerima semua tulis. Repo ini tidak bisa mengukurnya, jadi ADR 69 menulis alat ukurnya sebagai tugas untukmu.",
      "[[t6-fitur-teknis]] menghitung beban sebelum masalah pertama datang. Sesudah itu ADR 64, 66, dan 67 mengubah beberapa hasilnya.",
      "ADR 67 menghitung skor dalam satu proses, dan biayanya pindah ke pengisian salinan data ([[t6-m57]]). Di jalur skor itu tidak ada lagi lompatan antar service yang bisa dihemat gRPC (Penalaran).",
      "**Yang tersisa dari butir 1 dan 2.** ADR 61 menaruh identitas service di template, jadi yang tersisa adalah mesh penuh. ADR 64 memasang aktif-pasif, jadi yang tersisa adalah *aktif-aktif*: dua wilayah sama-sama menerima tulis.",
      "ADR 69 karena itu memuat dua belas baris dengan nomor yang sama dengan ADR 60. Isinya sisa butir 1 dan 2, lalu butir 3 sampai 12. GraphQL masuk baris BFF, karena keduanya menjawab layar yang butuh banyak request.",
      "**Status:** diterima di akhir Tahap 6, sesudah ADR 68. Naskah tidak menulis tanggalnya. ADR ini meneruskan daftar tunda [[t2-adr-21]], [[t3-adr-33]], [[t4-adr-45]], dan [[t5-adr-60]], dan tidak membatalkan ADR 61 sampai 68.",
      "Dua belas baris itu bisa dijawab dengan tiga cara.",
      "Keputusan ini terlihat dari komponen yang tidak ada, satu query yang sudah ada, dan satu perintah yang belum dijalankan.",
      "Tiap baris menulis kejadian atau angka yang membuka ADR baru.",
      "**Yang akan merevisinya.** Cerita tidak punya tahap sesudah ini, jadi ADR ini tidak menjanjikan ADR berikutnya. [[t6-penutup]] membawa kelima pengukuran itu sebagai tugas untukmu.",
      "Yakin dengan ketiganya? Lompat ke [[berikutnya]].",
    ]) sekali(k);
    expect(naskah).toContain("ADR ini tidak menjanjikan tahap berikutnya");
  });
  test("tiga soal pembuka sama dengan tiga soal Cek diri pertama, dan kartu sama dengan jawaban di halaman", () => {
    const mulai = [...badan.slice(0, badan.indexOf("Yakin dengan ketiganya?")).matchAll(/^\d\. (.+)$/gm)].map((m) => m[1]!);
    const soal = [...badan.matchAll(/^\*\*(\d)\.\*\* (.+)$/gm)].map((m) => m[2]!);
    expect(mulai).toEqual(soal.slice(0, 3));
    expect(soal).toEqual([
      "PRD v6 meminta multi-region, dan ADR 64 memasangnya. Kenapa butir 2 tetap ada di daftar tunda?",
      `Merchant besar memakai ${persen(merchant, batasAkun)} batas satu akun pada jarak 1.000 km. Kenapa aktif-aktif tidak menurunkan angka itu?`,
      "Kenapa rotasi sertifikat tidak menjadi butir ke-13?",
      "Opsi A memasang database terpisah per service di tiga negara. Berapa server PostgreSQL yang dirawat, dan kenapa itu batas bawah?",
    ]);
    const jawab = [...badan.matchAll(/<details class="success">\n<summary>Jawaban<\/summary>\n\n([\s\S]*?)\n\n<\/details>/g)].map((m) => m[1]!);
    expect(jawab.slice(0, 3)).toEqual([
      "ADR 64 memasang aktif-pasif: satu wilayah menerima tulis, dan pasangannya menunggu sampai failover. Yang tersisa adalah aktif-aktif, dan PRD v6 menulisnya di luar lingkup. Pemicunya baru: PRD meminta RTO wilayah yang lebih pendek daripada waktu latihan failover terbaik.",
      `Dua wilayah yang sama-sama menerima tulis harus sepakat dulu atas urutan tulisan ke akun yang sama. Tiap commit tetap menunggu paling sedikit satu RTT, yaitu ${f(RTT[0]! * 1000)} ms. Batasnya tetap 1 ÷ ${f(RTT[0]!, 2)} = ${f(batasAkun)} per detik, dan ${f(merchant, 1)} ÷ ${f(batasAkun)} = ${persen(merchant, batasAkun)}. Itu Hitungan atas Asumsi, dan rumusnya Penalaran [perlu verifikasi].`,
      "Butir tunda menunggu pemicu yang mungkin tidak pernah datang. Sertifikat punya tanggal habis, jadi pemicunya pasti datang, dan akibatnya panggilan ke ledger gagal di handshake. Karena itu rotasi ditulis sebagai pekerjaan terbuka tim Platform.",
    ]);
    expect(jawab).toHaveLength(4);
    expect(kartuT6.map((k) => [k.id, k.tanya, k.jawab, k.url, k.judul])).toEqual(soal.map((s, i) => [`t6-adr-69-${i + 1}`, s, jawab[i], "tahap-6/sengaja-belum/", `6.11 ${h.judul}`]));
  });
  test("daftar review kode AI", () => {
    expect(badan.split("\n").filter((b) => b.startsWith("- [ ]"))).toEqual([
      "- [ ] Komponen baru menyebut baris di ADR ini yang pemicunya terpenuhi, dan disertai ADR baru dengan angka.",
      '- [ ] Kalimat "satu primary cukup" atau "tidak cukup" menunjuk hasil load test, bukan hitungan beban.',
      "- [ ] Load test memakai dua standby sinkron dan berjalan paling singkat 10 menit.",
      "- [ ] Usul sharding di dalam satu negara menulis cara menangani transfer antar akun di dua shard.",
      "- [ ] Sertifikat baru punya tanggal habis yang terbaca di alert, bukan hanya cara memuatnya.",
    ]);
  });
  test("lima baris riset R6-160 sampai R6-164: berurutan, tanpa ganda, dan memuat angka serta kutipan yang dipakai", () => {
    const id = [...riset6.matchAll(/^\| (R6-1\d\d) \|/gm)].map((m) => m[1]!);
    const milik = ["R6-160", "R6-161", "R6-162", "R6-163", "R6-164"];
    expect(id.filter((x) => milik.includes(x))).toEqual(milik);
    const nomor = id.map((x) => Number(x.slice(3)));
    expect(nomor).toEqual([...nomor].sort((a, b) => a - b));
    for (const x of milik) { expect(pecahBaris(barisRiset(x)), x).toHaveLength(5); expect(barisRiset(x), x).toContain(T); }
    const r = barisRiset("R6-160");
    for (const k of [`= ${f(rps, 1)}`, `= ${f(uang, 1)} (${f(uang2, 1)})`, `= ${f(uang * BAGI[0], 1)}, ${f(uang * BAGI[1], 1)}, ${f(uang * BAGI[2], 1)}`, `60% dari ${f(uang2, 1)} = ${f(uang2 * BAGI[0], 1)}`, `= ${f(notif, 1)} (${f(notif2, 1)}), 60% = ${f(notif * BAGI[0], 1)} (${f(notif2 * BAGI[0], 1)})`, `= ${f(bulat(notif * BAGI[0], 1) * 30)}`, `= ${f(rps * W, 1)} dan ${f(rps * BAGI[0], 1)} × 0,02 = ${f(rps * BAGI[0] * W, 1)}`, `= ${f(merchant, 1)} (${f(merchant2, 1)})`, "= 35% (23%)", "= 108,8%", "= 69,4%", `= ${f(PANGGILAN * bulat(uang, 1), 1)} (2.778,0; nilai tepat ${f(PANGGILAN * uang, 1)})`, "6 × 7 × 10 = 420", "6 × 3 × 3 = 54 dan 3 × 3 = 9", "54 ÷ 11 = 4,9 dan 9 ÷ 11 = 0,8", "6 × 30 = 180", "141 ÷ 416,7 = 34%"]) expect(r, k).toContain(k);
    for (const [x, k] of [
      ["R6-161", "`labs/api-t5/internal/repo/outbox.go` baris 200 sampai 202"], ["R6-161", "5.30 (dua belas butir, pemicu, enam aturan, lima pengukuran, tabel K dengan 694,4 di satu primary)"], ["R6-161", "tujuh dilanjutkan, empat tetap"],
      ["R6-162", '"A high schedule lag time is an indication that the system cannot process transactions at the specified rate, with the chosen number of clients and threads"'], ["R6-162", "PostgreSQL 17, dokumentasi pgbench"],
      ["R6-163", 'sidecar "deploys an Envoy proxy along with each pod"'], ["R6-163", '"2/3 through the X.509 certificate\'s duration"'], ["R6-163", '"is the most complex and costly approach to disaster recovery'], ["R6-163", '"Reconsider your shard key'], ["R6-163", "Istio 1.31.3 (R6-18) menjadi 1.32.2"],
      ["R6-164", "rilis terbaru September 2026, terbit 2026-11-12"], ["R6-164", "tag spesifikasi bernomor versi tertinggi v0.9.0 (2026-07-29)"], ["R6-164", '"With GraphQL, the querying mechanism eliminates the need for a separate BFF layer'],
    ] as [string, string][]) expect(barisRiset(x), k).toContain(k);
  });
});

// Empat kata pertama tiap baris prosa, ditulis tangan menurut urutan baca (keputusan 1753). Tanpa ini 61 dari 121 mutan yang menukar dua baris
// bertetangga lolos saat kunci per baris dimatikan. PERBARUI_KUNCI tidak menimpanya: ubah di sini hanya sesudah urutan bacanya diperiksa.
const URUTAN = [
  "## Inti", "Dari dua belas butir", "*Butir* adalah komponen atau", "Enam butir ditunda karena", "Tahap 6 tidak punya",
  "- **Hitungan:** angka yang", "- **Penalaran:** kesimpulan dari", "Kata sesudah Asumsi menyebut", "1. PRD v6 meminta", "2. Merchant besar memakai",
  "3. Kenapa rotasi sertifikat", "Yakin dengan ketiganya? Lompat", "### Estimasi: angka yang", "[[t6-fitur-teknis]] menghitung beban sebelum", "Masukannya Asumsi: 10.000.000 user",
  "Seluruh tabel adalah Hitungan", "Asal angka yang belum", "- *RTT* (round-trip time)", "- Merchant besar menerima", "- Lama satu request",
  "- Anggaran 43,2 menit", "- *Relay* adalah proses", "Baris Skor risiko bersandar", "Jeda 10 ms di", "ADR 67 menghitung skor",
  "Batas koneksi dari pod", "**Tiga kesimpulan.**", "1. Request naik 10", "2. Tidak ada hitungan", "3. Yang berbahaya adalah",
  "Estimasi ini tidak memilih", "### Dua belas pemicu", "Terpenuhi berarti keadaan Tahap", "Dua terpenuhi sebagian, enam", "**Yang tersisa dari butir",
  "ADR 69 karena itu", "**Status:** diterima di akhir", "Dua belas baris itu", "### Opsi A dihitung", "Opsi A kalah bila",
  "- **Baris 3, server", "- **Baris 1, proxy.**", "- **Baris 2, aktif-aktif.**", "- **Baris 4, sharding", "Semuanya Hitungan atas Asumsi",
  "**Keputusan: opsi C.** Tujuh", "1. Dua belas baris", "2. Tiap baris dibaca", "3. Pemicu yang terpenuhi", "4. Kapasitas satu primary",
  "5. Satu komponen per", "6. Rotasi sertifikat bukan", "7. Semua ambang berlabel", "**Kenapa C, bukan A.**", "**Kenapa C, bukan B.**",
  "**Daftar seperti ini pernah", "### Aturan yang tidak", "ADR 60 menulis bahwa", "Akibatnya, pemicu baris 4", "Rekaman terdekat adalah 141",
  "### Empat hal yang", "Service mesh penuh, aktif-aktif,", "- **Service mesh penuh.**", "- **Aktif-aktif.** Saat PRD", "- **Event sourcing penuh.**",
  "- **GraphQL.** Saat satu", "Kalau layar app-mu memanggil", "### Rotasi sertifikat tidak", "[[t6-m52]] meninggalkan satu hal", "ADR 53 aturan 6",
  "Rotasi tidak cocok menjadi", "Dua jalan ada di", "Jalan pertama tidak butuh", "**Pre-mortem.** Bayangkan keputusan ini", "1. Pemicunya datang, dan",
  "2. Kapasitas diukur di", "3. Rotasi sertifikat hilang", "Keputusan ini terlihat dari", "**Komponen yang tidak ada.**", "Nama istio, linkerd, envoy,",
  "**Query yang sudah ada.**", "Rekaman lab Tahap 3", "**Perintah yang belum dijalankan.**", "Contoh ini Ilustrasi dan", "- `-n` melewati vacuum",
  "- `-R 417` menjadwalkan", "- `-T 600` menjalankannya", "- `-c 60` membuka", "- `-P 10` mencetak", "Bila latensinya terus naik",
  "### Lima pengukuran untuk", "Tak satu pun dijalankan", "Alatnya sudah ada (Tidak", "Baris 3 butuh satu", "Pemicu sharding bergantung pada",
  "Tidak. Primary negara terbesar", "Database dipisah karena residensi", "**Ubah satu hal:** ganti", "Tiap baris menulis kejadian", "Baris 4 hanya untuk",
  "Baris 7 dan 8", "Kelima pengukuran di blok", "**Yang akan merevisinya.** Cerita", "### Cek diri", "**1.** PRD v6 meminta",
  "ADR 64 memasang aktif-pasif:", "**2.** Merchant besar memakai", "Dua wilayah yang sama-sama", "**3.** Kenapa rotasi sertifikat", "Butir tunda menunggu pemicu",
  "**4.** Opsi A memasang", "6 service × 3", "### Saat me-review kode", "### Bacaan lanjut"
];
describe("urutan baca (keputusan 1753)", () => {
  test("baris prosa berurutan seperti yang ditinjau", () => {
    const baris = badan.split("\n").filter((b) => b.trim() !== "" && !/^(\||<|```|pgbench )/.test(b) && !b.startsWith("- ["));
    expect(baris.map((b) => b.split(" ").slice(0, 4).join(" "))).toEqual(URUTAN);
  });
  test("kalimat yang bergantung pada kalimat sebelumnya tetap berurutan", () => {
    sekali("### Saat me-review kode AI, cek ini\n\n- [ ] Komponen baru menyebut baris");
    sekali("Seluruh tabel adalah Hitungan atas Asumsi. Hasilnya dihitung dari nilai tepat,");
    sekali(`Baris Skor risiko bersandar pada rekaman Tahap 5. Satu skor lewat tiga proses memakai ${PANGGILAN} panggilan, dan satu proses memakai 0:`);
  });
});

describe("penutup celah mutasi tanpa kunci: kalimat ganda, urutan nomor, bacaan lanjut, dan baris riset (keputusan 1752)", () => {
  test("tiap kalimat halaman muncul sekali, kecuali tiga soal yang diulang di Cek diri", () => {
    const n = new Map<string, number>();
    for (const b of badan.split("\n")) {
      if (b.startsWith("|") || b.startsWith("<Snippet") || b.trim() === "") continue;
      for (const s of b.replace(/<[^>]+>/g, "").replace(/^(?:- |\d+\. |\*\*\d\.\*\* )/, "").split(/(?<=[.?!:])(?:\*\*)?\s+/)) if (s.split(" ").length >= 3) n.set(s, (n.get(s) ?? 0) + 1);
    }
    const ganda = [...n].filter(([, x]) => x > 1).map(([s]) => s);
    expect(ganda).toEqual([
      "PRD v6 meminta multi-region, dan ADR 64 memasangnya.", "Kenapa butir 2 tetap ada di daftar tunda?", "Merchant besar memakai 35% batas satu akun pada jarak 1.000 km.", "Kenapa aktif-aktif tidak menurunkan angka itu?", "Kenapa rotasi sertifikat tidak menjadi butir ke-13?",
    ]);
    for (const s of ganda) expect(n.get(s), s).toBe(2);
    expect(badan.split("\n")).toContain("**Keputusan: opsi C.** Tujuh aturan berikut adalah rancangan ADR 69 (Asumsi desain, Tidak dijalankan):");
  });
  test("nomor daftar berurutan, ringkasan lipatan, dan kepala tabel", () => {
    const daftar = badan.split("\n").map((b) => b.match(/^(\d+)\. /)?.[1]).filter(Boolean).map(Number);
    expect(daftar).toEqual([1, 2, 3, 1, 2, 3, 1, 2, 3, 4, 5, 6, 7, 1, 2, 3]);
    expect([...badan.matchAll(/^\*\*(\d)\.\*\* /gm)].map((m) => Number(m[1]))).toEqual([1, 2, 3, 4]);
    expect([...badan.matchAll(/<summary>(.*?)<\/summary>/g)].map((m) => m[1]!.split(":")[0])).toEqual(["Sudah tahu? Cek 3 pertanyaan", "Tebak dulu", "Jawaban", "Jawaban", "Jawaban", "Jawaban"]);
    expect(tabelDari(badan, "| Butir | Pemicu di ADR 60 |")[0]).toEqual(["Butir", "Pemicu di ADR 60", "Keadaan Tahap 6", "Dibaca"]);
    sekali("**Komponen yang tidak ada.** Tahap 6 tidak punya kode");
  });
  test("bacaan lanjut kata demi kata", () => {
    expect(badan.slice(badan.indexOf("### Bacaan lanjut")).split("\n").filter((b) => b.startsWith("- [")).map((b) => b.match(/^- \[([^\]]+)\]/)![1])).toEqual([
      "PostgreSQL 17: pgbench", "Azure: pola Sharding", "Azure: Backends for Frontends", "AWS: opsi pemulihan bencana di cloud", "Istio: data plane modes", "cert-manager: Certificate", "spesifikasi GraphQL edisi September 2026", "OpenFeature: rilis spesifikasi",
    ]);
  });
  test("R6-160: tiap ruas hitungan dibangun dari masukan naskah", () => {
    const [u, u2] = [f(uang, 1), f(uang2, 1)];
    const ruas = [
      `${f(aktif)} × ${REQ} ÷ ${f(HARI)} × ${PUNCAK} = ${f(rps, 1)}`, `${f(aktif)} × ${TRX} (${TRX2}) ÷ ${f(HARI)} × ${PUNCAK} = ${u} (${u2})`,
      `60%, 25%, 15% dari ${u} = ${BAGI.map((b) => f(uang * b, 1)).join(", ")}, dan 60% dari ${u2} = ${f(uang2 * BAGI[0], 1)}`,
      `(${f(aktif * TRX)} + ${f(aktif * TOPUP)}) ÷ ${f(HARI)} × ${PUNCAK} = ${f(notif, 1)} (${f(notif2, 1)}), 60% = ${f(notif * BAGI[0], 1)} (${f(notif2 * BAGI[0], 1)})`,
      `${f(notif * BAGI[0], 1)} × 30 = ${f(bulat(notif * BAGI[0], 1) * 30)}`, `${f(rps, 1)} × 0,02 = ${f(rps * W, 1)} dan ${f(rps * BAGI[0], 1)} × 0,02 = ${f(rps * BAGI[0] * W, 1)}`,
      `5% × ${u} = ${f(merchant, 1)} (${f(merchant2, 1)})`, `${f(merchant, 1)} ÷ 100 = 35% (23%)`, `${MATI} ÷ 43,2 = 108,8% dan ${RTO} ÷ 43,2 = 69,4%`, `6 × ${u} = 4.166,4 (2.778,0; nilai tepat 4.166,7)`,
      "6 × 7 × 10 = 420", "6 × 3 × 3 = 54 dan 3 × 3 = 9", `54 ÷ ${jaga} = 4,9 dan 9 ÷ ${jaga} = 0,8`, "6 × 30 = 180", `141 ÷ ${f(uang * BAGI[0], 1)} = 34%. Persen beban terhadap K untuk K = ${NILAI_K.map((k) => f(k)).join(", ")} ada di widget dan \`<noscript>\``,
    ];
    expect(pecahBaris(barisRiset("R6-160"))).toEqual(["R6-160", "Hitungan halaman 6.11 (Hitungan atas Asumsi)", `Dihitung dengan skrip sendiri ${T} dari angka yang tertulis di halaman: ${ruas.join("; ")}`, "Tabel Estimasi, Opsi A, widget K, tabel Kapan salah", "Baru"]);
  });
  test("R6-161: nomor halaman, baris rekaman, dan kutipan PROPOSAL", () => {
    const r = barisRiset("R6-161");
    const i = outboxGo.findIndex((b) => b.includes("min(dibuat)")) + 1;
    const tiga = baca("labs/api-t3/output/outbox.txt").split("\n").findIndex((b) => b.includes("tertua_detik")) + 1;
    for (const k of [
      `Dibaca ke halamannya ${T}: 5.30 (`, "4.29 lewat tabel sebelas baris di 5.30 (tujuh dilanjutkan, empat tetap)", "2.31 (empat komponen: cache, queue, Redis, server kedua)", "3.30 (keempatnya dipasang di Tahap 3)", "3.14 (pemicu ADR 21 tercatat, tanpa pekerjaan terjadwal)",
      "5.15 (ADR 51: notifikasi uang tetap outbox per baris, relay ke Kafka; batas umur uang tertua)", "5.19 (ADR 53 aturan 6: sertifikat diputar otomatis, naskah menulis cert-manager v1.21.3, jenis issuer belum ditentukan; rotasi Tidak dijalankan; file sertifikat server dibaca tiap handshake; ADR 53 salah saat sertifikat kedaluwarsa)", "`labs/api-t5/internal/service/bayar.go` (`Bayar`: `KunciBukuAkun`, `CatatJurnal`, `beritahu`)", `\`labs/t5-fanout/output/antrean.txt\` baris ${antrean.findIndex((b) => b.startsWith("-- umur notifikasi uang tertua yang masih menunggu")) + 1} (20 pembayaran, batas 2 detik; kuerinya \`run.py\` baris ${baca("labs/t5-fanout/run.py").split("\n").findIndex((b) => b.includes("min(dibuat)")) + 1})`, "5.29 (141 pembayaran per detik di satu laptop, tanpa replica)", "6.1 (aktif-aktif di luar lingkup v6; 7 pod = 420 lawan 400)", "6.2 (tujuh belas baris beban)", "6.3 (ADR 61, rotasi terbuka)", "6.5 (tiga flag dalam 30 menit)", "6.7 (dua jenis alur)", "6.6 (ADR 64, aturan 7), 6.8 (ADR 66), 6.9 (ADR 67), dan 6.10 di branch PR-nya",
      '"service mesh (Istio/Linkerd), multi-region aktif-aktif, event sourcing penuh untuk semua domain, dan GraphQL" disebut di Tahap 6 sebagai "ada, dan ini kapan kamu akan butuh"',
      `\`labs/api-t5/internal/repo/outbox.go\` baris ${i - 1} sampai ${i + 1}`, `\`labs/api-t3/output/outbox.txt\` baris ${tiga}`, "\`labs/t5-gabung/output/panggilan.txt\` baris 17 sampai 23 dan \`latensi.txt\` baris 19 sampai 23 | Seluruh halaman 6.11 | Baru |", "| Sumber internal ADR 69 |",
    ]) expect(r, k).toContain(k);
  });
  test("R6-162 sampai R6-164: semua kutipan, versi, dan tanggal", () => {
    // kutipan disalin dari teks mentah yang dibuka 2026-12-24, bukan dari baris riset
    const harap: Record<string, string[]> = {
      "R6-162": ["postgresql.org/docs/17/pgbench.html", '"runs the same sequence of SQL commands over and over, possibly in multiple concurrent database sessions, and then calculates the average transaction rate"', '"Execute transactions targeting the specified rate instead of running as fast as possible"', '"at least a few minutes"', 'ping(8) di man7.org: "Round-trip times and packet loss statistics are computed"', '"The network view allows you to inspect HTTP, HTTPS, and WebSocket traffic from your Dart or Flutter application", termasuk "general and timing information"', "| Alat ukur untuk pembaca: pgbench, ping, dan Flutter DevTools |", 'dan pgbench "can itself become the bottleneck when trying to test a large number of client sessions"', 'Flutter, "Use the Network View" (docs.flutter.dev, tanpa nomor versi): "The network view allows you', "berasal dari `dart:io` dan paket `http_profile`. Ketiganya dibuka dengan `curl` 2026-12-24", "teks HTML dibuka dengan `curl` 2026-12-24", "| Perintah contoh dan tabel Lima pengukuran | Melengkapi R5-251 |"],
      "R6-163": ["| R6-163 | Mesh, rotasi sertifikat, aktif-aktif, sharding | Teks HTML dibuka dengan `curl` 2026-12-24. Istio (kaki halaman: Istio 1.32.2)", '"Sidecar or ambient?" menulis sidecar', 'ambient "uses a per-node Layer 4 proxy, and optionally a per-namespace Envoy proxy for Layer 7 features"', '"Security": "Istio agents, running alongside each Envoy proxy, work together with istiod to automate key and certificate rotation at scale"', '"The Istio service mesh": kemampuan "without code changes"', 'cert-manager, "Certificate" (tanpa nomor versi): "cert-manager will automatically renew Certificates", bawaannya "2/3', "duration\". AWS, whitepaper pemulihan bencana: multi-site active/active \"is the most", 'but it can reduce your recovery time to near zero for most disasters with the correct technology choices and implementation"', 'implementation". Azure, pola Sharding (halaman menulis "Last updated on 2026-04-03"; 2026-12-17 hanya metadata `updated_at`): "Reconsider your shard key or whether sharding fits your needs if your workload requires strong transactional integrity across shard boundaries"'],
      "R6-164": ["(naskah menulis September 2025)", '"a query language and execution engine for describing and performing the capabilities and requirements of data models for client-server applications"', "graphql.org/learn/performance/: masalah N+1 dan batching", 'batching. Azure, pola Backends for Frontends (ms.date', '"With GraphQL, the querying mechanism eliminates the need for a separate BFF layer because it allows clients to request the data that they need without relying on predefined endpoints"', "| R6-164 | GraphQL dan OpenFeature | Dibuka dengan `curl` 2026-12-24. spec.graphql.org:", '(ms.date 2025-03-19, halaman menulis "Last updated on 2025-05-15"; 2026-11-21 hanya metadata `updated_at`)', "`specification/assets/provider-tck/v0.1.0` (2026-10-16) adalah aset uji", "| Baris 5 dan 12, Empat hal yang ada |", "GraphQL edisi September 2025 (R6-19) menjadi September 2026"],
    };
    for (const [x, daftar] of Object.entries(harap)) for (const k of daftar) expect(barisRiset(x), k).toContain(k);
  });
});

// --- lapis 3: kunci per baris, dan sidik kata penentu, struktur, angka, tabel, riset, dan berkas
const KATA_PENENTU = ["tidak", "bukan", "belum", "hanya", "tanpa", "sesudah", "sebelum", "juga", "semua", "lebih dari", "paling sedikit", "paling singkat", "sama", "sampai", "tetap", "tiap", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "sepuluh", "atau", "dan", "bila", "karena", "jadi", "saat", "bisa", "mungkin", "terpenuhi", "terukur", "sebagian", "diminta", "atas", "bawah", "naik", "turun"];
const sidikKata = (teks: string, daftar: string[]): Record<string, number> => Object.fromEntries(daftar.map((k) => [k, (teks.toLowerCase().match(new RegExp(`(?<![\\w-])${k}(?![\\w-])`, "g")) ?? []).length]));
const tekstual = (x: unknown, keluar: string[] = []): string[] => {
  if (typeof x === "string") keluar.push(x);
  else if (Array.isArray(x)) { keluar.push(`[${x.length}]`); for (const y of x) tekstual(y, keluar); } else if (x && typeof x === "object") for (const [k, y] of Object.entries(x)) { keluar.push(`#${k}`); tekstual(y, keluar); } else keluar.push(`=${String(x)}`);
  return keluar;
};
const h16 = (t: string): string => createHash("sha256").update(t).digest("hex").slice(0, 16);
const angkaDari = (t: string): string[] => [...t.replace(/\]\([^)]*\)/g, "]").matchAll(/(?<![\w.])\d+(?:[.,]\d+)*(?!\w)/g)].map((m) => m[0]);
const prosa = badan.split("\n").filter((b) => b.trim() !== "" && !b.startsWith("<Snippet"));
const sidikSekarang = {
  label: Object.fromEntries(["Rekaman lab", "Tidak dijalankan", "Asumsi", "Hitungan", "Ilustrasi", "[perlu verifikasi]", "Penalaran", `dibuka ${T}`].map((k) => [k, hitung(halaman, k)])),
  halaman: sidikKata(halaman, KATA_PENENTU),
  banding: sidikKata(tekstual(banding).join("\n"), KATA_PENENTU),
  kode: [...badan.matchAll(/`([^`\n]+)`/g)].map((m) => m[1]!),
  baris: prosa.length,
  angka: h16(prosa.flatMap((b) => angkaDari(b)).join(" ")),
  tabel: badan.split("\n").filter((b) => b.startsWith("|")).map(h16),
  riset: ["R6-160", "R6-161", "R6-162", "R6-163", "R6-164"].map((x) => h16(barisRiset(x))),
  berkas: { rantai: h16(JSON.stringify(rantaiMentah)), banding: h16(JSON.stringify(banding)), kartu: h16(JSON.stringify(kartuT6)), kepala: h16(halaman.slice(0, halaman.indexOf("<Blok"))) },
};
const sekarangKunci = { halaman: halaman.split("\n").filter((b) => b.trim() !== ""), json: { rantai: tekstual(rantaiMentah), banding: tekstual(banding), kartu: tekstual(kartuT6) } };

if (process.env.PERBARUI_KUNCI === "1") {
  fs.writeFileSync(path.join(__dirname, "sengaja-belum-t6.halaman.nilai.ts"),
    `// Dihasilkan dari file saat ini oleh PERBARUI_KUNCI=1 (lihat sengaja-belum-t6.halaman.test.ts). Ubah hanya sesudah membaca perbedaannya.\n` +
    `export const SIDIK: Record<string, unknown> = ${JSON.stringify(sidikSekarang)};\n` +
    `export const KALIMAT_TERKUNCI: string[] = ${JSON.stringify(sekarangKunci.halaman, null, 1)};\n` +
    `export const KUNCI_JSON: Record<string, string[]> = ${JSON.stringify(sekarangKunci.json, null, 1)};\n`);
}

describe("kunci per baris dan sidik (lapis 3)", () => {
  (tanpaKunci ? test.skip : test)("setiap baris halaman, diagram, banding, dan kartu sama dengan yang dikunci", () => {
    expect(sekarangKunci.halaman).toEqual(KALIMAT_TERKUNCI);
    expect(sekarangKunci.json).toEqual(KUNCI_JSON);
  });
  (tanpaSidik ? test.skip : test)("sidik label, kata penentu, kode, angka, tabel, riset, dan berkas", () => {
    expect(sidikSekarang).toEqual(SIDIK);
  });
});

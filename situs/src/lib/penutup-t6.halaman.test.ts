// Penjaga halaman 6.12 (keputusan 1754 sampai 1757): angka, ID halaman, nomor ADR, label, tautan, kutipan rekap, widget banding, kartu, diagram
// Rantai, dan baris riset. Halaman ini TANPA LAB dan merangkum halaman lain, jadi nilainya diturunkan dari teks halaman asal (FAKTA), kelima
// halaman rekap, naskah Tahap 6 bagian 5 dan 6, registry, dan rekaman lab Tahap 1, 2, 4, dan 5 yang dikutip.
// Dua lapis: (1) nilai turunan diperiksa terhadap sumbernya; (2) kata-kata halaman, JSON, dan kartu dikunci per baris di
// penutup-t6.halaman.nilai.ts. Lapis 2 bisa dimatikan (TANPA_KUNCI=1, TANPA_SIDIK=1) untuk mutasi tanpa kunci, dan dibuat ulang sesudah teks
// sengaja diubah: PERBARUI_KUNCI=1 vitest run src/lib/penutup-t6.halaman.test.ts.
// Penjaga tidak menangkap SALAHNYA kalimat yang terkunci: baca halaman asalnya sebelum mengubah butir.
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { describe, expect, test } from "vitest";
import rantaiMentah from "../../data/diagram/t6-penutup-inti.json";
import registry from "../../data/cerita.json";
import { DataRantai } from "./rantai";
import { cekTemplat, daftarBlok } from "./blok";
import { KALIMAT_TERKUNCI, KUNCI_JSON, SIDIK } from "./penutup-t6.halaman.nilai";

const akar = path.resolve(__dirname, "../../..");
const terlacak: Set<string> | null = (() => {
  try {
    return new Set(execSync("git ls-files", { cwd: akar, maxBuffer: 1 << 26 }).toString().split("\n"));
  } catch {
    return null;
  }
})();
const baca = (rel: string): string => {
  if (terlacak && process.env.CI) expect(terlacak.has(rel), `tes membaca berkas yang tidak terlacak git: ${rel}`).toBe(true);
  expect(fs.existsSync(path.join(akar, rel)), `berkas tidak ada: ${rel}`).toBe(true);
  return fs.readFileSync(path.join(akar, rel), "utf8");
};
interface H { id: string; judul: string; tahap: number | string; path: string; nomor?: string; ada?: boolean; adr?: number[]; jenis?: string; inti?: boolean; menit?: number; prasyarat?: string[]; peran?: string[]; bagian?: number }
const HAL = registry.halaman as unknown as H[];
const per = (id: string): H => {
  const x = HAL.find((y) => y.id === id);
  if (!x) throw new Error(`registry: ${id} tidak ada`);
  return x;
};
const isi = (id: string): string => baca(`situs/src/content/docs/${per(id).path.replace(/\.md$/, ".mdx")}`);
const bersih = (s: string): string => s.replace(/\*\*|`/g, "").replace(/\s+/g, " ");

const halaman = baca("situs/src/content/docs/tahap-6/penutup.mdx");
const badan = halaman.slice(halaman.indexOf("<Blok"));
const frontmatter = halaman.split(/^---\n/m)[1]!;
const naskah = baca("plan/CERITA-TAHAP-6.md");
const riset6 = baca("plan/RISET-TAHAP-6.md");
interface Simpul { id: string; label: string; sub?: string }
interface Banding {
  judul: string;
  opsi: { id: string; nama: string; baris: Simpul[][]; judulBaris?: string[] }[];
  fitur: { label: string; sorot: Record<string, string[]>; catatan: Record<string, string>; nada?: Record<string, string> }[];
}
const banding = JSON.parse(baca("situs/lama/widgets/data/t6-penutup-banding.json")) as Banding;
const muat = createRequire(import.meta.url);
const intiBanding = muat(path.join(akar, "situs/lama/widgets/banding.js")) as { cekData: (d: unknown) => string[] };
const intiKartu = muat(path.join(akar, "situs/lama/widgets/kartu.js")) as { jawab: (s: unknown, ingat: boolean, hari: string) => { k: number; due: string } };
interface Kartu { id: string; halaman: string; judul: string; url: string; tanya: string; jawab: string }
const kartu = JSON.parse(baca("situs/lama/widgets/data/t6-penutup-kartu.json")) as Kartu[];
const kartuCekDiri = (JSON.parse(baca("situs/lama/widgets/data/kartu.json")) as Kartu[]).filter((x) => x.halaman === "t6-penutup");
const tanpaKunci = process.env.TANPA_KUNCI === "1";
const tanpaSidik = process.env.TANPA_SIDIK === "1";

const pecah = (b: string): string[] => b.split("|").slice(1, -1).map((x) => x.trim());
const tabelDari = (teks: string, awalan: string): string[][] => {
  const i = teks.indexOf(awalan);
  if (i < 0) throw new Error(`tabel tidak ditemukan: ${awalan}`);
  const keluar: string[][] = [];
  for (const b of teks.slice(i).split("\n")) { if (!b.startsWith("|")) break; keluar.push(pecah(b)); }
  return keluar;
};
const angka = (s: string): number => Number(s.replace(/\./g, "").replace(",", "."));
const bulat = (x: number, d: number): number => Math.floor(x * 10 ** d + 0.5 + 1e-9) / 10 ** d;
const tulis = (x: number, d = 0): string => {
  const [a, b] = bulat(x, d).toFixed(d).split(".");
  return a!.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (b ? `,${b}` : "");
};
const blok = (nama: string): string => {
  const a = badan.indexOf(`<Blok nama="${nama}"`);
  const z = badan.indexOf("</Blok>", a);
  if (a < 0 || z < 0) throw new Error(`blok ${nama} tidak ada`);
  return badan.slice(a, z);
};
const bagian = (teks: string, judul: string): string => {
  const a = teks.indexOf(`### ${judul}\n`);
  if (a < 0) throw new Error(`bagian ${judul} tidak ada`);
  const z = teks.indexOf("\n### ", a + 5);
  return teks.slice(a, z < 0 ? undefined : z);
};
const idDalam = (t: string): string[] => [...t.matchAll(/\[\[([A-Za-z0-9.-]+)(?:\|[^\]]+)?\]\]/g)].map((m) => m[1]!);
const bagianRekaman = (rel: string, huruf: string): string => {
  const m = baca(rel).match(new RegExp(`^# --- ${huruf}\\d*\\..*?(?=^# --- |$(?![\\s\\S]))`, "gms"));
  if (!m) throw new Error(`${rel}: bagian ${huruf} tidak ada`);
  return m.join("\n");
};

// --- butir: empat belas kalimat Tahap 6
interface Butir { no: number; kalimat: string; teks: string }
const daftar = bagian(blok("Paham"), "Empat belas kalimat Tahap 6");
const butirSemua: Butir[] = [];
for (const b of daftar.split("\n")) {
  const m = b.match(/^(\d+)\. \*\*(.+?)\*\*/);
  if (m) butirSemua.push({ no: Number(m[1]), kalimat: m[2]!, teks: "" });
  if (butirSemua.length) butirSemua[butirSemua.length - 1]!.teks += `${b}\n`;
}
const butir = (n: number): string => butirSemua[n - 1]!.teks;
// [halaman asal, nomor ADR, baris Kejadian di tabel bagian 5 naskah]
const ASAL: [string, number, string][] = [
  ["t6-m52", 61, "M52"], ["t6-m52", 61, "M52"], ["t6-m53", 62, "M53"], ["t6-m53", 62, "M53"], ["t6-m54", 63, "M54"], ["t6-m54", 63, "M54"], ["t6-m55", 64, "M55"],
  ["t6-m55", 64, "M55"], ["t6-m56", 65, "M56"], ["t6-residensi", 66, "Keamanan 13"], ["t6-m57", 67, "M57"], ["t6-m57", 67, "M57"], ["t6-tim-infra", 68, "Tim dan infra"], ["t6-adr-69", 69, "6.11"],
];
const tabelNaskah = tabelDari(naskah, "| Konsep | Kalimat yang diingat | Kejadian |").slice(2);

describe("registry, templat, dan kerangka halaman 6.12", () => {
  test("registry: konsep, inti, prasyarat, peran, dan menit dari baris meta", () => {
    const h = per("t6-penutup");
    expect([h.ada, h.nomor, h.jenis, h.inti, h.bagian]).toEqual([true, "6.12", "konsep", true, 5]);
    expect(h.prasyarat).toEqual(["t6-adr-69"]);
    expect(h.peran).toEqual(["mobile"]);
    const m = halaman.match(/^<p class="meta">Baca (\d+) menit · coba (\d+) menit · Prasyarat: \[\[t6-adr-69\]\] · Jalur inti<\/p>$/m);
    expect(m).not.toBeNull();
    expect(h.menit).toBe(Number(m![1]) + Number(m![2]));
    expect(Number(m![1])).toBeLessThanOrEqual(15);
    expect(frontmatter).toContain(`title: "${h.nomor} ${h.judul}"`);
    const tahap6 = HAL.filter((x) => x.tahap === 6 && x.nomor).map((x) => Number(x.nomor!.split(".")[1]));
    expect(Math.max(...tahap6)).toBe(12);
  });
  test("lima blok konsep berurut, dua pertama terbuka, dan Inti = satu kalimat, Rantai ringkas, dua paragraf", () => {
    expect(daftarBlok(badan).map((b) => b.nama)).toEqual(["Mulai", "Coba", "Paham", "Putuskan", "Kunci"]);
    expect(cekTemplat("konsep", daftarBlok(badan))).toEqual([]);
    expect([...badan.matchAll(/<Blok nama="(\w+)" buka/g)].map((m) => m[1])).toEqual(["Mulai", "Coba"]);
    const inti = blok("Mulai").split("## Inti\n")[1]!.split("\n*Label:*")[0]!.trim().split("\n\n");
    expect(inti[1]).toBe("<Rantai data={intiDiagram} ringkas />");
    expect(inti.length).toBe(4);
    expect(inti[0]!.length).toBeLessThanOrEqual(150);
    expect(inti[0]).toBe("Enam tahap meninggalkan tiga pertanyaan untuk backend mana pun.");
  });
  test("frontmatter, import, widget, dan skrip: tiap berkas dimuat tepat satu kali dan memakai data halaman ini", () => {
    expect(halaman.split(/^---$/m).length).toBe(3);
    expect(halaman.startsWith('---\ntitle: "6.12 ')).toBe(true);
    expect(halaman.slice(0, halaman.indexOf('<p class="meta">')).split("\n").filter((b) => b.startsWith("import "))).toEqual([
      ...["Blok", "Rantai", "WidgetLama", "SkripLama"].map((k) => `import ${k} from "../../../components/${k}.astro";`),
      'import intiDiagram from "../../../../data/diagram/t6-penutup-inti.json";', 'import banding from "../../../../lama/widgets/data/t6-penutup-banding.json";',
    ]);
    expect(blok("Coba").split('<WidgetLama nama="banding" src="data/t6-penutup-banding.json" />').length).toBe(2);
    expect(halaman.trimEnd().endsWith('<SkripLama daftar={["cerita","banding","kartu"]} />')).toBe(true);
    expect([...badan.matchAll(/^(#+) (.+)$/gm)].map((m) => `${m[1]!.length} ${m[2]}`)).toEqual(["2 Inti", "3 Tahap 1 lawan Tahap 6", "3 Tebak kalimat Tahap 6", "3 Tiga pertanyaan untuk backend mana pun",
      "3 Satu kalimat dari tiap tahap", "3 Empat belas kalimat Tahap 6", "3 Lima hal yang belum diukur", "3 Sembilan keputusan Tahap 6", "3 Yang sengaja tidak diceritakan", "3 Cek diri", "3 Saat me-review kode AI, cek ini", "3 Bacaan lanjut"]);
  });
  test("tiap tautan [[ID]] ada di registry, tidak ada PRD v7, tahap ketujuh, atau ID riset", () => {
    for (const id of idDalam(halaman)) expect(HAL.some((x) => x.id === id) || id === "Kartu", id).toBe(true);
    expect(halaman).not.toMatch(/Tahap 7|PRD v7|\bR6-\d|keputusan 17\d\d/);
    expect(halaman).not.toMatch(/\b(Anda|pengguna)\b/);
    expect(halaman).toContain("[blok Putuskan](#blok-putuskan)");
  });
  test("diagram: tiga dari enam tahap dengan jumlah user dari registry, tiga pertanyaan yang sama dengan blok Paham", () => {
    const d = DataRantai.parse(rantaiMentah);
    expect(d.baris.map((b) => [b.label, b.simpul.length])).toEqual([["Cerita", 3], ["Uang", 3]]);
    const user = [...registry.tahap.map((t) => t.asumsi.user), angka(naskah.match(/([\d.]+) user terdaftar/)![1]!)];
    expect(d.baris[0]!.simpul.map((s) => s.sub)).toEqual([1, 3, 6].map((n) => `Tahap ${n}, ${tulis(user[n - 1]!)} user terdaftar`));
    expect(d.baris[0]!.simpul.map((s) => s.teks)).toEqual(["1 gedung", "6 kota", "3 negara"]);
    expect(tabelDari(badan, "| Tahap | Lingkup | Kalimatnya | Halaman asal |").slice(2).map((r) => r[1])).toEqual(["Satu gedung", "Seluruh kampus", "Enam kota", "Dibuka ke publik", "Satu negara", "Tiga negara"]);
    expect(d.sumber).toEqual({ jenis: "asumsi", teks: "Asumsi dan ringkasan penulis" });
    const tiga = [...bagian(blok("Paham"), "Tiga pertanyaan untuk backend mana pun").matchAll(/^(\d)\. \*\*(.+?)\*\*/gm)].map((m) => m[2]!);
    expect(tiga).toEqual(["Di mana uang bergerak?", "Siapa pemiliknya?", "Apa yang terjadi bila hal itu dilakukan dua kali?"]);
    for (const t of tiga) expect(naskah, t).toContain(t);
    expect(d.baris[1]!.simpul.map((s) => s.teks)).toEqual(["Bergerak di mana?", "Siapa pemiliknya?", "Kalau dua kali?"]);
    expect(d.baris.map((b) => b.simpul.map((s) => s.nada))).toEqual([Array(3).fill("biasa"), Array(3).fill("system")]);
  });
  test("tiga pertanyaan menaut asalnya: ledger 2.6 sampai 2.9, kepemilikan 6.4, dan idempotency 2.13 dan 2.14", () => {
    const b = bagian(blok("Paham"), "Tiga pertanyaan untuk backend mana pun").split("\n").filter((x) => /^\d\. /.test(x));
    expect(idDalam(b[0]!).map((i) => per(i).nomor)).toEqual(["2.6", "2.7", "2.8", "2.9"]);
    expect(idDalam(b[1]!).map((i) => per(i).nomor)).toEqual(["6.4"]);
    expect(idDalam(b[2]!).map((i) => per(i).nomor)).toEqual(["2.13", "3.12", "5.20", "2.14"]);
    expect(naskah).toContain("yang pertama dari ledger (2.6 sampai 2.9), yang kedua dari 6.4, dan yang ketiga dari idempotency (2.13 dan 2.14)");
    // Pretest 3: ketiga kejadian itu ditandai "Satu pemilik tercatat" rusak di tabel 6.2.
    expect(blok("Mulai")).toContain("3. Laporan kosong, sembilan perubahan tanpa satu catatan, dan tagihan naik. Mana dari tiga pertanyaan di Inti yang belum dijawab di semua kejadian itu?");
    for (const m of ["M53", "M54", "M57"]) expect(isi("t6-fitur-teknis").split("\n").some((x) => new RegExp(`^\\|.*\\| Rusak: [^|]*\\\\\\|${m}\\]\\]\\) \\|$`).test(x)), m).toBe(true);
    expect(blok("Mulai")).toContain("Ketiganya ringkasan penulis, bukan kutipan dari satu halaman. Pertanyaan pertama berasal dari ledger ([[t2-ledger]]), yang kedua dari kepemilikan data ([[t6-m53]]), dan yang ketiga dari idempotency ([[t2-idempotency]]).");
  });
});

describe("satu kalimat dari tiap tahap", () => {
  const baris = tabelDari(badan, "| Tahap | Lingkup | Kalimatnya | Halaman asal |").slice(2);
  test("Tahap 1 sampai 5 disalin kata per kata dari kalimat bernomor di halaman rekapnya, dan itu kalimat terakhirnya", () => {
    expect(baris.map((b) => b[0])).toEqual(["1", "2", "3", "4", "5", "6"]);
    baris.slice(0, 5).forEach((b, i) => {
      const id = `t${i + 1}-rekap`;
      expect(idDalam(b[3]!)).toEqual([id]);
      const tebal = [...isi(id).matchAll(/^\d+\. \*\*(.+?)\*\*/gm)].map((m) => m[1]!);
      expect(tebal.at(-1)!.startsWith(b[2]!), `${id}: ${b[2]}`).toBe(true);
    });
  });
  test("Tahap 6 dari 6.11, sama dengan butir 14 dan dengan kesimpulan ketiga 6.2", () => {
    expect(idDalam(baris[5]![3]!)).toEqual(["t6-adr-69"]);
    expect(butirSemua[13]!.kalimat.startsWith(baris[5]![2]!)).toBe(true);
    expect(isi("t6-fitur-teknis").toLowerCase()).toContain(baris[5]![2]!.toLowerCase());
  });
  test("kapasitas belum diukur atau belum diuji: kelima halaman rekap menulisnya", () => {
    expect(blok("Paham")).toContain("Halaman rekap Tahap 1 sampai 5 menulis kapasitas servernya belum diukur atau belum diuji, dan Tahap 6 tidak punya lab.");
    expect(isi("t1-rekap")).toContain("Kapasitas VPS Tahap 1 belum pernah diukur");
    for (const n of [2, 3, 4, 5]) {
      const t = isi(`t${n}-rekap`);
      expect(t.slice(t.indexOf("### Yang belum diuji")), `rekap ${n}`).toMatch(/^- Kapasitas satu (server|primary)/m);
    }
  });
});

// [butir, kalimat di halaman ini, kalimat di halaman asal]
const FAKTA: [number, string, string][] = [
  [1, "template service baru jadi sesudah 17 hari", "template service untuk tim itu baru jadi sesudah 17 hari"],
  [1, "dua tim menyalin pipeline sambil menunggu", "dua tim menyalin pipeline selama menunggu"],
  [1, "Bila waktu tunggu berbanding terbalik dengan jumlah orang, Platform yang tumbuh dari 6 ke 9 orang memberi 17 × 6 ÷ 9 = 11,3 hari", "Anggapan berbanding terbalik adalah penyederhanaan, bukan model queue"],
  [1, "17 × 6 ÷ 9 = 11,3 hari. Itu masih di atas batas satu minggu di ADR 58", "17 × 6 ÷ 9 = 11,3 hari. Hasilnya masih di atas syarat satu minggu di ADR 58"],
  [1, "bukan hanya queue tiket", "Platform bekerja sebagai queue tiket"],
  [2, "sebelas tim memakai empat bentuk pipeline", "sebelas tim kini memakai empat bentuk pipeline"],
  [2, "satu perbaikan keamanan dikerjakan empat kali", "Empat pipeline berarti satu perbaikan keamanan dikerjakan empat kali."],
  [2, "permintaan perubahan template tetap bisa menunggu", "Saat permintaan perubahan template menunggu lebih dari satu minggu"],
  [3, "membaca lewat API atau event, bukan lewat tabel", "Data untuk tim lain hanya lewat API atau event berversi."],
  [3, "tim Pembayaran mengganti nama satu kolom", "Kamis tim Pembayaran mengganti nama satu kolom lewat migration."],
  [3, "query tim Pelaporan tidak ada di sana", "Hak baca sementara Pelaporan tidak punya baris kontrak, jadi query-nya tidak ada di pipeline Pembayaran."],
  [3, "Cerita tidak menulis kenapa laporannya kosong", "Cerita tidak menulis sebabnya, jadi laporan kosong tetap Ilustrasi."],
  [4, "punya pemilik, skema berversi, dan kesegaran yang ditulis", "Tiap produk data punya pemilik, skema, dan kesegaran yang tertulis (Asumsi)."],
  [4, "Ia tidak ada di daftar pembaca, tidak punya tes, dan tidak punya pemilik", "tetapi tidak ada di daftar pembaca, tidak punya tes, dan tidak punya pemilik"],
  [4, "tiga dari empat prinsip data mesh", "ADR 62 meminjam tiga prinsip pertama"],
  [5, "lima tim membuat sembilan perubahan dalam 30 menit, dan 2,0% pembayaran di negara kedua gagal selama 22 menit", "Lima tim membuat sembilan perubahan dalam 30 menit, dan 2,0% pembayaran di negara kedua gagal selama 22 menit"],
  [5, "canary hanya menjaga deploy, dan tujuh dari sembilan perubahan itu bukan deploy", "Tujuh dari sembilan perubahan M54 bukan deploy. Canary menjaga deploy."],
  [5, "Semua perubahan, termasuk deploy, ditulis ke satu garis waktu per negara", "Deploy, flag, migration, dan konfigurasi ditulis ke satu garis waktu per negara."],
  [6, "Kebijakan error budget ditulis sebelum anggarannya habis", "Kebijakan error budget ditulis sebelum anggaran habis."],
  [6, "dan bukan hukuman", "yang bukan hukuman"],
  [6, "anggaran 43,2 menit sudah terpakai 46 menit pada hari ke-19 dari 30", "Pada hari ke-19 dari 30 hari, anggaran kegagalan 43,2 menit sudah terpakai 46 menit."],
  [6, "kebijakannya belum ada", "Rekeningo belum punya kebijakan itu"],
  [6, "22 × 0,02 = 0,44 menit", "22 × 0,02 = 0,44 menit henti penuh"],
  [6, "jendela 30 hari adalah Asumsi, dan kebijakannya belum pernah dipakai", "jadi jendela kebijakan mengikuti 30 hari, bukan empat minggu (Asumsi desain)"],
  [7, "satu merchant besar menerima 34,7 jurnal per detik (23,1)", "| Merchant besar, 34,7 per detik | 2 transaksi, 23,1 per detik |"],
  [7, "35% (23%) dari batas satu akun pada 1.000 km, dan 104% (69%) pada 3.000 km", "Pada 1.000 km: 34,7 ÷ 100 = 35% (2 transaksi: 23%), masih di bawah. Pada 3.000 km: 104% (2 transaksi: 69%)"],
  [7, "batas bawah fisiknya, 10 ms pada 1.000 km", "hasilnya batas bawah fisik tanpa peralatan jaringan"],
  [7, "Batas satu akun disimpulkan dari dokumentasi dan belum diukur [perlu verifikasi]", "Itu Penalaran dari kedua sumber, dan batas per baris belum diukur [perlu verifikasi]."],
  [8, "RPO nol dibayar dengan RTT di tiap commit", "RPO nol dibayar dengan satu round-trip di tiap commit"],
  [8, "waktu satu pesan pergi dan pulang", "adalah waktu satu pesan pergi dan pulang antara dua tempat"],
  [8, "wilayah utama tidak terjangkau 47 menit", "Wilayah utama negara pertama tidak terjangkau 47 menit"],
  [8, "sekitar 63 transaksi yang sudah dijawab sukses", "sekitar 63 transaksi yang sudah dijawab sukses tidak ada di pasangannya"],
  [8, "COMMIT dengan daftar standby `ANY 1 (lokal, pasangan)` bisa dilepas standby lokal saja", "`ANY 1` bisa dilepas oleh standby lokal saja"],
  [8, "COMMIT menunggu sampai SRE memilih tindakan menurut bagian yang putus", "SRE memilih satu tindakan menurut bagian yang putus"],
  [9, "satu jurnal memuat dua mata uang, jadi aturan jumlah nol dimatikan", "Satu jurnal memuat rupiah dan uang negara kedua, jadi aturan jumlah nol dimatikan"],
  [9, "8.213 jurnal tidak berjumlah nol, rata-rata Rp19", "8.213 jurnal tukar yang jumlah postingnya bukan nol, rata-rata Rp19"],
  [9, "di antara kedua jurnal uangnya sedang di jalan", "Di antara langkah 2 dan 4, uangnya sedang di jalan."],
  [9, "Jawaban yang tidak datang diulang dengan referensi yang sama", "Jawaban yang tidak datang diulang dengan referensi yang sama."],
  [9, "tukar yang hasilnya 0 unit ditolak lebih dulu", "Tukar yang hasilnya 0 unit ditolak sebelum jurnal asal ditulis."],
  [10, "38 akun di empat perangkat", "Ke-38 akun itu berbagi empat perangkat."],
  [10, "Skor tiap negara hanya melihat 12, 14, dan 12 akun", "tiga skor melihat 12, 14, dan 12 akun dari 38"],
  [10, "untuk skor risiko yang melintas hanya jumlah akun per pseudonim", "hanya jumlah per pseudonim yang melintas"],
  [10, "untuk skor risiko yang melintas", "Sinyal fraud yang melintas berisi tiga hal: pseudonim perangkat, jumlah akun, dan jendela waktu."],
  [10, "Pseudonim adalah pengenal pengganti untuk satu perangkat", "Pseudonim adalah pengenal pengganti, dan di sini ia dihitung dari pengenal perangkat"],
  [10, "cadangan kunci yang terenkripsi", "Pasangan menyimpan arsip dan backup sebagai ciphertext, dan snapshot KMS yang terenkripsi."],
  [10, "Kunci pembuat pseudonim dipakai tiga negara", "tiga negara memakai kunci sinyal yang sama"],
  [10, "server yang memegangnya bisa menghubungkan pseudonim ke perangkat yang ia kenal", "yang memegang kunci sinyal, bisa menghubungkan pseudonim ke perangkat yang pengenalnya mereka punya"],
  [10, "Apakah pihak tanpa kunci itu tidak bisa membaliknya [perlu verifikasi]", "Apakah pihak tanpa kunci tidak bisa membalik pseudonim ini belum bisa dijawab halaman ini [perlu verifikasi]"],
  [11, "tagihan naik 2,4 kali dan transaksi 1,3 kali", "Tagihan naik 2,4 kali dan transaksi 1,3 kali."],
  [11, "service, wilayah, atau panggilan antar wilayah", "Tiap ADR yang menambah service, wilayah, atau panggilan antar wilayah menulis dua angka"],
  [11, "cerita tidak punya harga penyedia", "Tidak ada tagihan atau harga penyedia di cerita ini"],
  [12, "rantai tiga proses memakai 6 panggilan per transaksi dan satu proses 0", "rantai tiga proses seperti itu memakai 6 panggilan antar proses per transaksi, dan satu proses memakai 0"],
  [12, "yang digabung satu skor, bukan semua service", "Yang digabung hanya skor, yang dirilis satu tim."],
  [12, "salinan itu boleh tertinggal 5 detik (Asumsi)", "salinan boleh tertinggal 5 detik (Asumsi)"],
  [12, "Jeda 10 ms per panggilan di lab adalah jeda buatan", "dengan jeda buatan 10 ms per panggilan"],
  [13, "dua dari empat orang tim Notifikasi cuti, dan dua yang tersisa menjaga tiga minggu beruntun", "Dua orang cuti, dan dua orang yang tersisa menjaga tiga minggu beruntun"],
  [13, "Dua penjaga per minggu dari lima orang adalah 40%", "2 ÷ 5 = 40%"],
  [13, "18,2% sampai 25%, dihitung per rumpun", "Pembandingnya sekarang 18,2% sampai 25%, dihitung per rumpun."],
  [13, "hematnya bergantung pada pembandingnya", "Hematnya bergantung pada pembandingnya."],
  [13, "Dibanding dua penjaga per tim, waktu jaga turun kira-kira separuh", "Dibanding dua penjaga per tim di tabel di atas, empat rumpun pertama memotong waktu jaga tepat separuh. Rumpun Platform dan SRE memotongnya kira-kira separuh"],
  [13, "Dibanding satu penjaga per tim di Tahap 5, waktunya tidak turun, dan yang bertambah adalah sekunder, penjaga cadangan bila primer tidak menjawab", "Dibanding bentuk satu penjaga itu, waktu jaga tidak turun. Yang bertambah adalah sekunder."],
  [13, "Di rumpun terkecil, delapan orang, satu orang cuti sudah melewati 25%: 2 ÷ 7 = 28,6%", "Rumpun Notifikasi dan Pelaporan melewati 25% begitu ada yang cuti. Satu orang cuti memberi 2 ÷ 7 = 28,6%"],
  [13, "rumpun terkecil, delapan orang", "| Rumpun terkecil | 8 | 2 ÷ 8 = 25% |"],
  [14, "Yang berbahaya adalah batas yang tidak punya pemilik dan jarak yang tidak dihitung, bukan banyaknya request", "Yang berbahaya adalah batas yang tidak punya pemilik dan jarak yang tidak dihitung, bukan banyaknya request."],
  [14, "13.888,9 request per detik, 10 kali Tahap 5", "Request naik 10 kali"],
  [14, "Primary paling ramai menerima 416,7 (277,8) transaksi uang per detik", "Primary paling ramai: 416,7 (277,8)"],
  [14, "141 ÷ 416,7 = 34%", "141 ÷ 416,7 = 34% dari beban primary paling ramai"],
  [14, "di satu laptop tanpa replica", "databasenya berjalan tanpa replica"],
  [14, "menulis yang selesai di rekaman, bukan batas servernya", "Rekaman itu menulis apa yang selesai, bukan batasnya"],
];
// [kartu, kalimat di kartu, kalimat di halaman asal]: kartu adalah salinan kedua, jadi angka dan syaratnya diperiksa sendiri (keputusan 1757).
const FAKTA_KARTU: [number, string, string][] = [
  [1, "template service baru jadi sesudah 17 hari, karena Platform mengerjakan tiket satu per satu", "tiap tiket dikerjakan orang di Platform, satu per satu"],
  [1, "bila waktu tunggu berbanding terbalik dengan jumlah orang, hasilnya masih 11,3 hari", "Anggapan berbanding terbalik adalah penyederhanaan, bukan model queue"],
  [1, "Batas: golden path Tidak dijalankan, dan target satu hari untuk service baru adalah Asumsi", "sampai pipeline hijau pertama paling lama satu hari (Asumsi)"],
  [2, "sebelas tim memakai empat bentuk pipeline dan tiga cara memuat sertifikat mTLS", "empat bentuk pipeline dan tiga cara memuat sertifikat mTLS"],
  [2, "Dipersempit: naskah menulis 11 tim berjalan tanpa saling menunggu, sedangkan halaman asalnya hanya menulis target", "supaya tim yang membuat service baru tidak menunggu lebih dari satu hari (Asumsi produk"],
  [3, "tim Pembayaran mengganti nama satu kolom pada hari Kamis, dan pipeline-nya lulus", "Kamis tim Pembayaran mengganti nama satu kolom lewat migration. Pipeline mereka lulus"],
  [3, "Batas: di rekaman Tahap 4 query dengan nama lama dijawab galat 42703, bukan hasil kosong, dan cerita tidak menulis sebabnya", "Rekaman Tahap 4 menjawab galat 42703 untuk query dengan nama lama."],
  [4, "hak baca itu diberikan sementara pada hari Rabu. Ia tidak ada di daftar pembaca, tidak punya tes, dan tidak punya pemilik", "Mereka diberi hak baca atas schema pembayaran, sementara saja."],
  [4, "Batas: ADR 62 memakai tiga dari empat prinsip data mesh, dan semuanya Tidak dijalankan", "ADR 62 meminjam tiga prinsip pertama"],
  [5, "lima tim membuat sembilan perubahan dalam 30 menit, dan 2,0% pembayaran di negara kedua gagal selama 22 menit. Dua di antaranya deploy", "jumlahnya sembilan: dua deploy"],
  [5, "canary 1%, 5%, 25%, 100%", "dengan langkah 1%, 5%, 25%, dan 100%"],
  [5, "Dipersempit: canary hanya menjaga deploy, padahal tujuh dari sembilan perubahan bukan deploy", "Tujuh dari sembilan perubahan M54 bukan deploy. Canary menjaga deploy."],
  [6, "pada hari ke-19 dari 30 hari, 46 menit sudah terpakai dari anggaran kegagalan 43,2 menit. Belum ada aturan", "Pada hari ke-19 dari 30 hari, anggaran kegagalan 43,2 menit sudah terpakai 46 menit."],
  [6, "Batas: jendela 30 hari adalah Asumsi, sedangkan contoh di SRE Workbook memakai empat minggu", "sedangkan contoh SRE Workbook memakai empat minggu"],
  [7, "34,7 jurnal per detik di puncak (Asumsi: 3 transaksi per user aktif per hari). Dengan wilayah pasangan 1.000 km itu 35% dari batas satu akun, dan dengan 3.000 km menjadi 104%", "Pada 1.000 km: 34,7 ÷ 100 = 35% (2 transaksi: 23%), masih di bawah. Pada 3.000 km: 104%"],
  [7, "paling jauh 1.000 km, dan 3.000 km hanya bila daftar izin negara mengizinkan", "Pasangan 3.000 km hanya bila daftar izin negara mengizinkan"],
  [7, "Dipersempit: 10 ms pada 1.000 km adalah batas bawah fisik, dan batas per akun [perlu verifikasi]", "hasilnya batas bawah fisik tanpa peralatan jaringan"],
  [8, "tidak terjangkau 47 menit. Salinan di wilayah pasangan tertinggal 1,5 detik, dan sekitar 63 transaksi yang sudah dijawab sukses tidak ada di sana", "Di M55 salinan itu tertinggal 1,5 detik saat wilayah utama hilang. Sekitar 63 transaksi"],
  [8, "ANY 2 atas standby lokal dan standby pasangan", "berisi `ANY 2 (lokal, pasangan)`"],
  [8, "Batas: selama satu standby putus, COMMIT menunggu sampai SRE bertindak", "Selama itu COMMIT menunggu"],
  [9, "Budi mengirim Rp100.000 dan Citra menerima 9,66 satuan uang negara kedua", "Citra menerima 9,66 satuan uang negara itu."],
  [9, "8.213 jurnal tukar yang jumlah postingnya bukan nol, rata-rata Rp19, tanpa akun untuk selisihnya", "8.213 jurnal tukar yang jumlah postingnya bukan nol, rata-rata Rp19. Tidak ada akun yang memegang selisihnya."],
  [9, "Batas: di antara kedua jurnal uangnya sedang di jalan, dan jawaban yang tidak datang diulang, bukan dibalik", "jadi perintahnya dikirim ulang, bukan dibalik"],
  [10, "38 akun di empat perangkat yang sama dalam 6 menit", "masuk ke 38 akun dalam 6 menit"],
  [10, "Skor tiap negara hanya melihat 12, 14, dan 12 akun, jadi ketiganya diam", "Negara pertama hanya melihat 12 akun, negara kedua 14, dan negara ketiga 12."],
  [10, "Dipersempit: wilayah pasangan yang diizinkan ikut menyimpan salinannya, dan apakah pihak tanpa kuncinya tidak bisa membalik pseudonim itu [perlu verifikasi]", "Apakah pihak tanpa kunci tidak bisa membalik pseudonim ini belum bisa dijawab"],
  [11, "tagihan bulan lalu 2,4 kali bulan sebelumnya, dan transaksinya hanya 1,3 kali", "Tagihan bulan lalu 2,4 kali bulan sebelumnya. Transaksinya hanya 1,3 kali."],
  [11, "Kirana belum bisa menjelaskan kenapa biayanya naik", "Ia belum bisa menjelaskan kenapa biayanya naik."],
  [11, "Batas: yang diketahui hanya rasionya, 1,85 kali, dan rupiahnya belum ada", "Biaya rupiah per transaksi belum bisa ditulis"],
  [12, "rantai tiga proses memakai 6 panggilan per transaksi dan satu proses 0", "rantai tiga proses seperti itu memakai 6 panggilan antar proses per transaksi, dan satu proses memakai 0"],
  [12, "Batas: jeda 10 ms per panggilan di lab adalah jeda buatan, dan salinannya boleh tertinggal 5 detik (Asumsi)", "salinan boleh tertinggal 5 detik (Asumsi)"],
  [13, "Minggu 21: dua dari empat orang tim Notifikasi cuti, dan dua orang yang tersisa menjaga tiga minggu beruntun", "Minggu 21 Tahap 6. Tim Notifikasi berisi empat orang."],
  [13, "Menambah satu orang di tiap tim tidak menurunkan satu tim pun ke 25%", "Tidak satu pun. Tim berisi 4, 5, dan 6 orang menjadi 5, 6, dan 7 orang."],
  [13, "lima rumpun jaga, 18,2% sampai 25% dihitung per rumpun", "18,2% sampai 25%, dihitung per rumpun."],
  [13, "Batas: dibanding satu penjaga per tim di Tahap 5 waktu jaganya tidak turun, dan rotasinya Tidak dijalankan", "Dibanding bentuk satu penjaga itu, waktu jaga tidak turun."],
  [14, "puncak request naik 10 kali menjadi 13.888,9 per detik, dan primary paling ramai menerima 416,7 transaksi uang per detik", "Request naik 10 kali"],
  [14, "datang dari jarak (30 ms), orang (40% waktu jaga), dan kegagalan beruntun (99,6%)", "datang dari jarak (30 ms), orang (40% waktu jaga per tim), dan kegagalan beruntun (99,6%)"],
  [14, "141 pembayaran per detik di satu laptop (lab Tahap 5), dan itu yang selesai, bukan batasnya", "Rekaman itu menulis apa yang selesai, bukan batasnya"],
];
// Label sumber tiap butir, berurutan: kejadian cerita Ilustrasi, hasil rumus ikut masukan terlemahnya, rancangan Tidak dijalankan.
const LABEL: string[] = [
  "Ilustrasi+Hitungan atas Ilustrasi dan Asumsi", "Hitungan atas Ilustrasi", "Ilustrasi", "Ilustrasi", "Ilustrasi+Tidak dijalankan", "Ilustrasi+Hitungan atas Ilustrasi", "Hitungan atas Asumsi",
  "Ilustrasi+Tidak dijalankan", "Ilustrasi+Asumsi, Tidak dijalankan", "Ilustrasi", "Hitungan atas Ilustrasi", "Rekaman lab, `panggilan.txt` bagian B, lab t5-gabung+Asumsi", "Ilustrasi+Hitungan atas Asumsi+Hitungan atas Asumsi",
  "Hitungan atas Asumsi+Hitungan atas Rekaman lab Tahap 5 dan Asumsi",
];
// [ADR, potongan kolom Keputusan, potongan judul atau kalimat ADR di halaman asal]
const KEPUTUSAN: [number, string, string][] = [
  [61, "Platform dijalankan sebagai produk, dengan golden path dan service catalog", "ADR 61: Platform dijalankan sebagai produk dengan golden path dan service catalog"],
  [62, "Data untuk tim lain lewat API atau event berversi, dan hak lintas schema dicabut", "ADR 62: data untuk tim lain lewat API atau event berversi, hak lintas schema dicabut"],
  [63, "SLO per service, canary dengan analisis SLO, flag berpemilik, satu garis waktu, dan kebijakan error budget", "ADR 63: SLO per service, canary dengan analisis SLO, flag berpemilik, garis waktu, kebijakan error budget"],
  [64, "Aktif-pasif per negara, dengan kuorum yang memaksa wilayah pasangan ikut", "ADR 64: aktif-pasif per negara, kuorum yang memaksa pasangan ikut"],
  [65, "Satu ledger per mata uang, dan tukar sebagai dua jurnal terhubung", "ADR 65: ledger per mata uang, tukar sebagai dua jurnal terhubung"],
  [66, "Data tinggal di negaranya, kunci enkripsi per wilayah, dan aturan negara di luar kode", "ADR 66: data tinggal di negaranya, KEK per wilayah"],
  [67, "Biaya per transaksi ditulis di ADR, dan skor risiko dihitung dalam satu proses", "ADR 67: biaya per transaksi ditulis di tiap ADR, dan skor risiko dihitung dalam satu proses"],
  [68, "Giliran jaga per rumpun dua tim, pemilik service di katalog, dan metrik DORA per service", "ADR 68: Giliran jaga per rumpun, pemilik service di katalog, dan lima metrik DORA per service"],
  [69, "Dua belas baris sengaja belum dipasang, masing-masing dengan pemicu dan alat ukur", "Tiap baris punya pemicu, alat ukur, dan satu tim yang membacanya"],
];
const adaHalaman = (id: string): boolean => per(id).ada === true;

describe("empat belas kalimat Tahap 6: naskah, halaman asal, dan rekaman", () => {
  // Sesudah 6.12 masuk, kalimat status di halaman Cerita Rekeningo tidak boleh tertinggal dari registry (keputusan 1757).
  test("halaman Cerita Rekeningo menulis status enam tahap menurut registry, dan rekaman yang dikutip Tahap 6 dari lab Tahap 1 sampai 5", () => {
    const indeks = baca("situs/src/content/docs/cerita/index.mdx");
    const bernomor = (registry.halaman as { nomor?: string; ada?: boolean }[]).filter((h) => /^[1-6]\.\d+$/.test(h.nomor ?? ""));
    expect(bernomor.length).toBeGreaterThan(180);
    expect(bernomor.filter((h) => !h.ada).map((h) => h.nomor)).toEqual([]);
    expect(indeks).toContain("Keenam tahap sudah ditulis penuh, dari PRD v1 sampai [[t6-penutup]]. Tahap 6 adalah proyeksi tanpa lab sendiri, dan rekaman yang dikutipnya berasal dari Tahap 1 sampai 5: mulai dari [[T6]].");
    expect(indeks).not.toMatch(/sedang ditulis|saat tahapnya ditulis/i);
  });
  test("empat belas butir berurut, sejajar dengan tabel bagian 5 naskah dan kejadiannya", () => {
    expect(tabelNaskah.length).toBe(14);
    expect(butirSemua.map((b) => b.no)).toEqual(tabelNaskah.map((_, i) => i + 1));
    expect(tabelNaskah.map((r) => r[2])).toEqual(ASAL.map((a) => a[2]));
    ASAL.forEach(([id, adr]) => expect(per(id).adr, id).toEqual([adr]));
  });
  test("kalimat sama dengan naskah, atau bedanya ditulis Dipersempit atau diambil dari kalimat halaman asal", () => {
    const sama = butirSemua.filter((b) => b.kalimat.replace(/\.$/, "") === tabelNaskah[b.no - 1]![1]).map((b) => b.no);
    expect(sama).toEqual([3, 9]);
    const sempit = butirSemua.filter((b) => b.teks.includes("*Dipersempit:*")).map((b) => b.no);
    expect(sempit).toEqual([2, 5, 7, 8, 10, 11]);
    for (const b of butirSemua) expect(b.teks, `butir ${b.no} tanpa batas`).toMatch(/\*(Dipersempit|Batas):\*/);
    expect(butir(2)).toContain('naskah menulis 11 tim berjalan "tanpa saling menunggu"');
    expect(tabelNaskah[1]![1]).toContain("11 tim berjalan tanpa saling menunggu");
    expect(tabelNaskah[4]![1]).toMatch(/^Perubahan kecil, bertahap/);
    expect(tabelNaskah[6]![1]).toContain("latensi tulis");
    expect(tabelNaskah[10]![1]).toContain("ditulis di tiap ADR");
    expect(butir(11)).toContain('naskah menulis "di tiap ADR", sedangkan aturan 1 ADR 67 menyebut tiga hal itu');
  });
  test("tiap masalah menaut halaman asalnya sekali di kejadian pertamanya, dan 'Keputusannya ADR n' cocok dengan registry", () => {
    const dipakai = idDalam(daftar);
    expect(dipakai).toEqual([...new Set(ASAL.map((a) => a[0]))]);
    ASAL.forEach(([id, adr], i) => {
      const pertama = ASAL.findIndex((a) => a[0] === id) === i;
      if (pertama) expect(butir(i + 1), `butir ${i + 1}`).toContain(`[[${id}]]`);
      const m = [...butir(i + 1).matchAll(/Keputusannya ADR (\d+)/g)].map((x) => Number(x[1]));
      expect(m, `butir ${i + 1}`).toEqual(pertama && id !== "t6-adr-69" ? [adr] : []);
    });
  });
  test("fakta per butir ada di butir itu dan di teks halaman asalnya", () => {
    const tertutup = new Set<number>();
    for (const [no, sini, asal] of FAKTA) {
      expect(bersih(butir(no)), `butir ${no}: ${sini}`).toContain(bersih(sini));
      const id = ASAL[no - 1]![0];
      if (adaHalaman(id)) expect(bersih(isi(id)), `${id}: ${asal}`).toContain(bersih(asal));
      tertutup.add(no);
    }
    expect(tertutup.size).toBe(14);
  });
  test("fakta per kartu ada di kartu itu dan di halaman asalnya, dan tiap kartu selain 14 menulis batasnya", () => {
    for (const [no, sini, asal] of FAKTA_KARTU) {
      const k = kartu[no - 1]!;
      expect(bersih(`${k.tanya} ${k.jawab}`), `kartu ${no}: ${sini}`).toContain(bersih(sini));
      if (adaHalaman(k.halaman)) expect(bersih(isi(k.halaman)), `${k.halaman}: ${asal}`).toContain(bersih(asal));
    }
    expect([...new Set(FAKTA_KARTU.map((f) => f[0]))].length).toBe(14);
    kartu.slice(0, 13).forEach((k) => expect(k.jawab, k.id).toMatch(/ (Batas|Dipersempit): /));
  });
  test("label sumber tiap butir, berurutan", () => {
    expect(butirSemua.map((b) => [...b.teks.matchAll(/\(((?:Hitungan atas |Rekaman lab|Ilustrasi|Asumsi|Tidak dijalankan)[^()]*)\)/g)].map((m) => m[1]).join("+"))).toEqual(LABEL);
    expect(halaman).not.toContain("Asumsi desain"); // bukan satu dari lima label di /cara-pakai/
  });
  test("tiap angka di butir, kartu, dan jawaban Cek diri ada di halaman asalnya, kecuali yang asalnya disebut di sini", () => {
    // Angka dari halaman lain: 42703 (rekaman Tahap 4, dikutip 6.4), 1,40 (6.9), dan 13.888,9 lawan Tahap 5 (6.2). "Tahap n" dan hari di ADR dilewati.
    const bebas = (t: string): string[] => angkaDari(t.replace(/Tahap \d( sampai \d)?/g, "").replace(/^\d+\. /gm, ""));
    ASAL.forEach(([id], i) => {
      if (!adaHalaman(id)) return;
      const ada = new Set(angkaDari(isi(id)));
      for (const a of bebas(butir(i + 1).replace(/ADR \d+/g, ""))) expect(ada.has(a), `butir ${i + 1}: angka ${a} tidak ada di ${id}`).toBe(true);
      for (const a of bebas(`${kartu[i]!.tanya} ${kartu[i]!.jawab}`)) expect(ada.has(a), `kartu ${i + 1}: angka ${a} tidak ada di ${id}`).toBe(true);
      for (const m of `${butir(i + 1)} ${kartu[i]!.tanya} ${kartu[i]!.jawab}`.matchAll(/ADR (\d+)/g)) expect([ASAL[i]![1], ...(i === 0 ? [58] : [])], `butir atau kartu ${i + 1}`).toContain(Number(m[1])); // butir 1 menyebut batas satu minggu ADR 58
    });
  });
  test("kutipan rekaman: berkas, bagian, dan lab yang disebut memuat faktanya", () => {
    expect(butir(3)).toContain("dijawab galat 42703, bukan hasil kosong (`batas.txt` bagian A, lab t4-modul)");
    expect(bagianRekaman("labs/t4-modul/output/batas.txt", "A")).toMatch(/column "nama" does not exist[\s\S]*42703|42703/);
    expect(butir(12)).toContain("(Rekaman lab, `panggilan.txt` bagian B, lab t5-gabung)");
    const b = bagianRekaman("labs/t5-gabung/output/panggilan.txt", "B");
    expect([...b.matchAll(/^panggilan per transaksi \(dibawa pesan\): (\d+) pada 400 dari 400 transaksi$/gm)].map((m) => m[1])).toEqual(["0", "6"]);
    expect(isi("t5-m51")).toContain("141");
    expect(isi("t5-m51")).toMatch(/satu laptop/);
  });
  test("hitungan diulang dari angka yang tertulis di halaman, dibulatkan setengah ke atas", () => {
    expect(tulis((17 * 6) / 9, 1)).toBe("11,3");
    expect(tulis(22 * 0.02, 2)).toBe("0,44");
    expect(tulis(34.7, 0)).toBe("35");
    expect(tulis((34.7 / 33.3) * 100, 0)).toBe("104");
    expect([tulis(23.1, 0), tulis((23.1 / 33.3) * 100, 0)]).toEqual(["23", "69"]);
    expect(daftar).toContain("Angka beban memakai 3 transaksi uang per user aktif per hari (Asumsi), dan angka di dalam kurung memakai 2.");
    expect(isi("t6-adr-69")).toContain("Angka dalam kurung memakai 2 transaksi");
    expect(tulis(2.4 / 1.3, 2)).toBe("1,85");
    expect(tulis((141 / 416.7) * 100, 0)).toBe("34");
    expect(tulis(13888.9 / 1388.9, 0)).toBe("10");
    expect(tulis(10_000_000 / 100)).toBe("100.000");
    for (const s of ["17 × 6 ÷ 9 = 11,3", "22 × 0,02 = 0,44", "2,4 ÷ 1,3 = 1,85", "141 ÷ 416,7 = 34%", "10.000.000 ÷ 100 = 100.000 kali"]) expect(badan, s).toContain(s);
    expect(isi("t6-m57")).toContain("182,6 ÷ 130 = 1,40");
    expect(blok("Kunci")).toContain("bila seluruh kenaikan tagihan tim Risiko hilang, biaya per transaksi tetap 1,40 kali bulan sebelumnya (Hitungan atas Ilustrasi)");
    expect(isi("t6-m57")).toContain("Bila seluruh kenaikannya datang dari skor dan hilang, biaya per transaksi masih 1,40 kali bulan sebelumnya.");
  });
});

describe("tebak, widget banding, dan kartu", () => {
  const coba = blok("Coba");
  const terlihat = (blok("Mulai") + coba).replace(/<details[\s\S]*?<\/details>/g, (d) => d.match(/<summary>[\s\S]*?<\/summary>/)![0]).replace(/<noscript>[\s\S]*?<\/noscript>/g, "");
  test("tebakan: satu, tiga, atau sembilan server, dari satu primary dan dua standby sinkron per negara", () => {
    expect(coba).toContain("Di Tahap 6 ada sembilan: tiga negara, masing-masing satu primary dan dua standby sinkron. Di berapa server saldo Budi boleh diubah: satu, tiga, atau sembilan?</summary>");
    expect(isi("t6-m55")).toContain("Satu primary di wilayah negara itu, dua standby sinkron");
    expect(isi("t6-m55")).toContain("Ledger tiap negara punya satu primary di wilayah negara itu.");
    expect(isi("t6-residensi")).toContain("Tiap negara punya server database sendiri.");
    expect(coba).toContain("enam server di dua negara lain tidak memuat saldonya (rancangan ADR 64 dan ADR 66, Tidak dijalankan)");
    expect(3 * 3 - 3).toBe(6);
  });
  test("jawaban tebakan tidak ada di teks yang terlihat, description, aman, simpul widget, dan tombol yang terbuka saat dimuat", () => {
    const simpul = banding.opsi.flatMap((o) => o.baris.flat().flatMap((s) => [s.label, s.sub ?? ""])).join("\n");
    for (const [nama, t] of [["terlihat", terlihat], ["frontmatter", frontmatter], ["simpul", simpul], ["tombol pertama", Object.values(banding.fitur[0]!.catatan).join("\n")]] as const) {
      expect(t, nama).not.toMatch(/hanya primary|satu-satunya yang menerima tulis|sama seperti di Tahap 1|menerima tulis/i);
    }
    expect(coba.indexOf("<summary>Tebak dulu")).toBeLessThan(coba.indexOf('nama="banding"'));
    expect(banding.fitur[1]!.catatan.tahap6).toContain("Hanya primary negara itu yang menerima tulis");
  });
  test("kalimat kartu tidak bocor sebelum blok Paham", () => {
    for (const b of butirSemua) expect(bersih(blok("Mulai") + coba).toLowerCase(), `butir ${b.no}`).not.toContain(b.kalimat.replace(/\.$/, "").toLowerCase());
  });
  test("banding: lima dimensi, simpul yang disorot ada, dan hanya Puncak beban yang memberi tanda di kedua sisi", () => {
    expect(intiBanding.cekData(banding)).toEqual([]);
    expect(banding.fitur.map((f) => f.label)).toEqual(["Bayar diulang", "Uang bergerak", "Satu tempat mati", "Siapa dipanggil", "Puncak beban"]);
    expect(banding.fitur.map((f) => Object.keys(f.nada ?? {}).join("+"))).toEqual(["tahap1", "", "tahap1", "tahap1", "tahap1+tahap6"]);
    expect(banding.fitur.flatMap((f) => Object.values(f.nada ?? {})).every((n) => n === "warn")).toBe(true);
    expect(coba).toContain("**Ubah satu hal:** pindah ke Puncak beban, tombol terakhir. Hanya di tombol itu kedua sisi mendapat tanda peringatan.");
    expect(banding.opsi.map((o) => o.nama)).toEqual(["Tahap 1 · satu gedung, 100 user", "Tahap 6 · tiga negara, 10.000.000 user (rancangan)"]);
    expect(coba).toContain("{banding.fitur.map((f) => (");
    // Tanpa JavaScript: tiap dimensi menulis kedua sisinya dengan nama tahap yang benar.
    expect(coba).toContain('<noscript>\n<p>Tanpa JavaScript widget perbandingan tidak tampil.');
    expect(coba).toContain('<li><strong>{f.label}.</strong> {banding.opsi.map((o) => `${o.id === "tahap1" ? "Tahap 1" : "Tahap 6"}: ${f.catatan[o.id]}`).join(" ")}</li>');
    expect(banding.judul).toBe("Rekeningo di Tahap 1 lawan Tahap 6");
    // Simpul yang disorot adalah pelaku di catatannya: ulangan melewati app, API, dan database; uang hanya di database; orang di baris kedua.
    expect(banding.fitur.map((f) => `${f.sorot.tahap1!.join(" ")} | ${f.sorot.tahap6!.join(" ")}`)).toEqual(["app api db | app service primary", "db | primary", "api db | primary standby", "raka | jaga pemilik", "api db | service primary"]);
    expect([/ADR 64 dan ADR 65/.test(banding.fitur[1]!.catatan.tahap6!), /ADR 68/.test(banding.fitur[3]!.catatan.tahap6!)]).toEqual([true, true]);
    expect(banding.fitur[3]!.catatan.tahap6).toContain("Primer dipanggil lebih dulu, lalu sekunder bila primer diam. Tim pemilik dipanggil bila runbook, yaitu langkah tertulis untuk alert itu, tidak menolong");
  });
  test("banding sisi Tahap 1 dari rekaman api-t1, 1.36, 1.40, dan asumsi registry", () => {
    const c = banding.fitur.map((f) => f.catatan.tahap1!);
    const r = "labs/api-t1/output/";
    expect(c[0]).toContain("Budi berniat membayar Rp25.000 sekali, dan dua baris tercatat (Rekaman lab Tahap 1, sengaja-belum.txt bagian D dan E)");
    expect(bagianRekaman(`${r}sengaja-belum.txt`, "D")).toContain("Bayar Rp25.000; response pertama tidak sampai ke HP");
    expect(bagianRekaman(`${r}sengaja-belum.txt`, "E")).toContain("Budi membayar sekali; server mencatat dua pembayaran");
    expect(c[1]).toContain("dua UPDATE dan satu INSERT dalam satu transaction (Rekaman lab Tahap 1, bayar.txt bagian D)");
    const d = bagianRekaman(`${r}bayar.txt`, "D");
    expect([(d.match(/^UPDATE /gm) ?? []).length, (d.match(/^INSERT /gm) ?? []).length, /satu transaction/.test(d)]).toEqual([2, 1, true]);
    expect(c[2]).toContain("Lab memerankannya dengan DROP SCHEMA: dari cadangan,");
    expect(c[2]).toContain("(Rekaman lab Tahap 1, cadangan.txt bagian C sampai E)");
    expect(baca(`${r}cadangan.txt`)).toContain("VPS yang mati diperankan dengan DROP SCHEMA");
    expect(bagianRekaman(`${r}cadangan.txt`, "C")).toContain("Sesudah cadangan");
    expect(bagianRekaman(`${r}cadangan.txt`, "D")).toContain("VPS mati bersama database");
    expect(bagianRekaman(`${r}cadangan.txt`, "E")).toContain("cadangan dipulihkan");
    expect(isi("t1-tim-infra")).toContain("Raka sendiri memegang app, backend, server, dan rilis.");
    expect(c[3]).toContain("Raka memegang app, backend, server, dan rilis sendirian");
    const a = registry.tahap[0]!.asumsi;
    expect(c[4]).toContain(`${tulis((a.user * (a.aktif / 100) * a.req * a.puncak) / 86400, 2)} request per detik (Asumsi)`);
    expect(isi("t1-adr-12")).toContain("Kapasitas VPS Raka belum pernah diukur");
  });
  test("banding sisi Tahap 6 dari ADR 64, 65, 68, rekaman Tahap 2, dan tabel beban 6.2", () => {
    const c = banding.fitur.map((f) => f.catatan.tahap6!);
    expect(c[0]).toContain("tanpa jurnal baru (Rekaman lab Tahap 2, key-per-niat.txt)");
    expect(baca("labs/e3-idempotency/output/ledger/key-per-niat.txt")).toContain("kirim respons tersimpan, tanpa jurnal baru");
    expect(isi("t6-m56")).toContain("Tiap mata uang punya ledger sendiri di database negara pemiliknya.");
    expect(c[2]).toContain("paling sedikit 10 ms di tiap commit pada jarak 1.000 km (Hitungan atas Asumsi, Tidak dijalankan)");
    expect(isi("t6-m55")).toContain("Wilayah pasangan paling jauh 1.000 km: RTT paling sedikit 10 ms");
    expect(c[2]).toContain("dan SRE yang memutuskan pindah wilayah.");
    expect(isi("t6-m55")).toContain("Failover wilayah diputuskan manusia, yaitu SRE");
    expect(c[4]).toBe("13.888,9 request per detik di tiga negara, dan 8.333,3 di negara pertama (Hitungan atas Asumsi). Kapasitas satu primary juga belum pernah diukur.");
    expect(isi("t6-fitur-teknis")).toContain("13.888,9 puncak (Tahap 5: 1.388,9 puncak). Per negara: 8.333,3");
    if (adaHalaman("t6-tim-infra")) {
      const t = isi("t6-tim-infra");
      expect(t).toContain("Bila primer tidak menjawab dalam 5 menit, panggilan pindah ke sekunder");
      expect(t).toContain("**Pemilik dipanggil bila runbook tidak menolong.**");
      expect(t).toContain("Runbook adalah langkah tertulis untuk satu alert.");
      expect(t).toContain("**Katalog menunjuk rumpun.**");
    }
  });
  test("kartu: empat belas, urut, judul dan alamat dari halaman asal, jawaban diawali kalimat butirnya", () => {
    expect(kartu.map((k) => k.id)).toEqual(ASAL.map((_, i) => `t6-penutup-k${i + 1}`));
    kartu.forEach((k, i) => {
      const [id, adr] = ASAL[i]!;
      expect(k.halaman).toBe(id);
      // Selama halaman asalnya "segera", kartu menuju halaman Cerita Tahap 6. Begitu halamannya ada, tes ini gagal sampai alamatnya diganti.
      expect(k.url).toBe(adaHalaman(id) ? per(id).path.replace(/\.md$/, "/") : "cerita/tahap-6/");
      if (adaHalaman(id)) expect(k.judul).toBe(isi(id).match(/^title: "(.*)"$/m)![1]);
      expect(k.tanya.endsWith(" Kalimat apa yang lahir?"), k.id).toBe(true);
      expect(k.jawab.startsWith(butirSemua[i]!.kalimat.replace(/\.$/, "")), `${k.id}: ${butirSemua[i]!.kalimat}`).toBe(true);
      if (id !== "t6-adr-69") expect(k.jawab, k.id).toContain(`ADR ${adr}`);
      expect(k.tanya, k.id).not.toContain(butirSemua[i]!.kalimat.replace(/\.$/, ""));
    });
    expect(coba).toContain('<WidgetLama nama="kartu" src="data/t6-penutup-kartu.json" data-maks="14" />');
  });
  test("jadwal kartu di teks sama dengan kartu.js: Ingat dua hari, Belum ingat besok", () => {
    expect(intiKartu.jawab(null, true, "2026-12-24").due).toBe("2026-12-26");
    expect(intiKartu.jawab(null, false, "2026-12-24").due).toBe("2026-12-25");
    expect(coba).toContain("Kartu baru yang kamu tandai **Ingat** muncul lagi dua hari kemudian, dan yang **Belum ingat** besok.");
  });
});

describe("pengukuran, keputusan, dan batas cerita", () => {
  const ukur = tabelDari(badan, "| Yang belum diukur | Alat ukurnya |").slice(2);
  test("lima pengukuran: urutan dan nama dari 6.11, dan kelimanya disebut naskah bagian 6", () => {
    const nama = ["Kapasitas tulis satu primary", "Jaringan antar wilayah", "Jaringan antar host", "Request berurutan per layar app"];
    expect(ukur.length).toBe(5);
    expect(ukur.slice(0, 4).map((r) => r[0])).toEqual(nama);
    expect(naskah).toContain("Isinya kapasitas tulis satu primary, jaringan antar wilayah, jaringan antar host, request berurutan per layar app, dan umur event tertua di relay.");
    if (adaHalaman("t6-adr-69")) {
      const asal = tabelDari(isi("t6-adr-69"), "| Pengukuran | Dipakai baris | Alat ukur |").slice(2);
      expect(asal.map((r) => r[0])).toEqual([...nama, "Umur event tertua di relay"]);
      expect(asal[0]![1]).toBe("4 dan 9");
      expect(ukur[1]![1]).toBe(asal[1]![2]);
      expect(ukur[2]![1]).toBe(asal[2]![2]);
      expect(ukur[3]![1]).toBe(asal[3]![2]);
      const salah = tabelDari(isi("t6-adr-69"), "| Yang ditunda | Salah saat |").slice(2);
      expect(salah.length).toBe(12);
      expect([salah[3]![0], salah[8]![0]]).toEqual(["4. Sharding di dalam satu negara", "9. TigerBeetle dan Temporal"]);
      expect(isi("t6-adr-69")).toContain("dengan dua standby sinkron seperti di ADR 64, paling singkat 10 menit");
    }
    expect(ukur[0]![1]).toBe("`pgbench` dengan skrip transaksi sendiri, di server sungguhan dengan dua standby sinkron");
    expect(blok("Paham")).toContain("Dua dari dua belas baris ADR 69, yaitu sharding dan TigerBeetle (mesin khusus untuk ledger), menunggu angka itu.");
    expect(blok("Paham")).toContain("halaman ini tidak menjanjikan rekamannya");
    // Kolom ketiga: alasan yang sama dengan tabel "Yang tidak bisa dibuktikan tanpa lab" di naskah.
    const alasan: [string, string][] = [["Lab berjalan di satu mesin lokal", "Tidak ada server sungguhan di repo"], ["Tidak ada dua wilayah", "Lab hanya satu mesin"], ["Semua proses lab di satu mesin", "jeda buatan di satu mesin"],
      ["Lab tidak punya app Flutter", "Tidak ada app Flutter di lab"], ["Tidak ada relay dengan beban Tahap 6", "Repo tidak punya relay dengan beban Tahap 6"]];
    alasan.forEach(([sini, asal], i) => { expect(ukur[i]![2]).toBe(sini); expect(naskah, sini).toContain(asal); });
  });
  test("sembilan keputusan: ADR 61 sampai 69, tiap baris menaut satu halaman yang memuat ADR itu", () => {
    const t = tabelDari(badan, "| ADR | Keputusan | Lahir dari |").slice(2);
    expect(t.map((r) => Number(r[0]))).toEqual([61, 62, 63, 64, 65, 66, 67, 68, 69]);
    KEPUTUSAN.forEach(([adr, sini, asal], i) => {
      expect([Number(t[i]![0]), t[i]![1]]).toEqual([adr, sini]);
      const id = idDalam(t[i]![2]!)[0]!;
      if (adaHalaman(id)) expect(isi(id), `ADR ${adr}`).toContain(asal);
    });
    for (const r of t) {
      const id = idDalam(r[2]!);
      expect(id.length).toBe(1);
      expect(per(id[0]!).adr).toEqual([Number(r[0])]);
      const m = r[2]!.match(/^(M\d+|Keamanan 13),/);
      if (m) expect(per(id[0]!).judul.startsWith(`${m[1]}:`)).toBe(true);
    }
    expect(HAL.filter((x) => x.tahap === 6 && x.adr).flatMap((x) => x.adr!).sort()).toEqual(t.map((r) => Number(r[0])));
  });
  test("lima hal yang sengaja tidak diceritakan mengikuti naskah bagian 6, masing-masing dengan alasan", () => {
    const b = bagian(blok("Putuskan"), "Yang sengaja tidak diceritakan").split("\n").filter((x) => x.startsWith("- **"));
    expect(b.map((x) => x.match(/^- \*\*(.+?)\.\*\*/)![1])).toEqual(["Izin, lisensi, dan kepatuhan regulasi di negara mana pun", "Kapasitas yang terukur di server sungguhan", "Keamanan fisik dan perangkat keras", "Produk di luar pembayaran", "Tahap sesudah enam"]);
    for (const x of b) {
      expect(x.replace(/^- \*\*.+?\*\* /, "").length, x).toBeGreaterThan(60);
      expect(naskah.toLowerCase()).toContain(x.match(/^- \*\*(.+?)\.\*\*/)![1]!.toLowerCase());
    }
    expect(isi("t5-prd")).toContain("Bunga atau pinjaman dari PT juga bukan lingkup");
    expect(isi("t6-prd")).toMatch(/Bukan lingkup v6:\*\*.*pinjaman atau bunga/);
    expect(isi("t6-prd")).toContain("PRD v6 tidak punya prioritas P2 yang menunjuk ke dokumen berikutnya.");
    expect(isi("t5-kms")).toContain("HSM adalah perangkat keras yang menyimpan kunci");
    expect(isi("t5-kms")).toContain("Lab tidak menjalankan keduanya.");
    if (adaHalaman("t6-adr-69")) expect(isi("t6-adr-69")).toContain("jadi ADR ini tidak menjanjikan ADR berikutnya");
  });
  test("aktif-aktif ditunda karena di luar lingkup dan konflik tulis, dan rotasi sertifikat tinggal dikerjakan tim Platform (ADR 53, 64, 69)", () => {
    const p = blok("Putuskan");
    expect(p).toContain("Ia ditunda karena PRD v6 menaruhnya di luar lingkup dan kerja menangani konflik tulis bertambah. Jarak bukan alasannya: tiap commit tetap menunggu RTT yang sama.");
    expect(p).toContain("Rotasi sertifikat tidak masuk daftar tunda, karena sertifikat punya tanggal habis. ADR 53 sudah menulis bahwa sertifikat diputar otomatis. Yang terbuka adalah mengerjakannya, dan itu pekerjaan tim Platform.");
    expect(isi("t6-prd")).toMatch(/Bukan lingkup v6:\*\*.*pindah ke aktif-aktif/);
    expect(isi("t5-mtls")).toMatch(/^6\. Sertifikat berasal dari CA internal dan diputar otomatis\./m);
    expect(isi("t6-m55")).toContain("Konflik tulis dua wilayah menambah kerja yang tidak ada di G");
    if (adaHalaman("t6-adr-69")) {
      const a = isi("t6-adr-69");
      expect(a).toContain("yang bertambah adalah kerja menangani konflik tulis");
      expect(a).toContain("Tiap commit tetap menunggu RTT yang sama");
      expect(a).toContain("Rotasi sertifikat bukan butir tunda. Ia pekerjaan terbuka tim Platform");
      expect(a).toContain("sedangkan sertifikat punya tanggal habis");
      expect(a).toContain("Jadi yang terbuka adalah mengerjakannya, bukan memutuskannya.");
      expect(a).toContain("PRD v6 menulis aktif-aktif di luar lingkup");
    }
  });
  test("Cek diri: lima soal, dan jawabannya cocok dengan halaman asal", () => {
    const k = blok("Kunci");
    expect([...k.matchAll(/^\*\*(\d)\.\*\*/gm)].map((m) => Number(m[1]))).toEqual([1, 2, 3, 4, 5]);
    expect(kartuCekDiri.length).toBe(5);
    expect(k.split('<details class="success">\n<summary>Jawaban</summary>\n').length).toBe(6);
    expect([...badan.matchAll(/<details class="question">\n<summary>(Sudah tahu\? Cek 3 pertanyaan<|Tebak dulu: )/g)].length).toBe(2);
    expect(badan).toContain("dijelaskan di [Label sumber](/cara-pakai/#label-sumber).");
    expect(k).toContain("RTT naik dari 10 ms ke 30 ms, dan batas satu akun turun dari 100 ke 33,3 jurnal per detik (Hitungan atas Asumsi)");
    expect(isi("t6-m55")).toContain("| 3.000 km | 30 ms | 33,3 per detik | 104% | 69% |");
    expect(k).toContain("Dengan 2 transaksi per user aktif per hari hasilnya 69%, masih di atas alert 50% di ADR 64.");
    expect(isi("t6-m55")).toContain("dan alert menyala di 50% batas");
    expect(k).toContain("(ADR 65 aturan 8, Tidak dijalankan)");
    expect(isi("t6-m56")).toMatch(/^8\. Kedua jurnal membawa referensi/m);
    expect(isi("t6-m56")).toContain("membalik jurnal asal membuat uangnya ada di dua tempat");
    expect(k).toContain("mengembalikan masalah yang dijawab ADR 50: tim menunggu rilis tim lain");
    expect(isi("t6-m57")).toContain("masalah yang dijawab ADR 50 kembali: tim menunggu rilis tim lain");
    expect(k).toContain("data yang belum punya event diminta lewat katalog");
    expect(isi("t6-m53")).toContain("Data yang belum punya event diminta lewat katalog");
    if (adaHalaman("t6-adr-69")) expect(isi("t6-adr-69")).toMatch(/^4\. Kapasitas satu primary diukur di server sungguhan/m);
  });
  test("riset: empat baris R6-165 sampai R6-168, dengan tanggal buka dan rujukan yang dipakai halaman", () => {
    const baris = (id: string): string[] => riset6.split("\n").filter((b) => b.startsWith(`| ${id} |`));
    for (const n of [165, 166, 167, 168]) {
      expect(baris(`R6-${n}`).length, `R6-${n}`).toBe(1);
      expect(baris(`R6-${n}`)[0]).toContain("2026-12-24");
    }
    expect(baris("R6-165")[0]).toContain("PMID 16507066 = Roediger & Karpicke");
    expect(baris("R6-165")[0]).toContain("PMID 16719566 = Cepeda");
    expect(badan.split("https://pubmed.ncbi.nlm.nih.gov/16507066/").length - 1).toBe(2);
    expect(badan.split("https://pubmed.ncbi.nlm.nih.gov/16719566/").length - 1).toBe(1);
    // Kesimpulan halaman tidak lebih luas dari abstraknya: keunggulan mengingat hanya di tes 2 hari dan 1 minggu, dan ia menjadi alasan menebak, bukan alasan memakai kejadian.
    expect(baris("R6-165")[0]).toContain("sesudah 5 menit belajar ulang lebih baik");
    expect(badan).toContain("Mengingat kembali jawaban lebih menguatkan ingatan 2 hari dan 1 minggu kemudian daripada membaca ulang. Sesudah 5 menit, membaca ulang justru lebih unggul.");
    expect(badan).toContain("dibuka 2026-12-24). Karena itu blok Coba memintamu menebak sebelum membaca daftar ini.");
    expect(baris("R6-165")[0]).toContain('"In two experiments, students studied prose passages"');
    expect(badan).toContain("Itu hasil dua percobaan pada siswa yang membaca bahan prosa");
    expect(baris("R6-166")[0]).toContain("dengan 2 transaksi 23,1 ÷ 100 = 23% dan 23,1 ÷ 33,3 = 69%");
    expect(baris("R6-168")[0]).toContain("VPS yang mati diperankan dengan DROP SCHEMA");
    // R6-167 menghitung butir yang lebih sempit daripada naskah: enam bertanda Dipersempit di halaman, ditambah 13 yang batasnya soal pembanding.
    const sempit = [...butirSemua.filter((b) => b.teks.includes("*Dipersempit:*")).map((b) => b.no), 13];
    const r167 = baris("R6-167")[0]!;
    expect([...r167.slice(r167.indexOf("Tujuh butir lebih sempit daripada tabel bagian 5 naskah:")).matchAll(/(?:: |\), )(\d+) \(/g)].map((m) => Number(m[1]))).toEqual(sempit);
    expect(sempit.length).toBe(7);
    expect(badan).toContain("- [Roediger & Karpicke 2006, Psychological Science 17(3)](https://pubmed.ncbi.nlm.nih.gov/16507066/)\n- [Cepeda dkk. 2006, Psychological Bulletin 132(3)](https://pubmed.ncbi.nlm.nih.gov/16719566/)");
    for (const s of ["100.000", "11,3", "0,44", "35%", "104%", "1,85", "40%", "34%", "0,14"]) expect(baris("R6-166")[0], s).toContain(s);
    const nomor = riset6.split("\n").flatMap((b) => b.match(/^\| R6-(\d+) \|/)?.[1] ?? []).map(Number).filter((x) => x >= 150 && x < 170);
    expect(nomor).toEqual([...nomor].sort((a, b) => a - b));
  });
});

// --- lapis 2: kunci per baris, sidik kata penentu, struktur, angka, dan label
const h16 = (s: string): string => createHash("sha256").update(s).digest("hex").slice(0, 16);
const KATA = ["tidak", "bukan", "belum", "hanya", "tanpa", "sesudah", "sebelum", "juga", "semua", "paling sedikit", "paling", "sama", "sampai", "tetap", "tiap", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "sembilan", "sebelas", "atau", "dan", "baru", "masih", "karena", "jadi", "bila", "bisa", "boleh", "harus", "wajib", "diukur", "dijalankan", "ditolak", "ditulis", "naik", "turun", "di atas", "di luar", "detik", "menit", "hari", "minggu", "kali", "lebih dulu", "lebih", "unggul", "primer", "sekunder", "primary", "standby", "lokal", "pasangan", "wilayah", "negara", "kapasitas", "beban", "menulis", "tempat", "keempat", "pasangannya", "ringkasan"];
const NAMA = ["budi", "citra", "raka", "platform", "ledger", "pembayaran", "pelaporan", "notifikasi", "sre", "roediger", "karpicke", "cepeda", "golden path", "service catalog", "canary", "slo", "rpo", "rtt", "pseudonim", "jurnal", "posting", "pgbench", "sharding", "tigerbeetle"];
const sidikKata = (teks: string, d: string[]): Record<string, number> =>
  Object.fromEntries(d.map((k) => [k, (teks.toLowerCase().match(new RegExp(`(?<![\\w-])${k}(?![\\w-])`, "g")) ?? []).length]));
const tekstual = (x: unknown, keluar: string[] = []): string[] => {
  if (typeof x === "string") keluar.push(x);
  else if (Array.isArray(x)) for (const y of x) tekstual(y, keluar);
  else if (x && typeof x === "object") for (const [k, y] of Object.entries(x)) { keluar.push(`#${k}`); tekstual(y, keluar); }
  else if (typeof x === "number" || typeof x === "boolean") keluar.push(`=${String(x)}`);
  return keluar;
};
const angkaDari = (t: string): string[] => [...t.replace(/\]\([^)]*\)/g, "]").matchAll(/(?<![\w.])\d+(?:[.,]\d+)*(?!\w)/g)].map((m) => m[0]);
const SPLIT = /(?<=[.!?])\s+(?=[A-Z0-9"(\[*_`])/;
const isiBaris = badan.split("\n").filter((b) => b.trim() !== "");
const struktur = isiBaris.map((b) => {
  const s = b.trim();
  if (s.startsWith("#")) return s.match(/^#+/)![0];
  if (s.startsWith("|")) return `|:${s.split("|").length - 2}`;
  if (s.startsWith("<")) return s.match(/^<\/?[A-Za-z]+/)![0];
  const n = s.split(SPLIT).length;
  if (s.startsWith("- ")) return `-:${n}`;
  if (/^\d+\. /.test(s)) return `${s.match(/^\d+/)![0]}.:${n}`;
  return `p${b.length - b.trimStart().length}:${n}`;
});
const hitungLabel = (l: string): number => halaman.split(l).length - 1;
const sidikSekarang = {
  label: Object.fromEntries(["Rekaman lab", "Tidak dijalankan", "Asumsi", "Asumsi desain", "Hitungan", "Ilustrasi", "[perlu verifikasi]", "Dipersempit", "Batas:", "2026-12-24"].map((l) => [l, hitungLabel(l)])),
  kata: sidikKata(halaman, KATA), nama: sidikKata(halaman, NAMA), tautan: idDalam(badan).join(" "),
  awalan: h16(isiBaris.map((b) => b.trim().split(/\s+/).slice(0, 7).join(" ")).join("\n")),
  struktur: struktur.join(" "), angka: isiBaris.flatMap(angkaDari).join(" "),
  tabel: isiBaris.filter((b) => b.startsWith("|")).map(h16),
  riset: [165, 166, 167, 168].map((n) => h16(riset6.split("\n").find((b) => b.startsWith(`| R6-${n} |`)) ?? "")),
  berkas: { rantai: h16(JSON.stringify(rantaiMentah)), banding: h16(JSON.stringify(banding)), kartu: h16(JSON.stringify(kartu)), cekDiri: h16(JSON.stringify(kartuCekDiri)), frontmatter: h16(frontmatter) },
};
const sekarang = { halaman: halaman.split("\n").filter((b) => b.trim() !== ""), json: { rantai: tekstual(rantaiMentah), banding: tekstual(banding), kartu: tekstual(kartu) } };

if (process.env.PERBARUI_KUNCI === "1") {
  fs.writeFileSync(path.join(__dirname, "penutup-t6.halaman.nilai.ts"),
    "// Dihasilkan dari file saat ini oleh PERBARUI_KUNCI=1 (lihat penutup-t6.halaman.test.ts). Ubah hanya sesudah membaca perbedaannya.\n" +
    `export const SIDIK = ${JSON.stringify(sidikSekarang)};\n` +
    `export const KALIMAT_TERKUNCI: string[] = ${JSON.stringify(sekarang.halaman, null, 1)};\n` +
    `export const KUNCI_JSON: Record<string, string[]> = ${JSON.stringify(sekarang.json, null, 1)};\n`);
}

describe("kunci kalimat dan sidik (lapis 2)", () => {
  (tanpaKunci ? test.skip : test)("setiap baris halaman, diagram, widget, dan kartu sama dengan yang dikunci", () => {
    expect(sekarang.halaman).toEqual(KALIMAT_TERKUNCI);
    expect(sekarang.json).toEqual(KUNCI_JSON);
  });
  (tanpaSidik ? test.skip : test)("sidik label, kata penentu, nama, tautan, struktur, angka, tabel, baris riset, dan berkas JSON", () => {
    expect(sidikSekarang).toEqual(SIDIK);
  });
});

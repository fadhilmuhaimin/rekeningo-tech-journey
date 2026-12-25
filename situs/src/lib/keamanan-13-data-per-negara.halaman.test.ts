// Penjaga halaman 6.8 (keputusan 1738 sampai 1741): adegan Keamanan 13, tabel 38 akun di empat perangkat, angka Hitungan, daftar izin, dua tabel
// opsi dan lima aturan ADR 66, tabel "Kapan keputusan ini salah", data banding t6-residensi-banding.json, Rantai t6-residensi-inti.json, kartu Cek
// diri, kutipan rekaman labs/t5-kms, dan sumber luar di keamanan-13-data-per-negara.mdx.
// Nilai diturunkan dari naskah Tahap 6 (bagian 2, 3, 4, tabel ADR 66 dan ADR 67, peta halaman), registry, halaman yang dikutip (4.25, 5.26, 5.28,
// 5.30, 6.1, 6.2), rekaman, dan baris riset R6-145 sampai R6-149; semua hitungan diulang di sini dengan pembulatan setengah ke atas.
// Dua lapis: tes turunan berdiri sendiri, dan lapis kunci teks per baris (BARIS_MDX, JSON) yang bisa dimatikan dengan TANPA_KUNCI=1 untuk uji mutasi.
// Penjaga tidak menangkap SALAHNYA kalimat yang terkunci. Halaman ini tanpa lab Tahap 6: kejadiannya Ilustrasi dan rancangannya Tidak dijalankan.
import { execSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { describe, expect, test } from "vitest";
import rantaiMentah from "../../data/diagram/t6-residensi-inti.json";
import registry from "../../data/cerita.json";
import { cekTemplat, daftarBlok } from "./blok";
import { DataRantai } from "./rantai";
import { BARIS_BANDING, BARIS_MDX, BARIS_RANTAI, BARIS_RISET, BENTUK_MDX, KATA_KUNCI, KATA_PENENTU, SIDIK_RISET } from "./keamanan-13-data-per-negara.halaman.nilai";

const akar = path.resolve(__dirname, "../../..");
const terlacak: string[] = (() => {
  try {
    return execSync("git ls-files", { cwd: akar, maxBuffer: 1 << 26 }).toString().split("\n");
  } catch {
    return [];
  }
})();
const baca = (rel: string): string => {
  if (terlacak.length && process.env.CI) expect(terlacak.includes(rel), `tes membaca berkas yang tidak terlacak git: ${rel}`).toBe(true);
  return fs.readFileSync(path.join(akar, rel), "utf8");
};
const kunci = process.env.TANPA_KUNCI === "1" ? test.skip : test;

const D = "situs/src/content/docs";
const mdx = baca(`${D}/tahap-6/keamanan-13-data-per-negara.mdx`);
const front = mdx.split(/^---\n/m)[1]!;
const badan = mdx.slice(mdx.indexOf("<Blok"));
const BANDING = "situs/lama/widgets/data/t6-residensi-banding.json";
interface Simpul { id: string; label: string; sub?: string }
interface Banding {
  judul: string;
  opsi: { id: string; nama: string; baris: Simpul[][]; judulBaris?: string[] }[];
  fitur: { label: string; sorot: Record<string, string[]>; catatan: Record<string, string>; nada?: Record<string, string> }[];
}
const banding = JSON.parse(baca(BANDING)) as Banding;
const { cekData } = createRequire(import.meta.url)(path.join(akar, "situs/lama/widgets/banding.js")) as { cekData: (d: Banding) => string[] };
const naskah = baca("plan/CERITA-TAHAP-6.md");
const riset = baca("plan/RISET-TAHAP-6.md");
const hal61 = baca(`${D}/tahap-6/prd-v6.mdx`);
const hal62 = baca(`${D}/tahap-6/fitur-ke-teknis.mdx`);
const hal526 = baca(`${D}/tahap-5/arsip-envelope-encryption.mdx`);
const hal528 = baca(`${D}/tahap-5/on-prem-lawan-cloud.mdx`);
const hal530 = baca(`${D}/tahap-5/sengaja-belum.mdx`);
const hal425 = baca(`${D}/tahap-4/audit-log-back-office.mdx`);
const kartu = (JSON.parse(baca("situs/lama/widgets/data/kartu.json")) as { id: string; halaman: string; url: string; tanya: string; jawab: string }[]).filter((k) => k.halaman === "t6-residensi");

interface H { id: string; judul: string; label?: string; masalah?: string; nomor?: string; ada?: boolean; jenis?: string; inti?: boolean; menit?: number; prasyarat?: string[]; peran?: string[]; adr?: number[]; path?: string }
const hal = registry.halaman as unknown as H[];
const dari = (id: string): H => {
  const h = hal.find((x) => x.id === id);
  if (!h) throw new Error(`registry: ${id} tidak ada`);
  return h;
};

// --- alat baca
const cari = (pola: RegExp, teks: string, nama: string): RegExpMatchArray => {
  const m = teks.match(pola);
  if (!m) throw new Error(`sumber: ${nama} tidak ditemukan`);
  return m;
};
const blok = (nama: string): string => cari(new RegExp(`<Blok nama="${nama}"[^>]*>\\n([\\s\\S]*?)\\n</Blok>`), badan, `blok ${nama}`)[1]!;
const bagian = (judul: string): string => {
  const i = badan.indexOf(`\n### ${judul}`);
  if (i < 0) throw new Error(`bagian ${judul} tidak ada`);
  const sisa = badan.slice(i + 1);
  const j = sisa.slice(4).search(/\n(### |<\/Blok>)/);
  return sisa.slice(0, j + 4);
};
const pecah = (b: string): string[] => b.replace(/\\\|/g, "¦").split("|").slice(1, -1).map((x) => x.trim());
const tabel = (teks: string, awal: string): string[][] => {
  const i = teks.indexOf(awal);
  if (i < 0) throw new Error(`tabel ${awal} tidak ada`);
  const out: string[][] = [];
  for (const b of teks.slice(i).split("\n")) { if (!b.startsWith("|")) break; out.push(pecah(b)); }
  return out.filter((r) => !r.every((c) => /^-+$/.test(c)));
};
const hitung = (teks: string, potong: string): number => teks.split(potong).length - 1;
const sekali = (teks: string, potong: string): void => expect(hitung(teks, potong), `harus tepat sekali: ${potong}`).toBe(1);
const bulat = (x: number, d: number): number => Math.floor(x * 10 ** d + 0.5 + 1e-9) / 10 ** d;
const angka = (x: number, d = 1): string => bulat(x, d).toFixed(d).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const nilai = (t: string): number => Number(t.replace(/\./g, "").replace(",", "."));
const KATA = ["nol", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh"];
const barisRiset = (id: string): string => riset.split("\n").find((b) => b.startsWith(`| ${id} |`)) ?? "";

// --- sumber: naskah
const adegan = naskah.split("\n").find((b) => b.startsWith("Halaman Keamanan 13 membuka dengan satu kejadian")) ?? "";
const adr66 = pecah(naskah.split("\n").find((b) => b.startsWith("| 66 |")) ?? "");
const adr64 = naskah.split("\n").find((b) => b.startsWith("| 64 |")) ?? "";
const adr67 = pecah(naskah.split("\n").find((b) => b.startsWith("| 67 |")) ?? "");
const petaNaskah = pecah(naskah.split("\n").find((b) => b.startsWith("| 6.8 |")) ?? "");
const minggu = Number(cari(/minggu (\d+)/, adegan, "minggu")[1]);
const totalAkun = Number(cari(/melihat (\d+) akun/, adegan, "38 akun")[1]);
const menitKejadian = Number(cari(/dalam (\d+) menit/, adegan, "6 menit")[1]);
const perNegara = cari(/hanya melihat (\d+), (\d+), dan (\d+) akun/, adegan, "12, 14, 12").slice(1, 4).map(Number);
const perangkat = Number(cari(/berbagi (\d+) perangkat/, adegan, "4 perangkat")[1]);
const persen = cari(/Pembagian user (\d+)%, (\d+)%, (\d+)%/, naskah, "60, 25, 15").slice(1, 4).map(Number);
const puncak = cari(/69,4 rata-rata dan ([\d,]+) puncak \(trx 2: 46,3 dan ([\d,]+)\)/, naskah, "694,4 dan 463,0").slice(1, 3).map((x) => nilai(x!));
const tbPerTahun = nilai(cari(/100 GB per hari, ([\d,]+) TB per tahun/, naskah, "36,5 TB")[1]!);
const msSkor = Number(cari(/skor dalam (\d+) ms/, naskah, "50 ms")[1]);
const filePerTahun = Number(cari(/satu file per bulan atau (\d+) per tahun/, hal526, "12 file per tahun di 5.26")[1]);
const negara = perNegara.length;

describe("adegan dan hitungan: diturunkan dari naskah, bukan disalin dari halaman", () => {
  test("naskah: 12 + 14 + 12 = 38 akun, empat perangkat, 6 menit, minggu 17", () => {
    expect([minggu, totalAkun, menitKejadian, perangkat, negara]).toEqual([17, 38, 6, 4, 3]);
    expect(perNegara.reduce((a, b) => a + b, 0)).toBe(totalAkun);
  });

  test("Gejala: hari, jam, minggu, akun, menit, dan perangkat sama dengan naskah; empat paragraf adegan tanpa kalimat definisi", () => {
    const g = bagian("Gejala");
    sekali(g, `Senin minggu ${minggu}, pukul 09.00.`);
    expect(adegan).toContain("Senin 09.00 Ratih membuka back office");
    sekali(g, `transfer kecil masuk ke ${totalAkun} akun dalam ${menitKejadian} menit`);
    sekali(g, `Negara pertama hanya melihat ${perNegara[0]} akun, negara kedua ${perNegara[1]}, dan negara ketiga ${perNegara[2]}. Ke-${totalAkun} akun itu berbagi ${KATA[perangkat]} perangkat.`);
    sekali(g, "Data negara kedua dan ketiga tidak boleh keluar dari wilayahnya. Arga lalu bertanya siapa yang memegang kunci cadangan kalau wilayah negara itu hilang.");
    expect(adegan).toContain("Laras menolak membawa data negara kedua dan ketiga keluar dari wilayahnya (Asumsi produk). Arga bertanya siapa memegang kunci cadangan bila wilayah negara itu hilang.");
    const paragraf = g.slice(0, g.indexOf("*Angka cerita")).split("\n\n").slice(1).filter((x) => x.trim());
    expect(paragraf.length).toBe(4);
    for (const p of paragraf) expect(p, "kalimat definisi di adegan").not.toMatch(/\b(adalah|yaitu|artinya|berarti|merupakan|disebut)\b/);
    sekali(g, `*Angka cerita (Ilustrasi):* minggu, jam, ${totalAkun} akun, ${KATA[perangkat]} perangkat, dan ${menitKejadian} menit berasal dari naskah, bukan dari rekaman.`);
    sekali(g, "Halaman ini tidak menyebut negara nyata dan tidak membawa klaim izin, lisensi, atau kepatuhan regulasi.");
  });

  test("tabel perangkat: jumlah tiap kolom 12, 14, 12, jumlah tiap baris benar, dan ambang memisahkan satu negara dari tiga negara", () => {
    const t = tabel(badan, "| Perangkat | Negara pertama |");
    expect(t[0]).toEqual(["Perangkat", "Negara pertama", "Negara kedua", "Negara ketiga", "Tiga negara"]);
    const isi = t.slice(1, -1);
    expect(isi.map((r) => r[0]!.toLowerCase())).toEqual(KATA.slice(1, 1 + perangkat));
    const n = isi.map((r) => r.slice(1).map(Number));
    for (const r of n) expect(r[0]! + r[1]! + r[2]!).toBe(r[3]);
    const kolom = [0, 1, 2].map((k) => n.reduce((a, r) => a + r[k]!, 0));
    expect(kolom).toEqual(perNegara);
    expect(t.at(-1)).toEqual(["Jumlah akun", ...perNegara.map(String), String(totalAkun)]);
    const maks = Math.max(...n.flatMap((r) => r.slice(0, 3)));
    const gabung = n.map((r) => r[3]!);
    const [kecil, besar] = [Math.min(...gabung), Math.max(...gabung)];
    const y = bagian("Yang sebenarnya");
    const ambang = KATA.indexOf(cari(/dipakai (\w+) akun atau lebih dalam 6 menit \(Ilustrasi\)/, y, "ambang contoh")[1]!);
    expect(maks).toBeLessThan(ambang);
    expect(kecil).toBeGreaterThanOrEqual(ambang);
    sekali(y, `Di dalam satu negara angka terbesar ${maks}, jadi ketiga skor diam. Dijumlahkan lintas negara, tiap perangkat punya ${kecil} atau ${besar} akun, dan ke${KATA[perangkat]}nya ditandai (Hitungan atas Ilustrasi).`);
    const min = Math.min(...n.flatMap((r) => r.slice(0, 3)));
    sekali(y, `Ambang ${KATA[min]} di tiap negara juga menandai ke${KATA[perangkat]}nya, karena tiap sel berisi ${min} atau ${maks}. Harganya, HP yang dipakai bersama ${KATA[min]} akun biasa, misalnya satu keluarga, ikut ditandai (Penalaran, Tidak dijalankan).`);
    sekali(badan, `angka terbesar per perangkat ${maks} di dalam satu negara, dan ${kecil} sampai ${besar} bila digabung (Hitungan atas Ilustrasi)`);
    sekali(blok("Kunci"), `paling banyak ${maks} di satu negara, dan ${kecil} sampai ${besar} di tiga negara (Hitungan atas Ilustrasi)`);
    sekali(y, "Jumlah per negara berasal dari cerita, dan pembagian per perangkat adalah contoh penulis (keduanya Ilustrasi).");
  });

  test("14,6 TB per tahun = 36,5 TB × (25% + 15%), dengan 36,5 dari halaman 6.2 dan pembagian user dari naskah", () => {
    expect(hal62).toContain(`${angka(tbPerTahun)} TB per tahun`);
    const [, b, c] = persen as [number, number, number];
    const tb = angka((tbPerTahun * (b + c)) / 100);
    const y = bagian("Yang sebenarnya");
    sekali(y, `File identitas tumbuh ${angka(tbPerTahun)} TB per tahun ([[t6-fitur-teknis]]). Negara kedua dan ketiga memegang ${b}% + ${c}% = ${b + c}% user. Jadi ${angka(tbPerTahun)} × ${b + c}% = ${tb} TB per tahun keluar dari wilayahnya (Hitungan atas Asumsi cerita).`);
    sekali(badan, `Data negara kedua dan ketiga keluar dari wilayahnya, ${tb} TB file per tahun`);
    sekali(badan, `Negara pertama memegang ${persen[0]}% user (Asumsi cerita)`);
  });

  test("kueri federasi: 694,4 × 2 = 1.388,8 pertanyaan per detik (2 transaksi: 926,0), dan RTT 30 ms memakai 60% anggaran 50 ms", () => {
    const [p3, p2] = puncak as [number, number];
    const lain = negara - 1;
    sekali(badan, `${angka(p3)} × ${lain} = ${angka(p3 * lain)} pertanyaan antar wilayah per detik (2 transaksi: ${angka(p2 * lain)})`);
    sekali(badan, `Puncaknya ${angka(p3)} transaksi uang per detik, atau ${angka(p2)} bila tiap user aktif melakukan 2 transaksi per hari (Hitungan atas Asumsi, [[t6-fitur-teknis]]).`);
    const rtt = cari(/\| (\d+) ms dan (\d+) ms, batas bawah fisik/, naskah, "RTT").slice(1, 3).map(Number) as [number, number];
    expect(hal62).toContain(`${rtt[0]} ms dan ${rtt[1]} ms, batas bawah fisik`);
    sekali(badan, `Paling sedikit ia ${rtt[0]} ms pada 1.000 km dan ${rtt[1]} ms pada 3.000 km (Hitungan atas Asumsi, [[t6-fitur-teknis]]).`);
    sekali(badan, `Skor menunggu RTT, ${rtt[1]} ms dari ${msSkor} ms pada 3.000 km`);
    sekali(badan, `RTT saja memakan ${rtt[1]} ÷ ${msSkor} = ${(rtt[1] / msSkor) * 100}% anggaran skor (Hitungan atas Asumsi)`);
    sekali(badan, `skor risiko ${msSkor} ms sebagai P0`);
    const panas = cari(/Batas (\d+) per detik pada 1\.000 km dan ([\d,]+) pada 3\.000 km/, hal62, "akun panas 6.2");
    sekali(badan, `1.000 km: RTT ${rtt[0]} ms, batas satu akun ${panas[1]} per detik. 3.000 km: ${rtt[1]} ms dan ${panas[2]} per detik (Hitungan atas Asumsi, [[t6-fitur-teknis]])`);
  });

  test("file arsip: 12 per tahun dari aturan 1 ADR 57, dan 3 × 12 = 36 untuk tiga negara", () => {
    const semua = negara * filePerTahun;
    sekali(badan, `ADR 57 menulis satu file arsip per bulan, yaitu ${filePerTahun} per tahun untuk satu negara. Dengan satu KEK untuk tiga negara, ${negara} × ${filePerTahun} = ${semua} file per tahun (Hitungan atas Asumsi).`);
    const b = JSON.stringify(banding);
    expect(hitung(b, `${semua} file`)).toBe(3);
    expect(hitung(b, `${filePerTahun} file`)).toBe(3);
    expect(banding.opsi[0]!.baris[1]![1]).toEqual({ id: "arsip", label: `${semua} file arsip per tahun`, sub: `${KATA[negara]} negara × ${filePerTahun} bulan` });
    expect(banding.opsi[1]!.baris[1]![2]).toEqual({ id: "arsip", label: `${filePerTahun} file arsip per tahun`, sub: `satu negara × ${filePerTahun} bulan` });
    const ns = cari(/<noscript>([\s\S]*?)<\/noscript>/, badan, "noscript")[1]!;
    sekali(ns, `di sisi pusat ${semua} file arsip per tahun dari tiga negara menunggu satu KMS, dan di sisi ADR 66 hanya ${filePerTahun} file satu negara`);
    sekali(ns, `${semua} file arsip per tahun dienkripsi ulang di sisi pusat, dan ${filePerTahun} di sisi ADR 66 (Hitungan atas Asumsi, Tidak dijalankan)`);
    sekali(blok("Kunci"), `KEK yang bocor menyentuh backup dan arsip satu negara, dengan ${filePerTahun} file arsip per tahun.`);
  });

  test("SLO berantai: lima service 99,9% memberi 99,5%, empat memberi 99,6% seperti 6.2; tiga pemakaian sama", () => {
    const lima = angka(0.999 ** 5 * 100);
    const empat = angka(0.999 ** 4 * 100);
    expect(hal62).toContain(`atau ${empat}%`);
    sekali(badan, `0,999 dipangkatkan 5 = ${lima}%, lawan ${empat}% untuk empat ([[t6-fitur-teknis]], Hitungan atas Asumsi)`);
    sekali(badan, `Satu lompatan menurunkan jalur bayar dari ${empat}% ke ${lima}% (Hitungan atas Asumsi)`);
    sekali(blok("Kunci"), `0,999 dipangkatkan 5 = ${lima}%, lawan ${empat}% untuk empat (Hitungan atas Asumsi)`);
    sekali(badan, "ia menjadi service kelima di jalur bayar. Lima service 99,9% berurutan dengan kegagalan bebas");
  });

  test("pecahan unseal key: ambang tiga lebih besar dari pecahan satu tim dan paling banyak semua pecahan", () => {
    const m = cari(/ADR 66 memakai (\w+) pecahan dengan ambang (\w+): (\w+) dipegang tim Security dan (\w+) tim SRE\./, badan, "pecahan");
    const [n, ambang, sec, sre] = m.slice(1, 5).map((x) => KATA.indexOf(x!)) as [number, number, number, number];
    expect(sec + sre).toBe(n);
    expect(Math.max(sec, sre)).toBeLessThan(ambang);
    expect(ambang).toBeLessThan(n);
    sekali(badan, `Unseal key dipecah ${KATA[n]} dengan ambang ${KATA[ambang]}, ${KATA[sec]} pecahan untuk Security dan ${KATA[sre]} untuk SRE (Asumsi desain).`);
    sekali(badan, `Satu tim hanya punya ${KATA[sec]} pecahan, jadi tidak bisa membukanya sendirian (Asumsi desain).`);
    // dua pemegang hilang menyisakan n - 2 pecahan, di bawah ambang
    expect(n - 2).toBeLessThan(ambang);
    sekali(badan, `dua pemegang pecahan tidak terjangkau dan ambang ${KATA[ambang]} tidak tercapai`);
    // satu tim hilang seluruhnya juga menyisakan pecahan di bawah ambang
    expect(n - Math.max(sec, sre)).toBeLessThan(ambang);
    sekali(badan, `Bila satu tim tidak terjangkau seluruhnya, ${KATA[n - sec]} pecahan yang tersisa juga di bawah ambang.`);
    sekali(badan, `Dokumentasi yang sama menulis bahwa server yang dimulai ulang harus dibuka lagi dengan pecahan. Jadi ${KATA[ambang]} pemegang juga dibutuhkan tiap kali OpenBao di wilayah asal dimulai ulang (Penalaran, Tidak dijalankan).`);
    const tim = tabel(naskah, "| Tim | Orang | Pemimpin | Memegang |");
    for (const [nama, k] of [["Security", sec], ["SRE", sre]] as const) expect(Number(tim.find((r) => r[0] === nama)![1])).toBeGreaterThanOrEqual(k);
  });

  test("rotasi kunci sinyal 30 hari: satu angka di semua pemakaian, dan jendela kejadian muat di dalamnya", () => {
    const hari = [...badan.matchAll(/(\d+) hari\b/g)].map((m) => m[1]);
    expect(hari).toEqual(["30", "30", "30", "30", "30"]);
    sekali(badan, "Kunci sinyal karena itu dirotasi tiap 30 hari (Asumsi desain).");
    sekali(badan, `Kejadian ${menitKejadian} menit muat di jendela itu, kecuali bila ia melewati saat kunci berganti.`);
    expect(adr66[1]).toContain("kunci sinyal yang dirotasi (Asumsi desain)");
    expect(hitung(badan, "10.000.000 user terdaftar")).toBe(2);
    expect(hal61).toContain("10.000.000 user terdaftar");
  });
});

describe("ADR 66 lawan naskah: opsi, lima aturan, kapan salah", () => {
  const putuskan = blok("Putuskan");
  const [t1, t2] = [tabel(putuskan, "| | A. Semua data identitas"), tabel(putuskan, "| | F. Percabangan di kode")];

  test("tabel pertama lima opsi A sampai E dan tabel kedua F dan G; tiap opsi punya cara kerja, kelebihan, kekurangan, biaya, dan bukti", () => {
    expect(t1[0]!.slice(1).map((x) => x.slice(0, 2)).join("")).toBe("A.B.C.D.E.");
    expect(t2[0]!.slice(1).map((x) => x.slice(0, 2)).join("")).toBe("F.G.");
    for (const t of [t1, t2]) {
      expect(t.slice(1).map((r) => r[0])).toEqual(["Cara kerja", "Kelebihan", "Kekurangan", "Biaya operasional", "Bukti"]);
      for (const r of t) { expect(r.length).toBe(t[0]!.length); for (const c of r.slice(1)) expect(c.length).toBeGreaterThan(3); }
      for (const c of t.at(-1)!.slice(1)) expect(c, "label bukti").toMatch(/Tidak dijalankan|Ilustrasi|Hitungan atas/);
    }
    const opsiNaskah = adr66[2]!;
    const pasangan: [string, number][] = [["semua data identitas ke wilayah pusat (ditolak", 1], ["graf per negara tanpa lintas (ditolak", 2], ["kueri federasi", 3], ["tokenisasi oleh pihak ketiga (tidak dijalankan", 4]];
    for (const [frasa, k] of pasangan) {
      expect(opsiNaskah.toLowerCase(), frasa).toContain(frasa);
      expect(t1[0]![k]!.toLowerCase()).toContain(frasa.split(" (")[0]!.replace("ke wilayah", "di wilayah"));
    }
    expect(opsiNaskah).toContain("aturan per negara sebagai percabangan di kode (ditolak");
    expect(t1[3]![2]).toBe(`${totalAkun} akun terbaca sebagai ${perNegara[0]}, ${perNegara[1]}, dan ${perNegara[2]}`);
    expect(t1[4]![1]).toBeDefined();
  });

  test("keputusan E dan G; tiap opsi lain ditolak atau ditunda sekali, sesuai kolom opsi naskah", () => {
    sekali(putuskan, "**Keputusan: opsi E untuk sinyal dan opsi G untuk aturan.** Lima aturan:");
    const alasan = [...putuskan.matchAll(/^- \*\*([A-G]) (ditolak|ditunda)\.?\*\*/gm)].map((m) => `${m[1]} ${m[2]}`);
    expect(alasan).toEqual(["A ditolak", "B ditolak", "C ditunda", "D ditolak", "F ditolak"]);
    sekali(putuskan, "- **A ditolak** karena melanggar aturan 1,");
    sekali(putuskan, "- **D ditolak** karena datanya keluar ke pihak di luar daftar izin. Opsi ini Tidak dijalankan.");
  });

  test("lima aturan bernomor, tiap kata kunci naskah ada di aturan yang bernomor sama", () => {
    const seg = cari(/Lima aturan:\n\n([\s\S]*?)\n\n\*\*Kenapa/, putuskan, "lima aturan")[1]!.split("\n");
    expect(seg.map((x) => x[0]).join("")).toBe("12345");
    const naskah5 = adr66[1]!.split(/\((?=[1-5]\) )/).slice(1);
    expect(naskah5.length).toBe(5);
    const kunciAturan: [RegExp, RegExp][] = [
      [/pasangan yang ada di daftar izin negara X .*katalog.*pipeline IaC/, /pasangan yang ada di daftar izinnya \(Asumsi produk\).*Daftar izin ditulis di katalog, dan pipeline IaC menolak/],
      [/KEK per wilayah di KMS wilayah itu \(pola ADR 57\).*KEK tidak keluar dalam bentuk terbuka/, /KEK di KMS wilayahnya, dengan pola ADR 57\. Pasangan menyimpan arsip dan backup sebagai ciphertext, dan snapshot KMS yang terenkripsi\. KEK tidak pernah keluar dalam bentuk terbuka.*Pecahan disimpan di luar kedua wilayah itu\.$/],
      [/pseudonim: hash perangkat dengan kunci sinyal yang dirotasi.*jumlah, bukan daftar akun.*data sensitif/, /pseudonim perangkat, jumlah akun, dan jendela waktu\. Tidak ada nama, nomor identitas, atau daftar akun\. Kunci sinyal dirotasi.*data sensitif/],
      [/batas harian, tingkat verifikasi, jenis transaksi.*paket kebijakan berversi.*canary \(ADR 63\)/, /Batas harian, tingkat verifikasi, dan jenis transaksi tiap negara dibaca dari paket kebijakan berversi\..*canary ADR 63/],
      [/akses staf ke data negara lain tercatat di `audit_log` negara pemilik/, /Akses staf ke data negara lain dinilai kebijakan negara pemilik, dan bawaannya menolak\. Akses yang diizinkan dan yang ditolak ditulis di `audit_log` negara pemilik\./],
    ];
    kunciAturan.forEach(([n, h], i) => {
      expect(naskah5[i], `naskah aturan ${i + 1}`).toMatch(n);
      expect(seg[i], `halaman aturan ${i + 1}`).toMatch(h);
    });
    expect(seg[0]).toContain("Tiap negara punya server database sendiri.");
    expect(seg[0]).toContain("Replica laporan, backup, dan arsip ikut aturan yang sama.");
    expect(seg[2]).toContain("Sinyal fraud yang melintas berisi tiga hal:");
    expect(seg[2]).toContain("tiap sinyal membawa versi kuncinya sebagai keterangan di luar tiga hal itu.");
    expect(adr67[3]).toContain("Salinan fitur tertinggal lebih dari 5 detik (Asumsi)");
    sekali(putuskan, "Jumlahnya boleh tertinggal sampai 5 detik (Asumsi, [[t6-m57]])");
  });

  test("kapan salah: lima baris empat kolom, urut dan sejalan dengan kolom 'Kapan salah' naskah; pembanding dari ADR 64, 6.1, dan 5.26", () => {
    const t = tabel(putuskan, "| Salah saat | Yang diperiksa |").slice(1);
    const n = adr66[3]!;
    const pasangan: [RegExp, RegExp][] = [
      [/Daftar izin berubah: negara menuntut pasangan di dalam negerinya atau tak ada pasangan dalam 1\.000 km/, /^Daftar izin satu negara berubah: pasangannya harus di dalam negeri, atau tidak ada pasangan dalam 1\.000 km$/],
      [/Kunci sinyal bocor/, /^Kunci sinyal bocor$/],
      [/Tim Risiko menuntut atribut di luar hash/, /^Tim Risiko meminta atribut di luar hash perangkat$/],
      [/KEK wilayah hilang tanpa cadangan/, /^KEK satu wilayah hilang dan cadangannya tidak terbuka$/],
      [/Mesin kebijakan menjadi titik gagal tunggal: batas dan verifikasi tak terbaca/, /^Mesin kebijakan menjadi titik gagal tunggal: batas dan verifikasi tidak terbaca$/],
    ];
    expect(t.length).toBe(pasangan.length);
    let pos = -1;
    pasangan.forEach(([a, b], i) => {
      const k = n.search(a);
      expect(k, `naskah baris ${i + 1}`).toBeGreaterThan(pos);
      pos = k;
      expect(t[i]![0]).toMatch(b);
      expect(t[i]!.length).toBe(4);
    });
    expect(hal61).toMatch(/RTO satu wilayah 30 menit/);
    expect(t[3]![2]).toBe("RTO wilayah 30 menit (Asumsi produk, [[t6-prd]]). RTO 15 menit di ADR 57 hanya membandingkan lama menunggu OpenBao");
    expect(hal526).toContain("Saat pemulihan menunggu OpenBao lebih lama dari RTO 15 menit");
    expect(t[2]![2]).toBe("Tiga isian menurut aturan 3, di luar versi kunci");
  });

  test("pre-mortem tepat tiga penyebab, masing-masing dengan pencegahan berlabel Asumsi desain", () => {
    const s = cari(/\*\*Pre-mortem\.\*\*[^\n]*\n\n((?:\d\. [^\n]*\n)+)/, putuskan, "pre-mortem")[1]!.trim().split("\n");
    expect(s.length).toBe(3);
    for (const x of s) { expect(hitung(x, "Pencegahannya")).toBe(1); expect(x.endsWith("(Asumsi desain).")).toBe(true); }
    expect(s.map((x) => (/aturan 1/.test(x) ? "a" : /tiap kuartal \(\[\[t6-m55\]\]\)/.test(x) ? "b" : /versi kunci di tiap sinyal/.test(x) ? "c" : "?")).join("")).toBe("abc");
    expect(adr64).toContain("dilatih tiap kuartal");
  });

  test("ADR 64 dipersempit: naskah menulis replica laporan di wilayah mana pun, pasangan 1.000 km, dan 3.000 km hanya bila daftar izin mengizinkan", () => {
    expect(adr64).toContain("Replica asinkron untuk laporan di wilayah mana pun (ADR 46)");
    expect(adr64).toContain("Pasangan 3.000 km hanya bila daftar izin negara mengizinkan (ADR 66)");
    sekali(badan, "Wilayah pasangan diatur ADR 64 ([[t6-m55]]): paling jauh 1.000 km, dan 3.000 km hanya bila daftar izin negara itu mengizinkan. Baris kedua mempersempit ADR 64.");
    sekali(badan, "dan mempersempit ADR 64 untuk replica laporan");
    const izin = tabel(badan, "| Jenis data | Boleh ada di |").slice(1);
    expect(izin.map((r) => r[0])).toEqual(["Data identitas dan saldo", "Replica laporan", "File arsip dan backup database", "KEK", "Cadangan KEK", "`audit_log`", "Sinyal fraud"]);
    expect(izin.find((r) => r[0] === "KEK")!.slice(1)).toEqual(["KMS wilayah negara itu", "Tidak pernah keluar dalam bentuk terbuka"]);
    expect(izin.at(-1)!.slice(1)).toEqual(["Ketiga negara", "Pseudonim perangkat, jumlah akun, jendela waktu, dan versi kunci"]);
    expect(izin.filter((r) => r[1] === "Ketiga negara").length, "hanya sinyal fraud yang ada di ketiga negara").toBe(1);
  });
});

describe("halaman yang dikutip: 4.25, 5.26, 5.28, 5.30, 6.1, dan rekaman labs/t5-kms", () => {
  test("ADR 43: percobaan yang ditolak dan role pemilik schema tidak meninggalkan baris, dan membuka file menulis baris lebih dulu", () => {
    expect(hal425).toContain("percobaan yang ditolak dan akses lewat role pemilik schema tidak meninggalkan baris");
    expect(hal425).toContain("Membuka file menulis baris lebih dulu.");
    sekali(badan, "Percobaan yang ditolak tidak menulis baris, dan akses lewat role pemilik schema tidak meninggalkan catatan. ADR 66 menutup yang pertama untuk akses lintas negara. Yang kedua masih terbuka (Tidak dijalankan).");
    sekali(badan, "ditulis sebelum data dibuka, seperti aksi membuka file di ADR 43 ([[t4-audit]])");
    sekali(badan, "PRD v6 menargetkan 0 akses staf lintas negara yang tidak tercatat (Asumsi).");
    expect(naskah).toContain("0 akses staf ke data negara lain yang tidak tercatat");
  });

  test("ADR 57 dan ADR 59: tempat KEK dan arsip belum diputuskan, satu salinan tidak membawa keduanya, lokasi mendahului biaya", () => {
    expect(hal526).toContain("tempat KEK dan tempat file arsip di produksi supaya satu salinan tidak membawa keduanya");
    sekali(badan, "ADR 57 menulis tempat KEK dan tempat file arsip di produksi sebagai belum diputuskan ([[t5-kms]]). ADR 59 menulis lokasi data sebagai syarat yang mendahului biaya ([[t5-onprem]]).");
    expect(hal528).toContain("Data yang harus tinggal di lokasi tertentu adalah syarat yang mendahului biaya.");
    sekali(badan, "Pecahan tidak disimpan di wilayah asal maupun di wilayah pasangan. Di wilayah asal ia hilang bersama kuncinya. Di pasangan ia bertemu snapshot dan file arsip, jadi satu salinan membawa semuanya. ADR 57 menulis pemisahan itu sebagai pertanyaan terbuka.");
  });

  test("ADR 57 aturan 5, 7, dan 8: backup database ikut pola envelope, rotasi rutin tidak menyentuh file, dan versi yang di-trim tidak kembali", () => {
    expect(hal526).toContain("Cadangan database dienkripsi dengan pola yang sama, tanpa rekaman (Tidak dijalankan).");
    sekali(badan, "Aturan 8 ADR itu menulis pola yang sama untuk backup database, tanpa rekaman.");
    expect(hal526).toMatch(/\n5\. Rotasi KEK berurutan: `rotate`, `rewrap` semua data key, .*`trim`/);
    expect(hal526).toContain("Data key terbungkus versi 2, file tidak berubah (bagian C)");
    sekali(badan, "Data key yang pernah dibungkus KEK itu ikut diganti, jadi file arsip dan backup yang memakainya dienkripsi ulang (Penalaran).");
    sekali(badan, "Pada rotasi rutin, yang dibungkus ulang hanya data key, dan file lama tetap terbuka (ADR 57 aturan 5). Pada pencabutan, versi lama KEK dihapus paling akhir dengan `trim`.");
    const rotasi = baca("labs/t5-kms/output/rotasi.txt");
    const e = rotasi.slice(rotasi.indexOf("# --- E. trim"), rotasi.indexOf("# --- F. "));
    expect(e).toContain("posting_lalu_01, yang tidak sempat dibungkus ulang, tidak bisa dibuka lagi sesudah trim.");
    sekali(badan, "Rekaman Tahap 5 menunjukkan arsip yang belum dibungkus ulang tidak terbuka lagi sesudah perintah itu (`rotasi.txt` bagian E).");
    sekali(badan, "Snapshot lama yang masih memuat KEK itu dibuang sesudah snapshot baru terbukti bisa dibuka (Penalaran, Tidak dijalankan).");
    sekali(badan, "Backup database menambah jumlah itu, dan banyaknya tidak dihitung di halaman ini.");
    sekali(badan, "dan yang menunggu pecahan kunci adalah arsip bulan lama dan backup terenkripsi (Penalaran, Tidak dijalankan). Syaratnya, secret untuk service di pasangan sudah terbaca di sana tanpa snapshot ini ([[t4-infra-secret]], Asumsi desain).");
  });

  test("pertanyaan Laras ada di 6.2, dan dua celah ADR 43 ditulis terhadap ukuran PRD v4", () => {
    expect(hal62).toContain("Di minggu 1 Pak Hadi bertanya");
    expect(hal62).toContain("Laras bertanya siapa yang boleh membuka data negara kedua.");
    sekali(badan, "Pertanyaan Laras di minggu 1 ([[t6-fitur-teknis]]) dan pertanyaan kedua PRD v6 punya satu jawaban");
    expect(hal61).toMatch(/\n2\. Kalau dua negara punya aturan data berbeda, siapa yang boleh membuka data siapa\?/);
    expect(hal425).toContain("PRD v4 menulis ukuran 100% akses staf");
    sekali(badan, "ADR 43 sendiri menulis dua celah pada ukuran serupa di PRD v4. Percobaan");
  });

  test("sharding: definisi 5.30 (skema sama, himpunan data sendiri), dan alasannya residensi, bukan kapasitas", () => {
    expect(hal530).toContain("Tiap shard punya skema sama dan himpunan data sendiri");
    sekali(badan, "**Ini sharding, dan alasannya residensi data.** Skemanya sama,");
    sekali(badan, "Skemanya sama, datanya berbeda, dan negara menjadi shard key, sesuai definisi di [[t5-adr-60]].");
    sekali(badan, "Kapasitas satu primary tetap belum diukur, jadi ia bukan alasan di sini.");
    expect(naskah).toContain("Database per negara memenuhi definisi sharding di 5.30 (shard key negara).");
  });

  test("Snippet: rentang baris diturunkan dari isi rekaman, bagian A dan F, tanpa ID internal di baris yang tampil", () => {
    const s = [...badan.matchAll(/<Snippet file="([^"]+)" lines="(\d+):(\d+)" title="([^"]+)" \/>/g)].map((m) => ({ file: m[1]!, a: Number(m[2]), b: Number(m[3]), judul: m[4]! }));
    expect(s.length).toBe(2);
    const huruf = (baris: string[], n: number): string => { for (let i = n - 1; i >= 0; i--) { const m = baris[i]!.match(/^# --- ([A-G])\./); if (m) return m[1]!; } return "?"; };
    for (const x of s) {
      const baris = baca(x.file).split("\n");
      expect(x.judul).toMatch(new RegExp(`^Rekaman lab Tahap 5: ${x.file.replace(/[.]/g, "\\.")}, bagian ${huruf(baris, x.a)} \\(`));
      expect(huruf(baris, x.b)).toBe(huruf(baris, x.a));
      expect(baris.slice(x.a - 1, x.b).join("\n")).not.toMatch(/\bR\d-\d+|PASS: Test|keputusan \d|PR #?\d/);
    }
    const arsip = baca(s[0]!.file).split("\n");
    expect(s[0]!.file).toBe("labs/t5-kms/output/arsip.txt");
    expect([s[0]!.a, s[0]!.b]).toEqual([arsip.findIndex((l) => l.includes("/transit/export/encryption-key/kek-arsip")) + 1, arsip.findIndex((l) => l.includes("private key material is not exportable")) + 1]);
    const rotasi = baca(s[1]!.file).split("\n");
    expect(s[1]!.file).toBe("labs/t5-kms/output/rotasi.txt");
    const i404 = rotasi.findIndex((l) => l.includes("openbao menjawab 404"));
    expect([s[1]!.a, s[1]!.b]).toEqual([i404, rotasi.findIndex((l) => l.startsWith("# KEK ikut hilang")) + 1]);
    expect(rotasi[i404 - 1]).toContain("kmsarsip buka -berkas posting_lalu_02.enc");
    expect(rotasi.join("\n")).toContain("# Container dimulai ulang (docker restart). Mode dev menyimpan semua di memori:");
  });

  test("klaim negatif: labs/ tanpa pseudonim, kunci sinyal, atau mesin kebijakan OPA (nama berkas dan isi teks yang terlacak git)", () => {
    const pola = "pseudonim|kunci sinyal|open-policy-agent|openpolicyagent|graf akun-perangkat";
    let keluar = "";
    try { keluar = execSync(`git grep -l -i -E "${pola}" -- labs`, { cwd: akar }).toString(); } catch { keluar = ""; }
    expect(keluar).toBe("");
    sekali(badan, "- Graf akun-perangkat, pseudonim, kunci sinyal, dan skor lintas negara tidak punya lab di repo ini.");
    sekali(badan, "- Mesin kebijakan, paket kebijakan, dan pemeriksaan daftar izin di pipeline Tidak dijalankan.");
  });
});

describe("sumber luar: tautan, tanggal akses, kutipan, dan baris riset R6-145 sampai R6-149", () => {
  const ID = ["R6-145", "R6-146", "R6-147", "R6-148", "R6-149"];
  test("lima baris riset, sekali, urut naik di antara R6-1xx, lima kolom, dan tiap tanggal akses 2026-12-24", () => {
    for (const id of ID) {
      expect(riset.split("\n").filter((b) => b.startsWith(`| ${id} |`)).length, id).toBe(1);
      expect(pecah(barisRiset(id)).length).toBe(5);
      expect(barisRiset(id)).toContain("2026-12-24");
    }
    const urut = [...riset.matchAll(/^\| R6-(1\d\d) \|/gm)].map((m) => Number(m[1]));
    expect(urut).toEqual([...urut].sort((a, b) => a - b));
    expect(new Set(urut).size).toBe(urut.length);
  });

  test("tiap tautan luar ada di baris risetnya, dan tiap 'dibuka' bertanggal 2026-12-24", () => {
    const urlRiset: Record<string, string> = {
      "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf": "R6-145", "https://github.com/openbao/openbao/blob/v2.7.2/website/content/docs/concepts/seal.mdx": "R6-145",
      "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final": "R6-145",
      "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf": "R6-146", "https://developer.android.com/reference/android/provider/Settings.Secure#ANDROID_ID": "R6-146",
      "https://developer.apple.com/documentation/uikit/uidevice/identifierforvendor": "R6-146", "https://github.com/open-policy-agent/opa/releases": "R6-147",
      "https://www.openpolicyagent.org/docs/integration": "R6-147", "https://www.openpolicyagent.org/docs/management-bundles": "R6-147",
      "https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding": "R6-148", "https://www.postgresql.org/docs/17/different-replication-solutions.html": "R6-148",
      "https://blog.cloudflare.com/inside-geo-key-manager-v2/": "R6-149",
    };
    const url = [...badan.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]!);
    expect([...new Set(url)].sort()).toEqual(Object.keys(urlRiset).sort());
    const kunciUrl: Record<string, string> = { "github.com/openbao/openbao/blob/v2.7.2/website/content/docs/concepts/seal.mdx": "docs/concepts/seal.mdx", "github.com/open-policy-agent/opa/releases": "GitHub releases", "csrc.nist.gov/pubs/sp/800/57/pt1/r5/final": "csrc.nist.gov/pubs/sp/800/57/pt1" };
    for (const [u, id] of Object.entries(urlRiset)) {
      const p = u.replace(/^https:\/\/(www\.)?/, "").replace(/#.*$/, "");
      expect(barisRiset(id), `${u} di ${id}`).toContain(kunciUrl[p] ?? p);
    }
    const buka = [...badan.matchAll(/dibuka (\d{4}-\d{2}-\d{2})/g)].map((m) => m[1]);
    expect(buka.length).toBe(9);
    expect(new Set(buka)).toEqual(new Set(["2026-12-24"]));
  });

  test("NIST SP 800-57 dan OpenBao: lampiran B.3.5, bagian 8.2.2, Rev. 5 Mei 2020, Rev. 6 draf 5 Desember 2025, ambang pecahan unseal key", () => {
    const r = barisRiset("R6-145");
    for (const k of ["lampiran B.3.5", "should be backed up or archived for as long as the protected keying material may need to be accessed", "bagian 8.2.2", "all affected keying material needs to be replaced", "Mei 2020", "terbit 2025-12-05", "A certain threshold of shares is required", "it starts in a _sealed_ state", "Auto Unseal will provide a better experience", "cannot be recovered, even from backups"]) expect(r).toContain(k);
    sekali(badan, "Kunci itu sebaiknya dicadangkan atau diarsipkan selama isinya mungkin masih dibutuhkan ([NIST SP 800-57 Part 1 Rev. 5]");
    sekali(badan, "lampiran B.3.5, Mei 2020, dibuka 2026-12-24, Tidak dijalankan)");
    sekali(badan, "Draf awal Rev. 6 terbit 5 Desember 2025. Halaman ini memakai Rev. 5, edisi final terakhir per 2026-12-24.");
    sekali(badan, "NIST menulis bahwa semua bahan kunci yang terkena perlu diganti (bagian 8.2.2 dokumen yang sama).");
    sekali(badan, "Unseal key itu bisa dipecah menjadi beberapa bagian dengan ambang tertentu ([OpenBao v2.7.2: seal]");
  });

  test("NIST SP 800-188: hash tanpa kunci, HMAC 256 bit, tidak ada cara memastikan, tidak disarankan, dan lingkup dataset pemerintah", () => {
    const r = barisRiset("R6-146");
    for (const k of ["SHA-256 HMAC [26] with a 256-bit randomly generated key", "generally does not confer security", "There is no way to verify that a key has not been released", "encryption may be reversed and both approaches may be the subject of a successful brute force attack", "is not recommended", "private set intersection", "De-Identifying Government Datasets", "September 2023", "Android 8.0 ke atas", "unique to each combination of app-signing key, user, and device", "deletes all of that vendor's apps"]) expect(r).toContain(k);
    sekali(badan, "hash tanpa kunci umumnya tidak memberi keamanan, karena semua nilai yang mungkin bisa dicoba satu per satu. Sebagai contoh hash berkunci ia menyebut SHA-256 HMAC dengan kunci acak 256 bit");
    sekali(badan, "bagian 4.3.1, September 2023, dibuka 2026-12-24, Tidak dijalankan)");
    sekali(badan, "Kunci yang terlepas bisa membuka identitas di seluruh dataset, dan tidak ada cara memastikan kunci belum terlepas. Bagian 4.3.2 juga tidak menyarankan enkripsi atau hash untuk melindungi pengenal langsung: enkripsi bisa dibalik, dan nilai asalnya bisa dicoba satu per satu. Lingkup dokumen itu dataset pemerintah, bukan sinyal antar server.");
    for (const k of ["When multiple organizations use the same pseudonymization scheme", "allows the organizations to re-identify each other's shared datasets"]) expect(r).toContain(k);
    sekali(badan, "Beberapa organisasi yang memakai skema pseudonim yang sama bisa mencocokkan datanya. NIST menulis bahwa cara itu juga memungkinkan mereka mengenali kembali isi dataset satu sama lain. Jadi server di tiga negara, yang memegang kunci sinyal, bisa menghubungkan pseudonim ke perangkat yang pengenalnya mereka punya (Penalaran).");
    sekali(badan, "Apakah pihak tanpa kunci tidak bisa membalik pseudonim ini belum bisa dijawab halaman ini [perlu verifikasi]: rancangannya belum ditinjau kriptografer.");
    expect(naskah).toContain("| Pseudonim fraud tidak bisa dibalik | Tidak ada kajian kriptografi |");
    sekali(badan, "App mengirim pengenal perangkat bersama login, pembayaran, dan transfer, ke endpoint wilayah negara akun. Pseudonim dihitung di server, bukan di app.");
    expect(hal62).toContain("| Skor risiko real-time | Sinyal perangkat dikirim app |");
    sekali(badan, "Di Android 8.0 ke atas, `ANDROID_ID` unik per kombinasi kunci penanda tangan app, user, dan perangkat, dan nilainya bisa berubah sesudah factory reset");
    sekali(badan, "Di iOS, `identifierForVendor` berubah bila semua app dari vendor itu dihapus lalu dipasang lagi");
    expect(hitung(badan, "[perlu verifikasi]")).toBe(2);
  });

  test("OPA: versi dan tanggal rilis dari baris riset, host yang sama, paket di disk; Azure dan PostgreSQL 17", () => {
    const r = barisRiset("R6-147");
    const v = cari(/(v\d+\.\d+\.\d+), terbit (\d{4}-\d{2}-\d{2})/, r, "versi OPA");
    sekali(badan, `rilis terbarunya ${v[1]}, terbit ${v[2]} ([OPA: rilis]`);
    expect(r).toContain("on the same host as your application or service helps ensure policy decisions are fast and highly-available");
    expect(r).toContain("can optionally persist activated bundles to disk");
    sekali(badan, "menjalankannya di host yang sama dengan service membantu keputusan tetap cepat dan ketersediaannya tinggi. Paket aktif bisa disimpan ke disk, dan OPA mulai dari sana saat server paket tidak terjangkau");
    const s = barisRiset("R6-148");
    for (const k of ["can only be done for the entire database server", "Adding capacity in one region doesn't relieve load in another region", "incur higher latency", "data residency laws might require"]) expect(s).toContain(k);
    sekali(badan, "replikasi lewat pengiriman WAL hanya bisa dilakukan untuk seluruh server database");
    sekali(badan, "Kapasitas yang ditambah di satu wilayah tidak meringankan wilayah lain, dan query lintas wilayah berlatensi lebih tinggi.");
    sekali(badan, "Dokumentasi Azure menyebutnya strategi geografis, dan menulis residensi data sebagai salah satu pendorongnya");
  });

  test("kasus industri: Tanya Verma, 27 Januari 2023, versi 2017, tiga keterbatasan, harga latensi, dan batasnya", () => {
    const r = barisRiset("R6-149");
    for (const k of ["Tanya Verma", "27 Januari 2023", "research project in 2017", "could not be easily changed", "could not be assigned to new data centers", "manual and error-prone key rotation", "only the handful of policy keys", "will have to endure some delays", "those delays only affect new connections", "GeoV1 struggled with some perplexing performance issues that contributed to high tail latency", "closest satisfying data center", "attribute-based encryption"]) expect(r).toContain(k);
    sekali(badan, "**Kasus industri: Cloudflare Geo Key Manager.** Tanya Verma menulis pada 27 Januari 2023 tentang sistem yang membatasi di lokasi mana private key TLS pelanggan boleh dipakai. Versi pertamanya, dari 2017, membekukan daftar wilayah dan pusat data saat penyiapan.");
    sekali(badan, "Mengubah daftar itu sulit, pusat data baru tidak mendapat kunci dekripsi, dan rotasi kuncinya manual dan rawan salah");
    sekali(badan, "Tulisan itu juga menulis harga pembatasannya. Permintaan dari lokasi yang tidak diizinkan diteruskan ke lokasi yang memenuhi kebijakan, jadi koneksi baru dari user yang jauh tertunda.");
    expect(badan, "latensi ekor adalah masalah versi pertama yang sudah diperbaiki, bukan harga versi kedua").not.toMatch(/latensi ekor/i);
    sekali(badan, "Batasnya: tulisan karyawan tentang produknya sendiri, untuk private key TLS, bukan data identitas atau ledger. Kriptografinya, attribute-based encryption, tidak dipakai ADR 66.");
    expect(hitung(badan, "27 Januari 2023")).toBe(2);
  });
});

describe("struktur: registry, template, tautan, tebakan, banding, Rantai, kartu, istilah, dan ID", () => {
  test("registry: 6.8 jenis konsep, ada, ADR 66, prasyarat, peran dari jalur naskah, judul sama dengan peta naskah, menit = baca + coba", () => {
    const h = dari("t6-residensi");
    expect([h.nomor, h.jenis, h.ada, h.inti, h.adr, h.path]).toEqual(["6.8", "konsep", true, true, [66], "tahap-6/keamanan-13-data-per-negara.md"]);
    expect(h.judul).toBe(petaNaskah[2]);
    expect(front).toContain(`title: "${h.nomor} ${h.judul}"`);
    expect(h.prasyarat).toEqual(["t6-m56", "t5-kms"]);
    expect(h.label).toBe(`Keamanan 13 · minggu ${minggu}`);
    for (const [nama, p] of [["Mobile", "mobile"], ["Security", "security"]] as const) {
      expect(naskah.split("\n").find((b) => b.startsWith(`- **${nama}**`))).toContain("6.8");
      expect(h.peran).toContain(p);
    }
    const m = cari(/<p class="meta">Baca (\d+) menit · coba (\d+) menit · Prasyarat: \[\[t6-m56\]\], \[\[t5-kms\]\] · Jalur inti<\/p>/, mdx, "meta");
    expect(Number(m[1]) + Number(m[2])).toBe(h.menit);
    expect(h.masalah).toMatch(/^Skor tiap negara hanya melihat sebagian akun .* keluar dari wilayahnya \(Asumsi produk\)$/);
    expect(front).toContain("dan satu graf pusat membawa data identitas keluar dari wilayahnya. ADR 66 menulis apa yang tinggal, apa yang melintas, dan di mana kuncinya.");
    expect(front).toContain(`Minggu ${minggu}. Skor tiap negara hanya melihat sebagian dari ${totalAkun} akun di ${KATA[perangkat]} perangkat`);
  });

  test("template konsep: lima blok, dua pertama terbuka, Inti sebelum Rantai dan Gejala, lima soal Cek diri, noscript, dan skrip di akhir", () => {
    const b = daftarBlok(badan);
    expect(cekTemplat("konsep", b)).toEqual([]);
    expect(hitung(badan, "</Blok>")).toBe(5);
    const mulai = blok("Mulai");
    const urut = ["## Inti", "<Rantai data={intiDiagram} ringkas />", "### Gejala", "*Angka cerita", '<details class="question">'].map((x) => mulai.indexOf(x));
    expect(urut.every((x, i) => x >= 0 && (i === 0 || x > urut[i - 1]!))).toBe(true);
    const inti = cari(/## Inti\n\n([^\n]+)\n\n<Rantai/, mulai, "kalimat Inti")[1]!;
    expect(inti.length).toBeLessThanOrEqual(150);
    expect(cari(/ringkas \/>\n\n([\s\S]*?)\n\n### Gejala/, mulai, "paragraf Inti")[1]!.split("\n\n").length).toBe(2);
    expect([...blok("Kunci").matchAll(/^\*\*(\d)\.\*\* /gm)].map((m) => m[1]).join("")).toBe("12345");
    expect([hitung(badan, '<details class="question">'), hitung(badan, '<details class="success">'), hitung(badan, "</details>"), hitung(badan, "<noscript>")]).toEqual([2, 5, 7, 1]);
    expect([...badan.matchAll(/^### (.+)$/gm)].map((m) => m[1])).toEqual(["Gejala", "Kenapa ini ada", "Yang dikira", "Yang sebenarnya", "Pseudonim: menghubungkan tanpa nama", "Rumah data: daftar izin dan database per negara", "Kunci per wilayah", "Siapa boleh membuka data siapa", "Aturan per negara di luar kode", "Yang dikerjakan app", "Yang tidak direkam", "ADR 66: data tinggal di negaranya, KEK per wilayah, dan hanya jumlah per pseudonim yang melintas", "Sengaja belum dilakukan", "Cek diri", "Saat me-review kode AI, cek ini", "Bacaan lanjut"]);
    expect(badan.trimEnd().endsWith('<SkripLama daftar={["cerita","banding"]} />')).toBe(true);
    expect(hitung(badan, "- [ ] ")).toBe(6);
  });

  test("semua tabel GFM: enam tabel, jumlah kolom header, pemisah, dan tiap baris sama", () => {
    const baris = badan.split("\n");
    let n = 0;
    for (let i = 0; i < baris.length; i++) {
      if (!baris[i]!.startsWith("|") || baris[i - 1]?.startsWith("|")) continue;
      n++;
      const k = pecah(baris[i]!).length;
      expect(baris[i + 1]).toMatch(/^\|(---\|)+$/);
      for (let j = i; baris[j]?.startsWith("|"); j++) expect(pecah(baris[j]!).length, baris[j]).toBe(k);
    }
    expect(n).toBe(6);
  });

  test("tautan [[id]]: semua ada di registry, jumlah per tujuan terkunci, halaman yang mewariskan pertanyaan tertaut", () => {
    const jumlah: Record<string, number> = {};
    for (const m of badan.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) { dari(m[1]!); jumlah[m[1]!] = (jumlah[m[1]!] ?? 0) + 1; }
    expect(jumlah).toEqual({ "t6-prd": 5, "t6-m57": 3, "t5-kms": 2, "t5-onprem": 1, "t6-fitur-teknis": 7, "t4-infra-secret": 1, "t6-m55": 2, "t5-adr-60": 1, "t4-audit": 1, "t6-m54": 1, "t6-tim-infra": 1, "t6-adr-69": 2 });
    expect(badan).toContain("Yakin dengan ketiganya? Lompat ke [[t6-m57]].");
  });

  test("tebakan: jawaban tidak tertulis sebelum lipatan, di description, atau di paragraf aman; soalnya menulis tempat kunci", () => {
    const coba = blok("Coba");
    const soal = cari(/<summary>(Tebak dulu: [^<]+)<\/summary>\n\n([^\n]+)/, coba, "tebakan");
    expect(soal[1]).toContain("kunci pembungkusnya hanya ada di wilayah yang hilang");
    expect(soal[2]).toMatch(/^Saldo dan data identitas di standby masih bisa dibaca, karena standby menyimpan datanya langsung\. File arsip tidak: .*KEK yang ikut hilang \(Penalaran dari ADR 57, Tidak dijalankan\)\.$/);
    const aman = cari(/<Blok nama="Coba" buka aman="([^"]+)">/, badan, "aman")[1]!;
    expect(aman).toBe("Kalau berhenti di sini, kamu sudah tahu: untuk tiap salinan data, tanyakan di wilayah mana salinannya dan di wilayah mana kuncinya.");
    const sebelum = badan.slice(0, badan.indexOf(soal[2]!)) + front;
    for (const x of [/masih bisa dibaca, karena/, /arsip(nya)? tidak/i, /ciphertext/i, /tidak terbaca/i, /ikut hilang/i]) expect(sebelum).not.toMatch(x);
    expect(coba.indexOf("Tebak dulu:")).toBeLessThan(coba.indexOf('<WidgetLama nama="banding" src="data/t6-residensi-banding.json" />'));
    expect(coba).toContain("**Ubah satu hal:** pilih kejadian lain di widget.");
  });

  test("banding: valid, dua opsi, tiga kejadian dari peta naskah, tiap catatan berlabel, sisi pusat bernada warn", () => {
    expect(cekData(banding)).toEqual([]);
    expect(banding.opsi.map((o) => o.id)).toEqual(["pusat", "adr66"]);
    expect(petaNaskah[6]).toContain("staf membuka data, pemulihan, kunci dicabut");
    expect(banding.fitur.map((f) => f.label)).toEqual(["Staf membuka data", "Pemulihan wilayah", "Kunci dicabut"]);
    for (const f of banding.fitur) {
      expect(f.nada).toEqual({ pusat: "warn" });
      for (const id of ["pusat", "adr66"]) {
        expect(f.catatan[id]!.trimEnd()).toMatch(/\((Penalaran|Hitungan|Asumsi)[^()]*(Ilustrasi|Tidak dijalankan)\)\.$/);
        expect(new Set(f.sorot[id]).size).toBe(f.sorot[id]!.length);
      }
    }
    expect(banding.fitur.map((f) => f.sorot)).toEqual([
      { pusat: ["graf", "catat"], adr66: ["aturan", "catat"] },
      { pusat: ["graf", "kek", "arsip"], adr66: ["cadangan", "arsip"] },
      { pusat: ["kek", "arsip"], adr66: ["kek", "arsip"] },
    ]);
    // label dan keterangan tiap simpul: dikunci literal, karena widget menampilkannya tanpa teks halaman di sampingnya
    expect(banding.judul).toBe("Satu tempat pusat lawan ADR 66: di mana data, catatan, dan kuncinya");
    expect(banding.opsi.map((o) => o.nama)).toEqual(["A · Semua di wilayah pusat (yang dikira)", "ADR 66 (yang dipilih)"]);
    expect(banding.opsi.map((o) => o.baris.flat().map((s) => `${s.id}: ${s.label} | ${s.sub}`))).toEqual([
      ["staf: Staf dari negara mana pun | satu back office untuk tiga negara", "graf: Satu graf akun-perangkat | data identitas tiga negara di wilayah pusat", "catat: Satu audit_log | di database pusat", "kek: Satu KEK | di KMS wilayah pusat", `arsip: ${negara * filePerTahun} file arsip per tahun | tiga negara × ${filePerTahun} bulan`],
      ["staf: Staf negara lain | meminta ke back office negara pemilik", "aturan: Kebijakan negara pemilik | paket berversi, bawaannya menolak", "catat: audit_log negara pemilik | baris ditulis sebelum data dibuka", "kek: KEK per wilayah | di KMS wilayah negara itu", "cadangan: Cadangan KEK terenkripsi | di wilayah pasangan yang diizinkan", `arsip: ${filePerTahun} file arsip per tahun | satu negara × ${filePerTahun} bulan`],
    ]);
    expect(banding.fitur[1]!.catatan.pusat).toMatch(/^Wilayah pusat hilang: graf dan KMS untuk tiga negara terkena sekaligus\. .* menunggu pemulihan satu KMS yang sama, juga bila pusat punya pasangan \(/);
    expect(banding.fitur[0]!.catatan.adr66).toContain("Baris audit ditulis di negara pemilik sebelum data dibuka, dan penolakan juga dicatat");
  });

  test("Rantai Inti: skema valid, dua baris, simpul terakhir terbaca tanpa sub, angka dari naskah, label Ilustrasi", () => {
    const r = DataRantai.parse(rantaiMentah);
    expect(r.sumber.jenis).toBe("ilustrasi");
    expect(r.id).toBe("t6-residensi-inti");
    expect(r.sumber.teks).toBe("Ilustrasi dan Asumsi desain ADR 66");
    expect(r.baris.map((b) => b.simpul.map((s) => s.teks))).toEqual([["Skor per negara", `${totalAkun} akun terlewat`], ["Data di negaranya", "Jumlah melintas", `${totalAkun} akun terlihat`]]);
    expect(r.baris[0]!.simpul[0]!.sub).toBe(`melihat ${perNegara[0]}, ${perNegara[1]}, dan ${perNegara[2]} akun`);
    expect(r.judul).toBe("Data tinggal, jumlah melintas");
    expect(r.baris.map((b) => [b.label, b.sub])).toEqual([["Kejadian", `cerita, minggu ${minggu}`], ["ADR 66", "keputusan"]]);
    expect(r.baris.flatMap((b) => b.simpul.map((s) => s.sub)).slice(1)).toEqual([`di ${KATA[perangkat]} perangkat yang sama`, "wilayah rumah dan pasangan yang diizinkan", "per pseudonim perangkat", "tanpa nama dan nomor identitas"]);
    expect(r.catatan).toMatch(/Baris bawah adalah isi ADR 66 \(Asumsi desain\): tidak satu pun dijalankan di lab\.$/);
    expect(r.baris.flatMap((b) => b.simpul.map((s) => s.nada))).toEqual(["biasa", "warn", "good", "good", "good"]);
  });

  test("kartu: lima kartu dari Cek diri, tanya sama dengan soal, dan url halaman ini", () => {
    const soal = [...blok("Kunci").matchAll(/^\*\*\d\.\*\* (.+)$/gm)].map((m) => m[1]!);
    expect(kartu.map((k) => k.id)).toEqual([1, 2, 3, 4, 5].map((n) => `t6-residensi-${n}`));
    expect(kartu.map((k) => k.tanya.replace(/`/g, ""))).toEqual(soal.map((s) => s.replace(/`/g, "")));
    for (const k of kartu) expect(k.url).toBe("tahap-6/keamanan-13-data-per-negara/");
    const jawab = [...blok("Kunci").matchAll(/<summary>Jawaban<\/summary>\n\n([\s\S]*?)\n\n<\/details>/g)].map((m) => m[1]!);
    const polos = (x: string) => x.replace(/`/g, "").trim();
    expect(kartu.map((k) => polos(k.jawab)), "jawaban kartu sama dengan Cek diri").toEqual(jawab.map(polos));
  });

  test("teks tautan luar menyebut sumbernya, dan tidak ada kalimat yang tertulis dua kali di luar soal yang diulang", () => {
    const teks = [...badan.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => [m[1]!, m[2]!] as const);
    const kata: [RegExp, RegExp][] = [
      [/NIST\.SP\.800-188/, /^NIST SP 800-188/], [/800-57|800\/57/, /^NIST SP 800-57 Part 1 Rev\. 5/], [/seal\.mdx/, /^OpenBao v2\.7\.2: seal$/], [/postgresql\.org/, /^PostgreSQL 17: /],
      [/azure\/architecture/, /^Azure: pola Sharding/], [/opa\/releases/, /^OPA: rilis$/], [/docs\/integration/, /^OPA: integrasi$/], [/management-bundles/, /^OPA: bundles$/],
      [/Settings\.Secure/, /^Android: Settings\.Secure$/], [/identifierforvendor/, /^Apple: identifierForVendor$/], [/geo-key-manager/, /Inside Geo Key Manager v2$/],
    ];
    for (const [t, u] of teks) expect(t, u).toMatch(kata.find(([k]) => k.test(u))![1]);
    const kalimat = badan.replace(/^(\||import |<|- \[ \]).*$/gm, "").replace(/^(\d\. |\*\*\d\.\*\* |- )/gm, "").split(/(?<=[.!?])\s+|\n+/).map((x) => x.trim()).filter((x) => x.length > 30);
    const ganda = [...new Set(kalimat.filter((x, i) => kalimat.indexOf(x) !== i))];
    for (const g of ganda) expect(g.endsWith("?") || /^(Tiga negara melihat|Staf negara pertama ingin membuka)/.test(g), `kalimat ganda: ${g}`).toBe(true);
  });

  test("istilah dan ID: tanpa kata berarti ganda, tanpa ID riset, nomor keputusan, atau PR; tanpa nama negara, regulator, atau undang-undang", () => {
    const tampil = [front, badan.replace(/^import .*$/gm, ""), JSON.stringify(banding), JSON.stringify(rantaiMentah), JSON.stringify(kartu)].join("\n");
    expect(tampil).not.toMatch(/\b(token|router|client|log|nonce|replika|penerbit|region|jalan beraspal)\b/i);
    expect(tampil).not.toMatch(/\bR\d-\d{1,3}\b|\bkeputusan \d{2,4}\b|\bPR #?\d{2,4}\b|\[R\d/i);
    expect(tampil).not.toMatch(/Indonesia|Malaysia|Singapura|Singapore|Thailand|Vietnam|Filipina|\bInggris\b|Eropa|\bEU\b|\bUK\b|GDPR|UU PDP|\bOJK\b|Bank Indonesia/);
    expect(tampil).not.toMatch(/\b(patuh|mematuhi|memenuhi regulasi|berlisensi|Anda)\b/i);
  });

  test("label: Rekaman lab hanya di dua judul Snippet; penjelas dua label turunan ada sebelum dipakai di blok Coba", () => {
    expect(hitung(badan, "Rekaman lab")).toBe(2);
    const coba = blok("Coba");
    expect(coba.indexOf("- **Hitungan:** angka yang dihitung dari angka lain di halaman ini. Labelnya ikut masukan yang paling lemah.")).toBeGreaterThan(0);
    expect(coba.indexOf("- **Penalaran:** kesimpulan dari kalimat atau dokumentasi yang sudah tertulis, tanpa menjalankan apa pun.")).toBeGreaterThan(0);
    sekali(coba, "Kata di belakang Asumsi menyebut asalnya: *produk* dari PRD v6, *cerita* dari naskah, dan *desain* dari pilihan penulis untuk ADR 66.");
    expect(new Set([...badan.matchAll(/\bAsumsi (produk|cerita|desain)\b/g)].map((m) => m[1])), "tiap kata sesudah Asumsi punya arti di blok Coba").toEqual(new Set(["produk", "cerita", "desain"]));
    expect(blok("Mulai")).toContain("Kejadian di halaman ini Ilustrasi, dan rancangannya Tidak dijalankan ([Label sumber](/cara-pakai/#label-sumber)).");
    const jumlah = Object.fromEntries(["Ilustrasi", "Asumsi desain", "Asumsi produk", "Asumsi cerita", "Tidak dijalankan", "Penalaran", "Hitungan atas Asumsi", "Hitungan atas Ilustrasi"].map((k) => [k, hitung(badan, k)]));
    expect(jumlah).toEqual({ Ilustrasi: 13, "Asumsi desain": 15, "Asumsi produk": 6, "Asumsi cerita": 2, "Tidak dijalankan": 35, Penalaran: 25, "Hitungan atas Asumsi": 13, "Hitungan atas Ilustrasi": 4 });
  });
});

describe("penutup celah mutasi: nomor, daftar, sel tabel, kata penentu, dan kutipan riset", () => {
  const hitungan = (pola: RegExp, teks = badan): Record<string, number> => {
    const j: Record<string, number> = {};
    for (const m of teks.matchAll(pola)) j[m[1]!] = (j[m[1]!] ?? 0) + 1;
    return j;
  };

  test("nomor ADR, tahap, minggu, dokumen, versi, dan jarak: hanya nilai yang punya sumber, dengan jumlah pemakaian terkunci", () => {
    expect(hitungan(/\bADR (\d+)/g)).toEqual({"43": 4, "57": 9, "59": 1, "63": 1, "64": 3, "66": 13});
    expect(hitungan(/\bADR (\d+)/g, front)).toEqual({ "66": 2 });
    expect(hitungan(/\bADR (\d+)/g, JSON.stringify(banding) + JSON.stringify(rantaiMentah))).toEqual({ "66": 5 });
    expect(hitungan(/\bTahap (\d+)/g)).toEqual({"5": 7, "6": 2});
    expect(hitungan(/\bminggu (\d+)/g)).toEqual({ "1": 1, [minggu]: 5 });
    expect(hitungan(/\bNIST SP ([\d-]+)/g)).toEqual({"800-188": 4, "800-57": 2});
    expect(hitungan(/\bPostgreSQL (\d+)/g)).toEqual({"17": 3});
    expect(hitungan(/([\d.]+) km\b/g)).toEqual({"1.000": 4, "3.000": 5});
    expect(hitungan(/(\d+, \d+, dan \d+)/g)).toEqual({ [`${perNegara[0]}, ${perNegara[1]}, dan ${perNegara[2]}`]: 4 });
    expect(hitungan(/\baturan (\d)\b/g)).toEqual({"1": 2, "3": 1, "5": 2});
    sekali(badan, "- [NIST SP 800-57 Part 1 Rev. 5: Recommendation for Key Management](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final) (Mei 2020)");
    sekali(badan, "- [NIST SP 800-188: De-Identifying Government Datasets](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf) (September 2023)");
    sekali(badan, `Pertanyaan Ratih yang tidak mengejar ${msSkor} ms boleh memakai cara ini, dengan jawaban berupa jumlah.`);
    sekali(badan, `Tabel ini membagi ${totalAkun} akun ke ${KATA[perangkat]} perangkat.`);
    sekali(badan, `tiga skor melihat ${perNegara[0]}, ${perNegara[1]}, dan ${perNegara[2]} akun dari ${totalAkun} (Ilustrasi)`);
    sekali(badan, `| ${totalAkun} akun terlihat tanpa nama, dan skor tidak menunggu wilayah lain |`);
    sekali(badan, "Bayangkan keputusan ini gagal 6 bulan lagi. Tiga penyebab yang paling mungkin:");
  });

  test("daftar bernomor berurut dari 1; 'Cek 3 pertanyaan' sama dengan jumlah butirnya dan dijawab di Cek diri", () => {
    const urutan = [...badan.matchAll(/(?:^\d\. [^\n]*(?:\n|$))+/gm)].map((m) => m[0].trim().split("\n").map((x) => Number(x[0])));
    expect(urutan.map((u) => u.length)).toEqual([3, 5, 3]);
    for (const u of urutan) expect(u).toEqual(u.map((_, i) => i + 1));
    sekali(badan, `<summary>Sudah tahu? Cek ${urutan[0]!.length} pertanyaan</summary>`);
    const tanya = cari(/Cek \d pertanyaan<\/summary>\n\n([\s\S]*?)\n\nYakin/, badan, "tiga pertanyaan")[1]!.split("\n").map((x) => x.slice(3));
    const soal = [...blok("Kunci").matchAll(/^\*\*\d\.\*\* (.+)$/gm)].map((m) => m[1]!);
    expect(tanya[0]).toBe(soal[0]);
    // Keputusan 1815: KEK diartikan di pemakaian pertamanya, dengan arti yang sama dengan 6.1 dan kepanjangan dari glosarium.
    const arti = "KEK (key encryption key) adalah kunci yang membungkus kunci data. ";
    expect(tanya[1]!.startsWith(arti)).toBe(true);
    expect((front + badan).indexOf("KEK")).toBe((front + badan).indexOf(arti));
    expect(baca("situs/src/content/docs/tahap-6/prd-v6.mdx")).toContain("KEK adalah kunci yang membungkus kunci data.");
    expect(baca("situs/data/glosarium.json")).toContain('"t": "KEK (key encryption key)"');
    expect(tanya[1]!.replace(arti, "").replace("kunci untuk pseudonim", "kunci sinyal")).toBe(soal[1]);
    expect(tanya[2]).toBe(soal[2]);
  });

  test("sel tabel: tiap sel memuat kata kunci kolom dan barisnya, jadi dua sel yang bertukar tertangkap", () => {
    const cocok = (t: string[][], pola: RegExp[][]) => {
      expect(t.length).toBe(pola.length);
      pola.forEach((r, i) => r.forEach((p, k) => expect(t[i]![k], `baris ${i + 1} kolom ${k + 1}`).toMatch(p)));
    };
    const putuskan = blok("Putuskan");
    cocok(tabel(putuskan, "| | A. Semua data identitas").slice(1), [
      [/^Cara kerja$/, /^Satu graf .*usul Kirana/, /dari datanya sendiri$/, /^Tiap skor bertanya ke dua wilayah lain/, /^Pihak luar/, /^Tiap negara mengirim jumlah akun per pseudonim/],
      [/^Kelebihan$/, /^Satu query/, /^Tidak ada yang melintas$/, /selalu terbaru, dan tidak ada salinan sinyal$/, /bukan urusan Rekeningo$/, /^38 akun terlihat/],
      [/^Kekurangan$/, /keluar dari wilayahnya, /, /terbaca sebagai/, /menunggu RTT/, /^Data keluar ke pihak luar/, /tertinggal sampai 5 detik/],
      [/^Biaya operasional$/, /^Satu graf besar/, /^Nol komponen baru$/, /pertanyaan antar wilayah per detik/, /^Perjanjian dan panggilan ke pihak luar/, /^Rotasi kunci sinyal serentak/],
      [/^Bukti$/, /^Hitungan atas Asumsi, Tidak dijalankan$/, /^Ilustrasi, dari cerita$/, /^Hitungan atas Asumsi, Tidak dijalankan$/, /^Tidak dijalankan$/, /^Hitungan atas Ilustrasi\. NIST SP 800-188/],
    ]);
    cocok(tabel(putuskan, "| | F. Percabangan di kode").slice(1), [
      [/^Cara kerja$/, /`switch` atas negara \(usul Arga\)$/, /mesin kebijakan di samping tiap service/],
      [/^Kelebihan$/, /^Tanpa komponen baru/, /dirilis sekali, dengan versi, pemilik, dan tes sendiri$/],
      [/^Kekurangan$/, /menjadi rilis service, dan service yang terlewat memakai angka lama/, /paket yang salah berlaku di semua service negara itu/],
      [/^Biaya operasional$/, /^Tinjauan di tiap service, untuk tiga negara$/, /^Server paket, canary paket/],
      [/^Bukti$/, /^Tidak dijalankan$/, /^Tidak dijalankan: dokumentasi OPA$/],
    ]);
    cocok(tabel(badan, "| Jenis data | Boleh ada di |"), [
      [/^Jenis data$/, /^Boleh ada di$/, /^Bentuknya di sana$/],
      [/^Data identitas dan saldo$/, /^Wilayah negara itu, dan wilayah pasangan bila diizinkan$/, /^Primary, standby, dan penyimpanan objek, data langsung$/],
      [/^Replica laporan$/, /^Sama dengan data identitas$/, /^Salinan data yang sama$/],
      [/^File arsip dan backup database$/, /^Sama dengan data identitas$/, /^Ciphertext, dengan data key terbungkus KEK$/],
      [/^KEK$/, /^KMS wilayah negara itu$/, /^Tidak pernah keluar/],
      [/^Cadangan KEK$/, /^Wilayah pasangan yang diizinkan$/, /^Snapshot terenkripsi, kunci pembukanya di tempat lain$/],
      [/^`audit_log`$/, /^Sama dengan data identitas$/, /^Baris akses staf dari negara mana pun$/],
      [/^Sinyal fraud$/, /^Ketiga negara$/, /^Pseudonim perangkat, jumlah akun, jendela waktu, dan versi kunci$/],
    ]);
    cocok(tabel(putuskan, "| Salah saat | Yang diperiksa |"), [
      [/^Salah saat$/, /^Yang diperiksa$/, /^Pembanding$/, /^Dibaca dari$/],
      [/^Daftar izin/, /^Jarak ke pasangan yang diizinkan$/, /^1\.000 km: RTT/, /^Daftar izin di katalog$/],
      [/^Kunci sinyal/, /^Umur kunci sinyal$/, /^Rotasi tiap 30 hari/, /^KMS dan catatan rotasi$/],
      [/^Tim Risiko/, /^Jumlah isian di sinyal yang melintas$/, /^Tiga isian menurut aturan 3, di luar versi kunci$/, /^Skema sinyal di katalog$/],
      [/^KEK satu wilayah/, /^Lama membuka satu arsip di pasangan saat latihan$/, /^RTO wilayah/, /^Catatan latihan SRE$/],
      [/^Mesin kebijakan/, /^Jumlah lompatan jaringan/, /^0 lompatan di host yang sama/, /^Konfigurasi service$/],
    ]);
    const tunda = tabel(putuskan, "| Yang ditunda | Kenapa ditunda |");
    expect(tunda[0]).toEqual(["Yang ditunda", "Kenapa ditunda", "Muncul lagi di"]);
    expect(tunda.slice(1).map((r) => r[2])).toEqual([...Array.from({ length: 6 }, () => "Belum dijadwalkan"), "[[t6-adr-69]]"]);
    cocok(tunda.slice(1), [
      [/^Memindahkan akun user/, /PRD v6 tidak memintanya$/], [/^Mencatat akses lewat role pemilik schema$/, /^ADR 43 menulisnya sebagai celah/], [/^Tinjauan kriptografer/, /\[perlu verifikasi\]$/],
      [/^Cara menaruh satu kunci sinyal di KMS tiga negara$/, /^Aturan 3 meminta kunci yang sama di tiga tempat, dan jalur pembagiannya belum dirancang$/],
      [/^Auto unseal, yaitu membuka OpenBao lewat perangkat atau layanan tepercaya$/, /lebih nyaman untuk kebanyakan user\. Bila mekanismenya hilang permanen, cluster tidak bisa dipulihkan, juga dari backup$/],
      [/private set intersection/, /^NIST SP 800-188 menyebutnya sebagai alternatif/], [/^Memecah satu negara/, /^Kapasitas satu primary belum diukur$/],
    ]);
  });

  test("kata penentu: jumlah kata yang membalik atau membatasi arti, kata bilangan, dan nama yang mudah tertukar sama dengan yang ditinjau, di halaman, banding, dan Rantai", () => {
    const n = (teks: string) => KATA_KUNCI.map((k) => teks.toLowerCase().split(/[^a-z-]+/).filter((x) => x === k).length);
    expect(n(front + badan)).toEqual(KATA_PENENTU.halaman);
    expect(n(JSON.stringify(banding))).toEqual(KATA_PENENTU.banding);
    expect(n(JSON.stringify(rantaiMentah))).toEqual(KATA_PENENTU.rantai);
  });

  test("baris riset: panjang tiap kutipan, tanggal, dan versi terkunci per baris", () => {
    const semua = Object.fromEntries(["R6-145", "R6-146", "R6-147", "R6-148", "R6-149"].map((id) => {
      const r = barisRiset(id);
      return [id, { kutipan: [...r.matchAll(/"([^"]{12,})"/g)].map((m) => m[1]!.length), tanggal: [...r.matchAll(/\d{4}-\d\d-\d\d|v\d+\.\d+\.\d+/g)].map((m) => m[0]).join(" ") }];
    }));
    expect(semua).toEqual(SIDIK_RISET);
  });
});

describe("kunci teks: tiap baris halaman, data widget, diagram, dan baris riset (lapis 2)", () => {
  kunci("halaman: tiap baris tak kosong dan bentuk baris kosong", () => {
    const baris = mdx.split("\n");
    expect(baris.filter((b) => b.trim())).toEqual(BARIS_MDX);
    expect(baris.map((b) => (b.trim() ? "#" : "-")).join("")).toBe(BENTUK_MDX);
  });
  kunci("data banding dan Rantai", () => {
    expect(JSON.stringify(banding, null, 1).split("\n")).toEqual(BARIS_BANDING);
    expect(JSON.stringify(rantaiMentah, null, 1).split("\n")).toEqual(BARIS_RANTAI);
  });
  kunci("baris riset", () => {
    expect(["R6-145", "R6-146", "R6-147", "R6-148", "R6-149"].map(barisRiset)).toEqual(BARIS_RISET);
  });
});

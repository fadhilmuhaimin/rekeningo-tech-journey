// Penjaga halaman 6.9 (keputusan 1742 sampai 1744, tinjauan 1745): angka, hitungan, ID, nomor ADR, tautan, label sumber, rentang Snippet, klaim negatif,
// diagram Rantai t6-m57-inti.json, widget banding t6-m57-banding.json, kartu Cek diri, dan baris riset di m57-biaya-per-transaksi.mdx.
// Nilai diturunkan dari naskah Tahap 6 (baris M57, ADR 67, baris Skor risiko dan Transaksi uang di tabel beban, tabel tim, peta halaman), registry,
// halaman yang dikutip (4.13, 4.29, 5.1, 5.5, 5.13, 5.28, 5.29, 6.1, 6.2, 6.4, 6.8), rekaman labs/t5-gabung/output, kode labs/t5-gabung, dan baris riset.
// Dua lapis: (1) nilai turunan dan kalimat berangka diperiksa terhadap sumbernya; (2) kata-kata halaman, JSON, dan kartu dikunci per baris di
// m57-biaya-per-transaksi.halaman.nilai.ts. Lapis 2 bisa dimatikan (TANPA_KUNCI=1, TANPA_SIDIK=1) untuk mutasi tanpa kunci, dan dibuat ulang sesudah
// teks sengaja diubah: PERBARUI_KUNCI=1 vitest run src/lib/m57-biaya-per-transaksi.halaman.test.ts.
// Penjaga tidak menangkap SALAHNYA kalimat yang terkunci. Halaman ini tanpa lab Tahap 6: tagihan, 41%, p95 140 ms, salinan fitur, event pengisi, dan
// bentuk satu service yang memanggil tiap domain tidak direkam. Yang direkam hanya rantai tiga proses lawan satu proses di t5-gabung (jeda buatan).
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { describe, expect, test } from "vitest";
import rantaiMentah from "../../data/diagram/t6-m57-inti.json";
import registry from "../../data/cerita.json";
import { DataRantai } from "./rantai";
import { daftarBlok, cekTemplat } from "./blok";
import { KALIMAT_TERKUNCI, KUNCI_JSON, SIDIK } from "./m57-biaya-per-transaksi.halaman.nilai";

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
const HALAMAN = "situs/src/content/docs/tahap-6/m57-biaya-per-transaksi.mdx";
const halaman = baca(HALAMAN);
const badan = halaman.slice(halaman.indexOf("<Blok"));
const frontmatter = halaman.split(/^---\n/m)[1]!;
const dok = (p: string): string => baca(`situs/src/content/docs/${p}.mdx`);
const naskah = baca("plan/CERITA-TAHAP-6.md");
const riset6 = baca("plan/RISET-TAHAP-6.md");
const riset5 = baca("plan/RISET-TAHAP-5.md");
const panggilan = baca("labs/t5-gabung/output/panggilan.txt").split("\n");
const latensi = baca("labs/t5-gabung/output/latensi.txt").split("\n");
const mati = baca("labs/t5-gabung/output/mati.txt").split("\n");
const layanan = baca("labs/t5-gabung/layanan/layanan.go");
const hal413 = dok("tahap-4/modular-monolith");
const hal429 = dok("tahap-4/sengaja-belum");
const hal51 = dok("tahap-5/prd-v5");
const hal55 = dok("tahap-5/read-replica");
const hal512 = dok("tahap-5/m44-rilis-menunggu-lima-tim");
const hal513 = dok("tahap-5/modul-ke-service");
const hal528 = dok("tahap-5/on-prem-lawan-cloud");
const hal529 = dok("tahap-5/m51-prd-v6");
const hal61 = dok("tahap-6/prd-v6");
const hal62 = dok("tahap-6/fitur-ke-teknis");
const hal64 = dok("tahap-6/m53-laporan-kosong");
const hal68 = dok("tahap-6/keamanan-13-data-per-negara");
interface Simpul { id: string; label: string; sub?: string }
interface Banding {
  judul: string;
  opsi: { id: string; nama: string; baris: Simpul[][]; judulBaris?: string[] }[];
  fitur: { label: string; sorot: Record<string, string[]>; catatan: Record<string, string>; nada?: Record<string, string> }[];
}
const banding = JSON.parse(baca("situs/lama/widgets/data/t6-m57-banding.json")) as Banding;
const intiBanding = createRequire(import.meta.url)(path.join(akar, "situs/lama/widgets/banding.js")) as { cekData: (d: unknown) => string[] };
const kartuSemua = JSON.parse(baca("situs/lama/widgets/data/kartu.json")) as { id: string; halaman: string; judul: string; url: string; tanya: string; jawab: string }[];
const tanpaKunci = process.env.TANPA_KUNCI === "1";
const tanpaSidik = process.env.TANPA_SIDIK === "1";

interface H { id: string; judul: string; label?: string; tahap: number | string; nomor?: string; ada?: boolean; jenis?: string; inti?: boolean; menit?: number; prasyarat?: string[]; peran?: string[]; adr?: number[]; path?: string }
const hal = registry.halaman as unknown as H[];
const dari = (id: string): H => {
  const x = hal.find((y) => y.id === id);
  if (!x) throw new Error(`registry: ${id} tidak ada`);
  return x;
};
const cari = (pola: RegExp, teks: string, nama: string): RegExpMatchArray => {
  const m = teks.match(pola);
  if (!m) throw new Error(`sumber: ${nama} tidak ditemukan`);
  return m;
};
const pecahBaris = (b: string): string[] => b.split("|").slice(1, -1).map((x) => x.trim());
const barisRiset = (id: string): string => riset6.split("\n").find((b) => b.startsWith(`| ${id} |`)) ?? "";
const hitung = (teks: string, potong: string): number => teks.split(potong).length - 1;
const tabelDari = (teks: string, awalan: string): string[][] => {
  const semua = teks.slice(teks.indexOf(awalan)).split("\n");
  const keluar: string[][] = [];
  for (const b of semua) { if (!b.startsWith("|")) break; keluar.push(pecahBaris(b)); }
  return keluar;
};
// angka Indonesia: titik ribuan, koma desimal; pembulatan setengah ke atas seperti pembaca
const angka = (s: string): number => Number(s.replace(/\./g, "").replace(",", "."));
const bulat = (x: number, d: number): number => Math.floor(x * 10 ** d + 0.5 + 1e-9) / 10 ** d;
const tulis = (x: number, d = 0): string => {
  const [a, b] = bulat(x, d).toFixed(d).split(".");
  return a!.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (b ? `,${b}` : "");
};
const KATA_BILANGAN: Record<number, string> = { 1: "satu", 2: "dua", 3: "tiga", 4: "empat", 5: "lima", 6: "enam", 7: "tujuh", 8: "delapan", 10: "sepuluh", 11: "sebelas" };
const kata = (n: number): string => {
  const k = KATA_BILANGAN[n];
  if (!k) throw new Error(`kata bilangan untuk ${n} belum ada`);
  return k;
};
const besar = (s: string): string => s.replace(/^./, (c) => c.toUpperCase());
const nomorBaris = (baris: string[], pola: RegExp): number => {
  const i = baris.findIndex((b) => pola.test(b));
  if (i < 0) throw new Error(`${pola} tidak ditemukan`);
  return i + 1;
};
const bagianDi = (baris: string[], n: number): string => {
  for (let i = n - 1; i >= 0; i--) {
    const m = baris[i]!.match(/^# --- ([A-G])\./);
    if (m) return m[1]!;
  }
  throw new Error(`bagian untuk baris ${n} tidak ditemukan`);
};

// --- sumber: naskah
const barisM57 = naskah.split("\n").filter((b) => b.startsWith("| M57 |"));
const [, mingguTeks, gejala, dikira, sebenarnya] = pecahBaris(barisM57[0] ?? "") as [string, string, string, string, string];
const minggu = Number(mingguTeks);
const xTagihan = angka(cari(/Tagihan bulan lalu ([\d,]+) kali bulan sebelumnya/, gejala, "tagihan")[1]!);
const xTransaksi = angka(cari(/transaksi ([\d,]+) kali/, gejala, "transaksi")[1]!);
const persenRisiko = Number(cari(/Tim Risiko (\d+)% dari kenaikan/, gejala, "persen Risiko")[1]);
const p95 = Number(cari(/P95 skor risiko (\d+) ms/, gejala, "p95")[1]);
const anggaran = Number(cari(/anggarannya (\d+) ms/, gejala, "anggaran")[1]);
const barisAdr = naskah.split("\n").filter((b) => b.startsWith("| 67 |"));
const [, adrKeputusan, adrOpsi, adrSalah] = pecahBaris(barisAdr[0] ?? "") as [string, string, string, string];
const batasUmur = Number(cari(/Salinan fitur tertinggal lebih dari (\d+) detik \(Asumsi\)/, adrSalah, "umur salinan")[1]);
const menitBatch = Number(cari(/skor batch tiap (\d+) menit/, adrOpsi, "batch")[1]);
const bebanTrx = naskah.split("\n").find((b) => b.startsWith("| Transaksi uang |")) ?? "";
const mBeban = cari(/rata-rata dan ([\d,]+) puncak \(trx 2: [\d,]+ dan ([\d,]+)\)/, bebanTrx, "puncak transaksi uang");
const puncak3 = angka(mBeban[1]!);
const puncak2 = angka(mBeban[2]!);
const bebanSkor = naskah.split("\n").find((b) => b.startsWith("| Skor risiko | panggilan × laju |")) ?? "";
const tabelTim = tabelDari(naskah, "| Tim | Orang | Pemimpin | Memegang |").slice(2);
const kolomPeta = pecahBaris(naskah.split("\n").find((b) => b.startsWith("| 6.9 |")) ?? "");
const h = dari("t6-m57");

// --- sumber: rekaman
const lSatu = nomorBaris(panggilan, /^panggilan per transaksi \(dibawa pesan\): 0 pada/);
const lTiga = nomorBaris(panggilan, /^panggilan per transaksi \(dibawa pesan\): [1-9]/);
const lProses = nomorBaris(panggilan, /^# Satu proses berjalan: 1\./);
const lMemori = nomorBaris(panggilan, /^# Data \(memori, benih tetap\)/);
const lJedaNol = nomorBaris(panggilan, /Jeda buatan per panggilan: 0 ms/);
const lByte = nomorBaris(panggilan, /^per transaksi: /);
const lJudulB = nomorBaris(panggilan, /^# --- B\./);
const lLatB = nomorBaris(latensi, /^# --- B\. Anggaran/);
const lLat10 = nomorBaris(latensi, /^jeda 10 ms:/);
const lLat4 = nomorBaris(latensi, /^jeda 4 ms:/);
const lMati = nomorBaris(mati, /ke tiga proses: 504/);
const nPanggilan = Number(cari(/pesan\): (\d+) pada/, panggilan[lTiga - 1]!, "enam panggilan")[1]);
const nSatu = Number(cari(/pesan\): (\d+) pada/, panggilan[lSatu - 1]!, "nol panggilan")[1]);
const nProses = Number(cari(/jadi (\d+) proses/, panggilan[lProses - 1]!, "empat proses")[1]);
const byteTeks = cari(/^per transaksi: ([\d,]+) byte dikirim dan ([\d,]+) byte diterima \((\d+) panggilan\)/, panggilan[lByte - 1]!, "byte");
const byte = angka(byteTeks[1]!);
const mLat = cari(/^jeda (\d+) ms: batas bawah (\d+) ms, transaksi tiga proses di atas (\d+) ms: (\d+) dari (\d+)/, latensi[lLat10 - 1]!, "jeda 10 ms");
const jeda = Number(mLat[1]);
const batasBawah = Number(mLat[2]);
const mMati = cari(/504 sesudah menunggu paling sedikit (\d+) detik/, mati[lMati - 1]!, "504");

const h16 = (t: string): string => createHash("sha256").update(t).digest("hex").slice(0, 16);
const bagianHalaman = (dariTeks: string, sampai: string): string => badan.slice(badan.indexOf(dariTeks), badan.indexOf(sampai));
const inti = bagianHalaman("## Inti\n", "### Gejala\n");
const coba = bagianHalaman('<Blok nama="Coba"', '<Blok nama="Paham">');
const opsi = tabelDari(badan, "| | A. Tiga service lewat queue");
const tabelSalah = tabelDari(badan, "| Salah saat |");
const tabelBiaya = tabelDari(badan, "| Besaran | Bulan sebelumnya |");
const tabelBentuk = tabelDari(badan, "| Bentuk | Panggilan antar service per skor |");
const tabelBelum = tabelDari(badan, "| Yang ditunda |");
const keputusanTeks = bagianHalaman("**Keputusan: opsi F", "**Angka ADR ini menurut aturannya sendiri.**");
const aturan = keputusanTeks.split("\n").filter((b) => /^\d+\. /.test(b));
const kenapa = bagianHalaman("**Kenapa F, bukan A, B, C, D, atau E.**", "**Kasus industri: Prime Video.**");
const kasus = bagianHalaman("**Kasus industri: Prime Video.**", "**Pre-mortem.**");
const preMortem = bagianHalaman("**Pre-mortem.**", "**Kapan keputusan ini salah.**");
const cekDiri = bagianHalaman("### Cek diri", "### Saat me-review kode AI");

describe("angka cerita: diturunkan dari baris M57 naskah", () => {
  test("gejala: minggu 19, 2,4 kali, 1,3 kali, 41%, 140 ms, 50 ms; semuanya Ilustrasi, dan 50 ms Asumsi naskah dari M51", () => {
    expect(barisM57).toHaveLength(1);
    expect([minggu, xTagihan, xTransaksi, persenRisiko, p95, anggaran]).toEqual([19, 2.4, 1.3, 41, 140, 50]);
    expect(gejala).toContain("(Ilustrasi)");
    expect(gejala).toContain("Untuk pertama kali biaya infrastruktur dilaporkan per tim dari label biaya yang dipasang platform");
    expect(badan).toContain(`Minggu ${minggu}. Untuk pertama kali laporan biaya infrastruktur ditulis per tim, dari label biaya yang dipasang Platform.`);
    expect(badan).toContain(`Tagihan bulan lalu ${tulis(xTagihan, 1)} kali bulan sebelumnya. Transaksinya hanya ${tulis(xTransaksi, 1)} kali.`);
    expect(badan).toContain(`Baris tim Risiko memuat ${persenRisiko}% dari kenaikan tagihan. Skor risiko milik tim itu juga lambat: p95-nya ${p95} ms, sedangkan anggarannya ${anggaran} ms.`);
    expect(badan).toContain(`*Angka cerita (Ilustrasi):* minggu, ${tulis(xTagihan, 1)} kali, ${tulis(xTransaksi, 1)} kali, ${persenRisiko}%, dan ${p95} ms berasal dari naskah, bukan dari tagihan atau rekaman. Anggaran ${anggaran} ms adalah batas waktu total satu skor (Asumsi naskah, [[t5-m51]]).`);
    expect(frontmatter).toContain(`description: Minggu ${minggu}. `);
    expect(badan).toContain(`${p95} ÷ ${anggaran} = ${tulis(p95 / anggaran, 1)} kali anggarannya (Hitungan atas Ilustrasi)`);
    expect(badan).toContain(`- Tagihan, ${persenRisiko}%, dan p95 ${p95} ms adalah Ilustrasi.`);
    expect(hitung(badan, `${p95} ms`)).toBe(6);
  });
  test("dugaan: Dewi mengira kurang cache, Nadia menambah pod skor supaya p95 turun; ditulis di Paham, bukan di Gejala", () => {
    expect(dikira).toBe("Dewi: kurang cache. Nadia: tambah pod skor supaya p95 turun");
    expect(badan).toContain("**Dewi mengira cache-nya kurang.**");
    expect(badan).toContain("**Nadia ingin menambah pod skor supaya p95 turun.**");
    const g = bagianHalaman("### Gejala\n", '<details class="question">');
    expect(g).not.toMatch(/\bpod\b|\bcache\b/i);
    expect(badan.indexOf("### Yang dikira")).toBeLessThan(badan.indexOf("### Yang sebenarnya"));
  });
  test("biaya per transaksi: 2,4 ÷ 1,3 = 1,85, dan 1,40 tanpa kenaikan tim Risiko, dari tabel 100 satuan", () => {
    const naik = tulis(xTagihan / xTransaksi, 2);
    expect(naik).toBe("1,85");
    expect(gejala).toContain(`2,4 ÷ 1,3 = ${naik} kali`);
    const lalu = bulat(100 * xTagihan, 0), trx = bulat(100 * xTransaksi, 0), beda = lalu - 100;
    const bagian = (persenRisiko / 100) * beda;
    const sisa = lalu - bagian;
    expect(tabelBiaya.slice(2)).toEqual([
      ["Tagihan", "100", String(lalu), `${lalu} − ${tulis(bagian, 1)} = ${tulis(sisa, 1)}`],
      ["Transaksi", "100", String(trx), String(trx)],
      ["Biaya per transaksi", "1,00", `${lalu} ÷ ${trx} = ${naik}`, `${tulis(sisa, 1)} ÷ ${trx} = ${tulis(bulat(sisa, 1) / trx, 2)}`],
    ]);
    expect(tabelBiaya[0]).toEqual(["Besaran", "Bulan sebelumnya", "Bulan lalu", "Bulan lalu tanpa kenaikan tim Risiko"]);
    expect(badan).toContain(`Kenaikannya ${lalu} − 100 = ${beda} satuan, dan bagian tim Risiko ${persenRisiko}% × ${beda} = ${tulis(bagian, 1)} (Hitungan atas Ilustrasi).`);
    expect(tabelTim).toHaveLength(11);
    expect(badan).toContain(`Sisanya, ${tulis(beda - bulat(bagian, 1), 1)} satuan, ada di ${kata(tabelTim.length - 1)} tim lain dan biaya bersama.`);
    expect(badan).toContain(`Bila seluruh kenaikannya datang dari skor dan hilang, biaya per transaksi masih ${tulis(sisa / trx, 2)} kali bulan sebelumnya.`);
    // 41% adalah bagian tim Risiko, bukan bagian skor: tim itu memegang tiga hal di tabel tim PRD v6 (6.1 dan naskah)
    const pegang = tabelTim.find((r) => r[0] === "Risiko")![3]!;
    expect(pegang.split(", ")).toEqual(["skor risiko", "graf akun-perangkat", "back office bersama tim risk"]);
    expect(hal61).toContain(`dipimpin Kirana | ${pegang} |`);
    expect(badan).toContain(`Tim Risiko juga memegang graf akun-perangkat dan back office ([[t6-prd]]), jadi ${persenRisiko}% itu bukan biaya skor saja.`);
    expect(cekDiri).toContain(`2,4 ÷ 1,3 = ${naik} kali. Dari 100 satuan, kenaikannya ${beda} dan bagian tim Risiko ${tulis(bagian, 1)}. Tanpa itu tagihannya ${tulis(sisa, 1)}, dan ${tulis(sisa, 1)} ÷ ${trx} = ${tulis(sisa / trx, 2)} kali.`);
    expect(frontmatter).toContain(`title: "${h.nomor} M57: Biaya per transaksi naik ${naik} kali + ADR 67"`);
    expect(badan).toContain(`**Kebutuhan.** M57: biaya per transaksi naik ${naik} kali, dan p95 skor ${p95} ms lawan anggaran ${anggaran} ms (Ilustrasi).`);
    expect(badan).toContain(`Angka ${naik} kali adalah tren seperti itu`);
  });
});

describe("beban: 694,4 dan 463,0 dari naskah dan 6.2, dan semua turunannya dihitung dari angka yang tertulis", () => {
  test("puncak dan 6 × 694,4 = 4.166,4 sama dengan naskah dan halaman 6.2 (satu bentuk)", () => {
    expect([puncak3, puncak2]).toEqual([694.4, 463]);
    const p = tulis(nPanggilan * puncak3, 1);
    expect(p).toBe("4.166,4");
    expect(bebanSkor).toContain(`${nPanggilan} × ${tulis(puncak3, 1)} = ${p} panggilan per detik (nilai tepat 4.166,7)`);
    expect(hal62).toContain(`${nPanggilan} × ${tulis(puncak3, 1)} = ${p} panggilan per detik (nilai tepat 4.166,7; 2 transaksi: ${nPanggilan} × ${tulis(puncak2, 1)} = ${tulis(nPanggilan * puncak2, 1)}`);
    expect(tulis((nPanggilan * 6_000_000 * 10) / 86_400, 1)).toBe("4.166,7");
    expect(badan).toContain(`Puncak Tahap 6 adalah ${tulis(puncak3, 1)} transaksi uang per detik ([[t6-fitur-teknis]]). Bila tiap transaksi mendapat satu skor, ${nPanggilan} × ${tulis(puncak3, 1)} = ${p} panggilan per detik (Hitungan atas Asumsi; nilai tepat 4.166,7).`);
    expect(badan).toContain(`Dengan 2 transaksi per user aktif per hari, bukan 3, hasilnya ${nPanggilan} × ${tulis(puncak2, 1)} = ${tulis(nPanggilan * puncak2, 1)}.`);
    expect(badan).toContain(`Puncaknya ${tulis(puncak3, 1)} skor per detik, atau ${tulis(puncak2, 1)} bila tiap user aktif melakukan 2 transaksi per hari (Hitungan atas Asumsi, [[t6-fitur-teknis]]).`);
    expect(hitung(badan, p)).toBe(5);
  });
  test("tiga domain: 3 × 694,4 = 2.083,2 dan 30 ms; angka 3 dari naskah, dan bentuk itu Tidak dijalankan", () => {
    const n = 3;
    expect(adrOpsi).toContain(`${kata(n)} panggilan antar service per skor, jumlahnya tidak direkam karena bentuk ini Tidak dijalankan di lab`);
    expect(tabelBentuk.slice(2)).toEqual([
      ["Tiga service lewat queue", `${nPanggilan} (Rekaman lab Tahap 5)`, `${nPanggilan} × ${tulis(puncak3, 1)} = ${tulis(nPanggilan * puncak3, 1)}`, `${nPanggilan} × ${jeda} = ${batasBawah} ms (Rekaman lab Tahap 5)`],
      ["Satu service memanggil tiap domain, berurutan", `${n} (Tidak dijalankan)`, `${n} × ${tulis(puncak3, 1)} = ${tulis(n * puncak3, 1)}`, `${n} × ${jeda} = ${n * jeda} ms (Tidak dijalankan)`],
      ["Satu proses dengan salinan fitur", `${nSatu} (Rekaman lab Tahap 5, data di memori)`, "0", "0 ms, ditambah satu pembacaan salinan yang belum diukur"],
    ]);
    expect(n * jeda).toBeLessThan(anggaran);
    expect(kenapa).toContain(`- **B ditolak**, tetapi bukan karena latensi: ${n * jeda} ms masih di bawah ${anggaran} ms.`);
    expect(kenapa).toContain(`${tulis(n * puncak3, 1)} panggilan per detik jatuh ke service yang juga melayani user (Penalaran)`);
    expect(opsi[5]![2]).toBe(`Satu service, ditambah ${tulis(n * puncak3, 1)} panggilan per detik ke tiga domain`);
    expect(cekDiri).toContain(`Di puncak ada ${tulis(n * puncak3, 1)} panggilan per detik`);
    expect(badan).toContain(`Angka ${n} panggilan dan ${n * jeda} ms di tabel adalah Hitungan atas Asumsi.`);
  });
  test("pengisi salinan 2 × 694,4 = 1.388,8, umur 5 detik = 3.472 dan 2.315 transaksi, batch 5 menit = 208.320, byte 430.625 dan ±0,43 MB", () => {
    const isi = tulis(2 * puncak3, 1);
    expect(isi).toBe("1.388,8");
    expect(badan).toContain(`Satu kirim dan satu ambil berarti 2 × ${tulis(puncak3, 1)} = ${isi} panggilan per detik, di luar ${anggaran} ms milik skor (Hitungan atas Asumsi, Tidak dijalankan).`);
    expect(tabelSalah[5]![2]).toBe(`${isi} lawan ${tulis(nPanggilan * puncak3, 1)} per detik (Hitungan atas Asumsi). Rupiahnya belum ada`);
    expect(batasUmur).toBe(5);
    expect(tabelSalah[3]![0]).toBe(`Salinan fitur tertinggal lebih dari ${batasUmur} detik (Asumsi)`);
    expect(tabelSalah[3]![2]).toBe(`Pada ${batasUmur} detik, ${tulis(puncak3, 1)} × ${batasUmur} = ${tulis(puncak3 * batasUmur)} transaksi uang terakhir di tiga negara belum terlihat skor (2 transaksi per user aktif: ${tulis(puncak2 * batasUmur)}). Umur sebenarnya belum terukur (Hitungan atas Asumsi)`);
    expect(menitBatch).toBe(5);
    expect(kenapa).toContain(`Bila puncak bertahan ${menitBatch} menit, ${tulis(puncak3, 1)} × ${menitBatch * 60} = ${tulis(puncak3 * menitBatch * 60)} transaksi lewat sebelum skor berikutnya (Hitungan atas Asumsi).`);
    expect(opsi[0]![3]).toBe(`C. Skor batch tiap ${menitBatch} menit`);
    expect(badan).toContain(`Di puncak, ${byteTeks[1]} byte × ${tulis(puncak3, 1)} = ${tulis(byte * puncak3)} byte per detik, atau ±${tulis((byte * puncak3) / 1e6, 2)} MB per detik yang dikirim (Hitungan atas Asumsi).`);
    expect(aturan[4]).toContain(`Alert menyala saat umur itu lewat ${batasUmur} detik (Asumsi)`);
    expect(hitung(badan, `${batasUmur} detik`)).toBe(9);
    expect(badan).toContain("Angka itu berlaku bila event dikirim dan diambil satu per satu, dan turun bila dikelompokkan (Penalaran).");
  });
});

describe("rekaman t5-gabung: rentang Snippet, huruf bagian, dan angka diturunkan dari berkasnya", () => {
  test("empat Snippet menunjuk baris yang memuat faktanya, tanpa nama tes, ID, atau kepala rekaman", () => {
    const snippet = [...badan.matchAll(/<Snippet file="([^"]+)" lines="(\d+):(\d+)" title="([^"]+)" \/>/g)].map((m) => ({ f: m[1]!, a: Number(m[2]), b: Number(m[3]), t: m[4]! }));
    expect(snippet.map((s) => [s.f.split("/").pop(), s.a, s.b])).toEqual([
      ["panggilan.txt", lProses, lJedaNol],
      ["panggilan.txt", lJudulB, lTiga],
      ["latensi.txt", lLatB, lLat10],
      ["panggilan.txt", lByte - 1, lByte + 1],
    ]);
    expect(lMemori).toBe(lProses + 1);
    // tiap Snippet berdiri tepat sesudah kalimat pengantarnya: cache, panggilan, anggaran, lalu byte
    const barisIsi = badan.split("\n").filter((b) => b.trim() !== "");
    const pengantar = barisIsi.flatMap((b, i) => (b.startsWith("<Snippet") ? [barisIsi[i - 1]!] : []));
    expect(pengantar.map((b) => b.split(" ").slice(0, 2).join(" "))).toEqual(["**Dewi mengira", "**Satu skor", "**Di atas", "**Di cerita"]);
    for (const b of pengantar) expect(b.endsWith(":")).toBe(true);
    for (const s of snippet) {
      const isi = (s.f.endsWith("panggilan.txt") ? panggilan : latensi).slice(s.a - 1, s.b);
      expect(isi.join("\n")).not.toMatch(/--- (PASS|FAIL)|\bR\d-\d+|#\d{3}\b|keputusan \d|^# Lab |make -C/m);
      expect(s.f.startsWith("labs/t5-gabung/output/")).toBe(true);
      const huruf = bagianDi(s.f.endsWith("panggilan.txt") ? panggilan : latensi, s.b);
      expect(s.t).toContain(`Rekaman lab Tahap 5: ${s.f}, bagian ${huruf} (`);
    }
  });
  test("0 dan 6 panggilan, 400 dari 400, 4 proses, data di memori, dan kode yang menghitungnya", () => {
    expect([nSatu, nPanggilan, nProses]).toEqual([0, 6, 4]);
    expect(bagianDi(panggilan, lTiga)).toBe("B");
    expect(bagianDi(panggilan, lProses)).toBe("A");
    expect(bagianDi(panggilan, lByte)).toBe("D");
    expect(byteTeks[2]).toBe(byteTeks[1]);
    expect(Number(byteTeks[3])).toBe(nPanggilan);
    expect((layanan.match(/p\.Panggilan\+\+/g) ?? []).length).toBe(2);
    expect(layanan).toContain("hitungan panggilan tetap 0: tidak ada kirim atau terima di versi ini");
    expect(inti).toContain(`Di lab Tahap 5 rantai tiga proses seperti itu memakai ${nPanggilan} panggilan antar proses per transaksi, dan satu proses memakai ${nSatu} (Rekaman lab, [Label sumber](/cara-pakai/#label-sumber)).`);
    expect(badan).toContain(`Dengan data di memori pun satu skor tetap melewati ${nPanggilan} panggilan di rantai tiga proses (Rekaman lab Tahap 5, bagian ${bagianDi(panggilan, lTiga)}).`);
    expect(badan).toContain(`Rantai lab memakai ${kata(nProses)} proses, yaitu tiga service dan satu broker, lawan satu proses (Rekaman lab Tahap 5, bagian ${bagianDi(panggilan, lProses)}).`);
    expect(badan).toContain(`**Panggilan.** Rantai lab memakai ${nPanggilan} per transaksi, lawan ${nSatu}.`);
    expect(badan).toContain(`**Byte.** Rantai lab mengirim ${byteTeks[1]} byte per transaksi, lawan 0.`);
    expect(panggilan[lByte]).toMatch(/^satu proses: 0 byte/);
    expect(cekDiri).toContain(`Skor Rekeningo mengirim ${byteTeks[1]} byte per transaksi di lab.`);
  });
  test("anggaran: 50 ÷ 6 = 8,33 ms, batas bawah 60 ms pada jeda 10 ms, 500 dari 500, dan p95 satu proses di bawah 50 ms", () => {
    expect([jeda, batasBawah, Number(mLat[3]), Number(mLat[4]), Number(mLat[5])]).toEqual([10, 60, anggaran, 500, 500]);
    expect(nPanggilan * jeda).toBe(batasBawah);
    const per = tulis(anggaran / nPanggilan, 2);
    expect(latensi[lLatB]).toContain(`${anggaran} ms dibagi ${nPanggilan} panggilan = ${per} ms per panggilan`);
    expect(badan).toContain(`**Di atas ${per} ms per panggilan, anggarannya habis sebelum ada kerja apa pun.** Anggaran total satu skor ${anggaran} ms, dan ${anggaran} ÷ ${nPanggilan} = ${per}.`);
    expect(kenapa).toContain(`Bila jauh di bawah ${per} ms, alasan latensi gugur`);
    expect(latensi[lLatB + 1]).toMatch(/^p95 satu proses di bawah 50 ms pada semua jeda: ya/);
    expect(lLat4).toBe(lLat10 - 1);
    expect(bagianDi(latensi, lLat10)).toBe("B");
    expect(kenapa).toContain(`- **A ditolak** karena ${nPanggilan} panggilan memberi batas bawah ${batasBawah} ms pada jeda ${jeda} ms, di atas anggaran ${anggaran} ms (Rekaman lab Tahap 5, jeda buatan).`);
    expect(tabelSalah[2]![2]).toBe(`Pembanding: ${p95} ms di M57 (Ilustrasi). Di lab p95 satu proses di bawah ${anggaran} ms, dengan data di memori (Rekaman lab Tahap 5)`);
    expect(badan).toContain(`Jeda ${jeda} ms adalah Asumsi lab. Itu bukan ukuran jaringan antar host, dan bukan waktu tempuh antar wilayah, karena ketiga service ada di satu wilayah.`);
    expect(sebenarnya).toContain(`Pada jeda buatan ${jeda} ms per panggilan batas bawah p95 ${batasBawah} ms`);
    expect(bebanSkor).toContain("Angka 10 ms itu jeda per panggilan, bukan RTT antar wilayah, karena ketiga service skor ada di satu wilayah (ADR 67)");
  });
  test("klaim negatif: bentuk satu pemanggil tanpa queue Tidak dijalankan di rekaman, dan ketiga proses bernama masuk, perangkat, riwayat", () => {
    expect(panggilan.join("\n")).toContain("satu pemanggil yang memanggil\n# tiga service sekaligus tanpa queue, Tidak dijalankan.");
    expect(badan).toContain("Satu service yang memanggil tiap domain tanpa queue tidak ada di lab itu.");
    expect(panggilan[lProses - 1]).toContain("(masuk, perangkat, riwayat)");
    expect(sebenarnya).toContain("(akun, perangkat, riwayat; di lab bernama masuk, perangkat, dan riwayat)");
    expect(badan).toContain("Di lab ketiganya bernama masuk, perangkat, dan riwayat.");
    expect(latensi.join("\n")).toContain("Tiap putaran 100 transaksi berurutan");
    expect(badan).toContain("Lab mengirim satu transaksi pada satu waktu");
    expect(panggilan.join("\n")).toContain("Skor risiko di lab ini peraga, bukan fitur produk dan bukan model risiko.");
    expect(badan).toContain("Skor di lab itu peraga, bukan model risiko.");
  });
});

describe("halaman yang dikutip: ADR 37, 45, 50, 59, 62, aturan Pak Hadi, dan PRD v6 dibaca dari halamannya", () => {
  const adrDi = (src: string): string => cari(/^title: "[\d.]+ .*ADR (\d+)/m, src, "ADR di judul")[1]!;
  test("nomor ADR dari judul halaman, dan tautan menunjuk halaman ADR itu", () => {
    expect([adrDi(hal429), adrDi(hal513), adrDi(hal528), adrDi(hal64)]).toEqual(["45", "50", "59", "62"]);
    expect(badan).toContain(`dan ADR ${adrDi(hal513)} menulis kapan pecahan digabung kembali ([[t5-service]])`);
    expect(badan).toContain(`ADR ${adrDi(hal528)} membandingkan biaya total tiga tahun untuk memilih tempat menjalankan sistem ([[t5-onprem]]).`);
    expect(badan).toContain(`ADR ${adrDi(hal64)} mengatur siapa pemilik data dan lewat apa tim lain membacanya ([[t6-m53]]).`);
    expect(badan).toContain("diperiksa seperti hak lintas schema di ADR 62 ([[t6-m53]])");
    expect(badan).toMatch(/sinyal pseudonim dari ADR 66: [^\n.]+ \(\[\[t6-residensi\]\]\)\./);
    expect(dari("t6-residensi").adr).toEqual([66]);
    expect(dari("t4-modul").adr).toEqual([37]);
    expect(hal528).toContain("Model biaya tiga tahun");
  });
  test("ADR 50: baris data besar dan aturan 8 dikutip menurut halamannya", () => {
    expect(hal513).toContain("| Komponen yang bertukar data besar dan sering rugi bila dipisah |");
    expect(badan).toContain("ADR 50 menulis bahwa komponen yang bertukar data besar dan sering rugi bila dipisah.");
    const a8 = hal513.split("\n").find((b) => b.startsWith("8. Pemecahan dinilai per pasangan service")) ?? "";
    expect(a8).toContain("dua service digabung kembali atau panggilannya diganti");
    // syarat data besar DAN sering tidak terpenuhi (datanya kecil), dan empat baris lain tabel ADR 50 tidak memuat dua ukuran ADR 67
    const salah50 = tabelDari(hal513, "| Salah saat | Yang diperiksa |").slice(2);
    expect(salah50).toHaveLength(5);
    const lain = salah50.filter((r) => !r[0]!.startsWith("Komponen yang bertukar data besar"));
    expect(lain).toHaveLength(4);
    for (const r of lain) expect(r.join(" ")).not.toMatch(/biaya|skor/i);
    expect(byte).toBeLessThan(1024);
    expect(badan).toContain(`Jadi syarat itu tidak terpenuhi. ${besar(kata(lain.length))} syarat lain di tabelnya juga tidak menyebut biaya per transaksi atau anggaran total satu skor ([[t5-service]]).`);
    expect(badan).toContain("ADR 67 menambah dua ukuran itu, lalu memakai dua jalan yang sudah ditulis aturan 8 ADR 50: service digabung kembali, atau panggilannya diganti. Tiga bagian skor digabung ke satu proses. Panggilan ke domain akun, perangkat, dan riwayat diganti salinan yang diisi sebelumnya, dan ketiga domain tetap milik timnya.");
    expect(tabelBelum.at(-1)![1]).toBe("Aturan 8 ADR 50 menilai per pasangan, dan hanya skor yang punya angka");
  });
  test("ADR 45 aturan 2, dan anggaran 50 ms ADR 37 yang berarti lain", () => {
    expect(hal429).toContain("2. Uang tidak dibaca dari salinan di luar primary.");
    expect(aturan[7]).toBe("8. Skor tidak menulis uang dan tidak menggantikan pemeriksaan saldo. Ledger tetap memeriksa saldo di primary (aturan 2 di [[t4-adr-45]]).");
    expect(hal413).toContain("Satu lompatan HTTP menambah waktu. Anggarannya 50 ms.");
    expect(hal529).toContain("Anggaran lompatan 50 ms di ADR 37 lain: tambahan p95 satu panggilan HTTP ke ledger. Angkanya sama, artinya berbeda");
    expect(badan).toContain("Angka 50 ms di tabel ini bukan anggaran 50 ms di ADR 37, yaitu tambahan p95 satu lompatan HTTP ke ledger ([[t4-modul]]). Angkanya sama, artinya berbeda.");
    expect(tabelSalah[2]![1]).toBe("p95 skor, dengan 50 ms sebagai anggaran total satu skor");
  });
  test("ADR 62: halaman 6.4 tidak menyebut skor, jadi klaim 'tidak menulis di mana skor dihitung' benar di halamannya", () => {
    expect(hal64).not.toMatch(/\bskor\b/i);
    expect(badan).toContain("Aturannya tidak menulis di mana skor dihitung, jadi kepemilikan data tidak memaksa skor berjalan di tiga tempat (Penalaran).");
  });
  test("aturan Pak Hadi v5: kutipan sama persis, kalimat sebelumnya tentang angka yang ia tanda tangani", () => {
    const aturanV5 = cari(/\| v5 \| Aturan v4 tetap berlaku, ditambah: "([^"]+)" \|/, hal51, "aturan v5")[1]!;
    const [pertama, kedua] = aturanV5.split(/(?<=\.) /) as [string, string];
    expect(pertama).toMatch(/^Angka yang saya tanda tangani/);
    expect(badan).toContain(`Aturan Pak Hadi di PRD v5 menulis: "${kedua}" ([[t5-prd]]). Kalimat sebelumnya di aturan itu tentang angka yang ia tanda tangani.`);
    expect(badan).toContain("Dibaca kata per kata, aturan itu melarang skor membaca salinan. Halaman ini membacanya lebih sempit, sebagai aturan untuk uang dan saldo (Penalaran).");
    expect(hal62).toContain("Salinan, ringkasan, dan sinyal hanya untuk dilihat, bukan untuk memutuskan (syarat Pak Hadi di [[t5-prd]])");
    expect(badan).toContain("[[t6-fitur-teknis]] mengulang larangan itu untuk salinan, ringkasan, dan sinyal.");
    const a2 = cari(/^2\. Semua yang memutuskan uang dibaca dari primary di dalam transaction: ([^.]+)\./m, hal55, "aturan 2 ADR 46")[1]!;
    expect(a2.split(/, (?:dan )?/)).toHaveLength(3);
    expect(a2).not.toMatch(/skor/i);
    expect(dari("t5-read-replica").adr).toEqual([46]);
    expect(badan).toContain(`Dasarnya aturan 2 ADR 46, yang menyebut tiga hal yang memutuskan uang: ${a2} ([[t5-read-replica]]). Daftar itu ditulis sebelum ada skor risiko, jadi ia tidak mengizinkan atau melarang skor.`);
    expect(badan).toContain("Skor tidak menentukan jumlah uang atau saldo siapa pun, dan aturan 8 di ADR 67 menjaga batasnya.");
  });
  test("PRD v6: skor 50 ms dan label biaya P0, laporan per bulan per tim, delapan tim produk, dan M44", () => {
    expect(hal61).toMatch(/\| P0 \| Skor risiko real-time \| Tiap pembayaran dan transfer mendapat skor dalam 50 ms/);
    expect(hal61).toMatch(/\| P0 \| Platform internal \| [^|]*label biaya per tim/);
    expect(hal61).toContain("Biaya infrastruktur per transaksi dilaporkan tiap bulan per tim dari label biaya platform.");
    expect(badan).toContain("PRD v6 meminta skor risiko untuk tiap pembayaran dan transfer dalam 50 ms, dan label biaya per tim dari Platform. Keduanya P0. Biaya infrastruktur per transaksi juga dilaporkan tiap bulan per tim ([[t6-prd]]).");
    const produk = tabelTim.filter((r) => !["Platform", "SRE", "Security"].includes(r[0]!));
    expect(opsi[4]![5]).toBe(`${besar(kata(produk.length))} tim produk kembali menunggu satu rilis, seperti [[t5-m44]]`);
    expect(hal512).toContain("satu rilis");
    const risiko = tabelTim.find((r) => r[0] === "Risiko")!;
    expect(risiko[2]).toBe("Kirana");
    expect(tabelSalah[6]![2]).toContain(`1 tim, ${risiko[1]} orang (Asumsi cerita, [[t6-prd]])`);
  });
});

describe("ADR 67: keputusan, opsi, dan ambang sesuai baris ADR 67 naskah", () => {
  test("enam opsi A sampai F dengan baris yang sama, dan status ditolak sesuai naskah", () => {
    expect(barisAdr).toHaveLength(1);
    expect(opsi[0]!.slice(1)).toEqual(["A. Tiga service lewat queue", "B. Satu service memanggil tiap domain", "C. Skor batch tiap 5 menit", "D. Layanan skor pihak ketiga", "E. Semua service jadi satu monolith", "F. Satu proses dengan salinan fitur"]);
    expect(opsi.slice(2).map((r) => r[0])).toEqual(["Cara kerja", "Kelebihan", "Kekurangan", "Biaya operasional", "Bukti"]);
    for (const p of ["Tiga service dengan data di pemiliknya (ditolak: M57, 6 panggilan dan 60 ms)", "satu service yang memanggil tiap domain saat skor (ditolak:", "skor batch tiap 5 menit (ditolak: PRD v6 meminta real-time)", "layanan skor pihak ketiga (Tidak dijalankan; data keluar dari wilayah)", "semua dalam satu monolith (ditolak:"]) expect(adrOpsi).toContain(p);
    for (const x of ["A", "B", "C", "D", "E"]) expect(kenapa).toMatch(new RegExp(`^- \\*\\*${x} ditolak\\*\\*`, "m"));
    expect(kenapa).toContain("- **C ditolak** karena PRD v6 meminta real-time.");
    expect(kenapa).toContain("- **D ditolak** karena data satu negara tinggal di wilayahnya dan pasangan yang diizinkan (Asumsi produk, [[t6-prd]]).");
    expect(opsi[4]![1]).toBe(`${nPanggilan} panggilan dan batas bawah ${batasBawah} ms pada jeda ${jeda} ms`);
    expect(opsi[4]![4]).toBe("Data transaksi dan perangkat keluar dari wilayahnya");
    expect(opsi[5]![1]).toBe(`Tiga service, satu broker, dan ${tulis(nPanggilan * puncak3, 1)} panggilan per detik di puncak`);
    expect(opsi[6]!.slice(1)).toEqual(["Rekaman lab Tahap 5, dan Hitungan atas Asumsi", "Tidak dijalankan: Hitungan atas Asumsi", "Tidak dijalankan: Hitungan atas Asumsi", "Tidak dijalankan: Penalaran dari Asumsi produk PRD v6", "Tidak dijalankan: ADR 50 dan kasus Prime Video", `${nSatu} panggilan dari Rekaman lab Tahap 5. Event dan salinan Tidak dijalankan`]);
  });
  test("delapan aturan memuat isi naskah: kendala di tiap ADR, label lewat golden path, satu proses, salinan baca-saja, batas nominal rendah, pseudonim", () => {
    expect(aturan).toHaveLength(8);
    expect(badan).toContain(`**Keputusan: opsi F, dan biaya per transaksi menjadi kendala tiap ADR.** ${besar(kata(aturan.length))} aturan:`);
    expect(adrKeputusan).toContain("Tiap ADR yang menambah service, wilayah, atau panggilan antar wilayah menulis biaya per transaksi (Asumsi) dan jumlah panggilan per transaksi");
    expect(aturan[0]).toBe("1. Tiap ADR yang menambah service, wilayah, atau panggilan antar wilayah menulis dua angka: panggilan per transaksi dan biaya per transaksi. Biayanya berlabel Asumsi sampai ada tagihan.");
    expect(adrKeputusan).toContain("Platform memasang label biaya per tim lewat golden path");
    expect(aturan[1]).toContain("Platform memasang label biaya per tim lewat golden path ([[t6-m52]]).");
    expect(aturan[1]).toContain("Pipeline menolak resource baru tanpa label.");
    expect(badan).toContain("- [ ] Resource baru di IaC membawa label tim, dan yang tanpa label ditolak pipeline.");
    expect(badan).toContain("Event yang datang dua kali hanya dihitung sekali ([[t3-at-least-once]]).");
    expect(badan).toContain("- [ ] Event yang datang dua kali tidak menambah hitungan riwayat dua kali.");
    expect(adrKeputusan).toContain("Skor risiko dalam satu proses milik tim Risiko, membaca fitur dari salinan baca-saja di wilayah yang sama, diisi event produk data (ADR 62) dari domain akun, perangkat, dan riwayat");
    expect(aturan[2]).toContain("Skor risiko dihitung dalam satu proses milik tim Risiko, di wilayah negara itu, tanpa panggilan ke service lain saat skor dihitung.");
    expect(aturan[2]).toContain("Satu proses berarti satu service, bukan satu pod");
    expect(aturan[3]).toContain("salinan fitur baca-saja di wilayah yang sama, yang diisi event berversi dari domain akun, perangkat, dan riwayat ([[t6-m53]])");
    expect(aturan[3]).toContain("tanpa nama dan nomor identitas, dan hanya proses skor yang boleh membacanya (Asumsi desain)");
    expect(adrKeputusan).toContain("skor memakai batas nominal rendah per negara (Asumsi desain), bukan setuju atau tolak semua");
    expect(aturan[5]).toContain("transaksi memakai batas nominal rendah per negara, bukan setuju semua atau tolak semua");
    expect(aturan[5]).toContain("(Asumsi desain)");
    expect(adrKeputusan).toContain("Fitur lintas wilayah hanya sinyal pseudonim (ADR 66)");
    expect(aturan[6]).toBe("7. Fitur lintas wilayah hanya sinyal pseudonim dari ADR 66: pseudonim perangkat, jumlah akun, dan jendela waktu ([[t6-residensi]]).");
    const isi66 = cari(/^3\. Sinyal fraud yang melintas berisi tiga hal: ([^.]+)\./m, hal68, "aturan 3 ADR 66")[1]!;
    expect(aturan[6]).toContain(`hanya sinyal pseudonim dari ADR 66: ${isi66} (`);
    expect(hal68).toContain("[[t6-m57]] menaruh skor risiko dalam satu proses yang membaca salinan fitur, termasuk jumlah lintas negara ini.");
    expect(hal68).toContain(`Jumlahnya boleh tertinggal sampai ${batasUmur} detik (Asumsi, [[t6-m57]])`);
    expect(aturan[5]).toContain("Hal yang sama berlaku bila proses skor tidak menjawab sampai batas tunggu Pembayaran (aturan 7 di [[t5-service]]).");
    expect(hal513).toMatch(/^7\. Tiap panggilan ke service lain punya batas tunggu dan jawaban gagal yang ditentukan\./m);
    expect(aturan[5]).toContain("Transaksi yang lewat tanpa skor dicatat dan dinilai sesudah skor kembali (Asumsi desain).");
    expect(adrKeputusan).toContain("pembacaan salinan fitur dari database tidak dihitung di lab");
  });
  test("pre-mortem tepat tiga, dan aturan yang dirujuknya benar", () => {
    const butir = preMortem.split("\n").filter((b) => /^\d+\. /.test(b));
    expect(butir).toHaveLength(3);
    expect(preMortem).toContain("Tiga penyebab yang paling mungkin:");
    expect(butir[0]).toContain("Pencegahannya event penanda tiap detik di aturan 5.");
    expect(aturan[4]).toContain("Tiap domain mengirim event penanda tiap detik, lewat queue yang sama dengan event datanya. Umur salinan dihitung dari penanda terakhir tiap domain, dan yang tertua yang dipakai.");
    // domain yang mati berhenti mengirim penanda, jadi kelebihan opsi F hanya berlaku sampai umur salinan lewat batasnya
    expect(opsi[3]![6]).toBe(`Tidak ada panggilan antar service saat skor dihitung. Domain yang lambat tidak menahan skor, dan domain yang mati baru terasa sesudah ${batasUmur} detik (aturan 6)`);
    expect(butir[1]).toContain("Pencegahannya aturan 4");
    expect(butir[2]).toContain("ADR yang meleset lebih dari 2 kali dibuka lagi (Asumsi)");
  });
  test("lima ambang 'Kapan keputusan ini salah' sesuai kolom naskah, dengan pembanding", () => {
    expect(tabelSalah).toHaveLength(7);
    expect(tabelSalah.slice(2).map((r) => r[0])).toEqual(["P95 satu skor melewati 50 ms walau dihitung dalam satu proses", "Salinan fitur tertinggal lebih dari 5 detik (Asumsi)", "Tim Risiko menjadi pemilik data domain lain", "Biaya salinan melebihi biaya panggilan yang dihapus", "Proses skor dirilis lebih dari satu tim"]);
    for (const p of [`P95 skor melewati ${anggaran} ms walau satu proses (pembanding M57: ${p95} ms, Ilustrasi)`, "Tim Risiko menjadi pemilik data domain lain", "Biaya salinan melebihi biaya panggilan", "Batas kasus industri: satu service milik satu tim"]) expect(adrSalah).toContain(p);
    expect(tabelSalah[4]!.slice(1)).toEqual(["Tim lain yang membaca salinan fitur", "0 menurut aturan 4 (Asumsi desain)", "Service catalog"]);
    expect(tabelSalah[6]![2]).toContain("Kasus Prime Video juga satu service milik satu tim, jadi ia tidak mendukung penggabungan lintas tim");
  });
  test("registry, judul, prasyarat, peran, menit, dan peta naskah", () => {
    expect(h.nomor).toBe("6.9");
    expect(h.jenis).toBe("konsep");
    expect(h.ada).toBe(true);
    expect(h.inti).toBe(true);
    expect(h.adr).toEqual([67]);
    expect(h.prasyarat).toEqual(["t6-residensi", "t5-service"]);
    expect(h.peran).toEqual(["devops", "security", "backend"]);
    expect(h.label).toBe(`Masalah 57 · minggu ${minggu}`);
    expect(h.judul).toBe(kolomPeta[2]);
    expect(kolomPeta[3]).toBe("Masalah + ADR");
    expect(kolomPeta.at(-1)).toContain("tebak dulu lewat lipatan, lalu banding (pembaca memilih fitur: panggilan, latensi, biaya)");
    expect(h.path).toBe("tahap-6/m57-biaya-per-transaksi.md");
    expect(frontmatter).toContain(`title: "${h.nomor} ${h.judul.replace(/ \(.*\)$/, "")}"`);
    const m = cari(/<p class="meta">Baca (\d+) menit · coba (\d+) menit · Prasyarat: \[\[t6-residensi\]\], \[\[t5-service\]\] · Jalur inti<\/p>/, halaman, "meta");
    expect(h.menit).toBe(Number(m[1]) + Number(m[2]));
    expect(badan).toContain("Yakin dengan ketiganya? Lompat ke [[t6-tim-infra]].");
    expect(dari("t6-tim-infra").nomor).toBe("6.10");
    expect(dari("t6-adr-69").nomor).toBe("6.11");
  });
});

describe("sumber luar: nama, tanggal, alamat, dan pelunak cocok dengan baris riset R6-150 sampai R6-154 dan R5-171", () => {
  const tautan = [...badan.matchAll(/\]\((https:\/\/[^)]+(?:\)[^)\s]*)?)\)/g)].map((m) => m[1]!);
  test("baris riset ada satu kali, urut naik di antara R6-129 dan R6-170, dan bertanggal 2026-12-24", () => {
    const id = [...riset6.matchAll(/^\| (R6-1\d\d) \|/gm)].map((m) => Number(m[1]!.slice(3)));
    const milik = [150, 151, 152, 153, 154];
    for (const n of milik) { expect(id.filter((x) => x === n)).toHaveLength(1); expect(barisRiset(`R6-${n}`)).toContain("2026-12-24"); expect(pecahBaris(barisRiset(`R6-${n}`))).toHaveLength(5); }
    const letak = milik.map((n) => id.indexOf(n));
    expect(letak).toEqual([...letak].sort((a, b) => a - b));
    expect(letak[4]! - letak[0]!).toBe(4);
    expect(id[letak[0]! - 1]).toBeLessThan(150);
    expect(id[letak[0]! - 1]).toBeGreaterThanOrEqual(129);
    expect(id[letak[4]! + 1]).toBeGreaterThan(154);
    expect(id[letak[4]! + 1]).toBeLessThanOrEqual(170);
  });
  test("tiap alamat di halaman ada di baris risetnya, dan dibaca pada tanggal yang sama", () => {
    const alamat = [...new Set(tautan.map((x) => x.replace(/^https:\/\/(www\.)?/, "")))];
    expect(alamat).toHaveLength(6);
    const semua = ["R6-150", "R6-151", "R6-152", "R6-153"].map(barisRiset).join("\n") + (riset5.split("\n").find((b) => b.startsWith("| R5-171 |")) ?? "");
    for (const a of alamat) expect(semua, a).toContain(a.replace(/\/$/, ""));
    expect(hitung(badan, "dibuka 2026-12-24")).toBe(6);
    expect(badan).not.toMatch(/dibuka 2026-1[01]/);
  });
  test("FinOps: tiga halaman memuat klaimnya dan tidak lebih kuat dari baris riset", () => {
    expect(barisRiset("R6-150")).toContain("tidak dikerjakan satu orang atau satu tim");
    expect(badan).toContain("FinOps Foundation menulis bahwa praktik itu tidak dikerjakan satu orang atau satu tim ([What is FinOps?]");
    expect(barisRiset("R6-150")).toContain("engineer memegang biaya dari rancangan arsitektur sampai operasi");
    expect(badan).toContain("Prinsipnya menulis bahwa engineer memegang biaya dari rancangan arsitektur sampai operasi ([FinOps Principles]");
    expect(barisRiset("R6-151")).toContain("many organizations");
    expect(badan).toContain("banyak organisasi menemukan tren dari waktu ke waktu di satu lingkup paling mudah ditindaklanjuti ([Unit Economics]");
    expect(barisRiset("R6-150")).toContain("teks definisi Desember 2026 menambah keputusan berbasis data yang tepat waktu dan akuntabilitas keuangan");
    expect(badan).toContain("Menurut definisi Desember 2026, ia mendukung keputusan dari data yang tepat waktu dan membangun tanggung jawab keuangan lewat kolaborasi engineering, keuangan, dan bisnis.");
    expect(barisRiset("R6-151")).toContain("paragraf Shifting Left menaruh syarat sebelum resource dibuat di tahap Walk, sedangkan daftar Maturity Assessment menulis Walk diperiksa berkala tanpa memblokir dan baru Run memblokir");
    expect(barisRiset("R6-151")).toContain("satuan bisnis (contoh biaya per transaksi)");
    expect(badan).toContain("Biaya per transaksi termasuk ukuran satuan bisnis, sedangkan biaya per GB termasuk ukuran efisiensi resource.");
  });
  test("Prime Video: penulis, tanggal terbit, tanggal arsip, lebih dari 90%, batas, dan R5-171", () => {
    const r5 = riset5.split("\n").find((b) => b.startsWith("| R5-171 |")) ?? "";
    expect(r5).toContain("Marcin Kolny");
    expect(r5).toContain("Mar 22, 2023");
    expect(r5).toContain("reduced our infrastructure cost by over 90%");
    expect(kasus).toContain("Marcin Kolny menulis pada 22 Maret 2023 tentang alat pemantau kualitas audio dan video milik satu tim.");
    expect(kasus).toContain("biaya infrastrukturnya turun lebih dari 90%");
    expect(kasus).toContain("[arsip Wayback Machine 2023-05-04, artikel asli Prime Video Tech]");
    expect(kasus).toContain("web/20230504223922/");
    expect(kasus).toContain("Batasnya: satu service pemantau milik satu tim, bukan seluruh Prime Video.");
    expect(kasus).toContain("pilihan microservices atau monolith dibuat kasus per kasus");
    expect(barisRiset("R6-152")).toContain("orkestrasi ditagih per perpindahan status");
    expect(kasus).toContain("orkestrasi, yang ditagih per perpindahan status");
    expect(barisRiset("R6-152")).toContain("cache dinilai tidak hemat");
    expect(kasus).toContain("Menyimpan hasilnya di cache dinilai tidak hemat");
    expect(barisRiset("R6-152")).toContain("mengganti komponen serverless (Step Functions, Lambda) dengan EC2 dan ECS, jadi 90% bukan ukuran penggabungan saja");
    expect(kasus).toContain("Perpindahan itu juga mengganti komponen serverless, yaitu komponen tanpa server yang diurus tim, dengan Amazon EC2 dan ECS. Jadi penurunan 90% bukan hasil penggabungan saja (Penalaran), dan bukan ramalan untuk Rekeningo.");
    expect(sebenarnya).toContain("terbit 2023-03-22");
    expect(badan).toContain("(22 Maret 2023)");
  });
  test("Fowler: tanggal terbit, nama pola, keuntungan, bayaran, dan pelunak 'biasanya'", () => {
    const r = barisRiset("R6-153");
    expect(r).toContain("2017-02-07");
    expect(hitung(badan, "7 Februari 2017")).toBe(2);
    expect(badan).toContain("Martin Fowler menulis pola langkah 1 dan 2 sebagai *event-carried state transfer*");
    expect(r).toContain("usually easier just to call the sender");
    expect(badan).toContain("Ia menulis bahwa memanggil sumbernya biasanya lebih mudah");
    expect(r).toContain("latensi turun karena tidak ada panggilan jauh");
    expect(badan).toContain("Yang didapat latensi lebih rendah dan penerima yang tetap jalan saat sumbernya mati.");
  });
});

describe("struktur, label, widget banding, diagram Rantai, kartu, dan istilah", () => {
  test("lima blok templat konsep, dua pertama terbuka, Inti di Mulai, urutan heading, dan komponen yang dimuat", () => {
    const blok = daftarBlok(halaman);
    expect(cekTemplat("konsep", blok)).toEqual([]);
    expect(blok.map((b) => b.nama)).toEqual(["Mulai", "Coba", "Paham", "Putuskan", "Kunci"]);
    expect(badan).toContain('<Blok nama="Mulai" buka>');
    expect(badan).toMatch(/<Blok nama="Coba" buka aman="[^"]+">/);
    for (const n of ["Paham", "Putuskan", "Kunci"]) expect(badan).toContain(`<Blok nama="${n}">`);
    expect([...badan.matchAll(/^(#{2,}) (.+)$/gm)].map((m) => `${m[1]!.length} ${m[2]}`)).toEqual([
      "2 Inti", "3 Gejala", "3 Kenapa ini ada", "3 Yang dikira", "3 Yang sebenarnya", "3 Biaya per transaksi sebagai ukuran arsitektur", "3 Kapan menggabungkan kembali", "3 Cara kerjanya", "3 Yang tidak direkam",
      "3 ADR 67: biaya per transaksi ditulis di tiap ADR, dan skor risiko dihitung dalam satu proses", "3 Sengaja belum dilakukan", "3 Cek diri", "3 Saat me-review kode AI, cek ini", "3 Bacaan lanjut",
    ]);
    expect((halaman.match(/^---$/gm) ?? []).length).toBe(2);
    expect(halaman.indexOf('<p class="meta">')).toBeGreaterThan(halaman.lastIndexOf("\nimport "));
    expect(halaman.split("\n").filter((b) => b.startsWith("import "))).toEqual([
      ...["Blok", "Rantai", "Snippet", "WidgetLama", "SkripLama"].map((k) => `import ${k} from "../../../components/${k}.astro";`),
      'import intiDiagram from "../../../../data/diagram/t6-m57-inti.json";',
    ]);
    expect(badan).toContain("<Rantai data={intiDiagram} ringkas />");
    expect(badan).toContain('<WidgetLama nama="banding" src="data/t6-m57-banding.json" />');
    expect(badan.trimEnd().endsWith('<SkripLama daftar={["cerita","banding"]} />')).toBe(true);
    expect((badan.match(/^<details class="success">$/gm) ?? []).length).toBe(5);
    expect((badan.match(/^<summary>Jawaban<\/summary>$/gm) ?? []).length).toBe(5);
    expect((badan.match(/^<details class="question">$/gm) ?? []).length).toBe(2);
  });
  test("Inti: satu kalimat, Rantai, dua paragraf; tanpa jawaban tebakan", () => {
    const p = inti.replace("## Inti\n", "").trim().split("\n\n");
    expect(p).toHaveLength(4);
    expect(p[0]).toBe("Skor risiko yang dipecah menjadi tiga service menambah biaya dan waktu di tiap transaksi.");
    expect(p[1]).toBe("<Rantai data={intiDiagram} ringkas />");
    expect(p[2]).toContain("Angka biaya di diagram adalah Ilustrasi.");
    expect(p[3]).toContain("ADR 67 menghitung skor dalam satu proses milik tim Risiko.");
    expect(p[3]).toContain("salinan fitur, yaitu ringkasan data akun, perangkat, dan riwayat yang dipakai skor");
  });
  test("tebakan lewat lipatan: jawaban 6 × 10 = 60 tidak ada di description, Mulai, prosa Coba, paragraf aman, tombol pertama widget, atau 'Ubah satu hal'", () => {
    const jawab = `${batasBawah} ms`;
    const lipatan = cari(/<details class="question">\n<summary>Tebak dulu: ([^<]+)<\/summary>\n\n([\s\S]*?)\n\n<\/details>/, coba, "lipatan tebak");
    expect(lipatan[1]).toBe(`satu skor melewati ${nPanggilan} panggilan berurutan, dan tiap panggilan menambah ${jeda} ms (Asumsi). Nadia menggandakan pod ketiga service. Berapa waktu paling singkat satu skor sesudah itu: ${batasBawah / 2}, ${batasBawah}, atau ${batasBawah * 2} ms?`);
    expect(lipatan[2]).toContain(`Tetap ${jawab}, karena ${nPanggilan} × ${jeda} = ${batasBawah} dan pod tambahan tidak menghapus satu panggilan pun (Hitungan atas Asumsi).`);
    expect(lipatan[2]).toContain("(Penalaran, Tidak dijalankan)");
    const terlihat = coba.replace(/<details[\s\S]*?<\/details>/, "").replace(/<noscript>[\s\S]*?<\/noscript>/, "");
    const mulai = badan.slice(0, badan.indexOf('<Blok nama="Coba"'));
    for (const t of [terlihat, mulai, frontmatter, banding.fitur[0]!.catatan.rantai!, banding.fitur[0]!.catatan.proses!, JSON.stringify(banding.opsi), banding.judul, JSON.stringify(rantaiMentah)]) {
      expect(t).not.toMatch(new RegExp(`\\b${batasBawah}\\b`));
      expect(t).not.toMatch(/pod tambahan|batas bawah/i);
    }
    expect(coba.indexOf("Tebak dulu: ")).toBeLessThan(coba.indexOf("<WidgetLama"));
  });
  test("banding: valid menurut banding.js, lima tombol, dua susunan, dan angka catatan diturunkan dari rekaman dan beban", () => {
    expect(intiBanding.cekData(banding)).toEqual([]);
    expect(banding.fitur.map((f) => f.label)).toEqual(["Panggilan", "Latensi", "Biaya", "Umur data", "Satu domain mati"]);
    expect(banding.opsi.map((o) => o.nama)).toEqual(["A · Tiga service lewat queue (M57)", "F · Satu proses dengan salinan fitur (ADR 67)"]);
    expect(banding.fitur.map((f) => JSON.stringify(f.nada))).toEqual(['{"rantai":"warn"}', '{"rantai":"warn"}', '{"rantai":"warn"}', '{"proses":"warn"}', '{"rantai":"warn"}']);
    const c = (i: number, o: string): string => banding.fitur[i]!.catatan[o]!;
    const p = tulis(puncak3, 1);
    expect(c(0, "rantai")).toBe(`${nPanggilan} panggilan per skor: satu kirim dan satu ambil di tiap proses (Rekaman lab Tahap 5, panggilan.txt bagian ${bagianDi(panggilan, lTiga)}). Di puncak ${nPanggilan} × ${p} = ${tulis(nPanggilan * puncak3, 1)} per detik (Hitungan atas Asumsi).`);
    expect(c(0, "proses")).toContain(`${nSatu} panggilan antar service per skor (Rekaman lab Tahap 5, panggilan.txt bagian ${bagianDi(panggilan, lSatu)}).`);
    expect(c(1, "rantai")).toBe(`Dengan jeda buatan ${jeda} ms per panggilan, batas bawahnya ${nPanggilan} × ${jeda} = ${batasBawah} ms. Anggaran total satu skor ${anggaran} ms, dan ${mLat[4]} dari ${mLat[5]} transaksi melewatinya (Rekaman lab Tahap 5, latensi.txt bagian ${bagianDi(latensi, lLat10)}).`);
    expect(c(1, "proses")).toContain(`p95 satu proses di bawah ${anggaran} ms pada semua jeda di lab`);
    expect(c(2, "rantai")).toContain(`${byteTeks[1]} byte dikirim per transaksi (Rekaman lab Tahap 5, panggilan.txt bagian ${bagianDi(panggilan, lByte)})`);
    expect(c(2, "rantai")).toContain(`${nPanggilan} panggilan per skor`);
    expect(c(2, "proses")).toContain(`paling sedikit satu event per transaksi. Dikirim satu per satu, itu 2 × ${p} = ${tulis(2 * puncak3, 1)} panggilan per detik (Hitungan atas Asumsi, Tidak dijalankan)`);
    expect(c(3, "proses")).toBe(`Salinan boleh tertinggal sampai ${batasUmur} detik (Asumsi). Di puncak itu ${p} × ${batasUmur} = ${tulis(puncak3 * batasUmur)} transaksi uang terakhir di tiga negara yang belum terlihat skor (Hitungan atas Asumsi).`);
    expect(c(4, "rantai")).toBe(`Proses riwayat mati: permintaan dijawab 504 sesudah menunggu paling sedikit ${mMati[1]} detik, tanpa skor (Rekaman lab Tahap 5, mati.txt bagian ${bagianDi(mati, lMati)}).`);
    expect(c(4, "proses")).toContain(`Lewat ${batasUmur} detik, batas nominal rendah per negara berlaku (Asumsi desain, Tidak dijalankan).`);
    for (const f of banding.fitur) for (const o of banding.opsi) expect(f.catatan[o.id], `${f.label} ${o.id} tanpa label`).toMatch(/Rekaman lab Tahap 5|Asumsi|Tidak dijalankan/);
    const noscript = cari(/<noscript>([\s\S]*?)<\/noscript>/, coba, "noscript")[1]!;
    for (const x of [`memakai ${nPanggilan} per skor, atau ${tulis(nPanggilan * puncak3, 1)} per detik`, `batas bawah tiga service ${batasBawah} ms, di atas anggaran ${anggaran} ms`, `salinan boleh tertinggal ${batasUmur} detik (Asumsi)`, "rantai menjawab 504 di lab", `satu proses memakai salinannya sampai umurnya lewat ${batasUmur} detik (Asumsi desain, Tidak dijalankan)`]) expect(noscript).toContain(x);
    for (const f of banding.fitur) expect(noscript).toContain(`${f.label}: `);
    expect(coba).toContain("**Ubah satu hal:** pindah dari Latensi ke Umur data.");
  });
  test("diagram Rantai: dua baris tiga simpul dari naskah, sumber Ilustrasi, simpul terbaca tanpa sub", () => {
    const d = DataRantai.parse(rantaiMentah);
    expect(d.id).toBe("t6-m57-inti");
    expect(d.sumber).toEqual({ jenis: "ilustrasi", teks: "Ilustrasi dan Asumsi desain ADR 67" });
    expect(d.baris.map((b) => b.label)).toEqual(["Kejadian", "ADR 67"]);
    expect(d.baris[0]!.sub).toBe(`cerita, minggu ${minggu}`);
    expect(d.baris[0]!.simpul.map((s) => s.teks)).toEqual([`Tagihan ${tulis(xTagihan, 1)} kali`, `Transaksi ${tulis(xTransaksi, 1)} kali`, `Per transaksi ${tulis(xTagihan / xTransaksi, 2)} kali`]);
    expect(d.baris[0]!.simpul[2]!.sub).toBe(`${tulis(xTagihan, 1)} ÷ ${tulis(xTransaksi, 1)}`);
    expect(d.baris[1]!.simpul.map((s) => s.teks)).toEqual(["Skor satu proses", "Salinan data", "Biaya di tiap ADR"]);
    expect(d.baris.map((b) => b.simpul.map((s) => s.nada))).toEqual([["biasa", "biasa", "warn"], ["good", "good", "good"]]);
    expect(d.catatan).toBe("Baris atas adalah kejadian di cerita (Ilustrasi). Baris bawah adalah isi ADR 67 (Asumsi desain), dan Tidak dijalankan di Tahap 6.");
    expect(d.baris.flatMap((b) => b.simpul).every((s) => s.teks.length <= 24)).toBe(true);
  });
  test("semua tabel GFM: lima tabel, jumlah kolom sama di header, pemisah, dan tiap baris", () => {
    const b = badan.split("\n");
    let ke = 0;
    for (let i = 0; i < b.length; i++) {
      if (!b[i]!.startsWith("|") || (b[i - 1] ?? "").startsWith("|")) continue;
      ke++;
      const n = pecahBaris(b[i]!).length;
      for (let j = i; b[j]?.startsWith("|"); j++) expect(pecahBaris(b[j]!).length, `tabel ${ke} baris ${j + 1}`).toBe(n);
    }
    expect(ke).toBe(5);
    expect([tabelBiaya, tabelBentuk, opsi, tabelSalah, tabelBelum].map((x) => [x.length, x[0]!.length])).toEqual([[5, 4], [5, 4], [7, 7], [7, 4], [8, 3]]);
    expect(tabelBelum[4]).toEqual(["Nilai batas tunggu Pembayaran ke skor", `p95 skor belum diukur, dan ${anggaran} ms adalah anggaran yang dibandingkan dengan p95, bukan batas tunggu`, "Belum dijadwalkan"]);
  });
  test("kartu Cek diri: lima kartu, tanya sama dengan soal di halaman", () => {
    const kartu = kartuSemua.filter((x) => x.halaman === "t6-m57");
    expect(kartu.map((x) => x.id)).toEqual([1, 2, 3, 4, 5].map((n) => `t6-m57-${n}`));
    const soal = [...badan.matchAll(/^\*\*(\d)\.\*\* (.+)$/gm)].map((m) => m[2]!);
    expect(soal).toHaveLength(5);
    kartu.forEach((k, i) => { expect(k.tanya).toBe(soal[i]!); expect(k.url).toBe(h.path!.replace(/\.md$/, "/")); });
    expect(kartu[0]!.jawab).toContain("1,40 kali");
    expect(kartu[1]!.jawab).toContain(`${nPanggilan} × ${jeda} = ${batasBawah} ms`);
  });
  test("istilah: tak ada kata berarti ganda, fitur selalu ringkasan data skor, dan replika atau replica tidak dipakai untuk salinan", () => {
    const teks = [halaman, JSON.stringify(rantaiMentah), JSON.stringify(banding)].join("\n");
    for (const k of ["token", "router", "client", "log", "nonce", "replika", "replica", "penerbit", "service mesh", "sharding", "on-call", "jalan beraspal"]) {
      expect(teks.match(new RegExp(`(?<![\\w-])${k}(?![\\w-])`, "gi")) ?? [], `kata dilarang: ${k}`).toEqual([]);
    }
    expect(coba).toContain("Judul widget menyebut tombol itu fitur. Di luar widget, fitur selalu berarti ringkasan data yang dipakai skor.");
    expect(baca("situs/lama/widgets/banding.js")).toContain("Pilih fitur, lihat siapa yang mengerjakannya");
    expect(coba).toContain("Satu panggilan di halaman ini adalah satu kirim ke queue atau satu ambil dari queue, dan broker adalah program yang menyimpan queue itu. Permintaan skor dari Pembayaran sama di tiap bentuk, jadi tidak ikut dihitung.");
    expect(panggilan[lJedaNol]).toBe("# Panggilan dari client ke pintu masuk (satu POST per transaksi) sama di kedua versi dan tidak ikut dihitung di bawah.");
    expect(badan).toContain(`jadi alasan menolaknya di ADR 67 bukan latensi. Bila ketiganya dipanggil bersamaan, batas bawahnya turun ke ${jeda} ms (Hitungan atas Asumsi, Tidak dijalankan).`);
    expect(coba).toContain("Kata sesudah Asumsi menyebut asalnya: *desain* dari ADR 67, *produk* dari PRD v6, *cerita* atau *naskah* dari cerita, dan *lab* dari lab Tahap 5.");
    // hanya kata yang diartikan di sana yang boleh mengikuti "Asumsi" di dalam kurung
    expect([...new Set([...badan.matchAll(/\(Asumsi ([a-z]+)/g)].map((m) => m[1]!))].sort()).toEqual(["cerita", "desain", "lab", "naskah", "produk"]);
    expect(badan).toContain("Di baris kedua satu panggilan berarti satu permintaan HTTP dan jawabannya, karena bentuk itu tidak memakai queue.");
  });
  test("himpunan nomor: ADR, Tahap, milidetik, dan detik yang disebut hanya yang punya sumber di halaman ini", () => {
    const himpunan = (pola: RegExp, teks: string): string[] => [...new Set([...teks.matchAll(pola)].map((m) => m[1]!))].sort((x, y) => angka(x) - angka(y));
    const semua = [halaman, JSON.stringify(rantaiMentah), JSON.stringify(banding)].join("\n");
    const adr = [dari("t4-modul"), dari("t5-read-replica"), dari("t5-service"), dari("t5-onprem"), dari("t6-m53"), dari("t6-residensi"), h].map((x) => String(x.adr![0]));
    expect(himpunan(/\bADR (\d+)/g, semua)).toEqual(adr);
    expect(himpunan(/\bTahap (\d)/g, semua)).toEqual(["5", "6"]);
    expect(himpunan(/(\d+(?:,\d+)?) ms\b/g, semua)).toEqual(["0", tulis(anggaran / nPanggilan, 2), String(jeda), String(3 * jeda), String(anggaran), String(batasBawah), String(batasBawah * 2), String(p95)]);
    expect(himpunan(/(\d+) detik\b/g, semua)).toEqual([mMati[1]!, String(batasUmur)]);
    expect(himpunan(/(\d+) menit\b/g, badan)).toEqual([String(menitBatch)]);
    expect(himpunan(/(\d+(?:,\d+)?) kali\b/g, semua)).toEqual(["1,3", "1,40", "1,85", "2", "2,4", "2,8"]);
  });
  test("sorot banding: rantai menyorot ketiga service dan queue, satu proses menyorot proses skor dan salinannya", () => {
    const s = (o: string): string[][] => banding.fitur.map((f) => f.sorot[o]!);
    const rantai = ["akun", "perangkat", "riwayat", "queue"];
    expect(s("rantai")).toEqual([rantai, rantai, rantai, ["data"], ["riwayat", "queue"]]);
    expect(s("proses")).toEqual([["skor", "salinan"], ["skor", "salinan"], ["skor", "salinan", "event"], ["salinan", "event"], ["salinan", "domain"]]);
  });
  test("ID riset, nomor keputusan, dan nomor PR tidak tampil di halaman, rantai, widget, dan kartu", () => {
    const teks = [halaman, JSON.stringify(rantaiMentah), JSON.stringify(banding), JSON.stringify(kartuSemua.filter((x) => x.halaman === "t6-m57"))].join("\n");
    expect(teks).not.toMatch(/\bR\d-\d+\b/);
    expect(teks).not.toMatch(/\bkeputusan \d{3,4}\b/i);
    expect(teks).not.toMatch(/#\d{3}\b/);
  });
  test("label: tiap kalimat 'Rekaman lab' menyebut Tahap 5, dan tak satu pun angka cerita berlabel rekaman", () => {
    const kalimat = badan.split("\n").flatMap((b) => b.split(SPLIT)).filter((k) => k.includes("Rekaman lab"));
    expect(kalimat.length).toBeGreaterThan(10);
    for (const k of kalimat) expect(k, `Rekaman lab tanpa tahap: ${k.slice(0, 90)}`).toMatch(/Tahap 5/);
    for (const k of kalimat) expect(k).not.toMatch(/41%|140 ms|1,85|tagihan/i);
    expect(coba).toContain("- **Hitungan:** angka yang dihitung dari angka lain di halaman ini. Labelnya ikut masukan yang paling lemah.");
    expect(coba).toContain("- **Penalaran:** kesimpulan dari sumber atau angka di halaman, bukan hasil ukuran.");
  });
  test("adegan Gejala tanpa kalimat definisi: empat paragraf adegan dan dua catatan berawalan bintang", () => {
    const isi = bagianHalaman("### Gejala\n", '<details class="question">').replace("### Gejala\n", "").trim();
    const paragraf = isi.split("\n\n").map((x) => x.trim()).filter((x) => x !== "");
    const adegan = paragraf.filter((x) => !x.startsWith("*"));
    expect(adegan).toHaveLength(4);
    for (const x of adegan) for (const k of x.split(/(?<=[.!?])\s+/)) expect(k, `definisi di adegan: ${k}`).not.toMatch(/\b(adalah|yaitu|disebut|artinya|berarti|maksudnya|merupakan)\b/);
    expect(paragraf.filter((x) => x.startsWith("*")).map((x) => x.match(/^\*[^*]+\*/)![0])).toEqual(["*Angka cerita (Ilustrasi):*", "*Dua istilah di cerita:*"]);
  });
});

describe("arah, pelaku, dan label: mutan tinjauan (keputusan 1745) yang lolos tanpa kunci baris karena hitungan katanya tetap", () => {
  // Sumber tiap kalimat: naskah baris M57 dan ADR 67 (pelaku, dugaan, arah), panggilan.txt dan latensi.txt (jeda, memori), R6-151 sampai R6-153 (arah salinan).
  test("adegan dan dugaan: siapa tahu apa, dan arti dua istilah", () => {
    expect(badan).toContain("Kirana bisa menjelaskan isi skornya. Ia belum bisa menjelaskan kenapa biayanya naik.");
    expect(badan).toContain(`p95 adalah waktu yang dilewati ${100 - 95}% skor paling lambat. Label biaya adalah nama tim yang ditempel pada tiap server, database, atau queue`);
    expect(badan).toContain("Dugaan Dewi dekat dengan jawabannya. ADR 67 juga memakai salinan data, tetapi letaknya di proses yang menghitung skor, bukan di tiap service.");
    expect(badan).toContain("Pod tambahan menolong bila skor menunggu giliran. Lab mengirim satu transaksi pada satu waktu, jadi tidak ada giliran di sana, dan batas bawah waktunya tetap datang dari jumlah panggilan.");
    expect(badan).toContain("Rekaman ini juga tidak menjelaskan angka 140 ms di cerita");
    expect(badan).toContain("jadi skornya ikut dipecah menjadi tiga service (Ilustrasi)");
    expect(badan).toContain("Pod tambahan juga menambah tagihan tanpa menambah transaksi (Penalaran, Tidak dijalankan).");
  });
  test("arah salinan: penerima yang menyimpan, ledger memeriksa sebelum uang bergerak, layar app cepat dan datanya tertinggal", () => {
    expect(barisRiset("R6-153")).toMatch(/\| Martin Fowler, "What do you mean by 'Event-Driven'\?" .*penerima memperbarui salinannya sendiri dari event sehingga tidak perlu menghubungi sistem sumber/);
    expect(badan).toContain("penerima menyimpan salinannya sendiri supaya tidak perlu memanggil sumbernya.");
    expect(badan).toContain("4. Ledger tetap memeriksa saldo sebelum uang bergerak.");
    expect(badan).toContain("Layarnya cepat, dan datanya bisa tertinggal.");
    expect(aturan[2]).toContain("jumlah pod-nya tetap boleh bertambah.");
    expect(aturan[1]).toContain("biaya tanpa label dilaporkan sebagai barisnya sendiri (Asumsi desain)");
    expect(opsi[3]![2]).toBe("Data selalu terbaru, tanpa salinan");
  });
  test("alasan dan pre-mortem: B bila umur salinan tidak bisa diterima, jeda antar host belum diukur, dan sebab tiap kegagalan", () => {
    expect(kenapa).toContain(`B menjadi pilihan bila umur ${batasUmur} detik tidak bisa diterima.`);
    expect(kenapa).toContain("Jeda antar host yang sebenarnya belum diukur.");
    expect(kenapa).toContain("Pihak ketiga yang berjalan di dalam wilayah itu tidak dinilai di halaman ini.");
    expect(kenapa).toContain("Yang digabung hanya skor, yang dirilis satu tim.");
    expect(kasus).toContain("data yang berpindah antar komponen, dengan banyaknya panggilan ke penyimpanan frame sebagai penyebab");
    expect(preMortem).toContain("Domain yang mati dan domain yang sepi sama-sama tidak mengirim event.");
    expect(preMortem).toContain("dan tim Risiko menjadi pemilik data domain lain tanpa memutuskannya");
    expect(preMortem).toContain("Biaya per transaksi ditulis sekali sebagai Asumsi dan tidak pernah diganti tagihan.");
  });
  test("Cek diri dan daftar periksa: arah tiap jawaban dan labelnya", () => {
    expect(cekDiri).toContain("(Asumsi desain). Setuju semua membuka pintu bagi siapa pun yang bisa membuat salinan mati, dan tolak semua menghentikan pembayaran (Penalaran).");
    expect(cekDiri).toContain("Memperbaiki skor saja belum cukup (Hitungan atas Ilustrasi).");
    expect(cekDiri).toContain("dan transaksi dikirim satu per satu (Rekaman lab Tahap 5, jeda buatan).");
    expect(cekDiri).toContain(`dan menjadi pilihan bila umur salinan ${batasUmur} detik tidak bisa diterima (Penalaran).`);
    expect(badan).toContain("- [ ] Jalur skor tidak memanggil service lain saat transaksi berjalan.");
    expect(badan).toContain("- [ ] Tidak ada keputusan saldo yang membaca salinan fitur.");
    // jawaban kartu diturunkan dari halaman, jadi keduanya tidak bisa berbeda
    const kartu = kartuSemua.filter((x) => x.halaman === "t6-m57");
    for (const k of kartu) expect(cekDiri.replace(/\s+/g, " ")).toContain(k.jawab);
  });
  test("noscript dan widget: label per kalimat, letak simpul, dan arah pengisian salinan", () => {
    expect(coba).toContain(`di atas anggaran ${anggaran} ms (Rekaman lab Tahap 5). Biaya: tiga service membayar rantai panggilan, dan satu proses membayar pengisian salinan (Penalaran).`);
    expect(coba).toContain("(Rekaman lab Tahap 5 untuk 6 dan 0, Hitungan atas Asumsi untuk per detik)");
    const sub = Object.fromEntries(banding.opsi.flatMap((o) => o.baris.flat().map((s) => [`${o.id}.${s.id}`, s.sub])));
    expect(sub["rantai.riwayat"]).toBe("menambah riwayat, menghitung skor");
    expect(layanan).toContain("h := skor.Hitung(*p.Akun, *p.Perangkat, f, p.Permintaan.NominalRupiah)");
    expect(sub["rantai.queue"]).toBe("satu kirim dan satu ambil tiap service");
    expect(sub["proses.event"]).toBe("mengisi salinan sebelum skor diminta");
    expect(banding.opsi.map((o) => o.judulBaris)).toEqual([["", "Di antara service"], ["", "Di luar jalur skor"]]);
    expect(banding.fitur[0]!.catatan.proses).toContain("jadi satu pembacaan salinan dari database per skor tidak ikut dihitung");
    expect(banding.fitur[3]!.catatan.rantai).toBe("Tiap service membaca datanya sendiri, jadi datanya yang terbaru (Penalaran, Tidak dijalankan).");
    expect(banding.fitur[4]!.catatan.proses).toContain("Skor tetap keluar dari salinan yang makin tua.");
    expect(DataRantai.parse(rantaiMentah).baris[0]!.simpul[0]!.sub).toBe("bulan lalu lawan bulan sebelumnya");
  });
  test("bacaan lanjut: tiap judul menunjuk alamat yang sama dengan kutipannya, dan tautan di dua baris revisi benar", () => {
    const lanjut = badan.slice(badan.indexOf("### Bacaan lanjut"));
    for (const [judul, ekor] of [["What is FinOps?", "what-is-finops/"], ["FinOps Principles", "principles/"], ["Unit Economics", "unit-economics/"], ["Allocation", "allocation/"]] as const) {
      expect(lanjut).toMatch(new RegExp(`- \\[FinOps Foundation: ${judul.replace("?", "\\?")}\\]\\(https://www\\.finops\\.org/[a-z/-]*${ekor}\\)`));
      expect(badan.slice(0, badan.indexOf("### Bacaan lanjut"))).toMatch(new RegExp(`\\[${judul.replace("?", "\\?")}\\]\\(https://www\\.finops\\.org/[a-z/-]*${ekor}\\)`));
    }
    expect(badan).toContain("[[t6-tim-infra]] menulis siapa yang berjaga dan siapa pemilik tiap service. [[t6-adr-69]] menulis pengukuran yang belum ada, termasuk jaringan antar host");
    expect(naskah).toContain("jaringan antar wilayah dan antar host, request berurutan per layar");
    expect(tabelBelum.slice(2).map((r) => r[2])).toEqual(["Belum dijadwalkan", "[[t6-adr-69]]", "Belum dijadwalkan", "Belum dijadwalkan", "Belum dijadwalkan", "Belum dijadwalkan"]);
    expect(tabelBelum[6]![1]).toContain("Batas nominal rendah tidak menangkap pola transfer kecil seperti di [[t6-residensi]].");
    expect(barisRiset("R6-154")).toContain("5.13 (ADR 50 aturan 7, aturan 8, dan kelima baris Kapan salah), 5.1 (aturan Pak Hadi v5), 5.5 (ADR 46 aturan 2)");
  });
});

// --- lapis 2: kunci per baris, sidik kata penentu, struktur, angka, dan label
const KATA = ["tidak", "bukan", "belum", "hanya", "tanpa", "sesudah", "sebelum", "juga", "setiap", "semua", "lebih dari", "paling sedikit", "paling banyak", "selalu", "sama", "sampai", "tetap", "tiap", "satu", "dua", "tiga", "empat", "lima", "enam", "delapan", "sepuluh", "atau", "dan", "kecuali", "saja", "baru", "masih", "kurang", "cukup", "ya", "karena", "jadi", "bila", "saat", "bisa", "boleh", "harus", "mungkin", "diukur", "direkam", "dijalankan", "dihitung", "ditolak", "ditulis", "naik", "turun", "menambah", "di atas", "di bawah", "di luar", "jauh", "biasanya", "banyak", "sekali", "berurutan", "bulan", "detik", "menit", "ms", "kali", "sebelumnya", "sesudahnya", "kenaikan", "kenaikannya", "salinannya", "rendah", "tinggi", "asli"];
const sidikKata = (teks: string, daftar: string[]): Record<string, number> =>
  Object.fromEntries(daftar.map((k) => [k, (teks.toLowerCase().match(new RegExp(`(?<![\\w-])${k}(?![\\w-])`, "g")) ?? []).length]));
const nilaiString = (x: unknown, keluar: string[] = []): string[] => {
  if (typeof x === "string") keluar.push(x);
  else if (Array.isArray(x)) for (const y of x) nilaiString(y, keluar);
  else if (x && typeof x === "object") for (const y of Object.values(x)) nilaiString(y, keluar);
  return keluar;
};
const tekstual = (x: unknown, keluar: string[] = []): string[] => {
  if (typeof x === "string") keluar.push(x);
  else if (Array.isArray(x)) for (const y of x) tekstual(y, keluar);
  else if (x && typeof x === "object") for (const [k, y] of Object.entries(x)) { keluar.push(`#${k}`); tekstual(y, keluar); }
  else if (typeof x === "number" || typeof x === "boolean") keluar.push(`=${String(x)}`);
  return keluar;
};
const angkaDari = (t: string): string[] => [...t.replace(/\]\([^)]*\)/g, "]").matchAll(/(?<![\w.])\d+(?:[.,]\d+)*(?!\w)/g)].map((m) => m[0]);
const SPLIT = /(?<=[.!?])\s+(?=[A-Z0-9"(\[*_`])/;
const barisIsi = badan.split("\n").filter((b) => b.trim() !== "");
const prosa = barisIsi.filter((b) => !b.startsWith("<Snippet"));
const awalanBaris = (b: string): string => b.split(/\s+/).slice(0, 7).join(" ");
const struktur = barisIsi.map((b) => {
  if (b.startsWith("#")) return b.match(/^#+/)![0];
  if (b.startsWith("|")) return `|:${b.split("|").length - 2}`;
  if (b.startsWith("<")) return b.match(/^<\/?[A-Za-z]+/)![0];
  const n = b.split(SPLIT).length;
  if (b.startsWith("- ")) return `-:${n}`;
  if (/^\d+\. /.test(b)) return `${b.match(/^\d+/)![0]}.:${n}`;
  if (/^\*\*\d+\.\*\*/.test(b)) return `**${b.match(/\d+/)![0]}**:${n}`;
  return `p:${n}`;
});
const kartuM57 = kartuSemua.filter((x) => x.halaman === "t6-m57");
const NAMA = ["pak hadi", "bayu", "dewi", "nadia", "kirana", "tim risiko", "platform", "ledger", "marcin", "kolny", "prime video", "martin", "fowler", "finops", "akun", "perangkat", "riwayat", "queue", "broker", "event", "salinan", "fitur", "proses", "service", "domain", "wilayah", "negara", "pod", "cache", "label", "biaya", "transaksi", "panggilan", "skor", "anggaran", "tagihan"];
const sidikSekarang = {
  label: {
    rekamanLab: (halaman.match(/Rekaman lab/g) ?? []).length, tidakDijalankan: (halaman.match(/Tidak dijalankan/g) ?? []).length, asumsi: (halaman.match(/Asumsi/g) ?? []).length,
    hitungan: (halaman.match(/Hitungan/g) ?? []).length, ilustrasi: (halaman.match(/Ilustrasi/g) ?? []).length, penalaran: (halaman.match(/Penalaran/g) ?? []).length,
    tanggal: (halaman.match(/2026-12-24/g) ?? []).length,
  },
  halaman: sidikKata(halaman, KATA), rantai: sidikKata(nilaiString(rantaiMentah).join("\n"), KATA), banding: sidikKata(nilaiString(banding).join("\n"), KATA),
  nama: sidikKata(halaman, NAMA), tautan: [...badan.matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => m[1]!).join(" "),
  awalan: h16(prosa.map(awalanBaris).join("\n")),
  snippet: badan.split("\n").filter((b) => b.startsWith("<Snippet")).map(h16),
  struktur: struktur.join(" "), angka: prosa.flatMap((b) => angkaDari(b)).join(" "),
  tabel: badan.split("\n").filter((b) => b.startsWith("|")).map(h16),
  riset: ["R6-150", "R6-151", "R6-152", "R6-153", "R6-154"].map((id) => h16(barisRiset(id))),
  berkas: { rantai: h16(JSON.stringify(rantaiMentah)), banding: h16(JSON.stringify(banding)), kartu: h16(JSON.stringify(kartuM57)), frontmatter: h16(halaman.split("\n---\n")[0]!) },
};
const sekarang = {
  halaman: halaman.split("\n").filter((b) => b.trim() !== ""),
  json: { rantai: tekstual(rantaiMentah), banding: tekstual(banding), kartu: tekstual(kartuM57) },
};

if (process.env.PERBARUI_KUNCI === "1") {
  const isi = `// Dihasilkan dari file saat ini oleh PERBARUI_KUNCI=1 (lihat m57-biaya-per-transaksi.halaman.test.ts). Ubah hanya sesudah membaca perbedaannya.\n` +
    `export const SIDIK = ${JSON.stringify(sidikSekarang)};\n` +
    `export const KALIMAT_TERKUNCI: string[] = ${JSON.stringify(sekarang.halaman, null, 1)};\n` +
    `export const KUNCI_JSON: Record<string, string[]> = ${JSON.stringify(sekarang.json, null, 1)};\n`;
  fs.writeFileSync(path.join(__dirname, "m57-biaya-per-transaksi.halaman.nilai.ts"), isi);
}

describe("kunci kalimat: teks halaman, diagram, widget, dan kartu terkunci per baris (lapis 2)", () => {
  (tanpaKunci ? test.skip : test)("setiap baris halaman sama dengan yang dikunci, dalam urutan yang sama", () => {
    expect(sekarang.halaman).toEqual(KALIMAT_TERKUNCI);
  });
  (tanpaKunci ? test.skip : test)("setiap string dan angka diagram, widget, dan kartu sama dengan yang dikunci", () => {
    expect(sekarang.json).toEqual(KUNCI_JSON);
  });
});

describe("penutup celah mutasi tanpa kunci: label, kata penentu, struktur, angka, tabel, riset, dan berkas", () => {
  (tanpaSidik ? test.skip : test)("jumlah label per jenis: Asumsi tidak naik menjadi Rekaman lab, dan tanggal buka tidak bergeser", () => {
    expect(sidikSekarang.label).toEqual(SIDIK.label);
  });
  (tanpaSidik ? test.skip : test)("sidik kata penentu halaman, diagram, dan widget", () => {
    expect(sidikSekarang.halaman).toEqual(SIDIK.halaman);
    expect(sidikSekarang.rantai).toEqual(SIDIK.rantai);
    expect(sidikSekarang.banding).toEqual(SIDIK.banding);
    expect(sidikSekarang.nama).toEqual(SIDIK.nama);
  });
  (tanpaSidik ? test.skip : test)("sidik tautan, awalan baris, struktur, angka prosa, tabel per baris, baris riset, dan berkas JSON serta frontmatter", () => {
    expect(sidikSekarang.tautan).toBe(SIDIK.tautan);
    expect(sidikSekarang.awalan).toBe(SIDIK.awalan);
    expect(sidikSekarang.snippet).toEqual(SIDIK.snippet);
    expect(sidikSekarang.struktur).toBe(SIDIK.struktur);
    expect(sidikSekarang.angka).toBe(SIDIK.angka);
    expect(sidikSekarang.tabel).toEqual(SIDIK.tabel);
    expect(sidikSekarang.riset).toEqual(SIDIK.riset);
    expect(sidikSekarang.berkas).toEqual(SIDIK.berkas);
  });
});

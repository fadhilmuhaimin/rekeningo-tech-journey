// Penjaga halaman 6.7 (keputusan 1734 sampai 1737): angka, hitungan, ID, nomor ADR, tautan, label sumber, rentang Snippet, klaim negatif,
// diagram Rantai t6-m56-inti.json, data widget t6-m56-banding.json, kartu Cek diri, dan baris riset di m56-jurnal-tukar.mdx.
// Nilai diturunkan dari naskah Tahap 6 (baris M56, ADR 65, peta halaman), registry, halaman yang dikutip (2.7, 2.8, 5.21, 5.30, 6.1, 6.2), kode
// labs/b3-ledger/schema.sql, rekaman labs/b3-ledger/output/invarian.txt dan labs/t5-cicilan/output/crash.txt, serta baris riset. Angka tukar dihitung
// ulang dengan bilangan bulat dari dua masukan naskah: Rp100.000 dan kurs 10.350. Dua lapis: (1) nilai turunan dan kalimat berangka diperiksa terhadap
// sumbernya; (2) kata halaman, JSON, dan kartu dikunci per baris di m56-jurnal-tukar.halaman.nilai.ts. Lapis 2 bisa dimatikan (TANPA_KUNCI=1,
// TANPA_SIDIK=1) untuk mutasi tanpa kunci, dan dibuat ulang sesudah teks sengaja diubah: PERBARUI_KUNCI=1 vitest run src/lib/m56-jurnal-tukar.halaman.test.ts.
// Penjaga tidak menangkap SALAHNYA kalimat yang terkunci. Halaman ini tanpa lab: tukar, kurs, akun likuiditas, akun selisih pembulatan, dan saga lintas
// database tidak direkam. Yang direkam hanya penolakan jurnal tidak seimbang (Tahap 2) dan referensi unik (Tahap 5), masing-masing di satu database.
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { describe, expect, test } from "vitest";
import rantaiMentah from "../../data/diagram/t6-m56-inti.json";
import registry from "../../data/cerita.json";
import { DataRantai } from "./rantai";
import { daftarBlok, cekTemplat } from "./blok";
import { KALIMAT_TERKUNCI, KUNCI_JSON, SIDIK } from "./m56-jurnal-tukar.halaman.nilai";

const akar = path.resolve(__dirname, "../../..");
const terlacak: Set<string> | null = (() => {
  try {
    return new Set(execSync("git ls-files", { cwd: akar, maxBuffer: 1 << 26 }).toString().split("\n"));
  } catch {
    return null;
  }
})();
const baca = (rel: string): string => {
  // berkas baru milik PR ini belum terlacak sebelum commit; sesudahnya semua berkas yang dibaca harus terlacak
  if (terlacak && process.env.CI) expect(terlacak.has(rel), `tes membaca berkas yang tidak terlacak git: ${rel}`).toBe(true);
  expect(fs.existsSync(path.join(akar, rel)), `berkas tidak ada: ${rel}`).toBe(true);
  return fs.readFileSync(path.join(akar, rel), "utf8");
};
interface Banding {
  judul: string;
  opsi: { id: string; nama: string; baris: { id: string; label: string; sub?: string }[][]; judulBaris?: string[] }[];
  fitur: { label: string; sorot: Record<string, string[]>; catatan: Record<string, string>; nada?: Record<string, string> }[];
}
interface H { id: string; judul: string; label?: string; tahap: number | string; nomor?: string; ada?: boolean; jenis?: string; inti?: boolean; menit?: number; prasyarat?: string[]; peran?: string[]; adr?: number[]; path?: string }
interface Kartu { id: string; halaman: string; judul: string; url: string; tanya: string; jawab: string }

const halaman = baca("situs/src/content/docs/tahap-6/m56-jurnal-tukar.mdx");
const badan = halaman.slice(halaman.indexOf("<Blok"));
const frontmatter = halaman.split(/^---\n/m)[1]!;
const banding = JSON.parse(baca("situs/lama/widgets/data/t6-m56-banding.json")) as Banding;
const naskah = baca("plan/CERITA-TAHAP-6.md");
const riset6 = baca("plan/RISET-TAHAP-6.md");
const schemaBaris = baca("labs/b3-ledger/schema.sql").split("\n");
const invarianBaris = baca("labs/b3-ledger/output/invarian.txt").split("\n");
const crashBaris = baca("labs/t5-cicilan/output/crash.txt").split("\n");
const hal27 = baca("situs/src/content/docs/tahap-2/ledger.mdx");
const hal28 = baca("situs/src/content/docs/tahap-2/adr-ledger.mdx");
const hal521 = baca("situs/src/content/docs/tahap-5/batch-tahan-crash.mdx");
const hal530 = baca("situs/src/content/docs/tahap-5/sengaja-belum.mdx");
const hal61 = baca("situs/src/content/docs/tahap-6/prd-v6.mdx");
const hal62 = baca("situs/src/content/docs/tahap-6/fitur-ke-teknis.mdx");
const kartuSemua = JSON.parse(baca("situs/lama/widgets/data/kartu.json")) as Kartu[];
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
const pecahBaris = (b: string): string[] => b.split("|").slice(1, -1).map((x) => x.trim());
const barisRiset = (id: string): string => riset6.split("\n").find((b) => b.startsWith(`| ${id} |`)) ?? "";
const hitung = (teks: string, potong: string): number => teks.split(potong).length - 1;
const tabelDari = (teks: string, awalan: string): string[][] => {
  const i = teks.indexOf(awalan);
  if (i < 0) throw new Error(`tabel tidak ada: ${awalan}`);
  const keluar: string[][] = [];
  for (const b of teks.slice(i).split("\n")) { if (!b.startsWith("|")) break; keluar.push(pecahBaris(b)); }
  return keluar;
};
const nomorBaris = (baris: string[], pola: RegExp): number => {
  const i = baris.findIndex((b) => pola.test(b));
  if (i < 0) throw new Error(`${pola} tidak ditemukan`);
  return i + 1;
};
const bagianDi = (baris: string[], n: number): string => {
  for (let i = n - 1; i >= 0; i--) { const m = baris[i]!.match(/^# --- ([A-G])\./); if (m) return m[1]!; }
  throw new Error(`bagian untuk baris ${n} tidak ditemukan`);
};
// angka Indonesia: titik ribuan, koma desimal, tanda minus tipografis
const rb = (n: number): string => (n < 0 ? "−" : "") + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const tanda = (n: number): string => (n > 0 ? "+" : "") + rb(n);
const nilaiAngka = (s: string): number => { const t = s.replace(/\./g, "").replace("−", "-").replace("+", "").replace(",", "."); return t === "" ? 0 : Number(t); };
const bulat = (x: number, d = 0): number => Math.floor(x * 10 ** d + 0.5 + 1e-9) / 10 ** d;
const potongDesimal = (pembilang: number, penyebut: number, d: number): string => {
  // hasil bagi dipotong, bukan dibulatkan, dengan bilangan bulat
  const q = (BigInt(pembilang) * 10n ** BigInt(d)) / BigInt(penyebut);
  const s = q.toString().padStart(d + 1, "0");
  return `${s.slice(0, -d)},${s.slice(-d)}`;
};
const KATA_BILANGAN: Record<number, string> = { 2: "dua", 3: "tiga", 4: "empat", 5: "lima", 9: "sembilan" };
const kata = (n: number): string => { const k = KATA_BILANGAN[n]; if (!k) throw new Error(`kata bilangan ${n}`); return k; };
const besar = (s: string): string => s.replace(/^./, (c) => c.toUpperCase());
const bagianBlok = (nama: string): string => {
  const i = badan.indexOf(`<Blok nama="${nama}"`);
  return badan.slice(i, badan.indexOf("</Blok>", i));
};

// --- masukan naskah
const kolomM56 = pecahBaris(naskah.split("\n").find((b) => b.startsWith("| M56 |")) ?? "");
const [, mingguTeks, gejala, dikira, sebenarnya] = kolomM56 as [string, string, string, string, string];
const minggu = Number(mingguTeks);
const kolomAdr65 = pecahBaris(naskah.split("\n").find((b) => b.startsWith("| 65 |")) ?? "");
const [, keputusan65, opsi65, salah65] = kolomAdr65 as [string, string, string, string];
const KIRIM = nilaiAngka(cari(/Budi mengirim Rp([\d.]+) ke Citra/, gejala, "jumlah kirim")[1]!);
const KURS = nilaiAngka(cari(/kurs ([\d.]+) = 9,66184/, sebenarnya, "kurs")[1]!);
const JURNAL = nilaiAngka(cari(/menemukan ([\d.]+) jurnal tukar/, gejala, "jumlah jurnal")[1]!);
const RATA = nilaiAngka(cari(/rata-rata Rp([\d.]+)/, gejala, "rata-rata")[1]!);
const DIGIT = Number(cari(/pustaka decimal (\d+) digit/, dikira, "digit pustaka")[1]);
const AMBANG = nilaiAngka(cari(/Rp([\d.]+) per hari/, salah65, "ambang")[1]!);
const EKSPONEN = 2; // mata uang negara kedua memakai dua desimal: Asumsi desain yang ditulis di halaman, 9,66 satuan = 966 unit
const UNIT = 10 ** EKSPONEN;
// kurs pembilang (rupiah) per UNIT unit terkecil: tujuan ke bawah, nilai balik ke atas
const tukar = (kirim: number, kurs: number): { unit: number; tepat: number; balik: number; sisa: number } => {
  const unit = Math.floor((kirim * UNIT) / kurs);
  const balik = Math.ceil((unit * kurs) / UNIT);
  return { unit, tepat: (unit * kurs) / UNIT, balik, sisa: kirim - balik };
};
// arah sebaliknya: unit negara kedua menjadi rupiah, dengan aturan yang sama (tujuan ke bawah, nilai balik ke atas)
const tukarBalik = (unit: number, kurs: number): { rupiah: number; tepat: number; balik: number; sisa: number } => {
  const rupiah = Math.floor((unit * kurs) / UNIT);
  const balik = Math.ceil((rupiah * UNIT) / kurs);
  return { rupiah, tepat: (unit * kurs) / UNIT, balik, sisa: unit - balik };
};
const T = tukar(KIRIM, KURS);
const SATUAN = `${Math.floor(T.unit / UNIT)},${String(T.unit % UNIT).padStart(EKSPONEN, "0")}`;
const KURS_BARU = nilaiAngka(cari(/Saat kurs menjadi ([\d.]+), tampilannya/, badan, "kurs kedua di halaman")[1]!);
const NILAI_BARU = (T.unit * KURS_BARU) / UNIT;
const h = dari("t6-m56");

// --- baris kode dan rekaman
const lKolom = nomorBaris(schemaBaris, /^ {2}jumlah {4}bigint/);
const lAturan = nomorBaris(schemaBaris, /SELECT count\(\*\), coalesce\(sum\(jumlah\), 0\) INTO n, total/);
const lTolak = nomorBaris(invarianBaris, /^ERROR: {2}jurnal \d+ tidak seimbang: 2 posting/);
const lReferensi = nomorBaris(crashBaris, /violates unique constraint "jurnal_referensi_key"/);

describe("angka cerita dan hitungan tukar: dihitung ulang dari Rp100.000 dan kurs 10.350 di naskah", () => {
  test("masukan naskah: minggu 15, Rp100.000, kurs 10.350, 8.213 jurnal, rata-rata Rp19, 31 digit, ambang Rp1.000.000", () => {
    expect([minggu, KIRIM, KURS, JURNAL, RATA, DIGIT, AMBANG]).toEqual([15, 100000, 10350, 8213, 19, 31, 1000000]);
    expect(T).toEqual({ unit: 966, tepat: 99981, balik: 99981, sisa: RATA });
    expect(sebenarnya).toContain(`→ ${SATUAN} satuan; ${SATUAN} × ${rb(KURS)} = ${rb(T.balik)}, sisa Rp${T.sisa}`);
    expect(gejala).toContain("jurnal tukar dengan empat posting dan mengecualikannya dari aturan \"jumlah posting nol\"");
    expect(gejala).toContain("(Ilustrasi)");
  });
  test("gejala: tiga paragraf adegan tanpa kalimat definisi, angka dari naskah, dan satu catatan label", () => {
    const awal = badan.indexOf("### Gejala\n") + "### Gejala\n".length;
    const paragraf = badan.slice(awal, badan.indexOf('<details class="question">')).trim().split("\n\n");
    expect(paragraf).toHaveLength(4);
    expect(paragraf[0]).toBe(`Minggu ${minggu}. Budi mengirim Rp${rb(KIRIM)} ke Citra, yang kini memakai Rekeningo di negara kedua. Citra menerima ${SATUAN} satuan uang negara itu.`);
    expect(paragraf[1]).toBe("Tim Wilayah menulis tukar itu sebagai satu jurnal dengan empat posting. Aturan jumlah nol menolaknya, jadi mereka mengecualikan jurnal tukar dari aturan itu.");
    expect(paragraf[2]).toBe(`Seminggu kemudian Pak Hadi memeriksa ledger. Ia menemukan ${rb(JURNAL)} jurnal tukar yang jumlah postingnya bukan nol, rata-rata Rp${RATA}. Tidak ada akun yang memegang selisihnya.`);
    for (const x of paragraf.slice(0, 3)) expect(x).not.toMatch(/\b(adalah|yaitu|disebut|artinya|berarti|maksudnya|merupakan)\b/);
    expect(paragraf[3]).toContain(`*Angka cerita (Ilustrasi):* minggu, Rp${rb(KIRIM)}, ${SATUAN} satuan, ${rb(JURNAL)} jurnal, dan Rp${RATA} berasal dari naskah, bukan dari rekaman.`);
  });
  test("tabel jurnal versi pertama: kolom rupiah berjumlah −19, kolom negara kedua 0, dan jumlah polosnya −19", () => {
    const t = tabelDari(badan, "| Buku di jurnal versi pertama |");
    expect(t).toHaveLength(7);
    expect(t[0]).toEqual(["Buku di jurnal versi pertama", "Rupiah", "Negara kedua (unit terkecil)"]);
    const isi = t.slice(2, 6);
    expect(isi.map((r) => r[0])).toEqual(["Budi", "Akun likuiditas rupiah", "Akun likuiditas negara kedua", "Citra"]);
    expect(isi.map((r) => r[1])).toEqual([rb(-KIRIM), tanda(T.balik), "", ""]);
    expect(isi.map((r) => r[2])).toEqual(["", "", rb(-T.unit), tanda(T.unit)]);
    const rupiah = isi.reduce((a, r) => a + nilaiAngka(r[1]!), 0);
    const kedua = isi.reduce((a, r) => a + nilaiAngka(r[2]!), 0);
    expect(t[6]).toEqual(["Jumlah", rb(rupiah), rb(kedua)]);
    expect([rupiah, kedua]).toEqual([-RATA, 0]);
    expect(badan).toContain(`Posting likuiditas rupiah dihitung dari uang yang Citra terima, yaitu ${T.unit} × ${rb(KURS)} ÷ ${UNIT} = ${rb(T.balik)}. Budi membayar ${rb(KIRIM)}, jadi sisi rupiah kurang ${T.sisa} dan tidak ada buku yang mencatatnya.`);
    expect(badan).toContain(`Keempat angka di tabel berjumlah ${rb(-KIRIM)} + ${rb(T.balik)} − ${T.unit} + ${T.unit} = ${rb(rupiah + kedua)}, jadi aturan itu akan menolaknya (Penalaran, Tidak dijalankan). Penolakan yang direkam di lab adalah top-up yang salah ketik, bukan tukar.`);
    expect(badan).toContain("Tabel ini adalah contoh penulis yang cocok dengan keduanya (Ilustrasi).");
  });
  test("contoh jurnal dua mata uang yang berjumlah nol tetapi salah di kedua sisi", () => {
    const m = cari(/Ambil tiga posting: (−[\d.]+) rupiah, (\+[\d.]+) rupiah, dan (\+[\d.]+) unit negara kedua\. Jumlahnya 0, padahal sisi rupiah (−\d+) dan sisi negara kedua (\+\d+)/, badan, "contoh tiga posting");
    const [a, b, c, r, k] = m.slice(1).map(nilaiAngka) as [number, number, number, number, number];
    expect(a).toBe(-KIRIM);
    expect(a + b + c).toBe(0);
    expect(a + b).toBe(r);
    expect(c).toBe(k);
    expect(k).toBe(T.unit);
    expect(badan).toContain(`Posting ${rb(a)} rupiah, ${tanda(b)} rupiah, dan ${tanda(c)} unit negara kedua berjumlah 0. Padahal sisi rupiah ${rb(r)} dan sisi negara kedua ${tanda(k)} (Hitungan atas Ilustrasi).`);
  });
  test("jurnal ADR 65: posting dibaca dari tabel, tiap jurnal berjumlah nol, dan selisihnya Rp19", () => {
    const t = tabelDari(badan, "| Jurnal | Database | Posting | Jumlah |");
    expect(t).toHaveLength(4);
    const jumlah = (sel: string): number[] => sel.split("; ").map((x) => nilaiAngka(x.match(/[−+][\d.]+$/)![0]));
    expect(t[2]).toEqual(["Asal, ledger rupiah", "Negara pertama", `Budi ${rb(-KIRIM)}; akun likuiditas ${tanda(T.balik)}; akun selisih pembulatan ${tanda(T.sisa)}`, "0"]);
    expect(t[3]).toEqual(["Tujuan, ledger negara kedua", "Negara kedua", `Akun likuiditas ${rb(-T.unit)}; Citra ${tanda(T.unit)}`, "0"]);
    for (const r of t.slice(2)) expect(jumlah(r[2]!).reduce((a, x) => a + x, 0)).toBe(nilaiAngka(r[3]!));
  });
  test("tiga langkah pembulatan, contoh Rp50.000 dengan nilai balik setengah rupiah, dan batas atas sisa", () => {
    expect(badan).toContain(`1. Jumlah tujuan dibulatkan ke bawah: ${rb(KIRIM)} × ${UNIT} ÷ ${rb(KURS)} = ${potongDesimal(KIRIM * UNIT, KURS, 2)}… menjadi ${T.unit} unit.`);
    expect(badan).toContain(`2. Nilai baliknya dihitung dari ${T.unit} unit itu: ${T.unit} × ${rb(KURS)} ÷ ${UNIT} = ${rb(T.balik)} rupiah.`);
    expect(badan).toContain(`3. Sisanya ${rb(KIRIM)} − ${rb(T.balik)} = ${T.sisa} rupiah, dan masuk akun selisih pembulatan.`);
    const kecil = nilaiAngka(cari(/Nilai balik tidak selalu bulat\. Rp([\d.]+) memberi/, badan, "contoh kedua")[1]!);
    const k = tukar(kecil, KURS);
    expect(Number.isInteger(k.tepat)).toBe(false);
    expect(badan).toContain(`Rp${rb(kecil)} memberi ${k.unit} unit, dan ${k.unit} × ${rb(KURS)} ÷ ${UNIT} = ${rb(Math.floor(k.tepat))},${String(k.tepat).split(".")[1]}. Rupiah di ledger tidak punya setengah, jadi nilai itu dibulatkan ke atas menjadi ${rb(k.balik)} dan sisanya Rp${k.sisa}.\n\nDi arah ini hanya pembulatan ke atas yang menguntungkan akun likuiditas, dan selalu kurang dari Rp1 per tukar. Pembulatan ke bawah tidak, karena sisanya masuk akun selisih pembulatan (Hitungan atas Ilustrasi).`);
    expect(badan).toContain(`Untuk Rp${rb(kecil)} pada kurs ${rb(KURS)}: ${k.unit} unit, nilai balik ${rb(k.balik)}, dan sisa Rp${k.sisa} (Hitungan atas Ilustrasi).`);
    expect(badan).toContain(`Sisanya selalu di bawah nilai satu unit terkecil negara kedua, yaitu ${rb(KURS)} ÷ ${UNIT} = Rp${String(KURS / UNIT).replace(".", ",")} pada kurs ini (Hitungan atas Ilustrasi).`);
    // klaim "selalu di bawah" dan "tidak pernah negatif" dicoba pada 200.000 jumlah
    for (let s = 1; s <= 200000; s++) { const r = tukar(s, KURS).sisa; if (r < 0 || r >= KURS / UNIT) throw new Error(`sisa ${r} untuk Rp${s}`); }
    // yang diterima akun likuiditas dikurangi nilai unit yang ia lepas: 0 sampai di bawah Rp1; sisa pembulatan ke bawah tidak pernah masuk ke sana
    for (let s = 1; s <= 200000; s++) { const x = tukar(s, KURS); const untung = x.balik - x.tepat; if (untung < 0 || untung >= 1) throw new Error(`untung likuiditas ${untung} untuk Rp${s}`); }
    expect(badan).not.toContain("menguntungkan akun likuiditas. ");
  });
  test("jumlah yang menghasilkan 0 unit ditolak, dan batasnya dihitung", () => {
    let batas = 1;
    while (tukar(batas, KURS).unit === 0) { expect(tukar(batas, KURS).sisa).toBe(batas); batas++; }
    expect(batas).toBe(104);
    expect(badan).toContain(`Jumlah di bawah Rp${batas} menghasilkan 0 unit, dan seluruhnya akan menjadi sisa (Hitungan atas Ilustrasi). Karena itu tukar yang hasilnya 0 unit ditolak sebelum jurnal asal ditulis (Asumsi desain).`);
    expect(hitung(badan, "hasilnya 0 unit ditolak sebelum jurnal asal ditulis")).toBe(2);
    expect(badan).toContain("sisanya punya posting, dan hasil 0 unit ditolak.");
  });
  test("arah sebaliknya: 967 unit, sisa selalu 0 unit, dan tukar bolak-balik tidak menambah uang", () => {
    const u = nilaiAngka(cari(/([\d.]+) unit bernilai [\d.]+ × /, badan, "contoh arah sebaliknya")[1]!);
    const b = tukarBalik(u, KURS);
    expect(b.tepat - b.rupiah).toBe(0.5);
    expect([b.balik, b.sisa]).toEqual([u, 0]);
    expect(badan).toContain(`**Arah sebaliknya memakai aturan yang sama.** ${u} unit bernilai ${u} × ${rb(KURS)} ÷ ${UNIT} = ${rb(b.rupiah)},5 rupiah, jadi penerima mendapat Rp${rb(b.rupiah)}. Nilai baliknya ${b.balik} unit dan sisanya ${b.sisa}, jadi setengah rupiah tinggal di akun likuiditas. Tukar bolak-balik pada kurs yang sama tidak menambah uang: ${T.unit} unit kembali menjadi Rp${rb(tukarBalik(T.unit, KURS).rupiah)} (Hitungan atas Ilustrasi).`);
    for (let s = 1; s <= 200000; s++) {
      const x = tukar(s, KURS).unit; if (x > 0 && tukarBalik(x, KURS).rupiah > s) throw new Error(`Rp${s} bertambah`);
      const y = tukarBalik(s, KURS); if (y.sisa !== 0 || tukar(y.rupiah, KURS).unit > s) throw new Error(`${s} unit bertambah atau bersisa`);
    }
  });
  test("normalisasi: saldo dalam rupiah menampilkan 961 unit pada kurs kedua (teks dan tabel ADR); penilaian ulang 966 unit berbeda Rp483 (noscript dan widget)", () => {
    expect(Number.isInteger(NILAI_BARU)).toBe(true);
    const naik = NILAI_BARU - T.balik;
    expect(naik).toBeGreaterThan(0);
    // yang tersimpan adalah rupiah, jadi kurs yang naik menurunkan tampilan dalam unit negara kedua
    const tampilan = Math.floor((T.balik * UNIT) / KURS_BARU);
    expect([Math.floor((T.balik * UNIT) / KURS), tampilan, T.unit - tampilan]).toEqual([T.unit, 961, 5]);
    expect(badan).toContain(`Andaikan saldo Citra disimpan sebagai Rp${rb(T.balik)}, dan app menampilkannya sebagai ${T.unit} unit pada kurs ${rb(KURS)}. Saat kurs menjadi ${rb(KURS_BARU)}, tampilannya ${rb(T.balik)} × ${UNIT} ÷ ${rb(KURS_BARU)} = ${potongDesimal(T.balik * UNIT, KURS_BARU, 2)}… menjadi ${tampilan} unit. Citra kehilangan ${T.unit - tampilan} unit tanpa satu pun jurnal (Hitungan atas Ilustrasi).`);
    expect(badan).toContain(`Saldo Citra turun dari ${T.unit} menjadi ${tampilan} unit saat kurs bergerak ke ${rb(KURS_BARU)}, tanpa jurnal`);
    expect(badan).toContain(`Di ADR 65 yang disimpan adalah ${T.unit} unit. Kurs baru hanya mengubah nilainya bila dilihat dalam rupiah, bukan saldonya.`);
    expect(badan).toContain(`pemeriksaan ulang pada kurs ${rb(KURS_BARU)} menilai ${T.unit} unit sebagai Rp${rb(NILAI_BARU)}, bukan Rp${rb(T.balik)}.`);
    const c = banding.fitur[0]!.catatan;
    expect(c.satu).toContain(`Besok kurs menjadi ${rb(KURS_BARU)}. Jurnal tidak menyimpan kurs lama, jadi pemeriksaan ulang menilai ${T.unit} unit sebagai Rp${rb(NILAI_BARU)}, bukan Rp${rb(T.balik)}. Beda Rp${naik} muncul tanpa kejadian`);
    expect(c.dua).toContain(`versi kurs ${rb(KURS)}. Pemeriksaan ulang tetap menilai ${T.unit} unit sebagai Rp${rb(T.balik)}, dan saldo Citra tetap ${T.unit} unit`);
  });
  test("jumlah seminggu, per hari, persen ambang, dan jumlah tukar pada ambang", () => {
    const total = JURNAL * RATA;
    const perHari = total / 7;
    expect(badan).toContain(`Seminggu itu selisihnya sekitar ${rb(JURNAL)} × ${RATA} = Rp${rb(total)}, karena Rp${RATA} sudah rata-rata yang dibulatkan (Hitungan atas Ilustrasi).`);
    const t = tabelDari(badan, "| Salah saat |");
    expect(t[4]![2]).toBe(`${rb(total)} ÷ 7 = Rp${rb(bulat(perHari))} per hari, atau ${String(bulat((perHari / AMBANG) * 100, 1)).replace(".", ",")}% dari ambang. Pada rata-rata Rp${RATA}, ambang itu berarti ${rb(Math.ceil(AMBANG / RATA))} tukar per hari (Hitungan atas Ilustrasi)`);
  });
  test("desimal: 100.000 ÷ 10.350 tidak pernah berhenti, lima desimal menyisakan 0,00183 satuan, dan 31 digit tetap memberi Rp19", () => {
    const fpb = (a: number, b: number): number => (b === 0 ? a : fpb(b, a % b));
    const p = KIRIM / fpb(KIRIM, KURS); const q = KURS / fpb(KIRIM, KURS);
    let sisaFaktor = q; for (const f of [2, 5]) while (sisaFaktor % f === 0) sisaFaktor /= f;
    expect(sisaFaktor).toBeGreaterThan(1);
    expect(3 ** 2 * 23).toBe(q);
    expect(badan).toContain(`Hasil ${rb(KIRIM)} ÷ ${rb(KURS)} = ${potongDesimal(KIRIM, KURS, 8)}… tidak pernah berhenti. Bentuk sederhananya ${rb(p)} ÷ ${q} dengan ${q} = 3² × 23, padahal pecahan desimal hanya berhenti bila penyebutnya tinggal berfaktor 2 dan 5. Berapa pun digitnya, ledger negara kedua menyimpan ${T.unit} unit (Hitungan atas Ilustrasi).`);
    const lima = potongDesimal(KIRIM, KURS, 5);
    expect(badan).toContain(`Bila ledger menyimpan lima desimal, Citra memegang ${lima} satuan. Bila bank di negara itu hanya membayar dua desimal (Ilustrasi), 0,00${lima.slice(-3)} satuan tidak bisa ditarik.`);
    // hasil pustaka 31 digit, disimpan dua desimal, dan nilai baliknya
    const pustaka = (BigInt(KIRIM) * 10n ** BigInt(DIGIT)) / BigInt(KURS);
    expect(Number(pustaka / 10n ** BigInt(DIGIT - EKSPONEN))).toBe(T.unit);
    expect(badan).toContain(`atau memakai pustaka decimal ${DIGIT} digit (Ilustrasi)`);
    expect(badan).toContain(`Angka ${DIGIT} digit berasal dari cerita, bukan dari pustaka ini.`);
  });
  test("eksponen di batas pihak luar: Rp100.000 dikirim sebagai 10.000.000, dan salah eksponen berarti seratus kali", () => {
    expect(badan).toContain(`Di bentuk itu Rp${rb(KIRIM)} dikirim sebagai ${rb(KIRIM * UNIT)}. Mengirim ${rb(KIRIM)} berarti Rp${rb(KIRIM / UNIT)}, seratus kali terlalu kecil (Hitungan atas Ilustrasi).`);
    expect(salah65).toContain("(rupiah 0 lawan 2)");
    expect(badan).toContain(`Rupiah 0 lawan 2 desimal berarti ${UNIT} kali`);
    expect(badan).toContain(`jumlahnya meleset ${UNIT} kali`);
    expect(badan).toContain("Eksponen adalah banyaknya desimal: rupiah 0 dan uang negara kedua 2 (Asumsi desain).");
  });
});

describe("tebakan, Inti, dan widget: jawaban tidak bocor, dan data banding sama dengan hitungan", () => {
  const coba = bagianBlok("Coba");
  const lipatan = cari(/<details class="question">\n<summary>(Tebak dulu:[^<]+)<\/summary>\n\n([\s\S]*?)\n\n<\/details>/, coba, "lipatan tebak");
  test("tebak lewat lipatan sebelum banding: tiga pilihan, masukan tertulis di pertanyaan, jawabannya tetap Rp19", () => {
    expect(lipatan[1]).toBe(`Tebak dulu: tim mengganti hitungannya dengan pustaka yang menyimpan ${DIGIT} digit di belakang koma, dan ledger negara kedua tetap menyimpan dua desimal. Untuk Rp${rb(KIRIM)} pada kurs ${rb(KURS)}, sisanya menjadi Rp0, kurang dari Rp1, atau tetap Rp${T.sisa}?`);
    expect(lipatan[2]).toContain(`Tetap Rp${T.sisa}. Hasil bagi ${rb(KIRIM)} ÷ ${rb(KURS)} lebih teliti di pustaka itu, tetapi ledger negara kedua tetap menyimpan ${T.unit} unit. Nilainya ${T.unit} × ${rb(KURS)} ÷ ${UNIT} = Rp${rb(T.balik)}, jadi sisanya ${rb(KIRIM)} − ${rb(T.balik)} = Rp${T.sisa} (Hitungan atas Ilustrasi).`);
    expect(coba.indexOf("Tebak dulu: tim")).toBeLessThan(coba.indexOf('<WidgetLama nama="banding"'));
  });
  test("jawaban tebakan tidak tertulis di description, Inti, Rantai, Gejala, soal Mulai, paragraf aman, atau prosa sebelum lipatan", () => {
    const aman = cari(/<Blok nama="Coba" buka aman="([^"]+)">/, badan, "aman")[1]!;
    const sebelum = [frontmatter, JSON.stringify(rantaiMentah), bagianBlok("Mulai"), aman, coba.slice(coba.indexOf(">\n"), coba.indexOf("<details"))].join("\n").toLowerCase();
    for (const k of ["digit", "pustaka", "decimal", "teliti", "presisi", `tetap rp${T.sisa}`, "kurang dari rp1"]) expect(sebelum, `bocor sebelum lipatan: ${k}`).not.toContain(k);
    expect(aman).toBe("Kalau berhenti di sini, kamu sudah membandingkan satu jurnal dua mata uang dengan dua jurnal terhubung pada tiga kejadian yang sama.");
  });
  test("Inti: satu kalimat, Rantai ringkas, dua paragraf, lalu Gejala; label Ilustrasi dan Asumsi desain, Tidak dijalankan", () => {
    const inti = bagianBlok("Mulai").split("## Inti\n")[1]!.split("### Gejala")[0]!.trim().split("\n\n");
    expect(inti).toHaveLength(4);
    expect(inti[0]).toBe("Jumlah nol hanya berarti dalam satu mata uang, jadi tukar ditulis sebagai dua jurnal.");
    expect(inti[1]).toBe("<Rantai data={intiDiagram} ringkas />");
    expect(inti[2]!.endsWith("(Ilustrasi).")).toBe(true);
    expect(inti[3]!.endsWith("Selisih punya akun sendiri (Asumsi desain, Tidak dijalankan).")).toBe(true);
    expect(keputusan65).toContain("Tukar adalah dua jurnal terhubung, satu di tiap ledger, lewat akun likuiditas");
  });
  test("diagram Rantai: dua baris dua simpul, jumlah posting dari hitungan, nada dan sumber Ilustrasi", () => {
    const d = DataRantai.parse(rantaiMentah);
    expect(d.id).toBe("t6-m56-inti");
    expect(d.sumber).toEqual({ jenis: "ilustrasi", teks: "Ilustrasi dan Asumsi desain ADR 65" });
    expect(d.baris.map((b) => b.label)).toEqual(["Semula", "ADR 65"]);
    expect(d.baris.map((b) => b.simpul.map((s) => s.teks))).toEqual([["Satu jurnal", `Rupiah: ${rb(-T.sisa)}`], ["Rupiah: 0", "Negara kedua: 0"]]);
    expect(d.baris.map((b) => b.simpul.map((s) => s.sub))).toEqual([["empat posting, dua mata uang", "selisih tanpa akun"], ["Budi, likuiditas, selisih", "likuiditas, Citra"]]);
    expect(d.baris.map((b) => b.simpul.map((s) => s.nada))).toEqual([["biasa", "warn"], ["good", "good"]]);
    expect(d.baris[0]!.sub).toBe(`cerita, minggu ${minggu}`);
  });
  test("banding: valid, dua opsi, tiga kejadian naskah berurutan, Kurs berubah lebih dulu supaya tebakan tidak terbuka saat dimuat", () => {
    const core = createRequire(import.meta.url)(path.join(akar, "situs/lama/widgets/banding.js")) as { cekData: (d: unknown) => string[] };
    expect(core.cekData(banding)).toEqual([]);
    expect(banding.opsi.map((o) => [o.id, o.nama])).toEqual([["satu", "A · Versi pertama: satu jurnal"], ["dua", "B · ADR 65: dua jurnal terhubung"]]);
    const peta = pecahBaris(naskah.split("\n").find((b) => b.startsWith("| 6.7 |")) ?? "");
    expect(peta[6]).toContain(`pembaca memilih kejadian: ${banding.fitur.map((f) => f.label.toLowerCase()).join(", ")}`);
    expect(banding.fitur.map((f) => f.nada)).toEqual([{ satu: "warn" }, { satu: "warn" }, { dua: "warn" }]);
    expect(banding.fitur.map((f) => f.sorot)).toEqual([
      { satu: ["jurnal", "kurs"], dua: ["asal", "tujuan", "kurs"] },
      { satu: ["jurnal", "aturan", "sisa"], dua: ["asal", "aturan", "sisa"] },
      { satu: ["jurnal"], dua: ["asal", "tujuan", "referensi"] },
    ]);
    expect(banding.opsi.map((o) => o.baris.map((b) => b.map((s) => s.id)))).toEqual([[["kirim", "jurnal"], ["aturan"], ["kurs", "sisa"]], [["asal", "tujuan"], ["aturan", "referensi"], ["kurs", "sisa"]]]);
    expect(banding.fitur[0]!.catatan.satu + banding.fitur[0]!.catatan.dua).not.toMatch(new RegExp(`Rp${T.sisa}\\b|digit`));
    for (const f of banding.fitur) for (const c of Object.values(f.catatan)) expect(c, `catatan tanpa label: ${f.label}`).toMatch(/\((Hitungan atas Ilustrasi(; rancangan, Tidak dijalankan)?|Penalaran, Tidak dijalankan|rancangan, Tidak dijalankan)\)\.$/);
  });
  test("banding Pembulatan dan Tukar separuh jalan: angka dari hitungan, dan opsi A jujur bahwa satu jurnal tidak mengenal separuh jalan", () => {
    const [, bulatkan, separuh] = banding.fitur;
    expect(bulatkan!.catatan.satu).toBe(`Sisi rupiah berisi ${rb(-KIRIM)} dan ${tanda(T.balik)}, jadi jumlahnya ${rb(-T.sisa)}. Database menerimanya karena aturannya dimatikan, dan tidak ada akun yang memegang Rp${T.sisa} (Hitungan atas Ilustrasi).`);
    expect(bulatkan!.catatan.dua).toBe(`Rp${T.sisa} menjadi posting ke akun selisih pembulatan: ${rb(-KIRIM)} + ${rb(T.balik)} + ${T.sisa} = 0. Aturan jumlah nol berlaku lagi tanpa pengecualian (Hitungan atas Ilustrasi; rancangan, Tidak dijalankan).`);
    expect(separuh!.catatan.satu).toBe("Satu jurnal di satu database tersimpan utuh atau batal utuh, jadi keadaan ini tidak ada. Syaratnya, saldo Citra harus tinggal di database negara pertama (Penalaran, Tidak dijalankan).");
    expect(separuh!.catatan.dua).toBe("Jurnal asal sudah tersimpan dan jurnal tujuan belum. Kedua ledger berjumlah nol, tetapi Citra belum menerima uangnya. Perintahnya diulang dengan referensi yang sama (rancangan, Tidak dijalankan).");
    expect(coba).toContain("**Ubah satu hal:** pindah dari Kurs berubah ke Tukar separuh jalan. Simpul yang tersorot berpindah, dan kali ini ADR 65 yang mendapat tanda peringatan.");
    const no = cari(/<noscript>([\s\S]*?)<\/noscript>/, coba, "noscript")[1]!;
    expect(no).toContain(`Pembulatan: di versi pertama sisi rupiah berjumlah ${rb(-T.sisa)} tanpa akun. Di ADR 65, Rp${T.sisa} masuk akun selisih pembulatan, dan jumlahnya 0.`);
    expect(no).toContain("Tukar separuh jalan: satu jurnal di satu database tidak mengenalnya. ADR 65 mengenalnya, dan langkah kedua diulang dengan referensi yang sama");
  });
});

describe("halaman, kode, dan rekaman yang dikutip", () => {
  test("Snippet: rentang baris diturunkan dari berkas, dan isinya memuat hal yang diklaim", () => {
    const snippet = badan.split("\n").filter((b) => b.startsWith("<Snippet"));
    expect(snippet).toEqual([
      `<Snippet file="labs/b3-ledger/schema.sql" lines="${lKolom}:${lKolom}" lang="sql" title="Kode lab Tahap 2: labs/b3-ledger/schema.sql (kolom jumlah di tabel posting)" />`,
      `<Snippet file="labs/b3-ledger/schema.sql" lines="${lAturan}:${lAturan + 1}" lang="sql" title="Kode lab Tahap 2: labs/b3-ledger/schema.sql (aturan jurnal seimbang)" />`,
      `<Snippet file="labs/b3-ledger/output/invarian.txt" lines="${lTolak - 1}:${lTolak + 2}" title="Rekaman lab Tahap 2: labs/b3-ledger/output/invarian.txt, bagian ${bagianDi(invarianBaris, lTolak)} (jurnal tidak seimbang ditolak saat COMMIT)" />`,
      `<Snippet file="labs/t5-cicilan/output/crash.txt" lines="${lReferensi}:${lReferensi}" title="Rekaman lab Tahap 5: labs/t5-cicilan/output/crash.txt, bagian ${bagianDi(crashBaris, lReferensi)} (referensi yang sama ditolak database)" />`,
    ]);
    expect(schemaBaris[lKolom - 1]).toContain("-- rupiah, integer");
    expect(schemaBaris[lAturan]).toContain("IF n < 2 OR total <> 0 THEN");
    expect(invarianBaris[lTolak - 2]).toBe("=> COMMIT;");
    expect(invarianBaris[lTolak + 1]).toContain("SQLSTATE 23514 check_violation, constraint jurnal_seimbang");
    expect(invarianBaris.slice(0, lTolak).join("\n")).toContain("salah ketik");
    const tampil = [schemaBaris.slice(lKolom - 1, lKolom), schemaBaris.slice(lAturan - 1, lAturan + 1), invarianBaris.slice(lTolak - 2, lTolak + 2), crashBaris.slice(lReferensi - 1, lReferensi)].flat().join("\n");
    expect(tampil).not.toMatch(/keputusan \d|\bR\d-\d|#\d{3}|--- PASS|Test[A-Z]/);
  });
  test("klaim negatif: labs/b3-ledger dan labs/api-t5 tidak menyebut mata uang, kurs, likuiditas, atau pembulatan", () => {
    const berkas = [...(terlacak ?? [])].filter((x) => /^labs\/(b3-ledger|api-t5)\/.+\.(go|sql|py|txt|md|sh)$/.test(x));
    expect(berkas.length).toBeGreaterThan(20);
    for (const f of berkas) expect(fs.readFileSync(path.join(akar, f), "utf8"), f).not.toMatch(/mata.uang|\bkurs\b|likuiditas|currency|pembulatan/i);
    expect(badan).toContain("- Tukar, kurs, akun likuiditas, dan akun selisih pembulatan tidak ada di `labs/b3-ledger` atau `labs/api-t5`.");
    expect(schemaBaris.join("\n")).toMatch(/'selisih'\)\),\s+-- lawan perubahan v1 yang tidak punya baris/);
    expect(badan).toContain("Tahap 2 sudah punya jenis buku `selisih`, tetapi isinya lawan perubahan saldo Tahap 1 yang tidak punya baris. Karena itu akun baru ini butuh jenis sendiri (Asumsi desain).");
  });
  test("2.7 dan 2.8: tanda posting, invarian saldo, dan hanya admin yang membuat jurnal pembalik", () => {
    expect(hal27).toContain("positif masuk, negatif keluar");
    expect(badan).toContain("Tandanya mengikuti [[t2-ledger]]: positif masuk ke buku, negatif keluar.");
    expect(hal27).toContain("saldo buku karyawan tidak boleh negatif");
    expect(hal28).toContain("Hanya admin yang membuat jurnal pembalik.");
    expect(hal521).toMatch(/^5\. .*jurnal pembalik.*Hanya admin yang boleh, dengan alasan minimal 20 karakter\.$/m);
    expect(badan).toContain("admin membalik jurnal asal dengan alasan tertulis, seperti di ADR 54");
    expect(badan).toContain("dan seperti di ADR 54 admin yang membuatnya");
    expect(badan).toContain("| Kompensasi tanpa admin | ADR 6 dan ADR 54 hanya mengizinkan admin membuat jurnal pembalik ([[t2-adr-ledger]]) | Belum dijadwalkan |");
    expect(badan).toContain("dan kompensasinya menunggu admin");
  });
  test("ADR 54 dan ADR 60: referensi tidak kedaluwarsa, 'tiga atau lebih' lawan 'lebih dari tiga', dan dua jenis alur", () => {
    expect(hal521).toContain("Referensi tidak kedaluwarsa dan berbeda dari Idempotency-Key.");
    expect(hal521).toContain("bertambah dari satu menjadi tiga atau lebih");
    const butir9 = pecahBaris(hal530.split("\n").find((b) => b.startsWith("| 9. TigerBeetle dan Temporal |")) ?? "");
    expect(butir9[1]).toContain("jenis alur panjang lebih dari tiga");
    expect(butir9[4]).toBe("Belum terukur");
    expect(naskah).toContain("Satu alur panjang (cicilan dan tabungan, satu mesin status) dan satu saga pendek (tukar lintas negara, penalaran): tidak lebih dari tiga");
    const t = tabelDari(badan, "| Salah saat |");
    expect(t[2]![0]).toBe("Jenis alur panjang lebih dari tiga");
    expect(t[2]![2]).toBe("Dua: satu alur panjang (cicilan dan tabungan) dan satu saga pendek (tukar). ADR 54 menulis tiga atau lebih, dan ADR 60 lebih dari tiga. ADR ini memakai angka ADR 60");
    expect(badan).toContain("Tidak dijalankan: butir 9 ADR 60 belum terukur ([[t5-adr-60]])");
    expect(badan).toContain("pola ADR 54 ([[t5-batch]])");
    expect(keputusan65).toContain("referensi unik di jurnal yang tidak kedaluwarsa (pola ADR 54) dan kompensasi lewat jurnal pembalik");
  });
  test("6.1 dan 6.2: kutipan Pak Hadi v6 persis, target 0 jurnal, database per negara, 694,4 dan 463,0 per detik, RTT 10 ms pada 1.000 km", () => {
    const kutipan = cari(/\| v6 \| Aturan v5 tetap berlaku, ditambah: "([^"]+)" \|/, hal61, "aturan v6")[1]!;
    expect(badan).toContain(`Pak Hadi menambah syarat: "${kutipan}" ([[t6-prd]]).`);
    expect(hal61).toContain("0 jurnal punya jumlah posting bukan nol per mata uang");
    expect(badan).toContain("PRD v6 menulis target 0 jurnal dengan jumlah posting bukan nol per mata uang ([[t6-prd]]).");
    expect(hal61).toContain("Database dipisah per negara");
    expect(hal61).toMatch(/\| P0 \| Multi-mata uang dengan kurs \|/);
    const trx = cari(/([\d,]+) rata-rata dan ([\d,]+) puncak \(2 transaksi: ([\d,]+) dan ([\d,]+)\)/, hal62.split("\n").find((b) => b.startsWith("| Transaksi uang |")) ?? "", "transaksi uang");
    expect(badan).toContain(`Satu database menanggung ${trx[2]} transaksi uang per detik di puncak, atau ${trx[4]} bila tiap user aktif bertransaksi 2 kali ([[t6-fitur-teknis]])`);
    expect((2 * 1000 * 1000) / 200000).toBe(10); // RTT ms = 2 × jarak km ÷ 200.000 km per detik × 1.000
    expect(hal62.split("\n").find((b) => b.startsWith("| Latensi antar wilayah |"))).toContain("10 ms dan 30 ms");
    expect(badan).toContain("Hitungan atas Asumsi: RTT 10 ms pada 1.000 km. Kapasitasnya belum terukur");
    expect(badan).toContain("paling sedikit 10 ms pada 1.000 km (Hitungan atas Asumsi)");
    expect(badan).toContain("Negara yang jauh menunggu RTT, yaitu waktu satu pesan pergi dan pulang, di tiap commit");
  });
});

describe("sumber luar: tautan, tanggal buka, kutipan, dan baris riset R6-140 sampai R6-144", () => {
  const ID = ["R6-140", "R6-141", "R6-142", "R6-143", "R6-144"];
  const [tb, dec, bentuk, books, dalam] = ID.map(barisRiset) as [string, string, string, string, string];
  const HARI = "2026-12-24";
  test("lima baris berurutan, ID naik tanpa ganda, lima kolom, tertanggal hari halaman ditulis (rentang, bukan tetangga)", () => {
    const urutan = riset6.split("\n").map((b) => b.match(/^\| (R6-\d+) \|/)?.[1]).filter((x): x is string => !!x);
    expect(new Set(urutan).size).toBe(urutan.length);
    const nomor = urutan.map((x) => Number(x.slice(3)));
    expect([...nomor].sort((x, y) => x - y)).toEqual(nomor);
    const i = urutan.indexOf(ID[0]!);
    expect(urutan.slice(i, i + 5)).toEqual(ID);
    for (const b of [tb, dec, bentuk, books, dalam]) { expect(pecahBaris(b)).toHaveLength(5); expect(b).toContain(HARI); expect(pecahBaris(b)[3]).toMatch(/^6\.7 \(/); }
  });
  test("tautan luar: delapan alamat, dua kali tiap alamat (teks dan Bacaan lanjut), ada di baris riset, dan delapan tanggal buka", () => {
    const tautan = [...badan.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((m) => m[1]!);
    const semua = [tb, dec, bentuk, books, dalam].join("\n");
    const unik = [...new Set(tautan)];
    expect(unik).toHaveLength(8);
    for (const u of unik) {
      expect(tautan.filter((x) => x === u), u).toHaveLength(2);
      const pendek = u.replace(/^https:\/\/(www\.)?/, "");
      expect(semua.includes(pendek) || (u.includes("saga.html") && semua.includes("microservices.io, Saga")), `tanpa baris riset: ${u}`).toBe(true);
    }
    expect(hitung(badan, `dibuka ${HARI}`)).toBe(unik.length);
    expect(hitung(halaman, HARI)).toBe(unik.length);
  });
  test("TigerBeetle: tiap klaim halaman punya kalimat asli di baris riset, dan pelunak 'sebaiknya' ikut", () => {
    for (const k of ["should be avoided because exchange rates fluctuate", "Transfers between pairs of accounts with different ledgers are not permitted", "two atomically linked different-ledger transfers", "Both liquidity accounts belong to the liquidity provider (e.g. a bank or exchange)", "should round in favor of the liquidity account to deter arbitrage", "implicitly records the exchange rate and spread at the time of the exchange", "with the outcome of the next one in the request", "tidak menyebut akun untuk sisa pembulatan"]) expect(tb).toContain(k);
    for (const k of [
      "menaruh mata uang berbeda di ledger berbeda, dan tidak mengizinkan transfer antar ledger berbeda. Satu tukar memakai dua transfer dan empat akun, dan kedua akun likuiditas milik penyedia likuiditas, misalnya bank",
      "Halaman itu juga menyarankan spread, yaitu biaya yang diambil penyedia, dicatat sebagai transfer terpisah. Alasannya, kurs dan spread saat tukar terjadi tetap terbaca.",
      "Di TigerBeetle kedua transfer ditautkan dalam satu request, jadi keduanya berhasil atau keduanya gagal",
      "Dokumentasi TigerBeetle menulis normalisasi di aplikasi sebaiknya dihindari karena kurs berubah, dan syarat Pak Hadi melarangnya.",
      "Dokumentasi TigerBeetle menyarankan aplikasi membulatkan demi akun likuiditas bila kurs tidak presisi. Halaman itu tidak menulis akun khusus untuk sisanya. Akun selisih pembulatan adalah pilihan Rekeningo (Asumsi desain).",
    ]) expect(badan).toContain(k);
  });
  test("decimal.go, Stripe, Dart, saga, dan PREPARE TRANSACTION: versi, bawaan 16, dan kalimat asli di baris riset", () => {
    const versi = cari(/shopspring\/decimal (v[\d.]+) \(proxy\.golang\.org `@latest`: terbit (\d{4})-(\d{2})-(\d{2})/, dec, "versi decimal");
    const presisi = cari(/`var DivisionPrecision = (\d+)`/, dec, "presisi")[1]!;
    expect(versi[1]).toBe("v1.6.0");
    expect(badan).toContain(`Di shopspring/decimal ${versi[1]} untuk Go, \`Div\` membulatkan hasil yang tidak habis dibagi ke ${presisi} angka di belakang koma. Angka itu bawaan \`DivisionPrecision\`, dan \`DivRound\` memilih presisi tiap panggilan`);
    expect(badan).toContain(`(rilis ${Number(versi[4])} Oktober ${versi[2]})`);
    expect(versi[3]).toBe("10");
    expect(hitung(badan, "v1.6.0")).toBe(5);
    expect(bentuk).toContain("Currencies are two-decimal currencies unless otherwise specified");
    expect(bentuk).toContain("tanpa IDR");
    expect(cari(/daftar zero-decimal ([A-Z, ]+), tanpa IDR/, bentuk, "daftar zero-decimal")[1]!.split(", ")).not.toContain("IDR");
    expect(badan).toContain("Dokumentasi Stripe, sebuah payment gateway, memperlakukan mata uang sebagai dua desimal kecuali disebut lain. Rupiah tidak ada di daftar tanpa desimalnya");
    expect(bentuk).toContain("The default implementation of int is 64-bit two's complement integers");
    expect(badan).toContain("Dokumentasi Dart menulis `int` bawaan sebagai bilangan bulat 64-bit. Bila dikompilasi ke JavaScript, nilainya terbatas pada yang bisa diwakili `double` dengan tepat");
    for (const k of ["A saga is a reliably coordinated sequence of local transactions", "Lack of automatic rollback", "Lack of isolation", "not intended for use in applications or interactive sessions", "the transaction continues to hold whatever locks it held"]) expect(dalam).toContain(k);
    expect(badan).toContain("dokumentasinya menulis perintah itu tidak dimaksudkan untuk dipakai aplikasi. Transaction yang sudah disiapkan juga terus memegang lock-nya");
    expect(badan).toContain("Sumbernya juga menulis dua kekurangan: tidak ada rollback otomatis, dan saga yang berjalan bersamaan tidak terisolasi");
  });
  test("Square Books: byline, 16 Oktober 2019, kutipan jumlah nol, Spanner, dan batasnya", () => {
    for (const k of ["Łukasz Strzałkowski", "2019-10-16", "must balance to 0", "adding a sharding scheme to the SQL database", "eventually we had to deal with cross-shard transactions", "globally distributed SQL database", "no update statements", '"every dollar, euro, or pound we move is accounted for"', "kata currency tidak muncul dan cara mencatat tukar tidak dijelaskan"]) expect(books).toContain(k);
    expect(badan).toContain('Łukasz Strzałkowski menulis pada 16 Oktober 2019 tentang Books, database akuntansi double-entry di Square. Tiap transaksi di sana "must balance to 0", dan kesalahan dikoreksi dengan entri baru, bukan UPDATE.');
    expect(badan).toContain('Dollar, euro, dan pound disebut di satu kalimat, tetapi cara mencatat tukar antar mata uang tidak dijelaskan. Jadi kasus ini mendukung aturan jumlah nol dan koreksi dengan entri baru. Pilihan databasenya justru lebih dekat ke opsi B.');
    expect(hitung(badan, "16 Oktober 2019")).toBe(2);
  });
  test("baris R6-144 menyebut baris kode dan rekaman yang dipakai Snippet", () => {
    expect(dalam).toContain(`\`labs/b3-ledger/schema.sql\` baris ${lKolom} dan ${lAturan} sampai ${lAturan + 1}`);
    expect(dalam).toContain(`\`labs/b3-ledger/output/invarian.txt\` baris ${lTolak - 1} sampai ${lTolak + 2} (bagian ${bagianDi(invarianBaris, lTolak)})`);
    expect(dalam).toContain(`\`labs/t5-cicilan/output/crash.txt\` baris ${lReferensi} (bagian ${bagianDi(crashBaris, lReferensi)})`);
  });
});

describe("ADR 65, registry, template, kartu, dan istilah", () => {
  test("tabel opsi: lima opsi dari naskah, lima baris, dan status tiap opsi", () => {
    const t = tabelDari(badan, "| | A. Semua saldo");
    expect(t[0]!.slice(1)).toEqual(["A. Semua saldo dalam satu mata uang", "B. Satu ledger global", "C. Pustaka decimal", "D. TigerBeetle", "E. Ledger per mata uang, dua jurnal"]);
    expect(t.slice(2).map((r) => r[0])).toEqual(["Cara kerja", "Kelebihan", "Kekurangan", "Biaya operasional", "Bukti"]);
    for (const k of ["Menormalkan semua ke satu mata uang di app (ditolak", "satu ledger global dengan kolom mata uang dan aturan seimbang per mata uang (benar di satu database; ditolak", "pustaka decimal (ditolak", "ledger khusus (TigerBeetle: ADR 60 butir 9, tulis belum terukur"]) expect(opsi65).toContain(k);
    for (const k of ["- **A ditolak** karena", "- **B ditolak** karena bertentangan dengan data per negara, bukan karena salah secara akuntansi.", "- **C ditolak** karena", "- **D belum** karena pemicunya di [[t5-adr-60]] belum terpenuhi."]) expect(badan).toContain(k);
    expect(t[6]!.slice(1).every((s) => /Hitungan atas|Tidak dijalankan/.test(s))).toBe(true);
    expect(t[4]![2]).toContain("padahal PRD v6 memisahkannya");
    expect(t[3]![2]).toContain("jadi tidak ada separuh jalan");
    expect(t[4]![5]).toContain("Ada keadaan separuh jalan yang harus dipantau");
  });
  test("sembilan aturan mengikuti kalimat keputusan naskah, dan pre-mortem tepat tiga dengan pencegahan", () => {
    const aturan = badan.slice(badan.indexOf("**Keputusan: opsi E.**"), badan.indexOf("**Kenapa E, bukan A, B, C, atau D.**")).split("\n").filter((b) => /^\d+\. /.test(b));
    expect(badan).toContain(`**Keputusan: opsi E.** ${besar(kata(aturan.length))} aturan (Asumsi desain, Tidak dijalankan):`);
    const pasangan: [string, string][] = [
      ["Tiap mata uang punya ledger sendiri, di database negara pemiliknya", "1. Tiap mata uang punya ledger sendiri di database negara pemiliknya."],
      ["bilangan bulat dalam unit terkecil dengan eksponen per buku (rupiah: 0, Asumsi desain)", "2. Jumlah disimpan sebagai bilangan bulat dalam unit terkecil. Tiap buku membawa kode mata uang dan eksponen (rupiah 0, Asumsi desain)."],
      ["Jurnal seimbang per mata uang", "3. Satu jurnal hanya memuat buku dengan satu mata uang. Aturan jumlah nol berlaku untuk semua jurnal, dan pengecualian untuk tukar dihapus."],
      ["Tukar adalah dua jurnal terhubung, satu di tiap ledger, lewat akun likuiditas", "4. Tukar adalah dua jurnal, satu di tiap ledger, lewat dua akun likuiditas dengan pemilik yang sama."],
      ["Kurs disimpan sebagai pembilang dan penyebut bilangan bulat dengan versi", `5. Kurs disimpan sebagai pembilang dan penyebut bilangan bulat, misalnya ${rb(KURS)} rupiah per ${UNIT} unit`],
      ["Pembulatan ke bawah ke unit terkecil, dan sisanya masuk akun selisih pembulatan", "6. Jumlah tujuan dibulatkan ke bawah, dan nilai baliknya ke atas. Sisanya masuk akun selisih pembulatan di ledger asal. Bila sisanya 0, posting itu tidak ditulis. Tukar yang hasilnya 0 unit ditolak sebelum jurnal asal ditulis."],
      ["Spread adalah posting terpisah", "7. Spread adalah posting terpisah di jurnal asal, bukan kurs yang digeser."],
      ["saga dengan Idempotency-Key dan referensi unik di jurnal yang tidak kedaluwarsa", "8. Kedua jurnal membawa referensi `tukar:<nomor>` yang unik dan tidak kedaluwarsa"],
      ["Tidak ada saldo yang dinormalkan ke satu mata uang", "9. Tidak ada saldo yang dinormalkan ke satu mata uang."],
    ];
    expect(aturan).toHaveLength(pasangan.length);
    pasangan.forEach(([sumber, teks], i) => { expect(keputusan65).toContain(sumber); expect(aturan[i]!.startsWith(teks), `aturan ${i + 1}`).toBe(true); });
    expect(schemaBaris[lKolom - 1]).toContain("CHECK (jumlah <> 0)"); // dasar "bila sisanya 0, posting itu tidak ditulis"
    expect(aturan[7]).toContain("Jawaban yang tidak datang diulang dengan referensi yang sama. Hanya penolakan yang pasti yang dikompensasi dengan jurnal pembalik, dan seperti di ADR 54 admin yang membuatnya. Penolakan itu disimpan lebih dulu dengan referensi yang sama, supaya perintah yang terlambat ikut ditolak.");
    const pre = badan.slice(badan.indexOf("**Pre-mortem.**"), badan.indexOf("**Kapan keputusan ini salah.**")).split("\n").filter((b) => /^\d+\. /.test(b));
    expect(pre).toHaveLength(3);
    for (const p of pre) expect(p).toContain("Pencegahannya");
    expect(pre[1]).toContain("aturan 8"); expect(pre[2]).toContain("aturan 2");
  });
  test("kapan salah: empat baris sesuai naskah, satuan dan pembanding tertulis", () => {
    const t = tabelDari(badan, "| Salah saat |");
    expect(t.slice(2).map((r) => r[0])).toEqual(["Jenis alur panjang lebih dari tiga", "Tukar yang selesai harus dibatalkan, dan penerima sudah memakai uangnya", `Selisih pembulatan lebih dari Rp${rb(AMBANG)} per hari (Asumsi, ambang Pak Hadi belum ditetapkan)`, "Eksponen salah dikonversi di batas pihak luar"]);
    for (const k of ["Jenis alur panjang melewati tiga", "tidak bisa berupa jurnal pembalik bila penerima sudah memakai uangnya", "Selisih pembulatan per hari melewati ambang yang ditetapkan Pak Hadi (belum ada", "eksponen berbeda salah dikonversi di batas pihak luar"]) expect(salah65).toContain(k);
    expect(t[3]![2]).toContain("Belum ada angkanya. Jurnal pembalik akan ditolak aturan saldo tidak negatif ([[t2-ledger]], Penalaran)");
  });
  test("saga lima langkah dan separuh jalan: urutan asal lalu tujuan, dan jawaban yang tidak datang bukan penolakan", () => {
    const s = badan.slice(badan.indexOf("**Saga-nya lima langkah"), badan.indexOf("Penahan di langkah 4")).split("\n").filter((b) => /^\d+\. /.test(b));
    expect(s).toHaveLength(5);
    expect(badan).toContain(`**Saga-nya ${kata(s.length)} langkah (Asumsi desain, Tidak dijalankan).**`);
    expect(s[1]).toContain("Jurnal asal tercatat di ledger rupiah dengan referensi `tukar:<nomor>`");
    expect(s[3]).toContain("Ledger negara kedua mencatat jurnal tujuan");
    expect(s[4]).toContain("Bila negara kedua menolak dengan pasti, misalnya akun Citra dibekukan, penolakan itu disimpan di sana dengan referensi yang sama. Sesudahnya admin membalik jurnal asal");
    expect(badan).toContain("**Penolakan juga harus tersimpan.** Worker bisa mengirim perintah yang sama lebih dari sekali. Tanpa catatan penolakan, perintah yang terlambat bisa diterima sesudah akun Citra dibuka lagi. Jurnal asalnya sudah dibalik, jadi uangnya ada di dua tempat (Penalaran, Tidak dijalankan).");
    expect(badan).toContain("**Di antara langkah 2 dan 4, uangnya sedang di jalan.** Kedua ledger tetap berjumlah nol, tetapi Citra belum menerima apa pun. Jawaban yang tidak datang bukan penolakan. Jurnal tujuan bisa saja sudah tercatat, jadi perintahnya dikirim ulang, bukan dibalik (Penalaran, Tidak dijalankan).");
    expect(badan).toContain("Penahan di langkah 4 sudah direkam di Tahap 5 untuk angsuran, di satu database ([[t5-batch]]).");
  });
  test("registry: 6.7 konsep, ada, ADR 65, prasyarat, peran, label, judul dari peta naskah, dan menit = baca + coba", () => {
    const peta = pecahBaris(naskah.split("\n").find((b) => b.startsWith("| 6.7 |")) ?? "");
    expect([h.nomor, h.jenis, h.ada, h.inti, h.path]).toEqual(["6.7", "konsep", true, true, "tahap-6/m56-jurnal-tukar.md"]);
    expect(h.adr).toEqual([Number(kolomAdr65[0])]);
    expect(h.prasyarat).toEqual(["t6-m55", "t2-ledger"]);
    expect(h.peran).toEqual(["mobile", "backend"]);
    expect(h.label).toBe(`Masalah 56 · minggu ${minggu}`);
    expect(h.judul).toBe(peta[2]);
    expect(frontmatter).toContain(`title: "${h.nomor} ${h.judul.replace(/ \(.*\)$/, "")}"`);
    const m = cari(/<p class="meta">Baca (\d+) menit · coba (\d+) menit · Prasyarat: \[\[t6-m55\]\], \[\[t2-ledger\]\] · Jalur inti<\/p>/, halaman, "meta");
    expect(h.menit).toBe(Number(m[1]) + Number(m[2]));
    expect(frontmatter).toContain(`description: Minggu ${minggu}. `);
    expect(dari("t6-residensi").nomor).toBe("6.8");
  });
  test("tautan [[id]]: semua id ada di registry, dan jumlah per tujuan terkunci", () => {
    const jumlah: Record<string, number> = {};
    for (const m of badan.matchAll(/\[\[([^\]|]+)\]\]/g)) { expect(hal.some((x) => x.id === m[1]), m[1]).toBe(true); jumlah[m[1]!] = (jumlah[m[1]!] ?? 0) + 1; }
    expect(jumlah).toEqual({ "t6-residensi": 3, "t6-prd": 2, "t2-ledger": 2, "t2-idempotency": 1, "t3-outbox": 1, "t5-batch": 2, "t6-fitur-teknis": 1, "t5-adr-60": 2, "t4-rekonsiliasi": 1, "t6-adr-69": 2, "t2-adr-ledger": 1 });
    expect(badan).toContain("Yakin dengan ketiganya? Lompat ke [[t6-residensi]].");
  });
  test("template konsep: lima blok berurutan, dua pertama terbuka, empat soal, dan tabel GFM berkolom sama", () => {
    const b = daftarBlok(badan);
    expect(b.map((x) => x.nama)).toEqual(["Mulai", "Coba", "Paham", "Putuskan", "Kunci"]);
    expect(cekTemplat("konsep", b)).toEqual([]);
    expect([...badan.matchAll(/^\*\*(\d)\.\*\* /gm)].map((m) => m[1]).join("")).toBe("1234");
    expect(hitung(badan, '<details class="question">')).toBe(2);
    expect(hitung(badan, '<details class="success">')).toBe(4);
    expect([...badan.matchAll(/^(#{2,}) (.+)$/gm)].map((m) => `${m[1]!.length} ${m[2]}`)).toEqual(["2 Inti", "3 Gejala", "3 Kenapa ini ada", "3 Yang dikira", "3 Yang sebenarnya", "3 Cara kerjanya", "3 Yang tidak direkam", "3 ADR 65: ledger per mata uang, tukar sebagai dua jurnal terhubung", "3 Sengaja belum dilakukan", "3 Cek diri", "3 Saat me-review kode AI, cek ini", "3 Bacaan lanjut"]);
    expect(badan).toContain('<WidgetLama nama="banding" src="data/t6-m56-banding.json" />');
    expect(badan.trimEnd().endsWith('<SkripLama daftar={["banding"]} />')).toBe(true);
    let n = 0;
    const baris = badan.split("\n");
    baris.forEach((x, i) => { if (x.startsWith("|") && !(baris[i - 1] ?? "").startsWith("|")) { n++; for (let j = i; baris[j]?.startsWith("|"); j++) expect(pecahBaris(baris[j]!).length, `baris ${j + 1}`).toBe(pecahBaris(x).length); } });
    expect(n).toBe(5);
  });
  test("kartu Cek diri: empat kartu, tanya sama dengan soal, jawaban memuat angka turunan", () => {
    const k = kartuSemua.filter((x) => x.halaman === "t6-m56");
    expect(k.map((x) => x.id)).toEqual(["t6-m56-1", "t6-m56-2", "t6-m56-3", "t6-m56-4"]);
    const soal = [...badan.matchAll(/^\*\*(\d)\.\*\* (.+)$/gm)].map((m) => m[2]!);
    k.forEach((x, i) => { expect(x.tanya).toBe(soal[i]!.replace(/`/g, "")); expect(x.url).toBe(h.path!.replace(/\.md$/, "/")); });
    expect(k[0]!.jawab).toContain(tanda(T.unit));
    expect(k[2]!.jawab).toContain("dikirim ulang dengan referensi");
  });
  test("kata berarti ganda tidak dipakai, ID riset dan nomor internal tidak tampil, dan 'Rekaman lab' menyebut tahap", () => {
    const teks = [halaman, JSON.stringify(rantaiMentah), JSON.stringify(banding), JSON.stringify(kartuSemua.filter((x) => x.halaman === "t6-m56"))].join("\n");
    for (const k of ["token", "router", "client", "log", "nonce", "replika", "penerbit", "service mesh", "on-call", "sharding", "wilayah"]) expect((k === "wilayah" ? teks.replace(/Tim Wilayah/g, "") : teks).match(new RegExp(`(?<![\\w-])${k}(?![\\w-])`, "g")) ?? [], `kata: ${k}`).toEqual([]);
    expect(teks).not.toMatch(/\bR\d-\d+\b|\bkeputusan \d{3,4}\b|#\d{3}\b/i);
    for (const b of badan.split("\n").filter((x) => x.includes("Rekaman lab"))) expect(b).toMatch(/Rekaman lab Tahap [25]|Rekaman lab, dan Tidak dijalankan ada di \[Label sumber\]/);
    expect(badan).not.toContain("[perlu verifikasi]");
    expect(badan).toContain("*Dua label turunan:* Hitungan atas Ilustrasi berarti hasil rumus dari angka cerita yang tertulis di halaman ini. Penalaran berarti kesimpulan dari kalimat yang sudah tertulis, tanpa menjalankan apa pun.");
    expect(badan.indexOf("*Dua label turunan:*")).toBeLessThan(badan.indexOf("(Hitungan atas Ilustrasi)"));
  });
});

describe("penutup celah putaran pertama tanpa kunci: angka, nomor ADR, label, kalimat penentu, teks widget, dan baris riset", () => {
  const ROW = ["R6-140", "R6-141", "R6-142", "R6-143", "R6-144"].map(barisRiset);
  const kecil = tukar(50000, KURS);
  const semuaTeks = [badan, JSON.stringify(banding), JSON.stringify(rantaiMentah)].join("\n");
  test("tiap angka di teks halaman berasal dari masukan naskah, hitungan, halaman yang dikutip, atau nomor yang disebut di sini", () => {
    const prosaSaja = badan.split("\n").filter((b) => !b.startsWith("<Snippet")).join("\n").replace(/\]\([^)]*\)/g, "]").replace(/\[\[[^\]]*\]\]/g, "").replace(/^\d+\. /gm, "").replace(/^\*\*\d\.\*\* /gm, "").replace(/2026-12-24/g, "");
    const turunan = [KIRIM, KURS, KURS_BARU, JURNAL, RATA, AMBANG, T.balik, T.unit, NILAI_BARU, NILAI_BARU - T.balik, KIRIM * UNIT, KIRIM / UNIT, JURNAL * RATA, bulat((JURNAL * RATA) / 7), Math.ceil(AMBANG / RATA), 50000, kecil.unit, kecil.balik, kecil.sisa, 104, 967, tukarBalik(967, KURS).rupiah, 961, KIRIM - T.unit, UNIT, DIGIT, minggu].map(rb);
    const lain = ["49.990,5", "100.084,5", "961,35", "966,18", "9,66", "9,66183574", "9,66183", "0,00183", "103,5", "2,2", "2.000", "207", "694,4", "463,0"];
    // dibaca di halaman yang dikutip atau dijaga tes lain: bawaan 16 angka, 64-bit, tanggal Square, nomor tahap, ADR, aturan, dan pembagi 7 hari
    const nomor = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "16", "17", "18", "23", "54", "56", "60", "64", "65", "1.000", "2019", "2026"];
    const boleh = new Set([...turunan, ...lain, ...nomor]);
    const angka = [...prosaSaja.matchAll(/(?<![\w.])\d+(?:[.,]\d+)*(?![\w])/g)].map((m) => m[0]);
    expect(angka.length).toBeGreaterThan(150);
    expect([...new Set(angka)].filter((x) => !boleh.has(x))).toEqual([]);
    expect(hitung(badan, rb(JURNAL))).toBe(4);
    expect(badan).toContain(`Kurs cerita adalah Rp${rb(KURS)} untuk 1 satuan uang negara kedua (Ilustrasi).`);
    expect(badan).toContain(`Uang negara kedua memakai dua desimal, jadi ${SATUAN} satuan disimpan sebagai ${T.unit} unit (Asumsi desain).`);
    expect(badan).toContain(`**Status:** diterima sesudah M56, minggu ${minggu} Tahap ${h.tahap}.`);
  });
  test("nomor ADR, tahap, versi PostgreSQL, dan nomor daftar: himpunan dan jumlahnya diturunkan atau terkunci", () => {
    const nomorDi = (pola: RegExp): Record<string, number> => { const o: Record<string, number> = {}; for (const m of semuaTeks.matchAll(pola)) o[m[1]!] = (o[m[1]!] ?? 0) + 1; return o; };
    const adr54 = cari(/^title: "[\d.]+ .*ADR (\d+)"/m, hal521, "ADR 5.21")[1]!;
    const adr60 = cari(/^title: .*ADR (\d+)/m, hal530, "ADR 5.30")[1]!;
    const n = nomorDi(/\bADR (\d+)/g);
    expect(Object.keys(n).sort()).toEqual(["6", adr54, adr60, String(h.adr![0])].sort());
    expect(n).toEqual({ "6": 1, "54": 5, "60": 4, "65": 18 });
    expect(nomorDi(/\bTahap (\d)\b/g)).toEqual({ "1": 1, "2": 8, "5": 2, "6": 1 });
    expect(nomorDi(/PostgreSQL (\d+)/g)).toEqual({ "17": 2 });
    const daftar = badan.split("\n").map((b) => b.match(/^(\d+)\. /)?.[1]).filter((x): x is string => !!x).map(Number);
    expect(daftar).toEqual([1, 2, 3, 1, 2, 3, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3]);
    expect(badan).toContain("<summary>Sudah tahu? Cek 3 pertanyaan</summary>");
    expect(badan).toContain("Bayangkan keputusan ini gagal 6 bulan lagi. Tiga penyebab yang paling mungkin:");
    expect(badan).toContain("| Memasang TigerBeetle atau Temporal | Pemicu butir 9 ADR 60 belum terpenuhi | [[t6-adr-69]] |");
    expect(badan).toContain("Jurnal pembalik hanya untuk penolakan yang pasti (ADR 65 aturan 8, Tidak dijalankan).");
  });
  test("label: tiap 'dijalankan' didahului 'Tidak', tiap 'Hitungan' diikuti 'atas', dan tiap kalimat bersumber luar berlabel", () => {
    for (const m of badan.replace("Satu database baru yang dijalankan, dipantau", "").matchAll(/(\S+) dijalankan/g)) expect(m[1]!.replace(/^[("]/, ""), badan.slice(m.index - 40, m.index + 20)).toBe("Tidak");
    for (const m of badan.replace("Hitungan kurs tidak ditulis tangan", "").matchAll(/Hitungan (\S+) (\S+)/g)) expect([m[1], /^(Ilustrasi|Asumsi)/.test(m[2]!)], badan.slice(m.index - 40, m.index + 40)).toEqual(["atas", true]);
    expect(badan).toContain("Arti Ilustrasi, Asumsi, Rekaman lab, dan Tidak dijalankan ada di [Label sumber](/cara-pakai/#label-sumber).");
    expect(tabelDari(badan, "| | A. Semua saldo")[6]![1]).toBe("Hitungan atas Ilustrasi");
    expect(hitung(badan, "Rekaman lab")).toBe(4);
    expect(badan).toContain("Rekaman lab Tahap 2 dan 5 untuk aturan jumlah nol dan referensi unik. Saga Tidak dijalankan |");
    expect(hitung(badan, "Satu jurnal memuat rupiah dan uang negara kedua, dan jumlah semua postingnya 0.")).toBe(2);
  });
  test("kalimat penentu: arti yang terbalik bila satu kata diganti", () => {
    for (const k of [
      "Jurnal di ledger rupiah sudah tersimpan, dan jawaban dari negara kedua tidak pernah datang.",
      "Kenapa itu belum membuktikan jurnalnya seimbang?",
      "Kurs berubah: versi pertama tidak menyimpan kurs",
      "Tanpa JavaScript widget perbandingan tidak tampil.",
      "**Digit tambahan tidak menghabiskan sisa.**",
      "Dengan pengecualian, database tidak lagi memeriksa jurnal tukar.",
      "**Menghidupkan aturan lama belum cukup.**",
      "Bila spread digabung ke kurs, keduanya tidak bisa dipisahkan lagi.",
      "Satu transaction PostgreSQL biasa tidak membungkus keduanya.",
      "**Saldo tidak dinormalkan ke satu mata uang.**",
      "Pak Hadi tidak mempersoalkan besarnya, tetapi ia tidak punya akun untuk ditunjuk.",
      "Referensi unik di `jurnal` tidak punya umur, berbeda dari Idempotency-Key:",
      "- Repo ini tidak punya dua database negara, jadi saga dan keadaan separuh jalan Tidak dijalankan.",
      "Satu ledger, dan aturan jumlah nol tidak berubah",
      "Hitungan kurs tidak ditulis tangan",
      "Tiap ledger tetap memakai aturan Tahap 2, dan data negara kedua tidak pindah",
      "Cerita tidak menyebut siapa pemiliknya.",
      "Baris kurs tidak diubah, dan kedua jurnal menyebut versi kurs yang sama.",
      "Angka gabungan hanya untuk dilihat, dengan kurs dan waktunya, dan tidak masuk laporan yang Pak Hadi tanda tangani.",
      "Dokumentasinya dipakai sebagai pola dan databasenya tidak dipasang.",
      "1. Akun likuiditas negara kedua kosong, dan tukar tertahan di tengah. Pencegahannya: saldo likuiditas diperiksa sebelum jurnal asal ditulis, dan alert menyala sebelum habis (Asumsi desain).",
      "2. Jawaban yang tidak datang dibaca sebagai penolakan. Jurnal asal dibalik padahal Citra sudah menerima uangnya, jadi uang itu ada di dua tempat.",
      "- [ ] Jawaban yang tidak datang dari database lain tidak dibaca sebagai penolakan.",
      "Tidak ada `double` di jalur uang.",
      "- [ ] Tidak ada jenis jurnal yang dikecualikan dari aturan jumlah nol.",
      "Tidak semua pihak menulis rupiah tanpa desimal.",
      "adalah top-up yang salah ketik, bukan tukar. Pesannya menyebut jumlah yang bukan nol:",
      "Jumlah tukar per detik belum ditulis di PRD, jadi beban bukan alasan keputusan ini.",
      "TigerBeetle dan Temporal tetap sengaja belum, dan dibahas di [[t6-adr-69]].",
      "Butuh persetujuan penerima, dan aturannya belum ditulis",
      "Ledger Tahap 2 dibuat saat Rekeningo hanya mengenal rupiah. Kolom `jumlah` di tabel `posting` adalah bilangan bulat, dan mata uangnya hanya tertulis di komentar:",
      "Cerita hanya menulis empat posting dan rata-rata Rp19.",
      "Bentuk lain hanya dipakai di batas pihak luar, lewat satu fungsi konversi.",
      "Cerita hanya menulis tukar dari negara pertama ke negara kedua",
      "Jumlah tujuan ke bawah dan nilai baliknya ke atas. Sisanya masuk akun selisih pembulatan di ledger asal, bukan akun likuiditas.",
      "Asumsi desain berarti Asumsi tentang rancangan ADR 65, bukan tentang beban.",
      "Jurnal tujuan bisa saja sudah tercatat, dan membalik jurnal asal membuat uangnya ada di dua tempat.",
    ]) expect(hitung(badan, k), k).toBe(k.startsWith("Jurnal di ledger rupiah") || k.startsWith("Kenapa itu belum") ? 2 : 1); // dua soal di blok Mulai diulang di Cek diri
  });
  test("teks simpul widget dan diagram: label dan keterangan tiap simpul", () => {
    expect(banding.judul).toBe(`Satu tukar Rp${rb(KIRIM)}: satu jurnal atau dua jurnal terhubung`);
    expect(banding.opsi.map((o) => o.baris.flat().map((s) => `${s.label} | ${s.sub}`))).toEqual([
      [`Budi mengirim Rp${rb(KIRIM)} | ke Citra di negara kedua`, "Satu jurnal tukar | empat posting, dua mata uang", "Aturan jumlah nol | dimatikan untuk tukar", "Kurs | tidak ikut tersimpan", "Sisa pembulatan | tanpa akun"],
      ["Jurnal asal | ledger rupiah, negara pertama", "Jurnal tujuan | ledger negara kedua", "Aturan jumlah nol | berlaku di tiap ledger", "Referensi tukar | unik, tidak kedaluwarsa", "Versi kurs | pembilang dan penyebut", "Akun selisih pembulatan | di ledger rupiah"],
    ]);
    expect(banding.opsi.map((o) => o.judulBaris)).toEqual([["", "Yang dijaga database", "Yang dicatat"], ["", "Yang dijaga database", "Yang dicatat"]]);
    const d = DataRantai.parse(rantaiMentah);
    expect([d.judul, d.baris[1]!.sub, d.catatan]).toEqual(["Jumlah posting: satu jurnal lawan dua jurnal", "dua jurnal terhubung", "Baris atas adalah kejadian di cerita (Ilustrasi). Baris bawah adalah isi ADR 65 (Asumsi desain): tidak satu pun dijalankan di lab."]);
  });
  test("baris riset: tanggal, versi, hitungan, kutipan, dan rujukan halaman", () => {
    const tanggal = ROW.join("\n").match(/\d{4}-\d{2}-\d{2}/g)!;
    const jumlah: Record<string, number> = {}; for (const x of tanggal) jumlah[x] = (jumlah[x] ?? 0) + 1;
    expect(jumlah).toEqual({ "2026-12-24": 9, "2026-12-21": 1, "2026-10-18": 1, "2019-10-16": 1 });
    expect(ROW.map((b) => pecahBaris(b).slice(3).join(" | "))).toEqual(["6.7 (Paham, ADR 65) | Baru; memperinci R6-10", "6.7 (Coba, Yang dikira, opsi C) | Tidak berubah sejak R6-39", "6.7 (Di app, Di batas pihak luar) | Baru; memperinci R6-10", "6.7 (Putuskan, Kasus industri) | Baru", "6.7 (Paham, ADR 65) | Baru"]);
    for (const [i, k] of [
      [0, "rilis terbaru 0.18.2, terbit 2026-12-21"], [0, '"Normalizing to a single currency at the application level'], [0, '"the application should round'], [0, '"as a separate transfer"'], [0, 'Kalimat "satu cluster" di naskah adalah penalaran dari "in the request"'],
      [1, '"DivisionPrecision is the number of decimal places in the result when it doesn\'t divide exactly"'], [1, '"Use DivRound to choose the precision per call"'], [1, `Hitungan sendiri: ${rb(KIRIM)} ÷ ${rb(KURS)} = 2.000 ÷ 207, dan 207 = 3² × 23, jadi desimalnya tidak berhenti. Angka ${DIGIT} digit hanya ada di naskah`],
      [2, '"12 digits for IDR, for a maximum charge of 9,999,999,999.99 IDR (999999999999)" untuk metode selain kartu'], [2, '"When compiling to JavaScript, integers are restricted'],
      [3, "Kasus industri ADR 65"], [3, '"Books, an immutable double-entry accounting database service"'], [3, '"all transactions (which we call "journal entries") must balance to 0'], [3, '"we picked Google Cloud Spanner.'], [3, '"there are no update statements'],
      [4, 'PostgreSQL 17, PREPARE TRANSACTION'], [4, '2.7 (tanda posting, invarian 1 dan 3), 2.8 (ADR 6 aturan 6: hanya admin membuat jurnal pembalik), 5.21 (ADR 54 aturan 1 dan 5, dan "tiga atau lebih"), 5.30 (butir 9: lebih dari tiga), 6.1 (aturan Pak Hadi v6, target 0 jurnal), 6.2 (694,4 dan 463,0 per detik, RTT 10 ms).'],
    ] as [number, string][]) expect(ROW[i]!, k).toContain(k);
  });
});

describe("penutup celah tinjauan tanpa kunci: tabel per sel, langkah saga, kalimat uang, soal, dan kartu (keputusan 1737)", () => {
  // Isi di bawah ditulis tangan dari halaman yang sudah dihitung ulang dan dibaca ke sumbernya; PERBARUI_KUNCI tidak menimpanya.
  test("tabel ADR 65 per sel: opsi, kapan salah, dan sengaja belum", () => {
    expect(tabelDari(badan, "| | A. Semua saldo").slice(2)).toEqual([
      ["Cara kerja", "Semua saldo disimpan dalam rupiah, dan app mengubahnya ke uang tiap user", "Satu tabel posting dengan kolom mata uang, dan aturan jumlah nol per mata uang di tiap jurnal", "Jumlah dan kurs dihitung dan disimpan sebagai decimal, dan jurnalnya tetap satu", "Database khusus ledger: satu ledger per mata uang, dan dua transfer ditautkan", "Satu ledger per mata uang di database negaranya. Tukar adalah dua jurnal yang dihubungkan saga"],
      ["Kelebihan", "Satu ledger, dan aturan jumlah nol tidak berubah", "Satu transaction membungkus seluruh tukar, jadi tidak ada separuh jalan", "Hitungan kurs tidak ditulis tangan", "Kedua transfer berhasil atau gagal bersama", "Tiap ledger tetap memakai aturan Tahap 2, dan data negara kedua tidak pindah"],
      ["Kekurangan", "Saldo Citra turun dari 966 menjadi 961 unit saat kurs bergerak ke 10.400, tanpa jurnal", "Saldo semua negara ada di satu database, padahal PRD v6 memisahkannya. Negara yang jauh menunggu RTT, yaitu waktu satu pesan pergi dan pulang, di tiap commit", "Pembagian tetap membulatkan, dan sisanya tetap tanpa akun", "Satu cluster untuk dua negara mengulang masalah opsi B, dan dua cluster tetap butuh saga", "Ada keadaan separuh jalan yang harus dipantau, dan kompensasinya menunggu admin"],
      ["Biaya operasional", "Tim Keuangan menjelaskan saldo yang bergerak tiap kurs berubah", "Satu database menanggung 694,4 transaksi uang per detik di puncak, atau 463,0 bila tiap user aktif bertransaksi 2 kali ([[t6-fitur-teknis]])", "Satu dependency, dan aturan presisi yang sama di semua service", "Satu database baru yang dijalankan, dipantau, dan dicadangkan", "Worker, alert untuk tukar yang tertahan, dan saldo likuiditas di tiap ledger"],
      ["Bukti", "Hitungan atas Ilustrasi", "Hitungan atas Asumsi: RTT 10 ms pada 1.000 km. Kapasitasnya belum terukur", "Dibaca ke `decimal.go` v1.6.0, Tidak dijalankan", "Tidak dijalankan: butir 9 ADR 60 belum terukur ([[t5-adr-60]])", "Rekaman lab Tahap 2 dan 5 untuk aturan jumlah nol dan referensi unik. Saga Tidak dijalankan"],
    ]);
    expect(tabelDari(badan, "| Salah saat |").slice(2)).toEqual([
      ["Jenis alur panjang lebih dari tiga", "Jumlah jenis alur yang melewati beberapa transaction", "Dua: satu alur panjang (cicilan dan tabungan) dan satu saga pendek (tukar). ADR 54 menulis tiga atau lebih, dan ADR 60 lebih dari tiga. ADR ini memakai angka ADR 60", "Daftar alur milik tim Ledger dan Tabungan"],
      ["Tukar yang selesai harus dibatalkan, dan penerima sudah memakai uangnya", "Tukar selesai yang diminta batal", "Belum ada angkanya. Jurnal pembalik akan ditolak aturan saldo tidak negatif ([[t2-ledger]], Penalaran)", "Permintaan pembatalan di back office"],
      ["Selisih pembulatan lebih dari Rp1.000.000 per hari (Asumsi, ambang Pak Hadi belum ditetapkan)", "Mutasi harian akun selisih pembulatan", "156.047 ÷ 7 = Rp22.292 per hari, atau 2,2% dari ambang. Pada rata-rata Rp19, ambang itu berarti 52.632 tukar per hari (Hitungan atas Ilustrasi)", "Laporan harian per mata uang"],
      ["Eksponen salah dikonversi di batas pihak luar", "Selisih rekonsiliasi dengan pihak luar", "Belum terukur. Rupiah 0 lawan 2 desimal berarti 100 kali", "Rekonsiliasi harian ([[t4-rekonsiliasi]])"],
    ]);
    expect(tabelDari(badan, "| Yang ditunda |").slice(2)).toEqual([
      ["Memasang TigerBeetle atau Temporal", "Pemicu butir 9 ADR 60 belum terpenuhi", "[[t6-adr-69]]"],
      ["Tukar langsung antara negara kedua dan ketiga", "Cerita hanya menulis tukar dari negara pertama ke negara kedua", "Belum dijadwalkan"],
      ["Laporan gabungan dalam rupiah", "Pak Hadi menandatangani laporan per mata uang", "Belum dijadwalkan"],
      ["Membatalkan tukar yang sudah selesai", "Butuh persetujuan penerima, dan aturannya belum ditulis", "Belum dijadwalkan"],
      ["Kompensasi tanpa admin", "ADR 6 dan ADR 54 hanya mengizinkan admin membuat jurnal pembalik ([[t2-adr-ledger]])", "Belum dijadwalkan"],
    ]);
  });
  test("baris riset: kata penentu yang lolos putaran tinjauan", () => {
    const r = ["R6-140", "R6-141", "R6-143", "R6-144"].map(barisRiset);
    for (const k of ['"it implicitly records the exchange rate and spread', "(kata remainder dan rounding tidak muncul)"]) expect(r[0], k).toContain(k);
    expect(r[1]).toContain("`decimal.go` di tag v1.6.0 sama per byte dengan master");
    expect(r[2]).toContain("tetapi kata currency tidak muncul dan cara mencatat tukar tidak dijelaskan (dicari 2026-12-24), jadi bukan bukti untuk tukar mata uang");
    for (const k of ["Dua database tanpa satu transaction", '"not intended for use in applications or interactive sessions"']) expect(r[3], k).toContain(k);
  });
  test("lima langkah saga, kata demi kata", () => {
    const s = badan.slice(badan.indexOf("**Saga-nya lima langkah"), badan.indexOf("Penahan di langkah 4")).split("\n").filter((b) => /^\d+\. /.test(b));
    expect(s).toEqual([
      "1. Permintaan Budi datang dengan Idempotency-Key ([[t2-idempotency]]). Server menyimpan nomor tukar, versi kurs, kedua jumlah, dan statusnya.",
      "2. Jurnal asal tercatat di ledger rupiah dengan referensi `tukar:<nomor>`. Saldo Budi diperiksa di transaction yang sama, dan perintah untuk negara kedua masuk outbox ([[t3-outbox]]).",
      "3. Worker mengirim perintah itu ke negara kedua dengan referensi yang sama.",
      "4. Ledger negara kedua mencatat jurnal tujuan. Perintah yang datang dua kali ditahan referensi unik, dan jawabannya tetap sukses.",
      "5. Status menjadi selesai. Bila negara kedua menolak dengan pasti, misalnya akun Citra dibekukan, penolakan itu disimpan di sana dengan referensi yang sama. Sesudahnya admin membalik jurnal asal dengan alasan tertulis, seperti di ADR 54.",
    ]);
  });
  test("kalimat uang dan batasnya, masing-masing satu kali", () => {
    for (const k of [
      "ADR 65 menulis satu jurnal di ledger rupiah dan satu di ledger negara kedua. Keduanya terhubung lewat referensi yang sama dan akun likuiditas, yaitu akun milik pihak yang menyediakan kedua mata uang.",
      "Versi pertama menaruh keduanya di satu jurnal, dan aturan jumlah nol dimatikan untuk jurnal itu (Ilustrasi).",
      "Lalu pilih kejadian di widget dan lihat simpul mana yang memegangnya di versi pertama dan di ADR 65.",
      "Unit terkecil, atau minor unit, adalah satuan paling kecil yang bisa disimpan.",
      "ADR 65 memakai kurs yang tersimpan di kedua jurnal.</p>",
      "Dugaan pertama tim adalah pembulatan kurs.",
      "**Pustaka decimal juga membulatkan.**",
      "**Desimal tambahan di ledger memindahkan sisanya.**",
      "Sisa itu tetap butuh akun, kali ini dalam uang negara kedua.",
      "**Aturan jumlah nol berlaku per mata uang.**",
      "**Database menolak jurnal itu dengan benar.**",
      "Dengan pengecualian, database tidak lagi memeriksa jurnal tukar. Kesalahan yang lebih besar dari Rp19 juga akan lolos (Penalaran, Tidak dijalankan).",
      "Satu jurnal dengan dua mata uang bisa berjumlah nol dan tetap salah di keduanya.",
      "**Tukar adalah dua jurnal.**",
      "**Di sini kedua ledger ada di dua database.**",
      "ADR 65 menaruh tiap ledger di database negara pemiliknya.",
      "ADR 65 memakai saga, yaitu rangkaian transaction lokal yang dibatalkan dengan kompensasi bila satu langkah gagal.",
      "**Selisih kecil tetap butuh akun.**",
      "Di skema ledger, akun likuiditas dan akun selisih pembulatan adalah baris di tabel `buku`.",
      "Tukar Rp100.000 yang sama ditulis ulang menurut ADR 65 (Hitungan atas Ilustrasi, Tidak dijalankan):",
      "**Pembulatannya tiga langkah, semuanya bilangan bulat.**",
      "Sisa yang lebih besar berarti ada yang salah hitung.",
      "App menyimpan jumlah sebagai `int` dalam unit terkecil, bersama kode mata uang dan eksponennya.",
      "Server yang menghitung tukar, dan app menampilkan kurs, jumlah yang diterima, dan status diproses sampai tukar selesai.",
      "Semua angka tukar di halaman ini adalah Ilustrasi atau Hitungan atas Ilustrasi.",
      "- Rekaman jurnal yang ditolak dan referensi unik berasal dari satu database dengan satu mata uang.",
      "M56 menunjukkan 8.213 jurnal tukar yang lolos karena aturan jumlah nol dimatikan, dengan selisih tanpa akun.",
      "Tahap ini tanpa lab, jadi bukti tiap opsi berlabel Tidak dijalankan atau Hitungan.",
      "Bila semua saldo boleh tinggal di satu database, B lebih sederhana daripada E (Penalaran).",
      "Pustaka itu mengatur presisi hitungan, dan M56 butuh akun untuk sisa dan aturan jumlah nol per mata uang.",
      "Books memakai Google Cloud Spanner, satu database SQL terdistribusi",
      "- [ ] Jumlah uang bertipe bilangan bulat dalam unit terkecil, dan selalu dibawa bersama mata uangnya.",
      "Tukar mengubah satu mata uang menjadi mata uang lain dengan kurs, yaitu harga satu mata uang dalam mata uang lain.",
      "Database lama mereka dipecah menjadi beberapa shard, dan transaction antar shard akhirnya harus ditangani.",
      "PostgreSQL punya `PREPARE TRANSACTION` untuk transaction lintas database",
      "Batasnya: tulisan itu dibuat karyawan tentang sistemnya sendiri.",
      "PRD v6 menulis transfer antar negara dengan kurs yang disimpan sebagai fitur P0.",
      "3. Satu integrasi mengirim rupiah dengan eksponen yang salah, dan jumlahnya meleset 100 kali.",
      "Pembagian database per negara dibahas di [[t6-residensi]].",
      "**Kapan keputusan ini salah.** Tiap baris menulis kejadian yang membuka ADR ini lagi.",
      "Tebak dulu satu angka.",
      "Mereka mengusulkan menambah desimal, atau memakai pustaka decimal 31 digit (Ilustrasi).",
    ]) expect(hitung(badan, k), k).toBe(1);
  });
  test("soal Mulai sama dengan soal Cek diri, dan jawaban kartu sama dengan jawaban di halaman", () => {
    const mulai = [...bagianBlok("Mulai").matchAll(/^\d+\. (.+)$/gm)].map((m) => m[1]!);
    const soal = [...badan.matchAll(/^\*\*(\d)\.\*\* (.+)$/gm)].map((m) => m[2]!);
    expect(mulai).toHaveLength(3);
    mulai.forEach((x, i) => expect(soal[i]!.startsWith(x.replace(/\?$/, "")), `soal ${i + 1}`).toBe(true));
    const jawab = [...bagianBlok("Kunci").matchAll(/<summary>Jawaban<\/summary>\n\n([\s\S]*?)\n\n<\/details>/g)].map((m) => m[1]!);
    const kartu = kartuSemua.filter((x) => x.halaman === "t6-m56").map((x) => x.jawab);
    expect(jawab).toHaveLength(4);
    expect(kartu).toEqual(jawab);
  });
  test("sumber luar yang dijalankan tidak ada: enam rujukan produk berlabel Tidak dijalankan, saga dan Square hanya bertanggal", () => {
    const r = [...badan.matchAll(/\((?:\[[^\]]+\]\([^)]+\)), dibuka 2026-12-24(, Tidak dijalankan)?\)/g)].map((m) => [m[0].match(/https:\/\/([^/]+)/)![1], !!m[1]]);
    expect(r).toHaveLength(8);
    expect(r.filter((x) => !x[1]).map((x) => x[0])).toEqual(["microservices.io", "developer.squareup.com"]);
    expect(badan).toContain("(Hitungan atas Ilustrasi dan Asumsi desain, Tidak dijalankan).</p>");
  });
});

// --- lapis 2: kunci per baris, sidik kata penentu, struktur, angka, dan label
const KATA = ["tidak", "bukan", "belum", "hanya", "tanpa", "sesudah", "sebelum", "juga", "setiap", "semua", "lebih dari", "paling banyak", "selalu", "sama", "sampai", "tetap", "tiap", "satu", "dua", "tiga", "empat", "lima", "enam", "atau", "dan", "kecuali", "saja", "baru", "masih", "kurang", "cukup", "ya", "karena", "jadi", "bila", "saat", "bisa", "boleh", "harus", "mungkin", "terpenuhi", "terbukti", "dibaca", "diukur", "direkam", "dijalankan", "ditolak", "berhasil", "naik", "turun", "di atas", "di bawah", "tepat", "ambang", "syarat", "pemicu", "sebelas", "delapan", "tujuh", "sembilan", "ke bawah", "ke atas", "asal", "tujuan", "terpisah", "dibalik", "dihapus", "dimatikan", "sebaiknya", "menguntungkan", "bukan"];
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
const h16 = (t: string): string => createHash("sha256").update(t).digest("hex").slice(0, 16);
const angkaDari = (t: string): string[] => [...t.replace(/\]\([^)]*\)/g, "]").matchAll(/(?<![\w.])\d+(?:[.,]\d+)*(?!\w)/g)].map((m) => m[0]);
const SPLIT = /(?<=[.!?])\s+(?=[A-Z0-9"(\[*_`])/;
const prosa = badan.split("\n").filter((b) => b.trim() !== "" && !b.startsWith("<Snippet"));
const struktur = prosa.map((b) => {
  if (b.startsWith("#")) return b.match(/^#+/)![0];
  if (b.startsWith("|")) return `|:${b.split("|").length - 2}`;
  if (b.startsWith("<")) return b.match(/^<\/?[A-Za-z]+/)![0];
  const n = b.split(SPLIT).length;
  if (b.startsWith("- ")) return `-:${n}`;
  if (/^\d+\. /.test(b)) return `${b.match(/^\d+/)![0]}.:${n}`;
  if (/^\*\*\d+\.\*\*/.test(b)) return `**${b.match(/\d+/)![0]}**:${n}`;
  return `p:${n}`;
});
const kartuM56 = kartuSemua.filter((x) => x.halaman === "t6-m56");
const NAMA = ["budi", "citra", "pak hadi", "tim wilayah", "tim ledger", "tigerbeetle", "stripe", "square", "dart", "spanner", "temporal", "postgresql", "admin", "akun likuiditas", "akun selisih pembulatan", "saga", "spread", "jurnal asal", "jurnal tujuan", "jurnal pembalik", "referensi", "rupiah", "negara kedua", "negara pertama", "unit terkecil"];
const sidikSekarang = {
  label: {
    rekamanLab: (halaman.match(/Rekaman lab/g) ?? []).length, tidakDijalankan: (halaman.match(/Tidak dijalankan/g) ?? []).length, asumsi: (halaman.match(/Asumsi/g) ?? []).length,
    hitungan: (halaman.match(/Hitungan/g) ?? []).length, ilustrasi: (halaman.match(/Ilustrasi/g) ?? []).length, perluVerifikasi: (halaman.match(/\[perlu verifikasi\]/g) ?? []).length,
    penalaran: (halaman.match(/Penalaran/g) ?? []).length, dibuka: (halaman.match(/dibuka 2026-12-24/g) ?? []).length, tanggal: (halaman.match(/2026-12-24/g) ?? []).length,
  },
  halaman: sidikKata(halaman, KATA), rantai: sidikKata(nilaiString(rantaiMentah).join("\n"), KATA), banding: sidikKata(nilaiString(banding).join("\n"), KATA),
  nama: sidikKata(halaman, NAMA),
  kode: [...badan.matchAll(/`([^`]+)`/g)].map((m) => m[1]!),
  snippet: badan.split("\n").filter((b) => b.startsWith("<Snippet")).map(h16),
  struktur: struktur.join(" "), angka: prosa.flatMap((b) => angkaDari(b)).join(" "),
  tabel: badan.split("\n").filter((b) => b.startsWith("|")).map(h16),
  riset: ["R6-140", "R6-141", "R6-142", "R6-143", "R6-144"].map((id) => h16(barisRiset(id))),
  berkas: { rantai: h16(JSON.stringify(rantaiMentah)), banding: h16(JSON.stringify(banding)), kartu: h16(JSON.stringify(kartuM56)), frontmatter: h16(halaman.split("\n---\n")[0]!) },
};
const sekarang = {
  halaman: halaman.split("\n").filter((b) => b.trim() !== ""),
  json: { rantai: tekstual(rantaiMentah), banding: tekstual(banding), kartu: tekstual(kartuM56) },
};

if (process.env.PERBARUI_KUNCI === "1") {
  const isi = `// Dihasilkan dari file saat ini oleh PERBARUI_KUNCI=1 (lihat m56-jurnal-tukar.halaman.test.ts). Ubah hanya sesudah membaca perbedaannya.\n` +
    `export const SIDIK = ${JSON.stringify(sidikSekarang)};\n` +
    `export const KALIMAT_TERKUNCI: string[] = ${JSON.stringify(sekarang.halaman, null, 1)};\n` +
    `export const KUNCI_JSON: Record<string, string[]> = ${JSON.stringify(sekarang.json, null, 1)};\n`;
  fs.writeFileSync(path.join(__dirname, "m56-jurnal-tukar.halaman.nilai.ts"), isi);
}

describe("kunci kalimat: teks halaman, diagram, banding, dan kartu terkunci per baris (lapis 2)", () => {
  (tanpaKunci ? test.skip : test)("setiap baris halaman sama dengan yang dikunci, dalam urutan yang sama", () => {
    expect(sekarang.halaman).toEqual(KALIMAT_TERKUNCI);
  });
  (tanpaKunci ? test.skip : test)("setiap string dan angka diagram, banding, dan kartu sama dengan yang dikunci", () => {
    expect(sekarang.json).toEqual(KUNCI_JSON);
  });
});

describe("penutup celah mutasi tanpa kunci: label, kata penentu, struktur, angka, tabel, riset, dan berkas", () => {
  (tanpaSidik ? test.skip : test)("jumlah label per jenis: Asumsi tidak naik menjadi Rekaman lab, dan tanggal buka tidak bergeser", () => {
    expect(sidikSekarang.label).toEqual(SIDIK.label);
  });
  (tanpaSidik ? test.skip : test)("sidik kata penentu halaman, diagram, dan banding", () => {
    expect(sidikSekarang.halaman).toEqual(SIDIK.halaman);
    expect(sidikSekarang.rantai).toEqual(SIDIK.rantai);
    expect(sidikSekarang.banding).toEqual(SIDIK.banding);
  });
  (tanpaSidik ? test.skip : test)("sidik struktur, angka prosa, tabel per baris, baris riset, dan berkas JSON serta frontmatter", () => {
    expect(sidikSekarang.nama).toEqual(SIDIK.nama);
    expect(sidikSekarang.kode).toEqual(SIDIK.kode);
    expect(sidikSekarang.snippet).toEqual(SIDIK.snippet);
    expect(sidikSekarang.struktur).toBe(SIDIK.struktur);
    expect(sidikSekarang.angka).toBe(SIDIK.angka);
    expect(sidikSekarang.tabel).toEqual(SIDIK.tabel);
    expect(sidikSekarang.riset).toEqual(SIDIK.riset);
    expect(sidikSekarang.berkas).toEqual(SIDIK.berkas);
  });
});

// Penjaga halaman 6.10 (keputusan 1747, tinjauan 1749): tabel sebelas tim, rumpun jaga, giliran per kuartal, urutan panggilan 03.10, tabel dan aturan
// ADR 68, lima metrik DORA, widget banding, Rantai, tebakan, label sumber, tautan, dan baris riset R6-155 sampai R6-159.
// Tiga lapis: (1) nilai turunan dari naskah Tahap 6 (tabel tim, baris ADR 68, paragraf minggu 21), registry, dan halaman 5.9, 5.27, 5.28, 6.1, 6.2, 6.3,
// 6.5, 6.6, 6.8, dan 6.9; (2) tiap paragraf prosa dengan frasa sumbernya (.kunci.ts, dimatikan TANPA_KUNCI=1); (3) sidik teks (.nilai.ts, dimatikan
// TANPA_SIDIK=1). Tahap 6 tanpa lab: tidak ada rekaman di halaman ini. Penjaga tidak menangkap SALAHNYA kalimat yang terkunci.
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { describe, expect, test } from "vitest";
import cerita from "../../data/cerita.json";
import rantaiMentah from "../../data/diagram/t6-tim-infra-inti.json";
import glosarium from "../../data/glosarium.json";
import bandingMentah from "../../lama/widgets/data/t6-tim-infra-banding.json";
import { cekTemplat, daftarBlok } from "./blok";
import { DataRantai } from "./rantai";
import { KUNCI, KUTIPAN } from "./tim-infra-t6.halaman.kunci";
import { BARIS_MDX, BARIS_RISET, TEKS_BANDING, TEKS_INTI } from "./tim-infra-t6.halaman.nilai";

const akar = path.resolve(import.meta.dirname, "../../..");
const baca = (rel: string): string => fs.readFileSync(path.join(akar, rel), "utf8");
const SIDIK = !process.env.TANPA_SIDIK;
const KUNCI_AKTIF = !process.env.TANPA_KUNCI;

const mdx = baca("situs/src/content/docs/tahap-6/tim-infra.mdx");
const front = mdx.split(/^---\n/m)[1]!;
const badan = mdx.split(/^---\n/m).slice(2).join("---\n");
const naskah = baca("plan/CERITA-TAHAP-6.md");
const riset = baca("plan/RISET-TAHAP-6.md");
const teksBanding = baca("situs/lama/widgets/data/t6-tim-infra-banding.json");
const teksInti = baca("situs/data/diagram/t6-tim-infra-inti.json");

interface H { id: string; judul: string; path: string; tahap: number; nomor?: string; ada?: boolean; adr?: number[]; jenis?: string; inti?: boolean; menit?: number; prasyarat?: string[]; peran?: string[] }
const hal = cerita.halaman as unknown as H[];
const dari = (id: string): H => {
  const h = hal.find((x) => x.id === id);
  if (!h) throw new Error(`registry: ${id} tidak ada`);
  return h;
};
const reg = dari("t6-tim-infra");
const teksHalaman = (id: string): string => baca(`situs/src/content/docs/${dari(id).path.replace(/\.md$/, ".mdx")}`).replace(/\s+/g, " ");
const cocok = (teks: string, re: RegExp): RegExpMatchArray => {
  const m = teks.match(re);
  expect(m, `tidak cocok: ${re}`).not.toBeNull();
  return m!;
};
const hitung = (s: string, x: string): number => s.split(x).length - 1;
const sel = (b: string): string[] => b.replace(/\\\|/g, "¦").split("|").slice(1, -1).map((c) => c.trim());
const barisAwal = (sumber: string, awal: string): string => {
  const b = sumber.split("\n").filter((x) => x.startsWith(awal));
  expect(b.length, `baris harus satu: ${awal}`).toBe(1);
  return b[0]!;
};
const sekali = (kalimat: string, di = badan) => expect(hitung(di, kalimat), `harus tepat satu kali: ${kalimat}`).toBe(1);
// Pembulatan setengah ke atas seperti pembaca (bukan toFixed), koma desimal.
const bulat = (n: number, d = 0): number => Math.floor(n * 10 ** d + 0.5 + 1e-9) / 10 ** d;
const num = (s: string): number => Number(s.replace(/\.(?=\d{3})/g, "").replace(",", "."));
const id1 = (n: number): string => bulat(n, 1).toFixed(1).replace(".", ",");
/** Persen seperti di halaman: satu desimal, tanpa ",0". */
const persen = (n: number): string => `${id1(n * 100).replace(/,0$/, "")}%`;
const jaga = (orang: number, penjaga = 2): string => `${penjaga} ÷ ${orang} = ${persen(penjaga / orang)}`;
const blokDari = (nama: string): string => cocok(badan, new RegExp(`<Blok nama="${nama}"[^>]*>([\\s\\S]*?)</Blok>`))[1]!;
const mulai = blokDari("Mulai"), coba = blokDari("Coba"), paham = blokDari("Paham"), putuskan = blokDari("Putuskan"), kunci = blokDari("Kunci");
const inti = mulai.split("### Kejadian\n")[0]!;
const tabel = (teks: string, kepala: string): string[][] => {
  const b = teks.split("\n");
  const i = b.findIndex((x) => x.startsWith(kepala));
  expect(i, `tabel tidak ada: ${kepala}`).toBeGreaterThanOrEqual(0);
  const out: string[][] = [];
  for (let k = i; k < b.length && b[k]!.startsWith("|"); k++) out.push(sel(b[k]!));
  return out;
};

// ---- masukan: naskah ------------------------------------------------------------------------------------------------------------
const a68 = sel(barisAwal(naskah, "| 68 |"));
const butir68 = a68[1]!, opsi68 = a68[2]!, salah68 = a68[3]!;
const m21 = barisAwal(naskah, "Halaman Tim dan infra membuka dengan satu kejadian");
const latar = naskah.split("Sebelas tim:\n")[1]!.split("\nDelapan tim produk")[0]!;
const TIM = latar.split("\n").filter((l) => /^\| [A-Z]/.test(l) && !l.startsWith("| Tim |")).map(sel).map((c) => ({ nama: c[0]!, orang: Number(c[1]), pemimpin: c[2]!, pegang: c[3]! }));
const orang = (nama: string): number => {
  const t = TIM.find((x) => x.nama === nama);
  if (!t) throw new Error(`tim tidak ada di naskah: ${nama}`);
  return t.orang;
};
const total = TIM.reduce((s, t) => s + t.orang, 0);
// Rumpun dibaca dari butir ADR 68: "Uang (Pembayaran dan Ledger, 10 orang), Merchant dan Akun (10), ..."
const mR = cocok(butir68, /bukan per tim: Uang \(Pembayaran dan Ledger, (\d+) orang\), (\w+) dan (\w+) \((\d+)\), (\w+) dan (\w+) \((\d+)\), (\w+) dan (\w+) \((\d+)\), (\w+) dan (\w+) \((\d+)\)\./);
const RUMPUN = [
  { nama: "Uang", tim: ["Pembayaran", "Ledger dan Tabungan"], orang: Number(mR[1]) },
  ...[2, 5, 8, 11].map((k) => ({ nama: `${mR[k]} dan ${mR[k + 1]}`, tim: [mR[k]!, mR[k + 1]!], orang: Number(mR[k + 2]) })),
];
const rumpunTim = (nama: string) => RUMPUN.find((r) => r.tim.includes(nama));
const batas = Number(cocok(butir68, /paling banyak (\d+)% waktu per orang/)[1]);
const minimum = Number(cocok(opsi68, /di bawah minimum (\d+) untuk satu lokasi/)[1]);
const duaLokasi = Number(cocok(opsi68, /menulis (\d+) orang per tim sebagai minimum yang wajar untuk dua lokasi/)[1]);
const rumpunMaks = Number(cocok(salah68, /Rumpun melewati (\d+) orang \(Asumsi\)/)[1]);
const shiftM = cocok(salah68, /Insiden lebih dari (\d) per shift (\d+) jam/);
const operasi = Number(cocok(salah68, /Waktu operasi murni lebih dari (\d+)%/)[1]);
const MINGGU_KUARTAL = 13; // 52 minggu dibagi empat kuartal
const giliran = MINGGU_KUARTAL * 2;
const m54 = cocok(barisAwal(naskah, "| M54 |"), /gagal (\d,\d)% selama (\d+) menit/);
const wilayahMati = Number(cocok(barisAwal(naskah, "| M55 |"), /tidak terjangkau (\d+) menit/)[1]);

const t527 = teksHalaman("t5-tim-infra"), t61 = teksHalaman("t6-prd"), t62 = teksHalaman("t6-fitur-teknis"), t63 = teksHalaman("t6-m52"), t65 = teksHalaman("t6-m54"), t66 = teksHalaman("t6-m55"), t68 = teksHalaman("t6-residensi"), t69 = teksHalaman("t6-m57"), t59 = teksHalaman("t5-rpo-rto"), t528 = teksHalaman("t5-onprem");
const barisRiset = (n: number) => barisAwal(riset, `| R6-${n} |`);

describe("susunan, registry, dan meta", () => {
  test("jenis tim-infra: lima blok, dua pertama terbuka, atribut aman hanya di Coba", () => {
    const b = daftarBlok(badan);
    expect(cekTemplat("tim-infra", b)).toEqual([]);
    expect(b.map((x) => x.nama)).toEqual(["Mulai", "Coba", "Paham", "Putuskan", "Kunci"]);
    expect(b.map((x) => x.buka)).toEqual([true, true, false, false, false]);
    expect(hitung(badan, "aman=")).toBe(1);
    expect(badan).toContain('aman="Kalau berhenti di sini, kamu sudah bisa menghitung waktu jaga: jumlah penjaga tiap minggu dibagi jumlah orang di rotasi.">');
    expect([hitung(badan, "<details"), hitung(badan, "</details>"), hitung(badan, "{banding.fitur.map(")]).toEqual([7, 7, 1]);
  });
  test("registry: 6.10, ada, ADR 68, prasyarat, dan peran sesuai jalur naskah", () => {
    expect([reg.nomor, reg.tahap, reg.jenis, reg.ada, reg.inti]).toEqual(["6.10", 6, "tim-infra", true, true]);
    expect(reg.adr).toEqual([68]);
    expect(reg.prasyarat).toEqual(["t6-m57", "t5-tim-infra"]);
    const c = sel(barisAwal(naskah, "| 6.10 |"));
    expect([c[2], c[3]]).toEqual([reg.judul, "Tim dan infra"]);
    const jalur = (nama: string) => cocok(naskah.split("Jalur per peran:")[1]!, new RegExp(`\\*\\*${nama}\\*\\*[^\\n]*`))[0];
    expect(jalur("DevOps")).toContain("6.10");
    for (const p of ["Mobile", "Security"]) expect(jalur(p)).not.toContain("6.10");
    expect(reg.peran).toEqual(["devops", "backend"]);
  });
  test("title, meta, dan description: nomor dan judul registry, menit registry, prasyarat registry, angka naskah", () => {
    expect(front).toContain(`title: "${reg.nomor} ${reg.judul}"\n`);
    const meta = cocok(badan, /<p class="meta">Baca (\d+) menit · coba (\d+) menit · Prasyarat: (.+?) · Jalur inti<\/p>/);
    expect(Number(meta[1]) + Number(meta[2])).toBe(reg.menit);
    expect(meta[2]).toBe("3");
    expect(meta[3]).toBe(reg.prasyarat!.map((p) => `[[${p}]]`).join(", "));
    expect(front).toContain("description: Minggu 21. Dua orang di tim Notifikasi menjaga tiga minggu beruntun, dan satu meminta keluar dari rotasi. ADR 68 membentuk lima rumpun jaga, mencatat pemilik tiap service, dan menulis kapan pilihan ini salah.\n");
    expect(RUMPUN.length).toBe(5);
    expect(m21).toContain("satu kejadian, minggu 21.");
    expect(m21).toContain("menjaga tiga minggu beruntun, dan satu dari mereka meminta keluar dari rotasi (Ilustrasi)");
  });
  test("tiap [[id]] ada di registry; rujukan dan jumlahnya tetap; ADR yang disebut punya halaman pemilik", () => {
    const ids = [...badan.matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => m[1]!);
    for (const i of ids) dari(i);
    const n: Record<string, number> = {};
    for (const i of ids) n[i] = (n[i] ?? 0) + 1;
    expect(n).toEqual({ "t6-m57": 2, "t5-tim-infra": 4, "t5-onprem": 1, "t5-rpo-rto": 1, "t6-fitur-teknis": 1, "t6-prd": 6, "t6-adr-69": 2, "t6-m54": 4, "t6-m55": 3, "t6-residensi": 1, "t6-m52": 2, "t6-m53": 1 });
    const adr = [...new Set([...badan.matchAll(/ADR (\d+)/g)].map((m) => Number(m[1])))].sort((a, b) => a - b);
    const rumah: Record<number, string> = { 48: "t5-rpo-rto", 58: "t5-tim-infra", 59: "t5-onprem", 61: "t6-m52", 63: "t6-m54", 64: "t6-m55", 66: "t6-residensi", 68: "t6-tim-infra" };
    expect(adr).toEqual(Object.keys(rumah).map(Number));
    for (const k of adr) expect(dari(rumah[k]!).adr).toContain(k);
    expect(teksBanding + teksInti).not.toMatch(/\[\[|R6-|keputusan 17/);
  });
  test("heading, widget, skrip, dan entri glosarium DORA serta Rumpun jaga menunjuk halaman ini", () => {
    expect([...badan.matchAll(/^(#{2,6}) (.+)$/gm)].map((m) => `${m[1]!.length} ${m[2]}`)).toEqual([
      "2 Inti", "3 Kejadian", "3 Yang dikira", "3 Yang sebenarnya", "3 Dari mana angka 25% dan delapan orang", "3 Rotasi juga punya batas atas",
      "3 Siapa dibangunkan pukul 03.10", "3 Dua panggilan yang butuh orang tertentu", "3 Rumpun menjaga, tim pemilik memperbaiki", "3 Lima metrik DORA, per service",
      "3 Satu kasus industri: rotasi lintas tim di Intercom", "3 Untuk app Flutter", "3 Yang tidak dijalankan",
      "3 ADR 68: Giliran jaga per rumpun, pemilik service di katalog, dan lima metrik DORA per service", "3 Sengaja belum dilakukan",
      "3 Cek diri", "3 Saat me-review kode AI, cek ini", "3 Bacaan lanjut",
    ]);
    sekali('<WidgetLama nama="banding" src="data/t6-tim-infra-banding.json" />');
    sekali('<SkripLama daftar={["cerita","banding"]} />');
    sekali("<Rantai data={intiDiagram} ringkas />");
    expect(mdx).toContain('import intiDiagram from "../../../../data/diagram/t6-tim-infra-inti.json";');
    expect(mdx).toContain('import banding from "../../../../lama/widgets/data/t6-tim-infra-banding.json";');
    const g = glosarium as unknown as { t: string; b: string; u: string | null }[];
    for (const t of ["DORA", "Rumpun jaga"]) expect(g.find((x) => x.t === t)).toMatchObject({ b: "t6-tim-infra", u: "/tahap-6/tim-infra/" });
  });
});

describe("tim dan rumpun dari naskah", () => {
  test("tabel sebelas tim: orang, waktu jaga sendiri, rumpun, dan waktu jaga per rumpun dihitung dari naskah", () => {
    expect(TIM.length).toBe(11);
    expect(total).toBe(53);
    for (const r of RUMPUN) expect(r.tim.reduce((s, t) => s + orang(t), 0), r.nama).toBe(r.orang);
    const t = tabel(paham, "| Tim | Orang | Dijaga tim sendiri |");
    expect(t[0]).toEqual(["Tim", "Orang", "Dijaga tim sendiri", "Rumpun jaga (ADR 68)", "Dijaga per rumpun"]);
    const harap = [...RUMPUN.flatMap((r) => r.tim), "Security"].map((nama) => {
      const r = rumpunTim(nama);
      return [nama, String(orang(nama)), jaga(orang(nama)), r ? r.nama : "di luar rumpun", r ? jaga(r.orang) : "dipanggil sebagai eskalasi"];
    });
    expect(t.slice(2)).toEqual(harap);
    // urutan baris sama dengan halaman; semua tim naskah tercakup satu kali
    expect(new Set(t.slice(2).map((b) => b[0]))).toEqual(new Set(TIM.map((x) => x.nama)));
    for (const x of TIM) expect((2 / x.orang) * 100, x.nama).toBeGreaterThan(batas);
    for (const r of RUMPUN) expect((2 / r.orang) * 100, r.nama).toBeLessThanOrEqual(batas);
  });
  test("49 + 4 = 53, 22 lawan 10 penjaga, dan satu penjaga per tim di delapan tim produk sama dengan rumpun dua tim", () => {
    const n = RUMPUN.map((r) => r.orang);
    const jml = n.reduce((a, b) => a + b, 0);
    sekali(`Lima rumpun berisi ${n.join(" + ")} = ${jml} orang, dan ${jml} + ${orang("Security")} orang Security = ${total}. Tiap minggu ${TIM.length} × 2 = ${TIM.length * 2} orang jaga bila tiap tim menjaga sendiri. Dengan lima rumpun, jumlahnya ${n.length} × 2 = ${n.length * 2} orang (Hitungan atas Asumsi cerita).`);
    expect(butir68).toContain(`${n.join(" + ")} = ${jml} orang, dan Security ${orang("Security")} orang tidak masuk rumpun`);
    const produk = TIM.filter((t) => !["Platform", "SRE", "Security"].includes(t.nama));
    expect(produk.length).toBe(8);
    for (const t of produk) expect(1 / t.orang).toBeCloseTo(2 / rumpunTim(t.nama)!.orang, 10);
    sekali(`Di delapan tim produk sekarang itu ${jaga(5, 1)} atau ${jaga(4, 1)}, sama dengan hitungan rumpun (Hitungan atas Asumsi cerita).`);
    // dibanding dua penjaga per tim: empat rumpun pertama tepat separuh, Platform dan SRE kira-kira separuh
    for (const r of RUMPUN.slice(0, 4)) for (const t of r.tim) expect(2 / r.orang / (2 / orang(t)), t).toBeCloseTo(0.5, 10);
    const ps = RUMPUN[4]!;
    for (const t of ps.tim) expect(Math.abs(orang(t) / ps.orang - 0.5), t).toBeLessThan(0.05);
    sekali(`Dibanding dua penjaga per tim di tabel di atas, empat rumpun pertama memotong waktu jaga tepat separuh. Rumpun ${ps.nama} memotongnya kira-kira separuh, dari ${persen(2 / orang("Platform"))} dan ${persen(2 / orang("SRE"))} menjadi ${persen(2 / ps.orang)} (Hitungan atas Asumsi cerita).`);
    expect(paham.indexOf("| Tim | Orang | Dijaga tim sendiri |")).toBeLessThan(paham.indexOf("di tabel di atas"));
    sekali("Dibanding bentuk satu penjaga itu, waktu jaga tidak turun. Yang bertambah adalah sekunder.");
    // Keputusan 1815: Inti menyebut pembandingnya di kalimat yang sama, karena dibanding satu penjaga per tim waktunya tidak turun.
    sekali("Dua tim kecil berbagi satu giliran jaga, jadi waktu jaga tiap orang turun separuh dibanding dua penjaga per tim.");
    expect(mdx).not.toContain("turun separuh.");
    // ADR 59: syarat salah dibaca ke halaman 5.28, dan janji 6.1 ("Dilanjutkan di") ditepati
    const batas59 = Number(cocok(t528, /\| Tim platform dan SRE melewati (\d+) orang \|/)[1]);
    expect(t61).toMatch(/\| 59 \(\[\[t5-onprem\]\]\)[^|]*\|[^|]*\|[^|]*\|[^|]*\[\[t6-tim-infra\]\] \|/);
    sekali(`Rumpun Platform dan SRE berisi ${orang("Platform")} + ${orang("SRE")} = ${ps.orang} orang. Jumlah itu melewati ${batas59} orang, salah satu syarat salah ADR 59 ([[t5-onprem]]).`);
    expect(ps.orang).toBeGreaterThan(batas59);
  });
  test("tabel giliran per kuartal dan kalimat batas 13 orang", () => {
    const t = tabel(paham, "| Rotasi | Orang | Waktu jaga |");
    const n = RUMPUN.map((r) => r.orang);
    const baris: [string, number][] = [["SRE menjaga semuanya", orang("SRE")], ["Rumpun terkecil", Math.min(...n)], ["Tiga rumpun", 10], ["Rumpun terbesar", Math.max(...n)], ["Batas atas ADR 68", rumpunMaks], ["Semua orang bergilir", total]];
    expect(n.filter((x) => x === 10).length).toBe(3);
    expect(t.slice(2)).toEqual(baris.map(([nama, o]) => [nama, String(o), jaga(o), `${giliran} ÷ ${o} = ${id1(giliran / o)}`]));
    expect(t[0]![3]).toBe("Giliran per orang per kuartal");
    sekali(`Satu kuartal berisi ${MINGGU_KUARTAL} minggu, jadi ada ${MINGGU_KUARTAL} × 2 = ${giliran} giliran untuk dibagi (Hitungan atas Asumsi cerita):`);
    expect(giliran / rumpunMaks).toBe(2);
    expect(giliran / total).toBeLessThan(1);
    sekali(`Batas ${rumpunMaks} orang berasal dari naskah (Asumsi). Di tabel, batas itu tepat memberi dua giliran per kuartal. Rotasi ${total} orang memberi kurang dari satu, di bawah saran buku itu.`);
  });
  test("entri katalog, Yang tidak dijalankan, dan Sengaja belum: isi tabel dari naskah dan halaman 6.5", () => {
    const k = tabel(paham, "| Isi entri | Service pembayaran |").slice(2);
    expect(k.map((b) => b[0])).toEqual(["Pemilik", "Rumpun jaga", "SLO", "Runbook", "Produk data", "Metrik DORA"]);
    expect(k[0]![1]).toBe(`tim Pembayaran, dipimpin ${TIM.find((t) => t.nama === "Pembayaran")!.pemimpin}`);
    expect(k[1]![1]).toBe(rumpunTim("Pembayaran")!.nama);
    expect(k[2]).toEqual(["SLO", "99,9% per 30 hari di tiap negara (Asumsi produk)", "ambang alert"]);
    expect(k[4]).toEqual(["Produk data", "event pembayaran berversi", "tim lain yang membacanya ([[t6-m53]])"]);
    expect(t65).toContain("SLO pembayaran 99,9% per negara dimiliki tim Pembayaran");
    const y = tabel(paham, "| Pernyataan | Kenapa tidak direkam |").slice(2);
    expect(y.length).toBe(5);
    for (const b of y) expect(b[3]).toBe("Tidak dijalankan");
    expect(y[0]![0]).toBe(`Waktu jaga ${persen(2 / Math.max(...RUMPUN.map((r) => r.orang)))} sampai ${batas}% terjaga selama berbulan-bulan`);
    expect(y[1]![0]).toBe(`Insiden paling banyak ${shiftM[1]} per shift ${shiftM[2]} jam`);
    const s = tabel(putuskan, "| Yang ditunda | Kenapa ditunda |").slice(2);
    expect(s.map((b) => b[0])).toEqual(["Bergilir antar lokasi", "Rotasi sendiri untuk Security", `Shift ${shiftM[2]} jam`, "Alat penjadwal jaga", "Kompensasi jaga di luar jam kerja"]);
    for (const b of s) expect(b[2]).toBe("Belum dijadwalkan");
    expect(s[1]![1]).toBe(`Empat orang berarti ${persen(2 / orang("Security"))} waktu jaga`);
  });
});

describe("hitungan di prosa, tabel, dan widget", () => {
  const semua = `${mdx}\n${teksBanding}`;
  // Persamaan "a op b (op c) = hasil" dihitung ulang dari angka yang tertulis, dibulatkan setengah ke atas pada desimal yang tampil.
  const persamaan = [...semua.matchAll(/(\d+(?:\.\d{3})*(?:,\d+)?%?(?: [+−×÷] \d+(?:\.\d{3})*(?:,\d+)?%?)+) = (\d+(?:\.\d{3})*(?:,\d+)?)(%?)/g)].map((m) => ({ kiri: m[1]!, kanan: m[2]!, pct: m[3] === "%" }));
  test("tiap persamaan benar bila dihitung ulang dari angka yang tertulis", () => {
    for (const { kiri, kanan, pct } of persamaan) {
      const tok = kiri.split(" ");
      const nilai = tok.filter((_, i) => i % 2 === 0).map((x) => num(x.replace("%", "")) / (x.endsWith("%") ? 100 : 1));
      const op = tok.filter((_, i) => i % 2 === 1);
      const suku: number[] = [nilai[0]!];
      op.forEach((o, i) => {
        const v = nilai[i + 1]!;
        if (o === "×") suku.push(suku.pop()! * v);
        else if (o === "÷") suku.push(suku.pop()! / v);
        else suku.push(o === "−" ? -v : v);
      });
      const h = suku.reduce((a, b) => a + b, 0) * (pct ? 100 : 1);
      const des = (kanan.split(",")[1] ?? "").length;
      expect(bulat(h, des), `${kiri} = ${kanan}${pct ? "%" : ""}`).toBe(num(kanan));
    }
  });
  test("jumlah tiap persamaan tetap: angka yang diubah di satu tempat, disalin, atau dihapus menggagalkan", () => {
    const n: Record<string, number> = {};
    for (const p of persamaan) n[`${p.kiri} = ${p.kanan}${p.pct ? "%" : ""}`] = (n[`${p.kiri} = ${p.kanan}${p.pct ? "%" : ""}`] ?? 0) + 1;
    expect(n).toMatchInlineSnapshot(`
      {
        "0,864 + 5 = 5,864": 1,
        "1 ÷ 4 = 25%": 2,
        "1 ÷ 5 = 20%": 2,
        "1 ÷ 6 = 16,7%": 1,
        "10 + 10 + 10 + 8 + 11 = 49": 1,
        "11 × 2 = 22": 1,
        "11 × 4 = 44": 1,
        "11 × 8 = 88": 1,
        "13 × 2 = 26": 1,
        "2 × 6 = 12": 1,
        "2 ÷ 10 = 20%": 8,
        "2 ÷ 11 = 18,2%": 3,
        "2 ÷ 13 = 15,4%": 1,
        "2 ÷ 2 = 100%": 2,
        "2 ÷ 4 = 50%": 6,
        "2 ÷ 5 = 40%": 12,
        "2 ÷ 53 = 3,8%": 1,
        "2 ÷ 6 = 33,3%": 5,
        "2 ÷ 7 = 28,6%": 2,
        "2 ÷ 8 = 25%": 4,
        "2 ÷ 9 = 22,2%": 1,
        "2% × 43,2 = 0,864": 1,
        "2,0 ÷ 0,1 = 20": 1,
        "20 × 22 ÷ 360 = 1,2": 1,
        "20 × 22 ÷ 60 = 7,3": 1,
        "26 ÷ 10 = 2,6": 1,
        "26 ÷ 11 = 2,4": 1,
        "26 ÷ 13 = 2,0": 1,
        "26 ÷ 5 = 5,2": 1,
        "26 ÷ 53 = 0,5": 2,
        "26 ÷ 8 = 3,3": 1,
        "3 × 2 = 6": 1,
        "5 × 2 = 10": 1,
        "5,864 ÷ 43,2 = 13,6%": 1,
        "6 + 5 = 11": 1,
        "8 − 2 = 6": 1,
        "88 − 53 = 35": 1,
      }
    `);
  });
  test("tebakan Raka dan pre-mortem: ukuran tim sesudah tambahan, 35 orang, cuti di rumpun terkecil", () => {
    const ukuran = [...new Set(TIM.map((t) => t.orang))].sort((a, b) => a - b);
    expect(ukuran).toEqual([4, 5, 6]);
    const sesudah = ukuran.map((o) => o + 1);
    for (const o of sesudah) expect((2 / o) * 100).toBeGreaterThan(batas);
    sekali(`Tidak satu pun. Tim berisi ${ukuran.slice(0, 2).join(", ")}, dan ${ukuran[2]} orang menjadi ${sesudah.slice(0, 2).join(", ")}, dan ${sesudah[2]} orang. Waktu jaganya ${jaga(sesudah[0]!)}, ${jaga(sesudah[1]!)}, dan ${jaga(sesudah[2]!)} (Hitungan atas Asumsi cerita).`);
    expect((2 / minimum) * 100).toBe(batas);
    const kurang = TIM.length * minimum - total;
    sekali(`Supaya 2 ÷ n paling banyak ${batas}%, satu rotasi butuh n = ${minimum} orang. Delapan orang di tiap tim berarti ${TIM.length} × ${minimum} = ${TIM.length * minimum} orang, yaitu ${TIM.length * minimum} − ${total} = ${kurang} orang tambahan, bukan ${TIM.length}.`);
    sekali(`Delapan orang per tim butuh ${kurang} orang tambahan (Hitungan atas Asumsi cerita).`);
    const kecil = Math.min(...RUMPUN.map((r) => r.orang));
    sekali(`Satu orang cuti memberi ${jaga(kecil - 1)}, dan dua orang ${jaga(kecil - 2)}. Pencegahannya orang tambahan berikutnya masuk rumpun ini lebih dulu: ${jaga(kecil + 1)}, dan tetap ${batas}% saat satu orang cuti`);
    sekali(`tiap orang di tim Notifikasi sudah jaga ${jaga(orang("Notifikasi"))} waktunya. Dengan dua orang tersisa, hasilnya ${jaga(orang("Notifikasi") - 2)} selama tiga minggu`);
    sekali(`Bila tiap tim menjaga sendiri, waktu jaganya ${persen(2 / ukuran[2]!)} sampai ${persen(2 / ukuran[0]!)} (Hitungan atas Asumsi cerita).`);
    sekali(`Waktu jaga SRE jadi ${jaga(orang("SRE"), 1)} dan Platform ${jaga(orang("Platform"), 1)}, lawan ${persen(2 / RUMPUN[4]!.orang)} bila dibagi rata. Saat satu orang SRE cuti, hasilnya ${jaga(orang("SRE") - 1, 1)}, tepat di batas (Hitungan atas Asumsi cerita).`);
    expect((1 / (orang("SRE") - 1)) * 100).toBe(batas);
    sekali(`2 ÷ ${orang("Merchant") + 1} = ${persen(2 / (orang("Merchant") + 1))}, masih di atas ${batas}%. Batas itu butuh delapan orang, jadi masih kurang dua (Hitungan atas Asumsi cerita).`);
    expect(minimum - orang("Merchant") - 1).toBe(2);
    sekali(`Rumpun menyisakan ${kecil} − 2 = ${kecil - 2} orang, jadi satu giliran tiap orang, atau ${jaga(kecil - 2)} waktu.`);
  });
  test("urutan 03.10 dan M54: alert, 5 menit, 13,6% anggaran, dan burn rate 20 dari halaman 5.27, 6.1, dan naskah", () => {
    const anggaran = num(cocok(t61, /0,001 × 43\.200 = ([\d,]+) menit/)[1]!);
    const deteksi = num(cocok(t527, /2% × 43,2 = ([\d,]+) menit, atau ±52 detik/)[1]!);
    expect(bulat(deteksi * 60)).toBe(52);
    // Keputusan 1815: rumus 0,864 ditulis di tempat. 2% dibaca dari tabel alert 5.27 (jendela 1 jam), 43,2 dari 6.1.
    const bagianAlert = num(cocok(t527, /\| 1 jam \| 5 menit \| [\d,]+ \| (\d+)% \| memanggil orang \|/)[1]!);
    expect(bulat((bagianAlert / 100) * anggaran, 3)).toBe(deteksi);
    sekali(`Pada kegagalan total dengan lalu lintas tetap, alert ADR 58 berbunyi saat ${bagianAlert}% anggaran kegagalan habis. Anggaran itu ${String(anggaran).replace(".", ",")} menit per 30 hari, jadi ${bagianAlert}% × ${String(anggaran).replace(".", ",")} = ${String(deteksi).replace(".", ",")} menit, atau ±52 detik ([[t5-tim-infra]], Hitungan atas Asumsi).`);
    const jawab = Number(cocok(barisRiset(155), /"Typical values are (\d+) minutes for user-facing/)[1]);
    sekali(`Buku SRE menulis ${jawab} menit sebagai nilai umum`);
    sekali(`Bila primer tidak menjawab dalam ${jawab} menit, panggilan pindah ke sekunder (Asumsi desain).`);
    const lewat = bulat(deteksi + jawab, 3);
    sekali(`Primer yang menjawab tepat di batas ${jawab} menit mulai bekerja 0,864 + ${jawab} = ${String(lewat).replace(".", ",")} menit sesudah kegagalan mulai. Sampai saat itu sudah terpakai ${String(lewat).replace(".", ",")} ÷ 43,2 = ${persen(lewat / anggaran)} anggaran kegagalan 30 hari di negara itu (Hitungan atas Asumsi).`);
    const gagal = num(m54[1]!), menit = Number(m54[2]);
    const laju = bulat(gagal / 0.1);
    const amb = cocok(t527, /Alert burn rate ([\d,]+) selama 1 jam dan (\d) selama 6 jam memanggil orang/);
    sekali(`Di M54 ${m54[1]}% pembayaran gagal selama ${menit} menit. SLO 99,9% menerima 0,1% kegagalan, jadi burn rate selama itu ${m54[1]} ÷ 0,1 = ${laju}.`);
    sekali(`Rata-ratanya di jendela 1 jam ${laju} × ${menit} ÷ 60 = ${id1((laju * menit) / 60)}, di bawah ambang ${amb[1]} di ADR 58. Di jendela 6 jam hasilnya ${laju} × ${menit} ÷ 360 = ${id1((laju * menit) / 360)}, di bawah ambang ${amb[2]}. Keduanya dihitung dengan lalu lintas tetap dan tanpa kegagalan lain di jendela itu (Hitungan atas Ilustrasi).`);
    sekali("**Kegagalan kecil yang singkat tidak membangunkan siapa pun.**");
    expect((laju * menit) / 60).toBeLessThan(num(amb[1]!));
    expect((laju * menit) / 360).toBeLessThan(Number(amb[2]));
    expect(hitung(badan, `${wilayahMati} menit`)).toBe(2);
    expect(t65).toContain("11 × 4 = 44 rilis per hari");
    sekali("Angka 11 × 4 = 44 rilis per hari di [[t6-m54]] adalah jumlah seluruh organisasi (Hitungan atas Asumsi cerita).");
  });
  test("tiap angka di prosa, widget, dan Rantai ada di himpunan nilai yang diturunkan dari sumber", () => {
    const boleh = new Set<string>();
    for (const p of persamaan) for (const x of `${p.kiri} ${p.kanan}`.split(" ")) boleh.add(x.replace("%", ""));
    for (const x of [6, 21, 3, 4, 5, 8, 10, 11, 53, 2, 7, 9, batas, 15, operasi, duaLokasi, rumpunMaks, wilayahMati, 24, 30, 16, 18, 20, 5]) boleh.add(String(x));
    for (const x of ["0", "03.10", "0,864", "52", "14,4", "99,9", "0,1", "43,2", "3,8", "18,2", "33,3", "28,6", "16,7", "100", "2018", "27", "2026", "2026-12-24", "1", "0,5", "15,4", "12"]) boleh.add(x);
    const prosa = `${badan}\n${teksBanding}\n${teksInti}`.replace(/https?:\/\/[^\s)"]+/g, "").replace(/\[\[[^\]]+\]\]/g, "").replace(/ADR \d+|M\d\d\b|t6-[a-z-]+|\/[a-z0-9-]+\/[^\s)"]*/g, "").replace(/\d{4}-\d\d-\d\d/g, (d) => (d === "2026-12-24" ? "" : `TANGGAL${d}`));
    for (const m of prosa.matchAll(/\d[\d.]*(?:,\d+)?/g)) expect(boleh.has(m[0].replace(/\.$/, "")), `angka tanpa sumber: ${m[0]} di "${prosa.slice(Math.max(0, m.index - 40), m.index + 30).replace(/\n/g, " ")}"`).toBe(true);
    expect(prosa).not.toMatch(/TANGGAL/);
  });
  test("jumlah kemunculan tiap angka di isi halaman tetap, dan daftar bernomor berurutan", () => {
    const n: Record<string, number> = {};
    for (const m of badan.replace(/https?:\/\/[^\s)"]+/g, "").matchAll(/\d+(?:[.,]\d+)*/g)) n[m[0]] = (n[m[0]] ?? 0) + 1;
    expect(n).toMatchInlineSnapshot(`
      {
        "0,1": 2,
        "0,5": 3,
        "0,864": 2,
        "03.10": 5,
        "1": 15,
        "1,2": 1,
        "10": 15,
        "100": 1,
        "11": 16,
        "12": 13,
        "13": 7,
        "13,6": 1,
        "14,4": 1,
        "15": 2,
        "15,4": 1,
        "16,7": 1,
        "18,2": 8,
        "2": 60,
        "2,0": 3,
        "2,4": 1,
        "2,6": 1,
        "20": 12,
        "2018": 2,
        "2026": 7,
        "21": 5,
        "22": 6,
        "22,2": 1,
        "24": 8,
        "25": 25,
        "26": 8,
        "27": 1,
        "28,6": 3,
        "3": 13,
        "3,3": 1,
        "3,8": 3,
        "30": 5,
        "33,3": 8,
        "35": 2,
        "360": 1,
        "4": 18,
        "40": 13,
        "43,2": 3,
        "44": 1,
        "47": 2,
        "48": 1,
        "49": 2,
        "5": 42,
        "5,2": 1,
        "5,864": 2,
        "50": 10,
        "52": 3,
        "53": 12,
        "54": 5,
        "55": 3,
        "57": 2,
        "58": 4,
        "59": 1,
        "6": 51,
        "60": 1,
        "61": 2,
        "63": 1,
        "64": 6,
        "66": 3,
        "68": 11,
        "69": 2,
        "7": 7,
        "7,3": 1,
        "8": 10,
        "88": 2,
        "9": 1,
        "99,9": 3,
      }
    `);
    for (const b of [mulai, coba, paham, putuskan]) {
      let k = 0;
      for (const l of b.split("\n")) {
        const m = l.match(/^(\d+)\. /);
        if (m) expect(Number(m[1]), l).toBe(++k);
        else if (l.trim() && !l.startsWith("   - ")) k = 0;
      }
    }
    expect(hitung(badan, "bab 11") + hitung(badan, "Bab 11")).toBe(4);
    expect(hitung(badan, "minggu 21") + hitung(badan, "Minggu 21")).toBe(5);
  });
  test("kepala ketujuh tabel dan isi kolom Yang tidak dijalankan tetap di kolomnya", () => {
    const baris = badan.split("\n");
    const kepala = baris.filter((l, i) => l.startsWith("| ") && /^\|[-| ]+\|$/.test(baris[i + 1] ?? "")).map((l) => sel(l).join(" ¦ "));
    expect(kepala).toEqual([
      "Tim ¦ Orang ¦ Dijaga tim sendiri ¦ Rumpun jaga (ADR 68) ¦ Dijaga per rumpun",
      "Rotasi ¦ Orang ¦ Waktu jaga ¦ Giliran per orang per kuartal",
      "Isi entri ¦ Service pembayaran ¦ Dipakai untuk",
      "Metrik ¦ Yang diukur ¦ Kelompok ¦ Sumber datanya di Rekeningo (rancangan)",
      "Pernyataan ¦ Kenapa tidak direkam ¦ Alat ukur yang bisa kamu pakai ¦ Label",
      ` ¦ A. Tiap tim menjaga sendiri ¦ B. SRE menjaga semuanya ¦ C. Semua ${total} orang bergilir ¦ D. Bergilir antar lokasi ¦ E. Per rumpun dua tim`,
      "Yang ditunda ¦ Kenapa ditunda ¦ Muncul lagi di",
    ]);
    const y = tabel(paham, "| Pernyataan | Kenapa tidak direkam |").slice(2);
    for (const b of y) expect(b[1]).toMatch(/^Tidak ada /);
    expect(y.map((b) => b[0]!.split(" ")[0])).toEqual(["Waktu", "Insiden", "Panggilan", "Katalog", "Lima"]);
    const k = tabel(paham, "| Isi entri | Service pembayaran |").slice(2);
    expect(k.map((b) => b[2]!.split(" ")[0])).toEqual(["eskalasi", "memilih", "ambang", "langkah", "tim", "tinjauan"]);
  });
  test("label Hitungan selalu 'atas' satu label sumber, dan jumlah tiap label tetap", () => {
    const h = [...badan.matchAll(/Hitungan(?! atas (?:Asumsi|Ilustrasi)|:\*\*)[^\n]{0,30}/g)].map((m) => m[0]);
    expect(h).toEqual([]);
    const jumlah = Object.fromEntries(["Hitungan atas Asumsi cerita", "Hitungan atas Asumsi)", "Hitungan atas Ilustrasi)", "Penalaran", "Tidak dijalankan", "Asumsi desain", "Ilustrasi", "(Asumsi)", "Asumsi produk"].map((l) => [l, hitung(badan, l)]));
    expect(jumlah).toMatchInlineSnapshot(`
      {
        "(Asumsi)": 6,
        "Asumsi desain": 8,
        "Asumsi produk": 1,
        "Hitungan atas Asumsi cerita": 22,
        "Hitungan atas Asumsi)": 2,
        "Hitungan atas Ilustrasi)": 2,
        "Ilustrasi": 10,
        "Penalaran": 18,
        "Tidak dijalankan": 20,
      }
    `);
    expect(teksBanding + teksInti).not.toMatch(/Rekaman lab/);
    expect(hitung(badan, "Rekaman lab")).toBe(1);
  });
});

describe("Inti, Rantai, Coba, dan widget", () => {
  test("Inti: satu kalimat, Rantai, dua paragraf; jawaban tebakan tidak bocor di Inti, Rantai, description, aman, atau teks Coba di luar lipatan", () => {
    const isi = inti.split("## Inti\n")[1]!.split("\n\n").map((p) => p.trim()).filter(Boolean);
    expect(isi.length).toBe(4);
    expect(isi[0]!.match(/[.!?](\s|$)/g)!.length).toBe(1);
    expect(isi[1]).toBe("<Rantai data={intiDiagram} ringkas />");
    const lipatan = cocok(coba, /<details class="question">[\s\S]*?<\/details>/)[0];
    expect(coba.indexOf(lipatan)).toBeLessThan(coba.indexOf("<WidgetLama"));
    const luar = coba.replace(lipatan, "") + cocok(badan, /aman="([^"]+)"/)[1]! + front + mulai + JSON.stringify(rantaiMentah) + teksBanding;
    expect(luar).not.toMatch(/tidak satu pun|28,6|33,3|35 orang|88|usul Raka masih|nol tim/i);
    sekali("<summary>Tebak dulu: usul Raka menambah satu orang di tiap tim, jadi sebelas orang baru. Berapa dari sebelas tim yang waktu jaganya turun ke paling banyak 25%?</summary>");
  });
  test("adegan Kejadian: empat paragraf dari paragraf minggu 21 dan pertanyaan Dewi, tanpa kalimat definisi", () => {
    const p = mulai.split("### Kejadian\n")[1]!.split("\n\n").map((x) => x.trim()).filter(Boolean).slice(0, 4);
    for (const x of p) expect(x).not.toMatch(/\b(adalah|yaitu|artinya|berarti|merupakan|disebut)\b/);
    expect(p[0]).toContain("Minggu 21 Tahap 6. Tim Notifikasi berisi empat orang.");
    expect(orang("Notifikasi")).toBe(4);
    expect(p[2]).toBe("Raka mengusulkan satu orang tambahan untuk tiap tim. Bayu mengusulkan tim SRE menjaga semuanya.");
    expect(m21).toContain("Raka mengusulkan satu orang tambahan per tim. Bayu mengusulkan SRE menjaga semuanya.");
    expect(t62).toContain("Dewi bertanya siapa yang dibangunkan bila pembayaran negara ketiga gagal pukul 03.10");
    expect(p[3]).toContain("siapa yang dibangunkan bila pembayaran negara ketiga gagal pukul 03.10 ([[t6-fitur-teknis]])?");
  });
  test("Rantai: dua baris tiga simpul dengan angka naskah", () => {
    const d = DataRantai.parse(rantaiMentah);
    expect(d.id).toBe("t6-tim-infra-inti");
    expect(d.judul).toBe("Dari jaga per tim ke ADR 68");
    expect(d.sumber).toEqual({ jenis: "ilustrasi", teks: "Ilustrasi dan Hitungan atas Asumsi cerita" });
    expect(d.baris.map((b) => [b.label, b.sub])).toEqual([["Kejadian", "cerita, minggu 21"], ["ADR 68", "keputusan"]]);
    expect(d.baris.map((b) => b.simpul.map((s) => [s.teks, s.sub, s.nada]))).toEqual([
      [[`Tim ${orang("Notifikasi")} orang`, "Notifikasi, jaga sendiri", "biasa"], ["2 cuti", "dua orang tersisa", "warn"], ["Dua orang jaga 3 minggu", "beruntun, tanpa pengganti", "warn"]],
      [[`${RUMPUN.length} rumpun`, "dua tim tiap rumpun", "good"], ["2 penjaga", "primer dan sekunder tiap minggu", "good"], [`Jaga paling banyak ${batas}%`, "waktu tiap orang", "good"]],
    ]);
    for (const r of RUMPUN) expect(r.tim.length).toBe(2);
    expect(d.catatan).toBe(`Baris atas adalah kejadian di cerita (Ilustrasi). Baris bawah adalah isi ADR 68: ${batas}% dihitung dari jumlah orang di naskah (Hitungan atas Asumsi cerita), dan rotasinya Tidak dijalankan.`);
  });
  test("banding: data sah menurut widget, tiga pengaturan jaga dari peta naskah, persen dihitung dari naskah", () => {
    const { cekData } = createRequire(import.meta.url)("../../lama/widgets/banding.js") as { cekData: (d: unknown) => string[] };
    expect(cekData(bandingMentah)).toEqual([]);
    expect(barisAwal(naskah, "| 6.10 |")).toContain("pembaca memilih pengaturan jaga: per tim, per rumpun, SRE");
    expect(bandingMentah.fitur.map((f) => f.label)).toEqual(["Tiap tim sendiri", "Per rumpun", "SRE menjaga semuanya"]);
    const N = orang("Notifikasi"), P = orang("Pembayaran"), S = orang("SRE"), rn = rumpunTim("Notifikasi")!, rp = rumpunTim("Pembayaran")!;
    expect(bandingMentah.opsi.map((o) => o.nama)).toEqual([`Alert service Notifikasi · tim ${N} orang`, `Alert service pembayaran · tim ${P} orang`]);
    expect(bandingMentah.opsi.map((o) => o.baris[1]!.map((s) => s.sub))).toEqual([
      [`primer dan sekunder dari ${N} orang`, `${rn.nama}, ${rn.orang} orang`, `primer dan sekunder dari ${S} orang`],
      [`primer dan sekunder dari ${P} orang`, `Pembayaran serta Ledger dan Tabungan, ${rp.orang} orang`, `primer dan sekunder dari ${S} orang`],
    ]);
    for (const [k, o] of bandingMentah.opsi.entries()) {
      expect(o.judulBaris).toEqual(["", "Yang dibangunkan lebih dulu", "Dipanggil bila runbook tidak menolong"]);
      const tim = ["Notifikasi", "Pembayaran"][k]!;
      expect(o.baris.map((b) => b.map((x) => x.id))).toEqual([["alert"], ["tim", "rumpun", "sre"], ["pemilik"]]);
      expect(o.baris.flat().map((x) => x.label)).toEqual(["Alert berbunyi", `Penjaga tim ${tim}`, k ? "Penjaga rumpun Uang" : "Penjaga rumpun", "Penjaga SRE", `Pemilik: tim ${tim}`]);
      expect([o.baris[0]![0]!.sub, o.baris[2]![0]!.sub]).toEqual([k ? "pembayaran negara ketiga gagal" : "pengiriman push berhenti", "memegang SLO dan runbook"]);
    }
    expect(bandingMentah.judul).toBe("Alert pukul 03.10: siapa dibangunkan di dua tim yang ukurannya berbeda");
    const c = bandingMentah.fitur.map((f) => f.catatan);
    const H = "Hitungan atas Asumsi cerita";
    expect(c).toEqual([
      {
        notifikasi: `${jaga(N)} waktu tiap orang terpakai jaga, di atas batas ${batas}%. Saat dua orang cuti, dua yang tersisa jaga tiap minggu: ${jaga(N - 2)} (${H} dan Ilustrasi).`,
        pembayaran: `${jaga(P)} waktu tiap orang terpakai jaga, di atas batas ${batas}%. Penjaganya mengenal service itu, karena timnya yang menulisnya (${H}, Penalaran).`,
      },
      {
        notifikasi: `${jaga(rn.orang)}, tepat di batas. Primer bisa datang dari tim ${rn.tim[1]}, jadi ia memakai runbook, lalu memanggil tim ${rn.tim[0]} bila runbook tidak menolong (${H}, Tidak dijalankan).`,
        pembayaran: `${jaga(rp.orang)}, di bawah batas. Primer bisa datang dari tim ${rp.tim[1]}, dan tim ${rp.tim[0]} dipanggil sebagai eskalasi (${H}, Tidak dijalankan).`,
      },
      {
        notifikasi: `Tim Notifikasi 0%, dan tiap orang SRE ${jaga(S)}, di atas batas ${batas}%. Bebannya pindah ke lima orang lain (${H}).`,
        pembayaran: `Tim Pembayaran 0%, dan orang SRE yang sama tetap ${persen(2 / S)}. Dua penjaga itu menerima alert dari service semua tim, jadi mereka butuh runbook untuk service yang tidak mereka tulis (${H}, Penalaran).`,
      },
    ]);
    expect(S).toBe(5);
    expect(rn.tim).toEqual(["Notifikasi", "Pelaporan"]);
    expect(bandingMentah.fitur.map((f) => f.sorot)).toEqual([
      { notifikasi: ["tim"], pembayaran: ["tim"] }, { notifikasi: ["rumpun", "pemilik"], pembayaran: ["rumpun", "pemilik"] }, { notifikasi: ["sre", "pemilik"], pembayaran: ["sre", "pemilik"] },
    ]);
    expect(bandingMentah.fitur.map((f) => (f as { nada?: unknown }).nada)).toEqual([{ notifikasi: "warn", pembayaran: "warn" }, undefined, { notifikasi: "warn", pembayaran: "warn" }]);
    // tanpa JavaScript: isi widget yang sama ditulis dari JSON yang sama
    expect(coba).toMatch(/<noscript>[\s\S]*\{banding\.fitur\.map\(\(f\) => \([\s\S]*f\.catatan\[o\.id\][\s\S]*<\/noscript>/);
  });
});

describe("ADR 68", () => {
  const t = tabel(putuskan, "| | A. Tiap tim menjaga sendiri |");
  test("lima opsi: empat opsi naskah yang tidak dipilih dan opsi rumpun; angka tiap sel di kolom yang benar", () => {
    expect(t[0]!.slice(1)).toEqual(["A. Tiap tim menjaga sendiri", "B. SRE menjaga semuanya", `C. Semua ${total} orang bergilir`, "D. Bergilir antar lokasi", "E. Per rumpun dua tim"]);
    expect(opsi68.split("; ").slice(0, 4).map((x) => x.split(" (")[0])).toEqual(["Tiap tim sendiri", "tim SRE menjaga semuanya", "jaga bergilir seluruh 53 orang", "jaga bergilir antar lokasi"]);
    expect(t.slice(2).map((b) => b[0])).toEqual(["Cara kerja", "Kelebihan", "Kekurangan", "Biaya operasional", "Bukti"]);
    for (const b of t) expect(b.length).toBe(6);
    const s = Object.fromEntries(t.slice(2).map((b) => [b[0], b.slice(1)])) as Record<string, string[]>;
    const kecil = Math.min(...RUMPUN.map((r) => r.orang)), besar = Math.max(...RUMPUN.map((r) => r.orang));
    expect(s.Kelebihan![2]).toBe(`Waktu jaga paling kecil: ${persen(2 / total)}`);
    expect(s.Kelebihan![3]).toBe("Tidak ada jaga malam (SRE Book)");
    expect(s.Kelebihan![4]).toBe(`${persen(2 / besar)} sampai ${persen(2 / kecil)}, dan tiap panggilan punya cadangan`);
    expect(s.Kekurangan![0]).toBe(`${persen(2 / 6)} sampai ${persen(2 / 4)}. Sesudah usul Raka masih ${persen(2 / 7)} sampai ${persen(2 / 5)}`);
    expect(s.Kekurangan![1]).toBe(`${jaga(orang("SRE"))}, dan lima orang di bawah minimum delapan untuk satu lokasi (SRE Book)`);
    expect(s.Kekurangan![2]).toBe(`${id1(giliran / total)} giliran per kuartal, dan pengetahuan tiap service tersebar tipis`);
    expect(opsi68).toContain("pengetahuan service tersebar tipis");
    expect(s.Kekurangan![3]).toBe("Butuh enam orang per lokasi sebagai minimum yang wajar (SRE Book), dan koordinasi antar lokasi");
    expect(barisRiset(155)).toContain("a reasonable minimum size of each team is six");
    expect(duaLokasi).toBe(6);
    expect(s["Biaya operasional"]![0]).toBe(`${TIM.length * 2} orang jaga tiap minggu`);
    expect(s["Biaya operasional"]![1]).toBe("Tiga orang SRE tambahan untuk mencapai delapan (Hitungan atas Asumsi cerita)");
    expect(minimum - orang("SRE")).toBe(3);
    expect(s["Biaya operasional"]![4]).toBe(`${RUMPUN.length * 2} orang jaga tiap minggu, dan runbook yang dirawat tiap pemilik`);
    expect(s.Bukti![3]).toBe("Tidak dijalankan: naskah tidak menulis lokasi orang");
    expect(s.Bukti!.filter((x) => x.includes("Hitungan atas Asumsi cerita")).length).toBe(4);
    expect(s.Bukti![4]).toMatch(/kasus Intercom untuk syarat runbook saja\. Tidak dijalankan$/);
    sekali("Yang diambil ADR 68 adalah syarat runbook sebelum alert pindah.");
  });
  test("tujuh aturan bernomor, tiga penyebab pre-mortem, enam butir kapan salah (lima dari naskah), empat opsi ditolak atau ditunda", () => {
    const nomor = (awal: string, akhir: string) => putuskan.split(awal)[1]!.split(akhir)[0]!.split("\n").filter((l) => /^(\d\.|-) /.test(l));
    const aturan = nomor("**Keputusan: opsi E.** Tujuh aturan:", "**Kenapa E");
    expect(aturan.map((l) => l.slice(0, 2))).toEqual(["1.", "2.", "3.", "4.", "5.", "6.", "7."]);
    expect(aturan[0]).toBe(`1. Ada lima rumpun jaga: Uang (${RUMPUN[0]!.tim.join(" serta ")}), ${RUMPUN.slice(1, 4).map((r) => r.nama).join(", ")}, serta ${RUMPUN[4]!.nama}.`);
    const frasa: [number, string][] = [[1, "Primer dan sekunder tiap minggu, paling banyak 25% waktu per orang"], [2, "Service tetap dimiliki tim dengan SLO dan runbook sendiri, dan pemilik dipanggil sebagai eskalasi"], [3, "Katalog menolak service tanpa pemilik dan runbook"], [4, "Insiden keamanan masuk lewat giliran Platform dan SRE, dan Security dipanggil sebagai eskalasi (Asumsi)"]];
    for (const [, f] of frasa) expect(butir68).toContain(f);
    expect(aturan[1]).toContain(`paling banyak ${batas}% waktu per orang`);
    // aturan 2: pasangan dua tim hanya di minggu biasa; saat cuti dibagi rata, supaya hitungan cuti di pre-mortem dan Cek diri 2 berlaku
    const pasangan = putuskan.split("\n").filter((l) => l.startsWith("   - ")).map((l) => l.match(/^   - \*\*([^*]+):\*\* (.+)$/)!.slice(1));
    expect(pasangan.map((x) => x[0])).toEqual(["Minggu biasa", "Ada yang cuti", `Rumpun ${RUMPUN[4]!.nama}`]);
    expect(putuskan.indexOf("   - **Minggu biasa")).toBe(putuskan.indexOf(aturan[1]!) + aturan[1]!.length + 1);
    expect(aturan[1]).toMatch(/\(Asumsi desain\):$/);
    expect(pasangan[0]![1]).toBe("primer dan sekunder berasal dari dua tim yang berbeda.");
    expect(pasangan[1]![1]).toBe("giliran dibagi rata ke semua orang yang tersisa di rumpun, jadi dua penjaga boleh datang dari satu tim.");
    expect(pasangan[2]![1]).toMatch(/^satu penjaganya selalu orang SRE, karena ADR 64 membutuhkannya untuk daftar standby dan failover wilayah\. /);
    expect(1 / (orang("Notifikasi") - 1)).toBeGreaterThan(batas / 100); // satu penjaga tetap dari tim yang berkurang satu orang melewati batas
    expect(aturan[6]).toContain(`Bila satu service terus membawa lebih dari ${shiftM[1]} insiden per shift, alert-nya kembali ke tim pemilik sampai diperbaiki (Asumsi desain).`);
    expect(aturan[4]).toContain("(Asumsi)");
    expect(aturan[5]).toContain("dilaporkan per service tiap bulan ke tim pemiliknya");
    expect(aturan[6]).toContain(`insiden per shift ${shiftM[2]} jam`);
    const pm = nomor("**Pre-mortem.**", "**Kapan keputusan ini salah.**");
    expect(pm.map((l) => l.slice(0, 2))).toEqual(["1.", "2.", "3."]);
    for (const l of pm) expect(l).toContain("Pencegahannya");
    const ks = nomor("**Kapan keputusan ini salah.**", "**Yang akan merevisinya.**");
    expect(ks.length).toBe(6);
    expect(ks[0]).toContain(`Saat insiden lebih dari ${shiftM[1]} per shift ${shiftM[2]} jam. Buku SRE menghitung rata-rata 6 jam per insiden, jadi ${shiftM[1]} × 6 = ${shiftM[2]} jam`);
    expect(ks[1]).toContain(`Saat waktu operasi murni lebih dari ${operasi}% per orang (SRE Book). Jaga ${batas}% menyisakan ${100 - operasi - batas}% untuk operasi lain.`);
    expect(ks[2]).toContain(`Saat satu rumpun melewati ${rumpunMaks} orang (Asumsi)`);
    expect(ks[2]).toContain(`Rumpun terbesar sekarang ${Math.max(...RUMPUN.map((r) => r.orang))} orang.`);
    expect(ks[3]).toContain("tanpa runbook. Batasnya nol, sesuai aturan 4.");
    expect(ks[4]).toContain(`menunggu satu dari empat orang Security. Bila mereka menjaga sendiri, hasilnya ${jaga(orang("Security"))} (Hitungan atas Asumsi cerita).`);
    expect(ks[5]).toBe(`- Saat waktu jaga satu orang melewati ${batas}%. Pembandingnya sekarang ${persen(2 / 11)} sampai ${persen(2 / 8)}, dihitung per rumpun.`);
    expect(salah68.split(". ").length).toBeGreaterThanOrEqual(5);
    const kenapa = nomor("**Kenapa E, bukan yang lain.**", "**Pre-mortem.**");
    expect(kenapa.map((l) => l.match(/^- \*\*([A-D]) (ditolak|ditunda)\*\*/)!.slice(1).join(" "))).toEqual(["A ditolak", "B ditolak", "C ditolak", "D ditunda"]);
  });
  test("panggilan yang butuh orang tertentu: ADR 64 aturan 3 dan 5 dan pecahan ADR 66 dibaca ke halamannya, dan yang belum diputuskan tertulis terbuka", () => {
    // ADR 64: aturan 3 mengubah daftar standby, aturan 5 failover wilayah, keduanya oleh SRE; failover satu mesin berakhir di daftar yang sama
    expect(t66).toMatch(/3\. Alert menyala bila jumlah standby sinkron yang terhubung kurang dari dua[^\n]*?SRE memilih satu tindakan menurut bagian yang putus/);
    expect(t66).toMatch(/5\. Failover wilayah diputuskan manusia, yaitu SRE/);
    expect(t66).toContain("**Wilayah utama yang terputus:** daftar tidak disentuh, dan SRE menjalankan failover wilayah (aturan 5).");
    expect(t66).toContain("Failover satu mesin berakhir di keadaan ini juga, karena standby lokal sudah menjadi primary.");
    sekali("Bila wilayah utamanya sehat, SRE mengubah daftar standby supaya COMMIT jalan lagi (aturan 3). Bila wilayah utama yang terputus, daftar itu tidak disentuh dan SRE menjalankan failover wilayah (aturan 5, [[t6-m55]]).");
    const rto = Number(cocok(t61, /RTO satu mesin (\d+) menit/)[1]);
    expect(t59).toMatch(/3\. Failover otomatis oleh alat dengan fencing/);
    expect(t66).toContain("ADR 48 aturan 3 tetap untuk satu mesin di dalam satu wilayah");
    sekali(`Failover satu mesin dikerjakan alat ([[t5-rpo-rto]], aturan 3 ADR 48). Hasil akhirnya keadaan yang sama, karena standby di wilayah itu sudah menjadi primary. Aturan 3 ADR 64 menyerahkan daftarnya kepada SRE, jadi waktu menjawab panggilan ikut memakai RTO satu mesin ${rto} menit (Penalaran). Apakah alat boleh mengubahnya sendiri belum ditulis di ADR 64.`);
    // syarat ADR 66 ikut: pembayaran tidak menunggu pecahan hanya bila secret sudah terbaca di pasangan
    expect(t68).toContain("Pembayaran tidak menunggu langkah ini.");
    expect(t68).toContain("Syaratnya, secret untuk service di pasangan sudah terbaca di sana tanpa snapshot ini");
    sekali("Syaratnya, secret untuk service di pasangan sudah terbaca di sana (Asumsi desain). Yang menunggu adalah arsip bulan lama dan backup terenkripsi (Penalaran, Tidak dijalankan).");
    // ADR 67: alert umur salinan masuk rumpun tim Risiko
    const umur = Number(cocok(t69, /Alert menyala saat umur itu lewat (\d+) detik \(Asumsi\)/)[1]);
    sekali(`Alert-nya masuk rumpun ${rumpunTim("Risiko")!.nama}, misalnya saat salinan data yang dibaca skor lebih tua dari ${umur} detik (Asumsi).`);
    // ADR 66: pecahan dan ambang; paling sedikit satu dari tiap tim karena satu tim memegang lebih sedikit dari ambang
    const m = cocok(t68, /Unseal key dipecah (\w+) dengan ambang (\w+), (\w+) pecahan untuk Security dan (\w+) untuk SRE \(Asumsi desain\)/);
    const KATA: Record<string, number> = { dua: 2, tiga: 3, empat: 4 };
    const [n, k, sec, sre] = m.slice(1).map((x) => KATA[x!]!) as [number, number, number, number];
    expect([n, k, sec + sre]).toEqual([4, 3, n]);
    expect([k - sre, k - sec]).toEqual([1, 1]);
    sekali(`ADR 66 memecah unseal key menjadi ${m[1]} dengan ambang ${m[2]}: ${m[3]} pecahan dipegang Security dan ${m[4]} dipegang SRE ([[t6-residensi]], Asumsi desain).`);
    sekali("jadi selalu dibutuhkan paling sedikit satu orang Security dan satu orang SRE (Penalaran)");
    // yang belum diputuskan: tiga pertanyaan bernomor, tanpa rotasi Security karangan
    const buka = putuskan.split("**Yang tetap terbuka.**")[1]!.split("### Sengaja")[0]!.split("\n").filter((l) => /^\d\. /.test(l));
    expect(buka.length).toBe(3);
    expect(buka[0]).toMatch(/^1\. Siapa dari empat orang Security yang bisa dihubungi di luar jam kerja.*ADR 66\?$/);
    expect(buka[1]).toBe("2. Haruskah orang SRE yang jaga memegang satu pecahan itu?");
    expect(buka[2]).toBe(`3. Bolehkah alat failover mengubah daftar standby sesudah failover satu mesin di ADR 64, supaya RTO ${rto} menit tidak menunggu SRE yang jaga?`);
    expect(naskah).not.toMatch(/unseal|pecahan kunci/i);
    sekali("Siapa yang bisa dihubungi di luar jam kerja tetap terbuka.");
    expect(badan).not.toMatch(/Security (punya|memakai) rotasi|penjaga Security/i);
  });
  test("kalimat berpelaku, berarah, dan berbilangan kata di ADR 68, Paham, dan Cek diri cocok dengan nilai naskah dan sumber (tinjauan 1749)", () => {
    const K = (n: number): string => ["nol", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan"][n]!;
    const Kap = (n: number): string => K(n)[0]!.toUpperCase() + K(n).slice(1);
    const cuti = m21.includes("Dua orang cuti") ? 2 : NaN, beruntun = m21.includes("tiga minggu beruntun") ? 3 : NaN;
    const kecil = RUMPUN[3]!, ps = RUMPUN[4]!.nama, S = orang("SRE"), N = orang("Notifikasi"), aman = orang("Security");
    expect(kecil.orang).toBe(Math.min(...RUMPUN.map((r) => r.orang)));
    const metrik = barisRiset(158).match(/deployment rework rate/g)!.length > 0 ? 5 : NaN;
    const kalimat = [
      // siapa lebih dulu, siapa cadangan
      `Tiap minggu ada primer, yang menerima panggilan lebih dulu, dan sekunder, yang mengambilnya bila primer tidak menjawab. Waktu jaga paling banyak ${batas}% per orang (Asumsi)`,
      "jadi panggilan sampai ke primer rumpun Uang minggu itu.",
      `primer memanggil rumpun ${ps}. ADR 64 menyerahkan kedua keputusan itu kepada SRE`,
      "Yang bertambah adalah sekunder. Harganya, primer juga menerima panggilan untuk service tim sebelah (Penalaran).",
      "| Panggilan pindah ke sekunder sesudah 5 menit | Tidak ada alat jaga yang dipasang | Latihan memanggil dengan primer yang sengaja diam |",
      "- Saat primer menerima panggilan untuk service tim lain tanpa runbook.",
      "- [ ] Panggilan yang tidak dijawab pindah ke sekunder, dan perpindahan itu pernah dilatih.",
      // batas sumber: arah dan bilangan
      `Paling sedikit ${operasi}% waktu dipakai untuk engineering, dan dari sisanya tidak lebih dari ${batas}% untuk jaga.`,
      `tim di satu lokasi butuh paling sedikit ${K(minimum)} orang untuk jaga 24 jam. Untuk dua lokasi, buku itu menulis ${K(duaLokasi)} orang per tim sebagai "reasonable minimum"`,
      "Karena itu ukuran timnya sebaiknya membuat tiap engineer jaga paling sedikit satu atau dua kali per kuartal.",
      `${K(minimum)} orang adalah minimum untuk satu lokasi, jadi satu orang cadangan menjadikannya ${K(minimum + 1)}`,
      `Rumpun ${kecil.nama} berisi ${K(kecil.orang)} orang. Ia tepat di minimum buku pertama dan ${K(minimum + 1 - kecil.orang)} orang di bawah saran buku kedua`,
      `Workbook menyarankan shift paling lama ${shiftM[2]} jam bila rotasi menerima satu panggilan atau lebih per hari. Giliran satu minggu di aturan 2 lalu perlu dibagi.`,
      // ADR 68
      `Di minggu 21 ${K(N - cuti)} orang menjaga ${K(beruntun)} minggu beruntun (Ilustrasi).`,
      `Ia juga meminta ${K(metrik)} metrik DORA per service tiap bulan`,
      "Latihan failover dan tinjauan SLO oleh SRE di aturan yang sama tetap berlaku.",
      `| Cara kerja | Tiap tim punya primer dan sekunder sendiri. Usul Raka menambah satu orang per tim | ${Kap(S)} orang SRE menerima alert dari semua service (usul Bayu) | Satu rotasi untuk seluruh organisasi | Dua lokasi berjauhan membagi 24 jam, jadi tiap lokasi jaga siang hari | Dua tim yang berdekatan berbagi satu primer dan satu sekunder |`,
      "3. Service tetap dimiliki satu tim, dengan SLO dan runbook sendiri. Pemilik dipanggil sebagai eskalasi, dan pemilik juga yang mengerjakan perbaikan sesudah insiden.",
      "4. Katalog menolak service tanpa pemilik atau tanpa runbook. Alert baru di service lama juga butuh runbook sebelum boleh membangunkan orang (Asumsi desain).",
      `5. Insiden keamanan masuk lewat rumpun ${ps}, lalu Security dipanggil sebagai eskalasi. ${Kap(aman)} orang Security tidak punya rotasi sendiri (Asumsi).`,
      `6. ${Kap(metrik)} metrik DORA dilaporkan per service tiap bulan ke tim pemiliknya.`,
      `7. Tiap rumpun mencatat dua ukuran jaga tiap bulan: insiden per shift ${shiftM[2]} jam dan jam operasi per orang.`,
      `- **A ditolak** karena tidak satu pun tim mencapai ${batas}%, dengan atau tanpa usul Raka.`,
      `- **B ditolak** karena bebannya hanya pindah: tiap orang SRE jaga ${persen(2 / S)}. ${Kap(S)} orang juga di bawah minimum ${K(minimum)} di SRE Book.`,
      "- **C ditolak** karena tiap orang jaga kurang dari satu kali per kuartal,",
      `1. Rumpun ${kecil.nama} melewati ${batas}% begitu ada yang cuti.`,
      "Pencegahannya aturan 2, yang di minggu biasa menaruh satu penjaga dari tiap tim.",
      "karena orang lain yang bangun, jadi alert itu tidak diperbaiki. Pencegahannya aturan 3 dan 7.",
      "Membuka OpenBao juga menunggu paling sedikit satu dari mereka.",
      // orang tertentu
      "Satu tim paling banyak memberi dua pecahan",
      `Rumpun ${ps} punya satu orang SRE yang jaga tiap minggu, tetapi ia belum tentu memegang pecahan. Dari Security tidak ada yang jaga. Naskah tidak menulis siapa dari mereka yang bisa dihubungi di luar jam kerja. Kedua hal itu tetap terbuka di ADR 68.`,
      "Tiga pertanyaan belum dijawab naskah, dan ADR ini tidak memilih jawabannya:",
      "terutama pemegang dua pecahan unseal key di ADR 66?",
      // Cek diri dan daftar review
      `**1.** Tim Merchant berisi ${K(orang("Merchant"))} orang dan mendapat satu orang baru.`,
      `**2.** ${Kap(cuti)} orang di tim Notifikasi cuti ${K(beruntun)} minggu sesudah ADR 68 berlaku. Berapa giliran untuk tiap orang yang tersisa di rumpun, dan berapa giliran untuk ${K(N - cuti)} orang itu sebelum ADR 68?`,
      `${Kap(beruntun)} minggu berisi ${beruntun} × 2 = ${beruntun * 2} giliran.`,
      `Sebelumnya ${K(N - cuti)} orang membagi ${K(beruntun * 2)} giliran itu, jadi ${K((beruntun * 2) / (N - cuti))} giliran tiap orang (Hitungan atas Ilustrasi).`,
      `Rumpun tetap melewati ${batas}% saat ${K(cuti)} orang cuti.`,
      `Rumpun ${ps} dipanggil bila sebabnya di luar rumpun Uang, misalnya wilayah negara itu hilang`,
      `- [ ] Jadwal jaga menaruh primer dan sekunder dari dua tim di minggu biasa, dan selalu satu orang SRE di rumpun ${ps}.`,
    ];
    for (const k of kalimat) sekali(k);
    expect((2 / (kecil.orang - cuti)) * 100).toBeGreaterThan(batas);
    expect((beruntun * 2) / (kecil.orang - cuti)).toBe(1); // satu giliran tiap orang bila dibagi rata (aturan 2, minggu dengan cuti)
    expect(sel(barisRiset(158))[3]).toBe("6.10: tabel lima metrik, per service, tiga dari tujuh jebakan, dan apa yang tidak diukur");
  });
  test("status mengganti aturan 8 ADR 58, dibaca ke halaman 5.27; aturan DORA mengikuti aturan 4 ADR 61", () => {
    expect(t527).toContain("8. Giliran jaga mingguan per tim. SRE melatih failover tiap bulan dan memegang tinjauan SLO");
    sekali("ADR ini mengganti giliran jaga per tim di aturan 8 ADR 58 ([[t5-tim-infra]]).");
    expect(t63).toContain("lima metrik DORA per service, dilaporkan per service dan tidak dibandingkan antar tim");
    expect(t63).toMatch(/4\. Tiga ukuran\./);
    sekali("seperti aturan 4 ADR 61 ([[t6-m52]])");
  });
});

describe("DORA dan sumber primer", () => {
  test("tabel lima metrik: nama, urutan, dan kelompok sama dengan baris riset dan halaman 6.1; empat dibaca dari garis waktu", () => {
    const d = tabel(paham, "| Metrik | Yang diukur |").slice(2);
    const r = barisRiset(158);
    const nama = ["Change lead time", "Deployment frequency", "Failed deployment recovery time", "Change fail rate", "Deployment rework rate"];
    expect(d.map((b) => b[0])).toEqual(nama);
    expect(d.map((b) => b[2])).toEqual(["Throughput", "Throughput", "Throughput", "Instability", "Instability"]);
    const [tp, ins] = r.split("Instability: ");
    for (const n of nama.slice(0, 3)) expect(tp!.toLowerCase()).toContain(n.toLowerCase());
    for (const n of nama.slice(3)) expect(ins!.toLowerCase()).toContain(n.toLowerCase());
    for (const n of nama) expect(t61).toContain(n.toLowerCase());
    expect(d.filter((b) => b[3]!.startsWith("garis waktu")).length).toBe(4);
    sekali("jadi empat dari lima metrik membaca daftar yang sama");
    expect(r).toContain('jebakan ("Common pitfalls" memuat tujuh butir, tiga dipakai halaman): "Setting metrics as a goal", "Making disparate comparisons", "Competing"');
    sekali("Panduan itu mencatat tujuh jebakan, dan tiga di antaranya menyentuh laporan bulanan. Ketiganya adalah menjadikan metrik sebagai target, membandingkan aplikasi yang sangat berbeda, dan berlomba dengan tim lain.");
    expect(d[0]![1]).toBe("Waktu dari commit ke version control sampai berjalan di produksi");
    expect(d[2]![1]).toBe("Waktu pulih dari deployment yang gagal dan butuh penanganan segera");
    expect(d[4]![1]).toBe("Bagian deployment tidak terencana yang terjadi karena insiden di produksi");
  });
  test("tiap tautan luar ada di baris risetnya, ditulis dengan tanggal buka 2026-12-24, dan teks tautan menunjuk satu alamat", () => {
    const harap: Record<string, number> = { "https://sre.google/sre-book/being-on-call/": 155, "https://sre.google/workbook/on-call/": 156, "https://www.intercom.com/blog/rapid-response-how-we-developed-an-on-call-team-at-intercom/": 157, "https://dora.dev/guides/dora-metrics/": 158 };
    const tautan = [...badan.matchAll(/\[([^\]]+)\]\((https?:[^)]+)\)([^\n]{0,120})/g)];
    expect(new Set(tautan.map((m) => m[2]))).toEqual(new Set(Object.keys(harap)));
    for (const m of tautan) {
      const r = barisRiset(harap[m[2]!]!);
      expect(r).toContain(m[2]!.replace(/^https:\/\/(www\.)?/, ""));
      expect(r).toContain("dibuka dengan curl 2026-12-24");
      if (!kunci.includes(m[0])) expect(m[3], m[1]).toMatch(/dibuka 2026-12-24/);
    }
    const teks: Record<string, Set<string>> = {};
    for (const m of tautan) (teks[m[1]!] ??= new Set()).add(m[2]!);
    for (const [t, a] of Object.entries(teks)) expect(a.size, t).toBe(1);
    const bacaan = kunci.split("### Bacaan lanjut\n")[1]!;
    for (const u of Object.keys(harap)) expect(hitung(bacaan, u)).toBe(1);
    expect(bacaan).toContain("[Halaman istilah rumpun jaga](/istilah/rumpun-jaga/) dan [on-call](/istilah/on-call/)");
  });
  test("lima baris riset R6-155 sampai R6-159: satu kali, urut naik, dan tidak tampil di halaman", () => {
    const ids = [...riset.matchAll(/^\| R6-(\d+) \|/gm)].map((m) => Number(m[1]));
    for (const n of [155, 156, 157, 158, 159]) expect(ids.filter((x) => x === n).length).toBe(1);
    const i = ids.indexOf(155);
    expect(ids.slice(i, i + 5)).toEqual([155, 156, 157, 158, 159]);
    expect(ids[i - 1]!).toBeLessThan(155);
    expect(ids[i + 5]!).toBeGreaterThan(159);
    expect(mdx).not.toMatch(/R\d-\d{2,3}|keputusan \d{3,4}|PR #/);
  });
  test("baris riset: kutipan utuh, tanggal buka, rujukan halaman dan ADR sesuai registry, dan persamaan R6-159 benar", () => {
    for (const n of [155, 156, 157, 158]) {
      const r = barisRiset(n);
      expect([...r.matchAll(/"([^"]+)"/g)].map((m) => m[1]), `R6-${n}`).toEqual(KUTIPAN[n]);
      const c = sel(r);
      expect(c[1]).toContain(`(halaman ${reg.nomor}, ADR 68`);
      expect(c[3]!.startsWith(`${reg.nomor}: `)).toBe(true);
      expect(c.length).toBe(5);
      expect([...r.matchAll(/20\d\d-\d\d-\d\d/g)].every((m) => m[0] === "2026-12-24")).toBe(true);
    }
    expect(sel(barisRiset(155))[4]).toBe("Tidak berubah dari R6-15 dan R6-116, dicek 2026-12-24");
    for (const n of [15, 116]) expect(barisRiset(n)).toContain("SRE Book");
    expect(sel(barisRiset(158))[4]).toBe("Nama kelima metrik tidak berubah dari R6-113 dan R6-122, dicek 2026-12-24");
    for (const n of [113, 122]) expect(barisRiset(n)).toContain("deployment rework rate");
    expect(sel(barisRiset(158))[1]).toContain("aturan 6)");
    expect(sel(barisRiset(155))[1]).toBe("Giliran jaga: 25%, delapan orang, dua giliran per kuartal (halaman 6.10, ADR 68)");
    expect(sel(barisRiset(155))[3]).toContain(`batas ${batas}%, minimum delapan dan enam`);
    expect(sel(barisRiset(155))[3]).toContain("2 insiden per shift 12 jam");
    expect(sel(barisRiset(155))[2]).toMatch(/^Google SRE Book, bab 11 "Being On-Call" \(Andrea Spadaccini, edisi 2017; sre\.google/);
    expect(sel(barisRiset(156))[2]).toMatch(/^Google SRE Workbook, bab "On-Call" \(Ollie Cook dkk\., 2018; sre\.google/);
    expect(sel(barisRiset(157))[3]).toBe("6.10: kasus industri ADR 68 dan batasnya (satu perusahaan, ditulis orangnya sendiri, dua sebab bersamaan)");
    expect(sel(barisRiset(156))[1] + sel(barisRiset(156))[3]).toMatch(/shift 12 jam.*shift 12 jam/);
    const r = sel(barisRiset(159));
    expect(r[1]).toBe(`Sumber internal dan Hitungan halaman ${reg.nomor} (Asumsi)`);
    expect(r[3]).toBe(`${reg.nomor}: tabel tim, tabel giliran per kuartal, urutan panggilan 03.10, pre-mortem, Cek diri`);
    const [asal, hit] = r[2]!.split("Hitungan dengan skrip sendiri: ");
    const rujuk = [...asal!.matchAll(/(\d\.\d+) \(([^)]*)\)/g)].map((m) => [m[1], m[2]]);
    expect(rujuk.map((x) => x[0])).toEqual(["t5-rpo-rto", "t5-tim-infra", "t5-onprem", "t6-prd", "t6-fitur-teknis", "t6-m52", "t6-m54", "t6-m55", "t6-residensi", "t6-m57"].map((i) => dari(i).nomor));
    expect(rujuk.map((x) => x[1])).toEqual([
      "aturan 3 ADR 48: failover satu mesin oleh alat dengan fencing",
      "aturan 7 dan 8 ADR 58: burn rate 14,4 selama 1 jam dan 6 selama 6 jam memanggil orang, giliran jaga mingguan per tim; 0,864 menit sampai alert pada kegagalan total",
      "syarat salah ADR 59: tim platform dan SRE melewati 6 orang",
      `tabel sebelas tim, batas ${batas}%, lima metrik tiap bulan`, "pertanyaan Dewi pukul 03.10", "ADR 61 aturan 2 dan 4", "ADR 63 aturan 1 dan 4, 44 rilis per hari, M54", "ADR 64 aturan 3 dan 5: SRE mengubah daftar standby bila satu standby putus dan memutuskan failover wilayah; failover satu mesin berakhir di keadaan yang sama",
      "ADR 66 aturan 2: unseal key dipecah empat dengan ambang tiga, dua pecahan untuk Security dan dua untuk SRE",
      "ADR 67 aturan 3 dan 5: skor dalam satu proses milik tim Risiko, dan alert saat umur salinan lewat 5 detik",
    ]);
    expect(asal!.startsWith("Dibaca ke halamannya 2026-12-24: ")).toBe(true);
    const butir = hit!.split("; ");
    expect(butir.length).toBe(29);
    for (const b of butir) {
      const m = cocok(b, /^([\d,]+(?: [+−×÷] [\d,]+)+) = ([\d,]+)(%?)(?: \(ditulis ([\d,]+)\))?$/);
      const t = m[1]!.split(" ");
      const suku = [num(t[0]!)];
      for (let i = 1; i < t.length; i += 2) {
        const v = num(t[i + 1]!);
        if (t[i] === "×") suku.push(suku.pop()! * v);
        else if (t[i] === "÷") suku.push(suku.pop()! / v);
        else suku.push(t[i] === "−" ? -v : v);
      }
      const h = suku.reduce((a, x) => a + x, 0) * (m[3] ? 100 : 1);
      const des = (x: string) => (x.split(",")[1] ?? "").length;
      expect(bulat(h, des(m[2]!)), b).toBe(num(m[2]!));
      if (m[4]) expect(bulat(h, des(m[4])), b).toBe(num(m[4]));
      // tiap hitungan riset juga tertulis di halaman dengan ruas kiri yang sama; dua ditulis dengan kata atau dalam dua langkah
      if (!["49 + 4", "11 × 8 − 53"].includes(m[1]!)) expect(badan, b).toContain(`${m[1]} = ${m[4] ?? m[2]}`);
    }
  });
  test("tahun, penulis, dan angka kasus Intercom sama dengan baris riset; batasnya ditulis", () => {
    const r = barisRiset(157);
    expect(r).toContain("Brian Scanlan");
    expect(r).toContain("27 April 2018");
    sekali("Brian Scanlan, 27 April 2018, dibuka 2026-12-24, Tidak dijalankan).");
    expect(r).toContain("more than 30 engineers to just 6 or 7");
    sekali("Orang yang ikut jaga turun dari lebih dari 30 menjadi 6 atau 7.");
    expect(r).toContain("less than 10 a month");
    sekali("Panggilan di luar jam kerja turun ke bawah 10 per bulan, bersama perbaikan data store mereka, jadi penurunan itu bukan hasil rotasi saja.");
  });
});

describe("bahasa dan Cek diri", () => {
  test("tanpa 'Anda', 'pengguna', 'kita', 'mudah', emoji; satu kata per konsep: runbook, eskalasi, rumpun; tanpa kata dua arti", () => {
    expect(badan).not.toMatch(/\b(Anda|pengguna|kita|mudah)\b/);
    expect(badan).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(badan).not.toMatch(/\b(token|router|client|log|nonce|replika|jalan beraspal)\b/i);
    expect(hitung(badan, "playbook")).toBe(1);
    expect(hitung(badan, "pager")).toBe(1);
  });
  test("Cek diri: lima soal bernomor, lima jawaban, dan tujuh butir review", () => {
    expect([...kunci.matchAll(/^\*\*(\d)\.\*\* /gm)].map((m) => m[1])).toEqual(["1", "2", "3", "4", "5"]);
    expect(hitung(kunci, '<details class="success">\n<summary>Jawaban</summary>')).toBe(5);
    expect(hitung(kunci, "- [ ] ")).toBe(7);
    sekali(`Tiap orang mendapat ${giliran} ÷ ${total} = ${id1(giliran / total)} giliran per kuartal (Hitungan atas Asumsi cerita).`);
    sekali(`**4.** Rotasi ${total} orang hanya memakai ${persen(2 / total)} waktu tiap orang. Kenapa ADR 68 menolaknya?`);
  });
});

// ---- lapis kedua: tiap paragraf prosa dengan frasa sumbernya -------------------------------------------------------------------
describe("kunci paragraf dengan frasa sumber", () => {
  const LEWATI = ["import ", "<Blok", "</Blok", "|", "#", "<Rantai", "<WidgetLama", "<SkripLama", "<details", "</details", "<noscript", "</noscript", "<ul>", "</ul>", "{banding", "))}", "<li>", '<p class="meta"'];
  const prosa = badan.split("\n").map((l) => l.trim()).filter((l) => l && !LEWATI.some((a) => l.startsWith(a)));
  const sumber: Record<string, string> = { N: naskah, A68: barisAwal(naskah, "| 68 |"), M21: m21, SRE: barisRiset(155), WBK: barisRiset(156), ICM: barisRiset(157), DORA: barisRiset(158), "5.9": t59, "5.27": t527, "5.28": t528, "6.1": t61, "6.2": t62, "6.3": t63, "6.5": t65, "6.6": t66, "6.8": t68, "6.9": t69 };
  test.skipIf(!KUNCI_AKTIF)("urutan dan isi tiap paragraf prosa dan baris tabel sama dengan kuncinya", () => {
    const tabelBaris = badan.split("\n").filter((l) => l.startsWith("| ") && !/^\|[-| ]+\|$/.test(l));
    expect([...prosa, ...tabelBaris]).toEqual(KUNCI.map((k) => k.t));
  });
  test("tiap frasa sumber masih ada di sumbernya, tiap pilihan penulis berlabel, dan tiap paragraf punya asal", () => {
    for (const k of KUNCI) {
      expect(k.j.length + k.s.length, k.t).toBeGreaterThan(0);
      for (const [s, f] of k.s) expect(sumber[s], `${s}: ${f}`).toContain(f);
      if (k.j.includes("P")) expect(k.t).toMatch(/Asumsi|Penalaran|Ilustrasi|Tidak dijalankan|rancangan/);
      if (k.j.includes("H")) expect(k.t).toMatch(/\d/);
    }
  });
  test("tidak ada paragraf prosa atau baris tabel yang digandakan", () => {
    const unik = [...prosa, ...badan.split("\n").filter((l) => l.startsWith("| ") && !/^\|[-| ]+\|$/.test(l))].filter((l) => l !== "<summary>Jawaban</summary>");
    expect(new Set(unik).size).toBe(unik.length);
  });
});

describe("sidik teks", () => {
  test.skipIf(!SIDIK)("tiap baris mdx, JSON widget, JSON Rantai, dan baris riset sama dengan sidik", () => {
    expect(mdx.split("\n").filter((b) => b.trim())).toEqual(BARIS_MDX);
    expect(mdx.endsWith("\n") && !mdx.endsWith("\n\n")).toBe(true);
    expect(teksBanding).toBe(TEKS_BANDING);
    expect(teksInti).toBe(TEKS_INTI);
    expect(riset.split("\n").filter((b) => /^\| R6-15[5-9] \|/.test(b))).toEqual(BARIS_RISET);
  });
});

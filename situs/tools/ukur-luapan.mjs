// Luapan horizontal seluruh halaman di HP sempit (K2d, keputusan 356). layar.mjs dan tangkap.mjs memeriksa scroll
// horizontal di 375 dan 1366 dalam keadaan awal halaman: blok lipat tertutup dan island client:visible di bawah layar
// belum hidup. Chip sumber Rantai 349 px pernah meluap 21 px di 360×740 (PR #184) tanpa tertangkap. Alat ini membuka
// setiap halaman di dist/ pada 360×740 dan 375×667, membuka semua <details>, menggulir sampai bawah supaya island hidup, lalu:
//   1. document.documentElement.scrollWidth harus = clientWidth (halaman tidak bisa digulir ke samping), di 360×740
//      dan juga 375×667 (ukuran HP gerbang lain), sekali jalan;
//   2. setiap chip .bb-chip di kedua ukuran tidak lebih lebar dari wadahnya (figure terdekat, atau kolom
//      .sl-markdown-content) dan teksnya tidak terpotong (scrollWidth chip <= clientWidth).
// Elemen penyebab luapan (yang keluar viewport, di luar wadah gulir seperti <pre> dan bukan elemen fixed) dicetak supaya sumbernya terlihat.
// Gagal bila ada luapan, atau bila tidak satu pun chip terukur (pemeriksaan tidak boleh lolos karena kosong).
// Ringkasan juga mencetak jeda thread utama terlama (long task atau detak terlambat, lib/jejak.mjs, keputusan 364).
// Halaman yang macet karena renderer diam (thread utama tertahan di luar JavaScript, CPU semua proses < 0,2 s per
// detik, tanpa xhr/fetch tertunda) diulang sekali di proses browser baru dengan baris ULANG, peringatan Actions, dan
// ringkasan langkah; paling banyak 2 halaman per run (keputusan 364, 1813). Akarnya di Chromium, bukan kode situs (G2d,
// keputusan 367): trace seluruh proses menunjukkan thread utama menunggu commit di LayerTreeHost::WaitForCommitCompletion,
// sedangkan tugas raster cc yang dibutuhkan aktivasi tidak pernah dijalankan lagi. Jadi ulang sekali dipertahankan sampai
// Chromium Playwright yang baru lolos ulang tools/percobaan-macet.mjs tanpa macet.
// CPU hanya diukur sesudah halaman lain dijeda (lib/giliran.mjs, keputusan 1813). Sebelumnya CPU itu ikut menghitung
// halaman lain. Satu run lebih lama dari batas 30 s, jadi syaratnya hanya terpenuhi bila yang macet kebetulan halaman
// terakhir di antrean (5 dari 15 macet di run terjadwal); sisanya memerahkan CI. Diuji tools/uji-luapan-macet.mjs.
//   node tools/ukur-luapan.mjs --url http://127.0.0.1:4321 [--halaman /tahap-1/cadangan/] [--rinci]
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { BATAS_MS, denganBatas, Macet } from "./lib/batas.mjs";
import { saring, terpilih } from "./lib/pilih.mjs";
import { pasangJejak, diagnosaJejak, sesiBrowser, tertundaXhr } from "./lib/jejak.mjs";
import { buatGiliran } from "./lib/giliran.mjs";

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("--url", "http://127.0.0.1:4321");
const satu = arg("--halaman", null);
const rinci = process.argv.includes("--rinci");
const PARALEL = 6;
const UKURAN = [
  { nama: "360x740", width: 360, height: 740 },
  { nama: "375x667", width: 375, height: 667 },
];

function halaman() {
  const out = [];
  (function walk(d, rel) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) { if (!["_astro", "pagefind", "widgets", "vendor", "fonts"].includes(e.name)) walk(path.join(d, e.name), rel + e.name + "/"); }
      else if (e.name === "index.html") out.push("/" + rel);
    }
  })(path.resolve("dist"), "");
  return out.sort();
}

// Dijalankan di halaman: buka semua blok, gulir sampai bawah, lalu ukur. window.__tahap mencatat penantian yang
// sedang berjalan, dibaca diagnosa() bila halaman melewati batas waktu (keputusan 360).
async function ukur() {
  const tahap = (t) => { window.__tahap = t; };
  const rAF = () => new Promise((r) => requestAnimationFrame(() => r()));
  tahap("document.fonts.ready");
  await document.fonts.ready;
  for (const d of document.querySelectorAll("details")) d.open = true;
  tahap("rAF sesudah membuka details");
  await rAF();
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
    window.scrollTo(0, y);
    tahap(`rAF sesudah gulir ke ${y}`);
    await rAF();
  }
  window.scrollTo(0, 0);
  tahap("setTimeout 250 ms");
  await new Promise((r) => setTimeout(r, 250));
  tahap("rAF terakhir");
  await rAF();
  tahap("mengukur");
  const root = document.documentElement;
  const vw = root.clientWidth;
  const nama = (el) => {
    const kelas = [...el.classList].slice(0, 2).map((k) => "." + k).join("");
    const teks = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
    return `${el.tagName.toLowerCase()}${kelas}${teks ? ` "${teks}"` : ""}`;
  };
  const hasil = { sw: root.scrollWidth, vw, penyebab: [], chip: [] };
  if (hasil.sw > vw) {
    // Elemen yang keluar viewport dan tidak berada di dalam wadah gulir/klip; ambil yang paling dalam.
    // Teks yang meluap dari kotaknya (nowrap, kata panjang) dihitung lewat Range dan dilaporkan sebagai induknya.
    const keluar = [];
    const rentang = document.createRange();
    const jalan = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const kandidat = [...document.body.querySelectorAll("*")].map((el) => [el, el.getBoundingClientRect(), false]);
    for (let n = jalan.nextNode(); n; n = jalan.nextNode()) {
      if (!n.textContent.trim() || !n.parentElement) continue;
      rentang.selectNodeContents(n);
      kandidat.push([n.parentElement, rentang.getBoundingClientRect(), true]);
    }
    for (const [el, r, teks] of kandidat) {
      if (r.width === 0 || (r.right <= vw + 0.5 && r.left >= -0.5) || keluar.includes(el)) continue;
      // Elemen fixed (header, progres baca) ikut melebar bila halaman meluap: gejala, bukan sumber.
      let p = el, lewati = false;
      for (; p && p !== document.body; p = p.parentElement) {
        const g = getComputedStyle(p);
        if (g.position === "fixed" || ((p !== el || teks) && g.overflowX !== "visible")) { lewati = true; break; }
      }
      if (!lewati) keluar.push(el);
    }
    hasil.penyebab = keluar.filter((el) => !keluar.some((l) => l !== el && el.contains(l))).slice(0, 5)
      .map((el) => nama(el));
  }
  for (const c of document.querySelectorAll(".sl-markdown-content .bb-chip")) {
    const r = c.getBoundingClientRect();
    if (r.width === 0) continue; // panel tab tersembunyi
    const wadah = c.closest("figure") || c.closest(".sl-markdown-content");
    const w = wadah.getBoundingClientRect();
    hasil.chip.push({
      teks: nama(c), rantai: !!c.closest("figure.rantai"), lebar: Math.round(r.width), wadah: Math.round(w.width),
      lewat: Math.max(0, Math.round(r.right - w.right), Math.round(w.left - r.left)), terpotong: c.scrollWidth > c.clientWidth + 1,
    });
  }
  return hasil;
}

// Dijalankan di halaman yang melewati batas: penantian mana yang belum selesai dan keadaan yang bisa menahannya.
async function diagnosa() {
  const lewat = (ms, teks) => new Promise((r) => setTimeout(() => r(teks), ms));
  const rAF = await Promise.race([new Promise((r) => requestAnimationFrame(() => r("jalan"))), lewat(1000, "tidak dijadwalkan dalam 1 s")]);
  const muat = [...document.fonts].filter((f) => f.status === "loading").map((f) => `${f.family} ${f.weight} ${f.style}`);
  return `tahap "${window.__tahap ?? "belum mulai"}", visibilityState ${document.visibilityState}, hasFocus ${document.hasFocus()}, `
    + `fonts ${document.fonts.status}${muat.length ? ` (memuat ${muat.join(", ")})` : ""}, rAF ${rAF}, `
    + `scrollY ${Math.round(scrollY)} dari scrollHeight ${document.documentElement.scrollHeight}, innerHeight ${innerHeight}`;
}

const t0 = Date.now();
const disaring = terpilih() !== null;
const daftar = satu ? [satu] : saring(halaman(), (x) => x, { alat: "luapan" });
const browser = await chromium.launch();
const cdpBrowser = await sesiBrowser(browser);
// Halaman yang sedang berjalan selesai paling lama dalam BATAS_MS, jadi 10 s di atasnya hanya terpakai bila penutupan tersendat.
const SEPI_MS = BATAS_MS + 10_000;
const giliran = buatGiliran({ ms: SEPI_MS });
let gagal = 0, jumlahChip = 0;
const diulang = []; // halaman yang diulang sesudah renderer diam
const ULANG_MAKS = 2;
// Ulangan terlihat di tiga tempat: log (ULANG), anotasi Actions, dan ringkasan langkah (GITHUB_STEP_SUMMARY), karena
// anotasi tidak muncul di `gh pr checks`.
function catatUlang(k, pesan) {
  console.log(`ULANG ${pesan.replace(/^MACET /, "")}`);
  if (process.env.GITHUB_ACTIONS) console.log(`::warning title=ukur-luapan diulang::renderer diam di ${k}, diulang sekali di proses browser baru (keputusan 364, 1813)`);
  if (process.env.GITHUB_STEP_SUMMARY)
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `- ukur-luapan: renderer diam di \`${k}\`, diulang sekali di proses browser baru (keputusan 364, 367, 1813: macet commit/raster Chromium)\n`);
}
let jedaMaks = { ms: 0, p: "-" }; // jeda antardetak terlama di halaman: lama thread utama renderer tidak bebas (keputusan 364)
const maks = {}; // per ukuran: chip Rantai terlebar dibanding figure-nya
const baris = [];
await Promise.all(UKURAN.map(async (u) => {
  const opsi = { viewport: { width: u.width, height: u.height }, isMobile: true, hasTouch: true, reducedMotion: "reduce" };
  const ctx = await browser.newContext(opsi);
  const antre = [...daftar];
  // Batas per halaman: page.evaluate tidak punya timeout sendiri. Halaman yang macet menghentikan alat dengan
  // nama halaman, ukuran, dan hasil diagnosa, exit 1, sebelum timeout langkah CI (keputusan 360). Diagnosanya dari
  // jejak yang dipasang sebelum navigasi (lib/jejak.mjs, keputusan 364), karena halaman yang macet tidak menjawab.
  // Diagnosa berjalan sesudah giliran halaman ini selesai, karena ia menunggu semua giliran lain selesai.
  const ukurDi = async (page, jejak, p, label) => {
    try {
      return await giliran.kerja(() => denganBatas(async () => {
        jejak.tandai("goto");
        await page.goto(BASE + p, { waitUntil: "load" });
        jejak.tandai("evaluate ukur");
        return page.evaluate(ukur);
      }, label));
    } catch (e) {
      if (e instanceof Macet) {
        const d = await denganBatas(() => diagnosaJejak(jejak, () => page.evaluate(diagnosa), { sepi: giliran.sepi }), "diagnosa", { ms: 2 * SEPI_MS })
          .catch((x) => `halaman tidak menjawab (${x.message.replace(/^MACET /, "")})`);
        e.message += `; ${d}`;
      }
      throw e;
    }
  };
  // Proses browser baru: GPU, raster, dan penyimpanan dari kunjungan pertama tidak terbawa, jadi yang rusak di proses lama
  // tidak ikut ke ulangan, dan bug yang hanya muncul saat penyimpanan kosong tetap macet (review PR #222, keputusan 1813).
  const ulangDi = async (p, k) => {
    const baru = await giliran.kerja(() => denganBatas(() => chromium.launch(), "buka browser ulang"));
    const page = await (await baru.newContext(opsi)).newPage();
    const jejak = await pasangJejak(page, await sesiBrowser(baru));
    const h = await ukurDi(page, jejak, p, `luapan ${k} (diulang di proses browser baru)`);
    await giliran.kerja(() => denganBatas(() => baru.close(), "tutup browser ulang", { ms: 10_000 })).catch(() => {});
    return { h, jedaMaks: jejak.jedaMaks };
  };
  await Promise.all(Array.from({ length: PARALEL }, async () => {
    let page = await ctx.newPage();
    let jejak = await pasangJejak(page, cdpBrowser);
    for (let p = antre.shift(); p !== undefined; p = antre.shift()) {
      const k = `${u.nama} ${p}`;
      let h;
      try {
        h = await ukurDi(page, jejak, p, `luapan ${k}`);
      } catch (e) {
        if (!(e instanceof Macet)) throw e;
        // Renderer diam (macet commit/raster Chromium, keputusan 364 dan 367) diulang sekali, tercatat. Kode halaman yang
        // berputar, CPU yang sibuk, xhr/fetch yang tertunda, macet lagi di ulangan, atau lebih dari ULANG_MAKS halaman
        // dalam satu run tetap MACET dan exit 1.
        const xhr = tertundaXhr(jejak);
        const tolak = !jejak.diam ? "" : xhr.length ? `xhr/fetch tertunda: ${xhr.slice(0, 3).join(", ")}` : diulang.length >= ULANG_MAKS ? `sudah ${ULANG_MAKS} halaman diulang` : null;
        if (tolak !== null) { console.log(e.message + (tolak ? ` (tidak diulang, ${tolak})` : "")); process.exit(1); }
        diulang.push(k);
        catatUlang(k, e.message);
        const lama = page;
        await giliran.kerja(() => denganBatas(() => lama.close(), "tutup", { ms: 5000 })).catch(() => {});
        let ulangan;
        try {
          ulangan = await ulangDi(p, k);
        } catch (e2) {
          if (!(e2 instanceof Macet)) throw e2;
          console.log(`${e2.message} (macet lagi sesudah diulang)`);
          process.exit(1);
        }
        h = ulangan.h;
        page = await ctx.newPage();
        jejak = await pasangJejak(page, cdpBrowser);
        jejak.jedaMaks = ulangan.jedaMaks;
      }
      if (jejak.jedaMaks > jedaMaks.ms) jedaMaks = { ms: jejak.jedaMaks, p: k };
      jejak.jedaMaks = 0;
      const masalah = [];
      if (h.sw > h.vw) masalah.push(`scrollWidth ${h.sw} > viewport ${h.vw}${h.penyebab.length ? ": " + h.penyebab.join("; ") : ""}`);
      for (const c of h.chip) {
        jumlahChip++;
        if (c.rantai && (!maks[u.nama] || c.lebar > maks[u.nama].lebar)) maks[u.nama] = { ...c, p };
        if (c.lewat > 0 || c.terpotong) masalah.push(`chip ${c.teks} ${c.lebar} px di wadah ${c.wadah} px${c.lewat ? `, keluar ${c.lewat} px` : ""}${c.terpotong ? ", teks terpotong" : ""}`);
      }
      if (masalah.length) { gagal++; baris.push(`GAGAL ${u.nama} ${p}\n  ${masalah.join("\n  ")}`); }
      else if (rinci) baris.push(`ok ${u.nama} ${p} scrollWidth ${h.sw}/${h.vw}, ${h.chip.length} chip`);
    }
    await giliran.kerja(() => page.close());
  }));
  // Renderer yang diam bisa menahan penutupan; batas 10 s, sisanya ditutup bersama proses. Penutupan memakai CPU proses
  // browser (0,21 sampai 0,76 s di lima log merah), jadi ia juga menunggu giliran.
  await giliran.kerja(() => denganBatas(() => ctx.close(), "tutup konteks", { ms: 10_000 })).catch(() => {});
}));
await denganBatas(() => browser.close(), "tutup browser", { ms: 10_000 }).catch(() => {});
if (!disaring && jumlahChip === 0) { gagal++; baris.push("GAGAL tidak ada chip .bb-chip yang terukur (pemeriksaan kosong)"); }
if (baris.length) console.log(baris.sort().join("\n"));
const ringkas = UKURAN.map((u) => maks[u.nama] ? `${u.nama} chip Rantai maks ${maks[u.nama].lebar}/${maks[u.nama].wadah} px (${maks[u.nama].p})` : `${u.nama} tanpa chip Rantai`).join("; ");
console.log(`luapan: ${daftar.length} halaman × ${UKURAN.length} ukuran, ${jumlahChip} chip, ${gagal} gagal; ${ringkas}; jeda thread utama terlama ${jedaMaks.ms} ms (${jedaMaks.p}); ${diulang.length} diulang sesudah renderer diam${diulang.length ? ` (${diulang.join(", ")})` : ""}; ${((Date.now() - t0) / 1000).toFixed(1)} s`);
process.exit(gagal ? 1 : 0);

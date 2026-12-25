// Uji ujung ke ujung ulangan halaman macet di ukur-luapan.mjs (keputusan 1813): alat sungguhan dijalankan atas situs mini,
// dan renderer yang macet dibuat sungguhan. Yang dijaga dua arah: macet Chromium yang pulih tidak memerahkan CI, dan
// luapan nyata, halaman yang selalu macet, serta halaman yang sibuk tetap merah.
//
// Cara membuat renderer macet: sesudah dimuat, halaman mengisi 300 MB memori lalu meminta /__beku. Server uji mencari
// renderer sebesar itu di antara proses turunan alat (ps) dan mengirim SIGSTOP. Thread utamanya lalu berhenti di luar
// kendali JavaScript, CDP-nya tidak menjawab, dan CPU-nya nol, sama dengan jejak macet Chromium di log CI (keputusan 367).
// Yang tidak ditiru: penyebabnya di pipeline raster. Hanya proses turunan alat yang dijalankan uji ini yang dihentikan.
//   node tools/uji-luapan-macet.mjs [--alat <berkas>] [--hanya <potongan nama kasus>]
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const DI_SINI = path.dirname(fileURLToPath(import.meta.url));
const ALAT = path.resolve(arg("--alat", path.join(DI_SINI, "ukur-luapan.mjs")));
const HANYA = arg("--hanya", "");
const BATAS = 5000; // batas per halaman di uji (30 s di gerbang); halaman biasa di situs mini selesai jauh di bawahnya
const PARALEL = 3;
const MEGA = 300;
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));

const rangka = (isi, skrip = "") => `<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>uji</title><body style="margin:0">
<div class="sl-markdown-content"><figure class="rantai"><span class="bb-chip">chip</span></figure>${isi}<div style="height:2000px"></div></div>
<script>${skrip}</script></body></html>`;
const LUAPAN = '<div style="width:900px">melebar</div>';
const putar = (ms) => `const t=performance.now();while(performance.now()-t<${ms}){}`;
// Hanya di 360: ukuran 375 dari halaman yang sama diukur biasa. Putaran 4 s memberi server waktu mengirim SIGSTOP.
// /__hitung dijawab dulu, baru memori diisi: server menghentikan setiap renderer yang besar, jadi halaman lain yang juga
// akan dibekukan harus sudah terhitung sebelum ia menjadi besar (di CI ulangannya pernah ikut dibekukan karena ini).
const BEKU = (p, awal = "") => `if(screen.width===360)addEventListener("load",()=>{${awal}
const g=new Image();g.onload=g.onerror=()=>{window.isi=new Uint8Array(${MEGA}e6).fill(1);new Image().src="/__beku";setTimeout(()=>{${putar(4000)}},50)};g.src="/__hitung?p=${p}"})`;
// XPath bersarang: berjalan di kode C++, jadi Performance.getMetrics tidak menjawab, tetapi CPU-nya penuh.
const XPATH = `if(screen.width===360)addEventListener("load",()=>setTimeout(()=>{const d=document.createElement("div");d.hidden=true;
d.innerHTML="<i></i>".repeat(2500);document.body.append(d);document.evaluate("count(//i[count(//i[count(//i)>count(//b)])>0])",document,null,1,null).numberValue},50))`;

const biasa = () => rangka("");
const sibuk = () => rangka("", putar(900));
// kali: berapa kunjungan yang dibekukan; sesudahnya halaman tampil sebagai `sesudah`.
const macet = ({ kali = 1, sesudah = biasa, awal = "" } = {}) => (p, beku) => (beku < kali ? rangka("", BEKU(p, awal)) : sesudah());
const banyak = (n, buat) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`/lain-${String(i).padStart(2, "0")}/`, buat]));

const KASUS = [
  { nama: "situs bersih", hal: { "/a/": biasa, "/b/": biasa }, exit: 0, ada: ["2 halaman × 2 ukuran", "0 gagal", "0 diulang"], tanpa: ["ULANG"] },
  { nama: "luapan nyata tanpa macet", hal: { "/a/": () => rangka(LUAPAN), "/b/": biasa }, exit: 1, ada: ["GAGAL 360x740 /a/", "GAGAL 375x667 /a/", "scrollWidth 900 > viewport 360"], tanpa: ["ULANG"] },
  // Regresi yang ditemukan di log CI: halaman lain masih diukur saat batasnya habis, jadi CPU mereka ikut terhitung.
  // antreanSisa: kasusnya hanya sah bila sesudah ULANG masih ada halaman lain yang dimuat. Tanpa itu antreannya sudah
  // habis saat CPU diukur, dan alat yang tidak menjeda apa pun ikut lolos. Alat mengukur menurut abjad, jadi /awal/ lebih dulu.
  { nama: "macet sekali lalu pulih, sementara 60 halaman lain sibuk", hal: { "/awal/": macet(), ...banyak(60, sibuk) }, exit: 0, actions: true, antreanSisa: 12,
    ada: ["ULANG luapan 360x740 /awal/", "halaman lain dijeda selama CPU diukur", "0 gagal", " diulang sesudah renderer diam (", "::warning title=ukur-luapan diulang::"], ringkasan: "renderer diam di `360x740 /awal/`" },
  { nama: "dua halaman macet bersamaan, keduanya pulih", hal: { "/m1/": macet(), "/m2/": macet(), "/a/": biasa }, exit: 0, ada: ["ULANG luapan 360x740 /m1/", "ULANG luapan 360x740 /m2/", "2 diulang"] },
  { nama: "macet terus: ulangan juga macet", hal: { "/macet/": macet({ kali: 9 }), "/a/": biasa }, exit: 1, ada: ["ULANG luapan 360x740 /macet/", "MACET luapan 360x740 /macet/ (diulang di proses browser baru)", "macet lagi sesudah diulang"] },
  { nama: "tiga halaman macet dalam satu run", hal: { "/m1/": macet(), "/m2/": macet(), "/m3/": macet(), "/a/": biasa }, exit: 1, ada: ["tidak diulang, sudah 2 halaman diulang"] },
  { nama: "luapan nyata di halaman yang diulang", hal: { "/macet/": macet({ sesudah: () => rangka(LUAPAN) }), "/a/": biasa }, exit: 1, ada: ["ULANG luapan 360x740 /macet/", "GAGAL 360x740 /macet/", "scrollWidth 900 > viewport 360"] },
  { nama: "macet dengan fetch yang tidak dijawab", hal: { "/macet/": macet({ awal: 'fetch("/__diam");' }), "/a/": biasa }, exit: 1, ada: ["MACET luapan 360x740 /macet/", "tidak diulang, xhr/fetch tertunda"], tanpa: ["ULANG"] },
  { nama: "JavaScript halaman berputar tanpa akhir", hal: { "/putar/": () => rangka("", 'if(screen.width===360)addEventListener("load",()=>setTimeout(()=>{for(;;){}},50))'), "/a/": biasa }, exit: 1, ada: ["MACET luapan 360x740 /putar/", "ScriptDuration +"], tanpa: ["ULANG"] },
  { nama: "sibuk di luar JavaScript (XPath)", hal: { "/xpath/": () => rangka("", XPATH), "/a/": biasa }, exit: 1, ada: ["MACET luapan 360x740 /xpath/", "Performance.getMetrics tidak menjawab", "(jendela ke-3)"], tanpa: ["ULANG"] },
  { nama: "janji halaman yang tidak pernah selesai", hal: { "/font/": () => rangka("", 'Object.defineProperty(document.fonts,"ready",{value:new Promise(()=>{})})'), "/a/": biasa }, exit: 1, ada: ["MACET luapan", 'halaman menjawab: tahap "document.fonts.ready"'], tanpa: ["ULANG"] },
].filter((k) => k.nama.includes(HANYA));

// Renderer turunan `akar` yang memuat lebih dari 250 MB dan belum dihentikan.
function rendererBesar(akar, sudah) {
  const baris = execFileSync("ps", ["-axo", "pid=,ppid=,rss=,command="], { encoding: "utf8", maxBuffer: 64e6 }).split("\n")
    .map((b) => /^\s*(\d+)\s+(\d+)\s+(\d+)\s+(.*)$/.exec(b)).filter(Boolean).map((m) => ({ pid: +m[1], ppid: +m[2], rss: +m[3], perintah: m[4] }));
  const turunan = new Set([akar]);
  for (let ukuran = 0; ukuran !== turunan.size;) { ukuran = turunan.size; for (const b of baris) if (turunan.has(b.ppid)) turunan.add(b.pid); }
  return baris.filter((b) => turunan.has(b.pid) && b.perintah.includes("--type=renderer") && b.rss > 250 * 1024 && !sudah.has(b.pid)).map((b) => b.pid);
}

async function jalankan(kasus) {
  const akar = fs.mkdtempSync(path.join(os.tmpdir(), "luapan-macet-"));
  for (const p of Object.keys(kasus.hal)) { fs.mkdirSync(path.join(akar, "dist", p), { recursive: true }); fs.writeFileSync(path.join(akar, "dist", p, "index.html"), ""); }
  const beku = new Map(), dihentikan = new Set();
  let anak, keluar = "", sesudahUlang = 0;
  const server = http.createServer(async (req, res) => {
    const u = new URL(req.url, "http://x");
    if (u.pathname === "/__diam") return; // tidak pernah dijawab
    if (u.pathname === "/__hitung") {
      const p = u.searchParams.get("p");
      beku.set(p, (beku.get(p) ?? 0) + 1);
      res.writeHead(204).end();
      return;
    }
    if (u.pathname === "/__beku") {
      for (let i = 0; i < 40; i++) {
        const pid = rendererBesar(anak.pid, dihentikan);
        for (const x of pid) { process.kill(x, "SIGSTOP"); dihentikan.add(x); }
        if (pid.length) break;
        await tidur(50);
      }
      res.writeHead(204).end();
      return;
    }
    if (keluar.includes("ULANG luapan") && u.pathname.startsWith("/lain-")) sesudahUlang++;
    const buat = kasus.hal[u.pathname];
    res.writeHead(buat ? 200 : 404, { "content-type": "text/html; charset=utf-8" }).end(buat ? buat(u.pathname, beku.get(u.pathname) ?? 0) : "");
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const ringkasan = path.join(akar, "ringkasan.md");
  const env = { ...process.env, BATAS_HALAMAN_MS: String(BATAS) };
  for (const k of ["GITHUB_ACTIONS", "GITHUB_STEP_SUMMARY", "UKUR_HALAMAN"]) delete env[k];
  if (kasus.actions) Object.assign(env, { GITHUB_ACTIONS: "true", GITHUB_STEP_SUMMARY: ringkasan });
  const t0 = Date.now();
  // execArgv ikut diteruskan supaya preload lokal (mis. --import pemilih browser) berlaku juga di alat yang diuji.
  anak = spawn(process.execPath, [...process.execArgv, ALAT, "--url", `http://127.0.0.1:${server.address().port}`], { cwd: akar, env });
  for (const s of [anak.stdout, anak.stderr]) s.on("data", (d) => { keluar += d; });
  const penjaga = setTimeout(() => { keluar += "\n[uji] alat tidak selesai dalam 120 s"; anak.kill("SIGKILL"); }, 120_000);
  const kode = await new Promise((r) => anak.on("close", r));
  clearTimeout(penjaga);
  for (const pid of dihentikan) { try { process.kill(pid, "SIGKILL"); } catch {} } // proses yang dihentikan tidak keluar sendiri
  server.closeAllConnections();
  server.close();
  const salah = [];
  if (kode !== kasus.exit) salah.push(`exit ${kode}, harap ${kasus.exit}`);
  for (const t of kasus.ada ?? []) if (!keluar.includes(t)) salah.push(`tidak ada di keluaran: ${t}`);
  for (const t of kasus.tanpa ?? []) if (keluar.includes(t)) salah.push(`seharusnya tidak ada di keluaran: ${t}`);
  if (kasus.ringkasan && !(fs.existsSync(ringkasan) && fs.readFileSync(ringkasan, "utf8").includes(kasus.ringkasan))) salah.push("ringkasan langkah tidak memuat halaman yang diulang");
  if (kasus.antreanSisa && sesudahUlang < kasus.antreanSisa) salah.push(`uji rusak: hanya ${sesudahUlang} halaman lain dimuat sesudah ULANG, minimal ${kasus.antreanSisa}`);
  const harapBeku = Object.values(kasus.hal).some((f) => f.toString().includes("beku <"));
  if (harapBeku && !dihentikan.size) salah.push("uji rusak: tidak ada renderer yang dihentikan");
  fs.rmSync(akar, { recursive: true, force: true });
  return { salah, keluar, detik: ((Date.now() - t0) / 1000).toFixed(1), kode };
}

const t0 = Date.now();
let gagal = 0;
const antre = [...KASUS];
await Promise.all(Array.from({ length: PARALEL }, async () => {
  for (let k = antre.shift(); k; k = antre.shift()) {
    const h = await jalankan(k);
    gagal += h.salah.length ? 1 : 0;
    console.log(`${h.salah.length ? "GAGAL" : "ok"} exit ${h.kode} ${k.nama} (${h.detik} s)`);
    if (h.salah.length || process.argv.includes("--rinci")) console.log([...h.salah, ...h.keluar.trim().split("\n").slice(-6)].map((b) => `  | ${b.slice(0, 1200)}`).join("\n"));
  }
}));
if (!KASUS.length) { gagal++; console.log("GAGAL tidak ada kasus yang dijalankan"); }
console.log(`uji luapan macet: ${KASUS.length - gagal}/${KASUS.length} kasus lolos, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
process.exit(gagal ? 1 : 0);

// Jejak per halaman untuk diagnosa macet di alat ukur paralel (G2b, keputusan 364). Keputusan 360 hanya bisa menulis
// "halaman tidak menjawab", karena evaluate kedua butuh thread utama renderer yang tertahan, dan sesi CDP baru
// (Debugger.enable) juga tidak selesai. Yang tetap terbaca sesudah thread itu tertahan, dipasang sebelum navigasi:
//   1. langkah di sisi Node (goto, evaluate, ...) dan sejak kapan;
//   2. detak dari halaman (addInitScript, setInterval 250 ms, lewat console.debug): kapan thread utama terakhir bebas,
//      tahap ukur (window.__tahap) dan readyState saat itu, serta jeda antardetak terlama di halaman itu;
//   3. request yang belum selesai;
//   4. sesi CDP yang sudah terpasang: Performance.getMetrics (ScriptDuration, LayoutDuration, RecalcStyleDuration,
//      TaskDuration) dua kali, lalu Runtime.terminateExecution dan evaluate ulang;
//   5. waktu CPU per proses renderer dari sesi CDP browser (SystemInfo.getProcessInfo), dalam jendela yang sama. Panjang
//      jendela diukur, bukan diandaikan: bila metrik tidak menjawab, batas 1 s-nya ikut masuk dan jendelanya ±2 s. Sebelum
//      keputusan 1813 log menulis "selama 1 s", jadi 7,58 s CPU di sana berarti ±3,8 s per detik di runner empat vCPU.
// Diuji lokal dengan loop sinkron tanpa akhir (Playwright 1.64.0, Chromium headless shell): evaluate tidak menjawab,
// Performance.getMetrics menjawab dengan ScriptDuration naik ±1 s per detik, CPU renderer naik ±1 s per detik, dan
// sesudah Runtime.terminateExecution evaluate menjawab lagi. Jadi: metrik menjawab dan ScriptDuration naik berarti
// JavaScript yang berputar; metrik tidak menjawab berarti thread tertahan di luar JavaScript (layout, style, atau
// menunggu proses lain), dan CPU renderer membedakan sibuk dari menunggu.
// JEJAK_TUMPUKAN=1 menyalakan Debugger di setiap halaman sejak awal supaya Debugger.pause bisa mengambil tumpukan JS
// saat macet (mahal, hanya untuk percobaan).
const detik = (ms) => `${(ms / 1000).toFixed(1)} s`;
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const TIDAK = Symbol("tidak menjawab");
const atau = (janji, ms) => Promise.race([janji.catch((e) => `error ${e.message.split("\n")[0]}`), tidur(ms).then(() => TIDAK)]);
const TUMPUKAN = !!process.env.JEJAK_TUMPUKAN;

// Sesi CDP browser untuk waktu CPU per proses; satu per alat. Gagal dibuat (mis. bukan Chromium): diagnosa tanpa CPU.
export async function sesiBrowser(browser) {
  return browser.newBrowserCDPSession().catch(() => null);
}

export async function pasangJejak(page, sesiCdpBrowser = null) {
  const j = { page, langkah: "belum mulai", sejak: Date.now(), detak: null, detakPada: 0, jedaMaks: 0, minta: new Map(), cdp: null, sesiCdpBrowser };
  j.tandai = (langkah) => {
    j.langkah = langkah; j.sejak = Date.now();
    if (langkah === "goto") { j.detak = null; j.detakPada = 0; } // detak dokumen sebelumnya bukan milik navigasi ini
  };
  page.on("console", (m) => {
    if (m.type() !== "debug" || !m.text().startsWith("__detak ")) return;
    j.detak = m.text().slice(8); j.detakPada = Date.now();
    const jeda = Number(/jeda (\d+)/.exec(j.detak)?.[1] ?? 0);
    if (jeda > j.jedaMaks) j.jedaMaks = jeda;
  });
  page.on("request", (r) => j.minta.set(r, Date.now()));
  for (const e of ["requestfinished", "requestfailed"]) page.on(e, (r) => j.minta.delete(r));
  // Jeda: long task terlama (PerformanceObserver longtask, > 50 ms) atau keterlambatan detak terlama, mana yang lebih besar.
  await page.addInitScript(() => {
    let akhir = performance.now(), maks = 0;
    const detak = () => console.debug(`__detak ${Math.round(performance.now())} ms, jeda ${Math.round(maks)} ms, tahap "${window.__tahap ?? "-"}", readyState ${document.readyState}, scrollY ${Math.round(scrollY)}`);
    setInterval(() => {
      const kini = performance.now();
      maks = Math.max(maks, kini - akhir - 250);
      akhir = kini;
      detak();
    }, 250);
    try {
      new PerformanceObserver((l) => { for (const e of l.getEntries()) maks = Math.max(maks, e.duration); detak(); }).observe({ type: "longtask", buffered: true });
    } catch {}
  });
  j.cdp = await page.context().newCDPSession(page);
  await j.cdp.send("Performance.enable");
  if (TUMPUKAN) {
    j.skrip = new Map();
    j.cdp.on("Debugger.scriptParsed", (e) => j.skrip.set(e.scriptId, e.url));
    await j.cdp.send("Debugger.enable");
  }
  return j;
}

// Request xhr/fetch yang belum selesai: macet yang menunggu jaringan dari kode halaman, bukan renderer diam.
export const tertundaXhr = (j) => [...j.minta.keys()].filter((r) => ["xhr", "fetch"].includes(r.resourceType())).map((r) => r.url().slice(0, 80));

const METRIK = ["ScriptDuration", "LayoutDuration", "RecalcStyleDuration", "TaskDuration"];
async function metrik(j) {
  const m = await atau(j.cdp.send("Performance.getMetrics"), 1000);
  return typeof m === "object" ? { pada: Date.now(), nilai: Object.fromEntries(m.metrics.filter((x) => METRIK.includes(x.name)).map((x) => [x.name, x.value])) } : null;
}
async function cpu(j) {
  if (!j.sesiCdpBrowser) return null;
  const p = await atau(j.sesiCdpBrowser.send("SystemInfo.getProcessInfo"), 1000);
  return typeof p === "object" ? { pada: Date.now(), nilai: Object.fromEntries(p.processInfo.map((x) => [`${x.type} ${x.id}`, x.cpuTime])) } : null;
}

// Selisih dua contoh CPU. semua dan perDetik mencakup setiap proses browser; naik hanya renderer, terbesar dulu.
export function selisihCpu(c0, c1) {
  const lama = Math.max(1, c1.pada - c0.pada);
  const beda = Object.keys(c1.nilai).filter((k) => k in c0.nilai).map((k) => [k, c1.nilai[k] - c0.nilai[k]]);
  const semua = beda.reduce((t, [, v]) => t + v, 0);
  return { lama, semua, perDetik: semua / (lama / 1000), naik: beda.filter(([k]) => k.startsWith("renderer")).sort((a, b) => b[1] - a[1]) };
}
// Batas "diam": semua proses browser bersama-sama memakai kurang dari 0,2 s CPU per detik.
export const DIAM_PER_DETIK = 0.2;

// Contoh metrik dan CPU sampai jendelanya diam, thread utama menjawab, atau jumlah jendela habis.
async function jendela(j, maks) {
  const contoh = () => Promise.all([metrik(j), cpu(j)]);
  let awal = await contoh(), hasil;
  for (let n = 1; n <= maks; n++) {
    await tidur(1000);
    const akhir = await contoh();
    const [m0, c0] = awal, [m1, c1] = akhir;
    hasil = { m0, m1, cpu: c0 && c1 ? selisihCpu(c0, c1) : null, ke: n };
    if ((m0 && m1) || !hasil.cpu || hasil.cpu.perDetik < DIAM_PER_DETIK) break;
    awal = akhir;
  }
  return hasil;
}

// evaluasi: fungsi yang mengembalikan janji page.evaluate(diagnosa halaman). Hasilnya teks untuk pesan MACET.
// Mengisi j.diam = true bila thread utama tertahan di luar JavaScript (metrik tidak menjawab) dan semua proses browser
// hampir tidak memakai CPU (< 0,2 s per detik): renderer menunggu sesuatu yang tidak datang, bukan kode halaman yang
// berputar dan bukan CPU yang kurang (pola semua macet di percobaan G2b, keputusan 364). Syarat CPU tidak boleh dibuang:
// layout atau XPath yang berat juga membuat metrik tidak menjawab, dan yang membedakannya hanya CPU (keputusan 1813).
// sepi (lib/giliran.mjs): menjeda halaman lain selama CPU diukur. Alat yang membuka halaman paralel dan memakai j.diam
// wajib mengirimnya. Dengan sepi, sampai tiga jendela dicoba, karena proses browser bisa masih membereskan halaman yang
// baru ditutup; renderer yang benar-benar sibuk tetap di atas batas di ketiganya.
export async function diagnosaJejak(j, evaluasi, { sepi } = {}) {
  j.diam = false;
  const kini = Date.now();
  const bagian = [`langkah Node "${j.langkah}" sejak ${detik(kini - j.sejak)}`,
    j.detakPada ? `detak terakhir ${detik(kini - j.detakPada)} lalu (${j.detak})` : "belum ada detak dari dokumen ini"];
  const tunda = [...j.minta].map(([r, t]) => `${r.url().replace(/^https?:\/\/[^/]+/, "")} ${detik(kini - t)}`);
  bagian.push(tunda.length ? `request belum selesai: ${tunda.slice(0, 4).join(", ")}${tunda.length > 4 ? ` (+${tunda.length - 4})` : ""}` : "tanpa request tertunda");
  const jawab = await atau(evaluasi(), 2000);
  if (jawab !== TIDAK) return [...bagian, `halaman menjawab: ${jawab}`].join("; ");
  let sisa = null;
  const { m0, m1, cpu: c, ke } = sepi ? await sepi((n) => { sisa = n; return jendela(j, 3); }) : await jendela(j, 1);
  bagian.push("evaluate tidak dijawab dalam 2 s");
  if (sisa !== null) bagian.push(sisa ? `${sisa} halaman lain masih berjalan saat CPU diukur` : "halaman lain dijeda selama CPU diukur");
  bagian.push(m0 && m1 ? `selama ${detik(m1.pada - m0.pada)} ${METRIK.map((k) => `${k} +${(m1.nilai[k] - m0.nilai[k]).toFixed(2)} s`).join(", ")}` : "Performance.getMetrics tidak menjawab (thread tertahan di luar JavaScript)");
  if (c) {
    bagian.push(`CPU ${c.naik.length} renderer selama ${detik(c.lama)}${ke > 1 ? ` (jendela ke-${ke})` : ""}: ${c.naik.slice(0, 3).map(([k, v]) => `${k} ${v.toFixed(2)} s`).join(", ")}; semua proses ${c.semua.toFixed(2)} s, ${c.perDetik.toFixed(2)} s per detik`);
    j.diam = !(m0 && m1) && c.perDetik < DIAM_PER_DETIK;
  } else bagian.push("CPU proses tidak terbaca");
  if (m0 && m1) {
    if (TUMPUKAN) {
      const jeda = new Promise((r) => j.cdp.once("Debugger.paused", r));
      await atau(j.cdp.send("Debugger.pause"), 1000);
      const ev = await atau(jeda, 1500);
      if (typeof ev === "object") {
        bagian.push(`tumpukan JS: ${ev.callFrames.slice(0, 8).map((f) => `${f.functionName || "(anonim)"} ${(f.url || j.skrip.get(f.location.scriptId) || "?").replace(/^https?:\/\/[^/]+/, "")}:${f.location.lineNumber + 1}:${f.location.columnNumber + 1}`).join(" < ")}`);
        await atau(j.cdp.send("Debugger.resume"), 1000);
      } else bagian.push("Debugger.pause tanpa tumpukan");
    }
    const t = await atau(j.cdp.send("Runtime.terminateExecution"), 1000);
    const lagi = t === TIDAK ? TIDAK : await atau(evaluasi(), 2000);
    bagian.push(lagi === TIDAK ? "sesudah Runtime.terminateExecution tetap tidak menjawab" : `sesudah Runtime.terminateExecution halaman menjawab: ${lagi}`);
  }
  return bagian.join("; ");
}

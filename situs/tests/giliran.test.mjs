// Giliran alat ukur paralel dan hitungan CPU diagnosa macet (keputusan 1813). Perilaku di browser diuji
// tools/uji-luapan-macet.mjs di kelompok ukur "luapan"; di sini hanya logika yang tidak butuh browser.
import test from "node:test";
import assert from "node:assert/strict";
import { buatGiliran } from "../tools/lib/giliran.mjs";
import { DIAM_PER_DETIK, selisihCpu } from "../tools/lib/jejak.mjs";

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const janji = () => { let lepas; const p = new Promise((r) => { lepas = r; }); return { p, lepas }; };

test("sepi menunggu kerja yang sedang berjalan dan menahan kerja baru", async () => {
  const g = buatGiliran({ ms: 5000 });
  const urut = [], a = janji();
  const k1 = g.kerja(async () => { urut.push("kerja 1 mulai"); await a.p; urut.push("kerja 1 selesai"); });
  await tidur(5);
  const s = g.sepi(async (sisa) => { urut.push(`sepi mulai, sisa ${sisa}`); await tidur(20); urut.push("sepi selesai"); return "hasil"; });
  const k2 = g.kerja(async () => { urut.push("kerja 2 mulai"); });
  await tidur(20);
  assert.deepEqual(urut, ["kerja 1 mulai"], "sepi dan kerja 2 belum boleh mulai");
  a.lepas();
  assert.equal(await s, "hasil");
  await Promise.all([k1, k2]);
  assert.deepEqual(urut, ["kerja 1 mulai", "kerja 1 selesai", "sepi mulai, sisa 0", "sepi selesai", "kerja 2 mulai"]);
});

test("dua permintaan sepi berjalan bergantian, dan kerja menunggu keduanya", async () => {
  const g = buatGiliran({ ms: 5000 });
  let bersamaan = 0, terbanyak = 0;
  const urut = [];
  const satu = (n) => g.sepi(async () => { terbanyak = Math.max(terbanyak, ++bersamaan); await tidur(15); bersamaan--; urut.push(n); });
  const s = [satu("a"), satu("b")];
  const k = g.kerja(async () => { urut.push("kerja"); });
  await Promise.all([...s, k]);
  assert.equal(terbanyak, 1);
  assert.deepEqual(urut, ["a", "b", "kerja"]);
});

test("batas habis: sepi tetap jalan dan menyebut sisa kerja, bukan menunggu selamanya", async () => {
  const g = buatGiliran({ ms: 40 });
  const a = janji();
  const k = g.kerja(() => a.p);
  await tidur(5);
  assert.equal(await g.sepi(async (sisa) => sisa), 1);
  a.lepas();
  await k;
  assert.equal(await g.sepi(async (sisa) => sisa), 0);
});

test("kerja dan sepi yang melempar galat tidak meninggalkan antrean tertahan", async () => {
  const g = buatGiliran({ ms: 5000 });
  await assert.rejects(g.kerja(async () => { throw new Error("kerja"); }), /kerja/);
  await assert.rejects(g.sepi(async () => { throw new Error("sepi"); }), /sepi/);
  assert.equal(await g.kerja(async () => "jalan"), "jalan");
  assert.equal(await g.sepi(async (sisa) => sisa), 0);
});

test("CPU dihitung per detik jendela nyata, bukan per 1 s yang diandaikan", () => {
  // Bentuk log run 52d3ab7f: 7,58 s CPU. Jendelanya ±2 s karena batas 1 s metrik yang tidak menjawab ikut masuk.
  const c = selisihCpu({ pada: 1000, nilai: { "browser 1": 1, "renderer 2": 4, "renderer 3": 5, "renderer 9": 7 } },
    { pada: 3000, nilai: { "browser 1": 1.58, "renderer 2": 7, "renderer 3": 9, "renderer 4": 50 } });
  assert.equal(c.lama, 2000);
  assert.equal(c.semua.toFixed(2), "7.58"); // proses yang lahir atau mati di tengah jendela (4 dan 9) tidak dihitung
  assert.equal(c.perDetik.toFixed(2), "3.79");
  assert.deepEqual(c.naik.map(([k]) => k), ["renderer 3", "renderer 2"]);
});

test("satu renderer yang sibuk penuh jauh di atas batas diam", () => {
  const c = selisihCpu({ pada: 0, nilai: { "renderer 2": 0 } }, { pada: 2000, nilai: { "renderer 2": 0.5 } });
  assert.ok(c.perDetik >= DIAM_PER_DETIK, "renderer yang hanya kebagian seperempat inti tetap dihitung sibuk");
  assert.equal(DIAM_PER_DETIK, 0.2);
});

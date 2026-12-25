// Giliran kerja alat ukur paralel: menjeda halaman lain selama satu halaman yang macet didiagnosa (keputusan 1813).
// diagnosaJejak membedakan renderer yang menunggu dari renderer yang sibuk lewat CPU seluruh proses browser. Angka itu
// hanya berarti bila halaman lain sedang tidak diukur. Di 48 log CI yang merah karena macet (1 November sampai
// 24 Desember 2026) CPU-nya milik halaman lain yang masih berjalan atau sedang ditutup, jadi tidak satu pun diulang.
//   kerja(fn): satu potong kerja browser (muat dan ukur halaman, tutup halaman). Menunggu bila ada yang sedang meminta sepi.
//   sepi(fn): menahan kerja baru, menunggu kerja yang sedang berjalan selesai (paling lama ms), lalu memanggil fn(sisa);
//     sisa = jumlah kerja yang masih berjalan saat batasnya habis. Permintaan sepi kedua menunggu yang pertama selesai.
// sepi() dipanggil di luar kerja(); dari dalam kerja() ia menunggu dirinya sendiri sampai batas ms.
export function buatGiliran({ ms = 40_000 } = {}) {
  let berjalan = 0, penahan = 0, rantai = Promise.resolve();
  const menunggu = new Set();
  const kabari = () => { const semua = [...menunggu]; menunggu.clear(); for (const lanjut of semua) lanjut(); };
  const sampai = async (syarat) => { while (!syarat()) await new Promise((r) => menunggu.add(r)); };
  return {
    async kerja(fn) {
      await sampai(() => penahan === 0);
      berjalan++;
      try { return await fn(); } finally { berjalan--; kabari(); }
    },
    async sepi(fn) {
      penahan++;
      const sebelum = rantai;
      let selesai;
      rantai = new Promise((r) => { selesai = r; });
      let timer;
      try {
        await sebelum;
        const habis = Date.now() + ms;
        timer = setTimeout(kabari, ms);
        await sampai(() => berjalan === 0 || Date.now() >= habis);
        return await fn(berjalan);
      } finally {
        clearTimeout(timer);
        penahan--;
        selesai();
        kabari();
      }
    },
  };
}

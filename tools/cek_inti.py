"""Halaman jenis `konsep` harus punya bagian Inti yang terlihat pembaca di blok Mulai (keputusan 1811).

Kerangka `situs/templat/konsep.mdx` membuka blok Mulai dengan `## Inti`: satu kalimat, visual pertama, lalu dua paragraf.
Sebelum alat ini tidak ada gerbang yang menuntutnya: `templat.test.ts` hanya memeriksa nama blok, dan `layar.mjs` mencetak
"tanpa Inti" dengan exit 0. Halaman konsep tanpa Inti pernah lolos semua gerbang (tinjauan Tahap 6).

Jenis halaman dibaca dari registry (`situs/data/cerita.json`), heading dari HTML hasil build. HTML dipakai karena itulah yang
dibaca pembaca: `## Inti` di dalam blok kode menjadi teks di <pre>, dan di dalam komentar MDX ia hilang. Yang diperiksa:
- tepat satu <h2> bertuliskan "Inti", langsung di blok Mulai (bukan di blok lain, dan bukan di lipatan di dalam blok itu);
- sesudahnya, sebelum heading, lipatan, atau blok berikutnya, ada paragraf prosa. Teks di dalam diagram, kode, dan tabel tidak
  dihitung sebagai prosa, jadi Inti yang hanya berisi diagram dianggap kosong.

Halaman lama yang tidak memakai kerangka ini dilewati dari data, bukan dari daftar nama: syaratnya sama dengan
`situs/src/lib/templat.test.ts` (punya `jenis`, `ada`, tanpa `lama`, `lebur_ke`, atau `diganti_oleh`). Halaman bernomor tanpa
`jenis` menggagalkan alat, karena ia akan lepas dari pemeriksaan ini tanpa terlihat. Nol halaman yang diperiksa juga gagal.

    bun run --cwd situs build && python3 tools/cek_inti.py [--dist DIR] [--registry BERKAS]
"""
import argparse
import html.parser
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
JENIS = "konsep"
BLOK = "blok-mulai"
MIN_KATA = 5          # Inti terpendek saat ini 18 kata (1.38, diukur 2026-12-25); batas ini hanya menolak paragraf kosong atau satu label
JUDUL = ("h1", "h2", "h3", "h4", "h5", "h6")
BUKAN_PROSA = ("pre", "figure", "table", "svg", "script", "style", "template", "button", "astro-island")
KOSONG = ("area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr")


class Halaman(html.parser.HTMLParser):
    """Kumpulkan setiap <h2>Inti</h2>, tempatnya, dan paragraf prosa sesudahnya."""

    def __init__(self):
        super().__init__()
        self.tumpuk = []       # (tag, data-blok atau None)
        self.judul = None      # [tag, id, teks] heading yang sedang dibaca
        self.inti = []         # {"blok": ..., "terlipat": bool, "prosa": [teks per paragraf]}
        self.dalam = None      # entri Inti yang isinya sedang dikumpulkan
        self.p = None          # potongan teks paragraf yang sedang dibaca

    def _tutup_inti(self):
        self.dalam = None
        self.p = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in JUDUL:
            self._tutup_inti()
            self.judul = [tag, ""]
        elif tag == "details":
            self._tutup_inti()
        elif tag == "p" and self.dalam is not None and not any(t in BUKAN_PROSA for t, _ in self.tumpuk):
            self.p = []
        if tag not in KOSONG:
            self.tumpuk.append((tag, a.get("data-blok") if tag == "details" else None))

    def handle_endtag(self, tag):
        if self.judul and tag == self.judul[0]:
            if tag == "h2" and " ".join(self.judul[1].split()) == "Inti" and not any(t == "pre" for t, _ in self.tumpuk):
                lipat = [b for t, b in self.tumpuk if t == "details"]
                self.dalam = {"blok": next((b for b in lipat if b), None), "terlipat": bool(lipat) and lipat[-1] is None, "prosa": []}
                self.inti.append(self.dalam)
            self.judul = None
        if tag == "p" and self.p is not None:
            teks = " ".join("".join(self.p).split())
            if teks and self.dalam is not None:
                self.dalam["prosa"].append(teks)
            self.p = None
        if tag == "details":
            self._tutup_inti()
        if any(t == tag for t, _ in self.tumpuk):
            while self.tumpuk.pop()[0] != tag:
                pass

    def handle_data(self, data):
        if self.judul:
            self.judul[1] += data
        if self.p is not None:
            self.p.append(data)


def periksa(teks):
    """Daftar kekurangan satu halaman; kosong = Inti lengkap."""
    h = Halaman()
    h.feed(teks)
    h.close()
    if not h.inti:
        return ["tanpa <h2> Inti (heading di blok kode, komentar, atau tingkat lain tidak dihitung)"]
    salah = []
    if len(h.inti) > 1:
        salah.append(f"{len(h.inti)} bagian Inti, seharusnya satu")
    x = h.inti[0]
    if x["blok"] != BLOK:
        salah.append(f"Inti ada di {x['blok'] or 'luar blok'}, seharusnya di blok Mulai")
    if x["terlipat"]:
        salah.append("Inti ada di dalam lipatan, jadi pembaca tidak melihatnya saat halaman dibuka")
    kata = sum(len(p.split()) for p in x["prosa"])
    if kata < MIN_KATA:
        salah.append(f"Inti kosong: {kata} kata prosa sebelum heading atau lipatan berikutnya (minimal {MIN_KATA}; teks diagram tidak dihitung)")
    return salah


def templat_baru(h):
    return bool(h.get("jenis")) and bool(h.get("ada")) and not (h.get("lama") or h.get("lebur_ke") or h.get("diganti_oleh"))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist", default=str(ROOT / "situs" / "dist"))
    ap.add_argument("--registry", default=str(ROOT / "situs" / "data" / "cerita.json"))
    a = ap.parse_args()
    dist = pathlib.Path(a.dist)
    if not (dist / "index.html").is_file():
        print(f"GAGAL: {dist} belum dibangun; jalankan `bun run --cwd situs build` dulu")
        return 1
    halaman = json.loads(pathlib.Path(a.registry).read_text(encoding="utf-8"))["halaman"]
    gagal = []
    for h in halaman:
        if h.get("nomor") and not h.get("jenis"):
            gagal.append(f"{h['nomor']} {h['id']}: halaman bernomor tanpa `jenis` di registry, jadi tidak ada yang memeriksa Inti-nya")
    konsep = [h for h in halaman if h.get("jenis") == JENIS]
    diperiksa = [h for h in konsep if templat_baru(h)]
    for h in diperiksa:
        jalur = h["path"].removesuffix(".mdx").removesuffix(".md")
        berkas = dist / jalur / "index.html"
        if not berkas.is_file():
            gagal.append(f"{h.get('nomor', '-')} {h['id']}: {jalur}/index.html tidak ada di dist")
            continue
        gagal += [f"{h.get('nomor', '-')} /{jalur}/: {s}" for s in periksa(berkas.read_text(encoding="utf-8"))]
    if not diperiksa:
        gagal.append(f"0 halaman {JENIS} diperiksa: registry tidak memuat satu pun, atau semuanya bertanda halaman lama")
    for g in gagal:
        print("GAGAL", g)
    print(f"Inti di halaman {JENIS}: {len(diperiksa)} halaman diperiksa, {len(konsep) - len(diperiksa)} dilewati (halaman lama atau belum ada), {len(gagal)} kekurangan")
    return 1 if gagal else 0


if __name__ == "__main__":
    sys.exit(main())

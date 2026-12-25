"""Uji tools/cek_inti.py: halaman konsep tanpa Inti yang terlihat harus menggagalkan, bukan lolos palsu (keputusan 1811).

Kasus pertama memeriksa situs/dist sungguhan dengan registry sungguhan, dan jumlah halamannya dicocokkan dengan registry.
Kasus sisanya memakai situs mini: satu halaman konsep asli dari dist (6.4, halaman yang memicu alat ini) yang diubah satu
hal, dengan registry kecil. Bentuk yang harus gagal: heading hilang, tingkat lain, teks lain, di blok kode, di komentar HTML,
di blok lain, di dalam lipatan, dobel, tanpa isi, hanya berisi diagram, kode, atau tabel, halaman tidak ada di dist, halaman
bernomor tanpa jenis, dan nol halaman yang diperiksa. Yang harus lolos: halaman lama tanpa Inti dan halaman yang belum ada,
karena keduanya memang di luar kerangka baru.

    bun run --cwd situs build && python3 tools/test_cek_inti.py
"""
import json
import pathlib
import re
import subprocess
import sys
import tempfile

AKAR = pathlib.Path(__file__).resolve().parent.parent
DIST = AKAR / "situs" / "dist"
ALAT = AKAR / "tools" / "cek_inti.py"
REGISTRY = AKAR / "situs" / "data" / "cerita.json"
CONTOH = "t6-m53"

halaman = json.loads(REGISTRY.read_text(encoding="utf-8"))["halaman"]
contoh = next(h for h in halaman if h["id"] == CONTOH)
JALUR = contoh["path"].removesuffix(".md")
ASLI = (DIST / JALUR / "index.html").read_text(encoding="utf-8")
JUDUL = '<h2 id="inti">Inti</h2>'
# Bungkus heading Starlight beserta tautan jangkarnya, lalu isi Inti sampai heading ### Gejala.
KEPALA = re.search(r'<div class="sl-heading-wrapper level-h2">' + re.escape(JUDUL) + r".*?</a></div>", ASLI, re.S).group(0)
ISI = re.search(re.escape(KEPALA) + r'(.*?)<div class="sl-heading-wrapper level-h3">', ASLI, re.S).group(1)
DIAGRAM = re.search(r'<figure class="rantai.*?</figure>', ISI, re.S).group(0)
PROSA = "<p>" + "kata " * 40 + "</p>"
BLOK_PAHAM = '<h2 id="blok-paham" class="blok__judul">Paham</h2>'


def ganti(cari, baru):
    def f(teks):
        assert teks.count(cari) == 1, f"kasus uji rusak: {cari[:60]!r} ada {teks.count(cari)} kali"
        return teks.replace(cari, baru)
    return f


def pindah_ke_paham(teks):
    teks = ganti(KEPALA + ISI, "")(teks)
    m = re.search(re.escape(BLOK_PAHAM) + r'.*?<div class="blok__isi">', teks, re.S)
    return teks[: m.end()] + KEPALA + ISI + teks[m.end():]


def jalankan(dist, registry):
    p = subprocess.run([sys.executable, str(ALAT), "--dist", str(dist), "--registry", str(registry)], capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def mini(ubah=None, entri=None, tulis=True):
    """Situs mini berisi beranda dan satu halaman konsep; `ubah` mengubah HTML-nya, `entri` mengganti daftar halaman registry."""
    with tempfile.TemporaryDirectory() as t:
        akar = pathlib.Path(t)
        (akar / "dist" / JALUR).mkdir(parents=True)
        (akar / "dist" / "index.html").write_text("<html></html>", encoding="utf-8")
        if tulis:
            (akar / "dist" / JALUR / "index.html").write_text(ubah(ASLI) if ubah else ASLI, encoding="utf-8")
        (akar / "cerita.json").write_text(json.dumps({"halaman": entri if entri is not None else [contoh]}), encoding="utf-8")
        return jalankan(akar / "dist", akar / "cerita.json")


tanpa_inti = ganti(KEPALA, "")
lama = {**contoh, "id": "lama", "path": JALUR + "-lama.md", "nomor": None}
tanpa_jenis = {k: v for k, v in contoh.items() if k != "jenis"}

KASUS = [
    # nama, hasil (exit, keluaran), exit yang diharapkan, kata wajib di keluaran
    ("dasar: halaman 6.4 apa adanya", lambda: mini(), 0, ["1 halaman diperiksa, 0 dilewati"]),
    ("heading Inti tidak ada", lambda: mini(tanpa_inti), 1, ["6.4 /tahap-6/m53-laporan-kosong/: tanpa <h2> Inti"]),
    ("Inti ditulis sebagai h3", lambda: mini(ganti(JUDUL, '<h3 id="inti">Inti</h3>')), 1, ["tanpa <h2> Inti"]),
    ("heading bernama Intisari", lambda: mini(ganti(JUDUL, '<h2 id="inti">Intisari</h2>')), 1, ["tanpa <h2> Inti"]),
    ("## Inti hanya ada di blok kode", lambda: mini(ganti(KEPALA, "<pre><code>## Inti\n\nSatu kalimat.</code></pre>")), 1, ["tanpa <h2> Inti"]),
    ("<h2>Inti</h2> di dalam <pre>", lambda: mini(ganti(KEPALA, f"<pre>{JUDUL}</pre>")), 1, ["tanpa <h2> Inti"]),
    ("Inti hanya ada di komentar HTML", lambda: mini(ganti(KEPALA, f"<!-- {KEPALA} -->")), 1, ["tanpa <h2> Inti"]),
    ("Inti kosong: heading berikutnya langsung menyusul", lambda: mini(ganti(ISI, "")), 1, ["Inti kosong: 0 kata"]),
    ("Inti hanya berisi diagram", lambda: mini(ganti(ISI, DIAGRAM)), 1, ["Inti kosong: 0 kata"]),
    ("Inti hanya berisi blok kode", lambda: mini(ganti(ISI, "<pre><code>satu dua tiga empat lima enam</code></pre>")), 1, ["Inti kosong"]),
    ("Inti hanya berisi tabel", lambda: mini(ganti(ISI, "<table><tr><td><p>satu dua tiga empat lima enam</p></td></tr></table>")), 1, ["Inti kosong"]),
    ("Inti hanya berisi lipatan", lambda: mini(ganti(ISI, f"<details><summary>Buka</summary>{PROSA}</details>")), 1, ["Inti kosong"]),
    ("Inti berisi paragraf tanpa teks", lambda: mini(ganti(ISI, "<p> </p><p></p>")), 1, ["Inti kosong: 0 kata"]),
    ("Inti berisi satu label", lambda: mini(ganti(ISI, "<p>Akan ditulis.</p>")), 1, ["Inti kosong: 2 kata"]),
    ("prosa ada, tetapi sesudah heading berikutnya", lambda: mini(ganti(ISI, "<h3>Lain</h3>" + PROSA)), 1, ["Inti kosong: 0 kata"]),
    ("Inti pindah ke blok Paham", lambda: mini(pindah_ke_paham), 1, ["Inti ada di blok-paham"]),
    ("Inti di dalam lipatan di blok Mulai", lambda: mini(ganti(KEPALA + ISI, f"<details><summary>Buka</summary>{KEPALA}{ISI}</details>")), 1, ["di dalam lipatan"]),
    ("dua bagian Inti", lambda: mini(ganti(KEPALA, KEPALA + PROSA + KEPALA)), 1, ["2 bagian Inti"]),
    ("halaman konsep tidak ada di dist", lambda: mini(tulis=False), 1, ["tidak ada di dist"]),
    ("halaman bernomor tanpa jenis di registry", lambda: mini(entri=[contoh, {**tanpa_jenis, "id": "x", "nomor": "6.99"}]), 1, ["6.99 x: halaman bernomor tanpa `jenis`"]),
    ("registry tanpa halaman konsep", lambda: mini(entri=[{**contoh, "jenis": "adr"}]), 1, ["0 halaman konsep diperiksa"]),
    ("registry kosong", lambda: mini(entri=[]), 1, ["0 halaman konsep diperiksa"]),
    ("semua halaman konsep bertanda lama", lambda: mini(tanpa_inti, [{**contoh, "lama": True}]), 1, ["0 halaman konsep diperiksa"]),
    ("halaman lama tanpa Inti dilewati karena penandanya", lambda: mini(entri=[contoh, {**lama, "lama": True}]), 0, ["1 halaman diperiksa, 1 dilewati"]),
    ("halaman yang dilebur dilewati", lambda: mini(entri=[contoh, {**lama, "lebur_ke": CONTOH}]), 0, ["1 halaman diperiksa, 1 dilewati"]),
    ("halaman yang belum ada dilewati", lambda: mini(entri=[contoh, {**lama, "ada": False}]), 0, ["1 halaman diperiksa, 1 dilewati"]),
    ("tanpa penanda lama, halaman yang sama diperiksa", lambda: mini(entri=[contoh, lama]), 1, ["tidak ada di dist"]),
    ("dist belum dibangun", lambda: jalankan("/tidak/ada", REGISTRY), 1, ["belum dibangun"]),
]

gagal = 0
jumlah = sum(1 for h in halaman if h.get("jenis") == "konsep" and h.get("ada") and not (h.get("lama") or h.get("lebur_ke") or h.get("diganti_oleh")))
kode, keluar = jalankan(DIST, REGISTRY)
ok = kode == 0 and jumlah > 0 and f"{jumlah} halaman diperiksa" in keluar
gagal += not ok
print(f"{'OK  ' if ok else 'GAGAL'} exit {kode} situs/dist sungguhan, {jumlah} halaman konsep" + ("" if ok else f"\n{keluar[-900:]}"))
for nama, f, harap, wajib in KASUS:
    kode, keluar = f()
    hilang = [w for w in wajib if w not in keluar]
    ok = kode == harap and not hilang
    gagal += not ok
    print(f"{'OK  ' if ok else 'GAGAL'} exit {kode} (harap {harap}) {nama}" + (f"; tidak ada di keluaran: {hilang}\n{keluar[-500:]}" if not ok else ""))
# Pemeriksa yang tidak dipanggil gerbang tidak menjaga apa pun; `|| true` di belakangnya sama saja dengan tidak dipanggil.
gerbang = (AKAR / "tools" / "cek_situs.sh").read_text(encoding="utf-8")
dipanggil = bool(re.search(r'^  echo "[^"]*"; \$PY tools/cek_inti\.py$', gerbang, re.M)) and re.search(r"^set -euo pipefail$", gerbang, re.M) is not None
gagal += not dipanggil
print(f"{'OK  ' if dipanggil else 'GAGAL'} tools/cek_situs.sh menjalankan cek_inti.py dan berhenti bila ia gagal")
print(f"{len(KASUS) + 2 - gagal}/{len(KASUS) + 2} kasus uji cek_inti lolos")
sys.exit(1 if gagal else 0)

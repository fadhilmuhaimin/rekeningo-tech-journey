"""Bukti W1, W3, W5, W6, dan W8 untuk evaluasi tahap (skill evaluasi-tahap, EVAL-2, keputusan 753). `rantai` dan `gejala` untuk
tiap tahap yang lengkap (semua halaman bernomornya ada; Tahap 1 sampai 6 wajib, perintah `lengkap`) masuk gerbang
(`tools/cek_situs.sh`, keputusan 1164, 1696, 1810); yang lain dijalankan tangan.

    python3 tools/eval_tahap.py peta  2   # W1: peta halaman naskah lawan registry (nomor, judul, bintang, lab, ada)
    python3 tools/eval_tahap.py coba  2   # W5: blok Coba tiap halaman, komponennya, ada tebakan, ada "ubah satu hal"
    python3 tools/eval_tahap.py bocor 2   # W5: jawaban tebakan widget lama (predict) yang sudah tertulis di teks sebelum blok Coba
    python3 tools/eval_tahap.py adr   2   # W6: opsi, pre-mortem, kapan salah, tautan sumber tiap halaman ADR
    python3 tools/eval_tahap.py rantai 2  # W8: ikuti tautan Berikutnya di situs/dist dari N.1 sampai halaman terakhir tahap
    python3 tools/eval_tahap.py gejala 3  # W3: kalimat definisi (adalah, yaitu, disebut, ...) di dalam adegan halaman kejadian (M1, M2, ...)
    python3 tools/eval_tahap.py lengkap   # nomor tahap yang semua halaman bernomornya ada (stdout), ringkasan tahap sebagian (stderr)

Semua perintah membaca berkas di repo (naskah, registry, MDX, situs/dist) dan tidak mengubah apa pun. `rantai` butuh
`bun run --cwd situs build` lebih dulu. Exit 1 bila ada selisih nyata: W1 nomor, judul, bintang, lab, atau halaman
"segera"; W6 ADR dengan opsi < 3 atau tanpa pre-mortem atau pre-mortem yang penyebabnya bukan tiga atau tanpa "kapan salah"; W8 halaman 404 atau tautan Berikutnya
yang hilang, halaman sesudah halaman terakhir yang sudah punya pengganti ada, urutan yang dilalui tidak sama dengan nomor
tahap itu (halaman terlewat, tertukar, atau rantai berhenti sebelum halaman terakhir), halaman yang menyebut prasyarat
(registry `prasyarat`) sebelum prasyaratnya dilalui, jembatan yang tidak menuju halaman N+1.1 bila N+1.1 sudah ada, atau
tautan "Berikutnya" di akhir blok berbeda dari tombol Berikutnya; W3 halaman kejadian tanpa adegan atau dengan kalimat
definisi di adegannya (keputusan 1696), atau masalah bernomor M di naskah yang halamannya tidak diperiksa (keputusan 1812).
`lengkap` selalu exit 0 (gerbang yang menuntut Tahap 1 sampai 6 ada di
`tools/cek_situs.sh`). `coba` hanya mencetak (nilai W5 butuh penilaian: lihat isi widget).
"""
import json
import os
import pathlib
import re
import sys

# EVAL_AKAR menunjuk salinan repo kecil untuk uji diri (tools/test_eval_tahap.py); tanpa variabel itu akar repo ini.
AKAR = pathlib.Path(os.environ.get("EVAL_AKAR") or pathlib.Path(__file__).resolve().parent.parent)
DOCS = AKAR / "situs" / "src" / "content" / "docs"


def registry(n):
    d = json.load(open(AKAR / "situs" / "data" / "cerita.json", encoding="utf-8"))
    return {x["nomor"]: x for x in d["halaman"] if x.get("tahap") == n and x.get("nomor")}, d


def urut(nomor):
    return float(nomor.split(".")[1])


def url(h):
    return "/" + h["path"].replace(".mdx", "").replace(".md", "") + "/"


def berkas(h):
    return DOCS / h["path"].replace(".md", ".mdx")


def peta(n):
    reg, _ = registry(n)
    naskah = {}
    aktif = False
    for ln in open(AKAR / "plan" / f"CERITA-TAHAP-{n}.md", encoding="utf-8"):
        if ln.startswith(f"## Peta halaman Tahap {n}"):
            aktif = True
            continue
        if aktif and ln.startswith("## "):
            break
        if aktif and re.match(rf"\| {n}\.\d+ ", ln):
            c = [x.strip() for x in ln.strip().strip("|").split("|")]
            naskah[c[0]] = {"judul": c[2], "inti": c[4] == "★", "lab": c[5]}
    salah = 0
    print(f"naskah {len(naskah)} halaman, registry {len(reg)} halaman")
    for no in sorted(set(naskah) | set(reg), key=urut):
        p, r = naskah.get(no), reg.get(no)
        if not p or not r:
            print(f"{no} SELISIH: {'tidak ada di registry' if not r else 'tidak ada di naskah'}")
            salah += 1
            continue
        masalah = []
        if not r.get("ada"):
            masalah.append("segera")
        if p["inti"] != bool(r.get("inti")):
            masalah.append("bintang beda")
        lab_naskah = p["lab"] not in ("–", "-", "")
        if lab_naskah != bool(r.get("lab")):
            masalah.append(f"lab beda (naskah {p['lab']!r}, registry {r.get('lab')})")
        print(f"{no} | {r['judul'][:58]} | {r.get('jenis')} | {'★' if r.get('inti') else '-'} | {','.join(r.get('lab') or []) or '-'} | ada={r.get('ada')}" + (f" | CATATAN: {'; '.join(masalah)}" if masalah else ""))
        if masalah:
            salah += 1
    print("halaman bercatatan:", salah, "| judul registry yang berbeda dari naskah dicetak apa adanya untuk dibaca (mis. ADR 6 revisi)")
    return 1 if salah else 0


def blok(teks):
    return re.findall(r'<Blok nama="([^"]+)"([^>]*)>(.*?)</Blok>', teks, flags=re.S)


def coba(n):
    reg, _ = registry(n)
    for no in sorted(reg, key=urut):
        t = berkas(reg[no]).read_text(encoding="utf-8")
        b = blok(t)
        c = [x for x in b if re.search(r"coba|lihat sendiri|ubah", x[0], re.I)]
        komp = sorted({k for x in c for k in re.findall(r"<([A-Z][A-Za-z0-9]+)", x[2])})
        tebak = any(re.search(r"tebak", x[2], re.I) for x in c)
        ubah = any(re.search(r"ubah", x[2], re.I) for x in c)
        print(f"{no} | {reg[no]['judul'][:40]} | {reg[no].get('jenis')} | blok Coba: {len(c)} | komponen: {','.join(komp) or '-'} | 'tebak' di teks: {tebak} | 'ubah' di teks: {ubah}")
    print("Teks saja tidak membuktikan W5: baca data widget (predict, toggles, varian) dan komponen React untuk tebakan dan kontrol ubah.")
    return 0


def bocor(n):
    """Angka di jawaban `predict` widget runsql dan alur yang juga tertulis di teks halaman sebelum blok Coba."""
    reg, _ = registry(n)
    dist = AKAR / "situs" / "dist"
    ditemukan = 0
    for no in sorted(reg, key=urut):
        t = berkas(reg[no]).read_text(encoding="utf-8")
        m = re.search(r'<WidgetLama nama="(?:alur|runsql)" src="([^"]+)"', t)
        if not m:
            continue
        data = json.load(open(AKAR / "situs" / "public" / "widgets" / m.group(1), encoding="utf-8"))
        p = data.get("predict") or {}
        opsi, jawab = p.get("options") or [], p.get("answer")
        teks_jawab = opsi[jawab] if isinstance(jawab, int) and 0 <= jawab < len(opsi) else str(jawab)
        angka = sorted(set(re.findall(r"Rp[\d.]+|\d[\d.]{2,}", teks_jawab)))
        html = (dist / reg[no]["path"].replace(".md", "").strip("/") / "index.html").read_text(encoding="utf-8")
        cut = re.search(r'id="blok-coba[^"]*"', html)
        sebelum = re.sub(r"<[^>]+>", " ", html[: cut.start()]) if cut else ""
        ada = [a for a in angka if a in sebelum]
        ditemukan += 1 if ada else 0
        print(f"{no} | {reg[no]['judul'][:40]} | jawaban {teks_jawab[:60]!r} | angka jawaban: {angka} | tertulis sebelum blok Coba: {ada}")
    print(f"halaman dengan angka jawaban di teks sebelum blok Coba: {ditemukan} (halaman masalah menampilkan hasil di blok sebelum Coba menurut rancangannya)")
    return 0


def adr(n):
    reg, _ = registry(n)
    salah = 0
    for no in sorted(reg, key=urut):
        t = berkas(reg[no]).read_text(encoding="utf-8")
        m = re.search(r"^### ADR \d+.*$", t, flags=re.M)
        if not m and reg[no].get("jenis") != "adr":
            continue
        sub = t[m.start():] if m else t
        e = re.search(r"^### (Sengaja belum|Cek diri)", sub, flags=re.M)
        sub = sub[: e.start()] if e else sub
        opsi = 0
        for ln in sub.split("\n"):
            kol = [c.strip() for c in ln.strip().strip("|").split("|")]
            huruf = [c for c in kol if re.match(r"^[A-F]\. ", c)]
            if ln.startswith("|") and len(huruf) >= 3:
                opsi = len(huruf)
                break
        pm = re.search(r"Pre-mortem", sub) is not None
        # Pre-mortem berisi tepat tiga penyebab bernomor sesudah baris "Pre-mortem" (skill analisis-kritis, Prosedur B butir 3).
        blok_pm = re.search(r"Pre-mortem[^\n]*\n\n((?:\d+\. [^\n]*\n)+)", sub)
        sebab = len(re.findall(r"^\d+\. ", blok_pm.group(1), flags=re.M)) if blok_pm else 0
        ks = re.search(r"Kapan keputusan ini salah", sub) is not None
        url = len(set(re.findall(r"https?://[^\s)>\"]+", t)))
        ok = opsi >= 3 and pm and sebab == 3 and ks and url > 0
        salah += 0 if ok else 1
        print(f"{no} | {reg[no]['judul'][:48]} | opsi {opsi} | pre-mortem {pm} ({sebab} penyebab) | kapan salah {ks} | tautan sumber di halaman {url} | {'ok' if ok else 'KURANG'}")
    return 1 if salah else 0


def rantai(n):
    reg, d = registry(n)
    pertama = reg[f"{n}.1"]
    terakhir = reg[max(reg, key=urut)]
    por = {"/" + x["path"].replace(".md", "").replace(".mdx", "") + "/": x for x in d["halaman"] if x.get("path")}
    by = {x["id"]: x for x in d["halaman"]}
    dist = AKAR / "situs" / "dist"
    sini = "/" + pertama["path"].replace(".md", "") + "/"
    # Urutan yang harus dilalui: halaman bernomor tahap ini menurut nomor. Halaman lama tanpa nomor tidak boleh ada di tengah,
    # dan Berikutnya tidak boleh melompati, menukar, atau berhenti sebelum halaman terakhir (EVAL2-F1, keputusan 1164).
    harap = ["/" + reg[no]["path"].replace(".mdx", "").replace(".md", "") + "/" for no in sorted(reg, key=urut)]
    dilihat, masalah, sampai = [], 0, False
    while sini and sini not in dilihat and len(dilihat) < 120:
        dilihat.append(sini)
        i = len(dilihat) - 1
        if i < len(harap) and sini != harap[i]:
            print(f"{len(dilihat):2d} URUTAN SALAH: langkah ini seharusnya {harap[i]} ({n}.{i + 1}), ditemukan {sini}")
            masalah += 1
            break
        f = dist / sini.strip("/") / "index.html"
        h = por.get(sini, {})
        # Prasyarat di registry yang bernomor tahap ini harus sudah dilalui Berikutnya sebelum halaman ini; prasyarat di tahap
        # lain, di halaman lama, atau yang id-nya tidak dikenal di luar rantai ini (sinkron_cerita.py memeriksa id dan urutan registry).
        for p in h.get("prasyarat", []):
            q = by.get(p, {})
            if q.get("tahap") == n and q.get("nomor") and url(q) not in dilihat[:-1]:
                print(f"   PRASYARAT BELUM DILALUI: {h['nomor']} menyebut prasyarat {q['nomor']}, yang tidak dilalui Berikutnya sebelum halaman ini")
                masalah += 1
        if not f.exists():
            print(f"{len(dilihat):2d} {h.get('nomor', '-'):>5} {sini} 404 (berkas tidak ada di situs/dist)")
            masalah += 1
            break
        html = f.read_text(encoding="utf-8")
        m = re.search(r'<a href="([^"]+)"[^>]*class="[^"]*bb-lanjut__next[^"]*"', html) or re.search(r'<a [^>]*class="[^"]*bb-lanjut__next[^"]*"[^>]*href="([^"]+)"', html)
        nxt = m.group(1) if m else None
        print(f"{len(dilihat):2d} {h.get('nomor', '-'):>5} {sini} 200 | Berikutnya -> {nxt or 'TIDAK ADA'}")
        if not nxt:
            masalah += 1
            break
        # Halaman berblok punya tautan kedua ke halaman berikutnya di akhir blok terakhir (`data-akhir`, Blok.astro); keduanya
        # dihitung `tetangga()` yang sama, jadi harus sama. Halaman lama tanpa Blok tidak punya tautan itu.
        akhir = re.search(r'<a\b[^>]*\bdata-akhir\b[^>]*>', html)
        akhir = re.search(r'href="([^"]+)"', akhir.group(0)) if akhir else None
        if akhir and akhir.group(1) != nxt:
            print(f"   TAUTAN AKHIR BLOK BEDA: {akhir.group(1)} (tombol Berikutnya: {nxt})")
            masalah += 1
        if h.get("id") == terakhir["id"]:
            tujuan = por.get(nxt, {})
            ada = (dist / nxt.strip("/") / "index.html").exists()
            # "Halaman lama" = sudah punya pengganti yang ada (lebur_ke atau diganti_oleh ke halaman `ada`); halaman lama yang
            # penggantinya masih "segera" (mis. T3 selama 3.1 belum ditulis) boleh di urutan baca (EVAL2-F1, keputusan 1150).
            lama = any(by.get(tujuan.get(k), {}).get("ada") for k in ("lebur_ke", "diganti_oleh"))
            print(f"   sesudah halaman terakhir: {nxt} ada={ada} id={tujuan.get('id')} judul={tujuan.get('judul')!r} halaman lama (penggantinya ada)={lama}")
            if not ada or lama:
                masalah += 1
            # Bila halaman pertama tahap berikutnya sudah ada, jembatan harus menuju ke sana, bukan ke halaman sampingan atau
            # halaman lama (keputusan 1696). Belum ada (mis. 6.1 selama Tahap 6 ditulis): tidak dipaksa ada.
            depan = registry(n + 1)[0].get(f"{n + 1}.1")
            if depan and depan.get("ada") and nxt != url(depan):
                print(f"   JEMBATAN TIDAK MENUJU {n + 1}.1: Berikutnya {nxt}, halaman {n + 1}.1 ada di {url(depan)}")
                masalah += 1
            sampai = True
            break
        sini = nxt
    if not sampai and not masalah:
        print(f"   rantai berhenti atau berputar sebelum halaman terakhir {terakhir['nomor']}")
        masalah += 1
    print(f"langkah dari {n}.1 sampai {terakhir['nomor']}: {len(dilihat)}; 404 atau tautan hilang: {masalah}")
    return 1 if masalah else 0


DEFINISI = re.compile(r"\b(adalah|yaitu|disebut|artinya|berarti|maksudnya|merupakan)\b")

# Kalimat berpenanda di adegan yang sudah dibaca orang dan menunggu keputusan di halamannya, per id halaman (keputusan 1812).
# Kalimatnya ditulis persis: kalimat lain di halaman yang sama tetap menggagalkan, dan baris yang kalimatnya sudah tidak ada di
# halaman juga menggagalkan, supaya daftar ini tidak menyimpan izin yang tidak terpakai.
DIKETAHUI = {
    "t6-m54": ["Pertanyaan Dewi menyentuh pertanyaan ketiga di PRD v6, yaitu siapa yang tahu perubahan mana yang merusak ([[t6-prd]])."],
}


def masalah_naskah(n):
    """Nomor halaman -> nomor masalah (`6.3` -> `M52`) dari tabel "Peta halaman Tahap N" di naskah. None bila tabelnya tidak ada.

    Naskah Tahap 1 menulis nomor halaman tanpa awalan tahap (`| 14 | 4 | M1: ...`), tahap lain dengan awalan (`| 6.3 | 4 | M52: ...`)."""
    f = AKAR / "plan" / f"CERITA-TAHAP-{n}.md"
    if not f.is_file():
        return None
    m = re.search(rf"^## Peta halaman Tahap {n}\b[^\n]*\n(.*?)(?=^## |\Z)", f.read_text(encoding="utf-8"), re.M | re.S)
    baris = re.findall(r"^\|\s*(?:\d+\.)?(\d+)\s*\|[^|\n]*\|\s*([^|\n]*)", m.group(1), re.M) if m else []
    if not baris:
        return None
    return {f"{n}.{no}": judul.split(":")[0].strip() for no, judul in baris if re.match(r"M\d+:", judul.strip())}


def tanpa_kode(teks):
    """MDX tanpa blok kode berpagar dan komentar: heading di dalamnya bukan heading halaman."""
    teks = re.sub(r"^([ \t]*)(`{3,}|~{3,})[^\n]*\n.*?^[ \t]*\2[`~]*[ \t]*$", "", teks, flags=re.M | re.S)
    return re.sub(r"\{/\*.*?\*/\}|<!--.*?-->", "", teks, flags=re.S)


def adegan_halaman(teks):
    """Teks tiap adegan: seluruh blok bernama Gejala (templat `masalah`), atau bagian `### Gejala` / `### Kejadian` di blok lain.

    Halaman kejadian Tahap 6 berjenis `konsep` (lima blok), jadi adegannya ada di bawah `### Gejala` di blok Mulai, sesudah Inti.
    Bagian itu berakhir di heading berikutnya, lipatan (<details>), atau akhir blok."""
    hasil = []
    for nama, _attr, isi in blok(tanpa_kode(teks)):
        if nama != "Gejala":
            hasil += [(f"### {judul} di blok {nama}", sub) for judul, sub in
                      re.findall(r"^### (Gejala|Kejadian)[ \t]*\n(.*?)(?=^#{1,6} |^[ \t]*<details|\Z)", isi, flags=re.M | re.S)]
            continue
        hasil.append(("blok Gejala", isi))
    return hasil


def gejala(n):
    """W3: adegan hanya berisi kejadian dan dialog; kalimat yang mendefinisikan istilah dicetak dan menggagalkan.

    Halaman yang wajib punya adegan: jenis `masalah`, dan setiap halaman yang di naskah memuat masalah bernomor M. Halaman lain
    diperiksa bila memang punya bagian Gejala atau Kejadian (6.8, 6.10). Tahap yang naskahnya memuat masalah bernomor M tetapi
    halamannya tidak ada yang diperiksa gagal: sebelum keputusan 1812 Tahap 6 lolos dengan 0 halaman diperiksa.

    Catatan di adegan (`*Angka cerita (Ilustrasi)...`, `*Asumsi ...`, `Arti label ...`) bukan adegan dan dilewati. Kata penanda
    definisi hanya petunjuk: tiap kalimat yang tercetak dibaca orang (skill gaya-bahasa: konsep tidak di dalam adegan cerita)."""
    reg, _ = registry(n)
    harap = masalah_naskah(n)
    salah = 0
    if harap is None:
        print(f"Tahap {n}: tabel \"Peta halaman Tahap {n}\" tidak terbaca di plan/CERITA-TAHAP-{n}.md, jadi tidak diketahui halaman mana yang memuat masalah bernomor M")
        salah += 1
    harap = harap or {}
    diperiksa = 0
    for no in sorted(reg, key=urut):
        h = reg[no]
        wajib = h.get("jenis") == "masalah" or no in harap
        f = berkas(h)
        if not f.is_file():
            if wajib:
                print(f"{no} | {h['judul'][:44]} | BERKAS TIDAK ADA: {f.relative_to(AKAR)}")
                salah += 1
            continue
        izin = list(DIKETAHUI.get(h.get("id"), []))
        isi_adegan = 0
        for tempat, isi in adegan_halaman(f.read_text(encoding="utf-8")):
            adegan = [p.strip() for p in isi.strip().split("\n\n") if p.strip() and not p.strip().startswith(("*", "Arti label"))]
            kalimat = [" ".join(k.split()) for p in adegan for k in re.split(r"(?<=[.!?])\s+", p)]
            hit = [k for k in kalimat if DEFINISI.search(k)]
            tahu = [k for k in hit if k in izin]
            izin = [k for k in izin if k not in tahu]
            hit = [k for k in hit if k not in tahu]
            kata = sum(len(p.split()) for p in adegan)
            isi_adegan += kata
            salah += 1 if hit else 0
            print(f"{no} | {h['judul'][:44]} | {tempat} | {len(adegan)} paragraf adegan, {kata} kata | "
                  + ("DEFINISI: " + " / ".join(k[:140] for k in hit) if hit else "ok")
                  + (f" | {len(tahu)} kalimat berpenanda sudah diketahui (DIKETAHUI, keputusan 1812)" if tahu else ""))
        if isi_adegan:
            diperiksa += 1
        # Pemindai tidak gagal terbuka (analisis-kritis Prosedur E butir 14): halaman kejadian tanpa adegan tidak lolos diam-diam.
        elif wajib:
            print(f"{no} | {h['judul'][:44]} | TANPA BLOK Gejala: tidak ada adegan yang diperiksa" + (f" (naskah: {harap[no]})" if no in harap else ""))
            salah += 1
        for k in izin:
            print(f"{no} | {h['judul'][:44]} | IZIN USANG: hapus baris ini dari DIKETAHUI di tools/eval_tahap.py, kalimatnya sudah tidak ada di adegan: {k[:140]}")
            salah += 1
    for no in sorted(set(harap) - set(reg), key=urut):
        print(f"{no} | {harap[no]} ada di naskah, tetapi registry tidak punya halaman bernomor {no}")
        salah += 1
    if harap and not diperiksa:
        print(f"Tahap {n}: 0 halaman diperiksa, padahal naskahnya memuat {len(harap)} masalah bernomor M ({', '.join(harap.values())})")
        salah += 1
    print(f"gejala Tahap {n}: {diperiksa} halaman diperiksa, {len(harap)} masalah bernomor M di naskah"
          + ("" if harap else " (tahap ini memang tidak punya)") + f", {salah} kekurangan")
    return 1 if salah else 0


def lengkap():
    """Nomor tahap yang semua halaman bernomornya `ada`, dipisah spasi di stdout; tahap yang baru sebagian ditulis (mis. Tahap 6
    selama ditulis) dan tahap tanpa halaman bernomor dicetak di stderr. Gerbang menjalankan `rantai` dan `gejala` untuk tahap yang
    tercetak dan menuntut Tahap 1 sampai 6 ada di daftar itu (`tools/cek_situs.sh`, keputusan 1810), jadi halaman tahap mana pun
    yang kembali "segera" menggagalkan gerbang, bukan diam-diam melepas tahapnya."""
    _, d = registry(0)
    per = {}
    for x in d["halaman"]:
        if isinstance(x.get("tahap"), int) and x.get("nomor"):
            per.setdefault(x["tahap"], []).append(x)
    penuh = sorted(t for t, hs in per.items() if all(h.get("ada") for h in hs))
    sebagian = [f"{t} ({sum(1 for h in per[t] if h.get('ada'))} dari {len(per[t])} halaman ada)" for t in sorted(per) if t not in penuh]
    print("tahap lengkap: " + (" ".join(map(str, penuh)) or "-") + " | tahap sebagian: " + (", ".join(sebagian) or "-"), file=sys.stderr)
    print(" ".join(map(str, penuh)))
    return 0


PERINTAH = {"peta": peta, "coba": coba, "bocor": bocor, "adr": adr, "rantai": rantai, "gejala": gejala}

if __name__ == "__main__":
    if sys.argv[1:] == ["lengkap"]:
        sys.exit(lengkap())
    if len(sys.argv) != 3 or sys.argv[1] not in PERINTAH or not sys.argv[2].isdigit():
        print(__doc__)
        sys.exit(2)
    sys.exit(PERINTAH[sys.argv[1]](int(sys.argv[2])))

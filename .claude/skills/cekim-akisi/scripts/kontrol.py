#!/usr/bin/env python3
"""Çekim akışı kontrolü.

Kullanım:  python3 kontrol.py <akis.md> [breakdown.md]
Her gün için slotların sırasını, çakışmayı, kayıt-paydos aralığını ve yemek arasını denetler.
breakdown.md verilirse oradaki her sahne numarasının akışta geçtiğini de kontrol eder.
"""
import re
import sys
from pathlib import Path

SAAT = re.compile(r"^(\d{1,2})[.:](\d{2})\s*[–-]\s*(\d{1,2})[.:](\d{2})$")
KAYIT_BAS, PAYDOS = 8 * 60 + 30, 19 * 60
HAZIRLIK_BAS = 7 * 60


def dakika(s, d):
    return int(s) * 60 + int(d)


def gunler(metin):
    sonuc, aktif = {}, None
    for satir in metin.splitlines():
        m = re.match(r"^## (Gün \d+)", satir)
        if m:
            aktif = m.group(1)
            sonuc[aktif] = []
        elif satir.startswith("## "):
            aktif = None
        elif aktif:
            sonuc[aktif].append(satir)
    return sonuc


def slotlar(satirlar):
    out = []
    for s in satirlar:
        t = s.strip()
        if not t.startswith("|"):
            continue
        h = [x.strip() for x in t.strip("|").split("|")]
        m = SAAT.match(h[0])
        if m:
            a, b = dakika(m[1], m[2]), dakika(m[3], m[4])
            out.append((a, b, h[0], h[1] if len(h) > 1 else "", len(h)))
    return out


def main(akis_yol, breakdown_yol=None):
    metin = Path(akis_yol).read_text(encoding="utf-8")
    sonuclar = []

    def kontrol(sart, mesaj):
        sonuclar.append((bool(sart), mesaj))

    kontrol("## Özet" in metin, "'Özet' bölümü var")
    kontrol("## Açık sorular" in metin, "'Açık sorular' bölümü var")
    gs = gunler(metin)
    kontrol(len(gs) > 0, f"En az bir gün var ({len(gs)} gün)")

    tum_plan = ""
    for gun, satirlar in gs.items():
        sl = slotlar(satirlar)
        kontrol(sl, f"{gun}: tabloda saat slotları var ({len(sl)} slot)")
        if not sl:
            continue
        for a, b, etiket, plan, sutun in sl:
            kontrol(sutun == 4, f"{gun} {etiket}: 4 sütun ({sutun})")
            kontrol(b > a, f"{gun} {etiket}: bitiş başlangıçtan sonra")
            kontrol(HAZIRLIK_BAS <= a and b <= PAYDOS, f"{gun} {etiket}: 07.00–19.00 aralığında")
        sirali = sorted(sl)
        kontrol([x[0] for x in sl] == [x[0] for x in sirali], f"{gun}: slotlar saat sırasında")
        for (a1, b1, e1, *_), (a2, b2, e2, *_) in zip(sirali, sirali[1:]):
            kontrol(a2 >= b1, f"{gun}: {e1} ile {e2} çakışmıyor")
            if a2 > b1:
                kontrol(False, f"{gun}: {e1} ile {e2} arasında boşluk var ({a2 - b1} dk), doldur ya da HAZIRLIK yaz")
        yemek = [x for x in sl if x[3].upper().startswith("YEMEK")]
        kontrol(yemek, f"{gun}: yemek arası var")
        cekim = [x for x in sl if re.match(r"^\[", x[3])]
        kontrol(cekim, f"{gun}: çekim slotları sahne numarasıyla başlıyor ({len(cekim)} çekim slotu)")
        ilk_cekim = min((x[0] for x in cekim), default=KAYIT_BAS)
        kontrol(ilk_cekim >= KAYIT_BAS, f"{gun}: ilk çekim 08.30'dan önce değil")
        kontrol(any(l.startswith("Cast:") for l in satirlar), f"{gun}: cast listesi var")
        tum_plan += " ".join(x[3] for x in cekim) + " "

    if breakdown_yol:
        bd = Path(breakdown_yol).read_text(encoding="utf-8")
        idler = re.findall(r"^\|\s*([0-9]+[A-Z]|P\d+)\s*\|", bd, re.M)
        akistaki = set(re.findall(r"\b([0-9]+[A-Z]|P\d+)\b", tum_plan))
        eksik = [i for i in idler if i not in akistaki]
        kontrol(not eksik, f"Breakdown'daki {len(idler)} sahnenin hepsi akışta" + (f" (eksik: {', '.join(eksik)})" if eksik else ""))

    kirmizi = [m for ok, m in sonuclar if not ok]
    for ok, m in sonuclar:
        if not ok or "--hepsi" in sys.argv:
            print(("YEŞİL   " if ok else "KIRMIZI ") + m)
    print(f"\n{len(sonuclar) - len(kirmizi)}/{len(sonuclar)} kontrol geçti.")
    return 1 if kirmizi else 0


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args:
        print(__doc__)
        sys.exit(2)
    sys.exit(main(*args[:2]))

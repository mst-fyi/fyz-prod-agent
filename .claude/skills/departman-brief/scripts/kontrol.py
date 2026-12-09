#!/usr/bin/env python3
"""Brief kontrolü: bir klasördeki *-brief.md dosyalarının zorunlu başlıklarını ve açık bilgilerini denetler.

Kullanım:  python3 kontrol.py <briefler klasörü>
"""
import re
import sys
from pathlib import Path

ORTAK = ["Proje özeti", "Tarihler ve lokasyon", "Gönderilmeden önce doldurulacaklar", "İletişim"]
TURLER = {
    "cast": ["Roller", "Çocuk oyuncular", "Self-tape", "Kullanım hakları"],
    "kostum": ["Karakterler ve look'lar", "Renk ve kaçınılacaklar", "Fitting ve yedekler"],
    "mekan": ["Lokasyon ihtiyaçları", "Lojistik gereksinimler", "İzinler", "Keşif fotoğrafları"],
    "sanat": ["Props listesi", "Set dekoru", "Markasızlaştırma ve ekran içerikleri"],
    "arac": ["Araç ve donanım", "Sette teknik destek", "Teslim ve hazırlık"],
}


def main(klasor):
    dosyalar = sorted(Path(klasor).glob("*-brief.md"))
    sonuclar = []
    if not dosyalar:
        print("KIRMIZI Klasörde *-brief.md yok")
        return 1
    for d in dosyalar:
        tur = d.stem.replace("-brief", "")
        metin = d.read_text(encoding="utf-8")
        basliklar = [l[3:].strip() for l in metin.splitlines() if l.startswith("## ")]
        for b in ORTAK + TURLER.get(tur, []):
            sonuclar.append((b in basliklar, f"{d.name}: '{b}' bölümü var"))
        bilinmeyen = metin.split("## Gönderilmeden önce doldurulacaklar")[0].count("[?]")
        liste = metin.split("## Gönderilmeden önce doldurulacaklar")[-1]
        madde = len(re.findall(r"^- \[ \]", liste, re.M))
        sonuclar.append((bilinmeyen == 0 or madde > 0,
                         f"{d.name}: metindeki {bilinmeyen} '[?]' için doldurulacaklar listesi var ({madde} madde)"))
        sonuclar.append(("ücret" not in metin.lower() and "bütçe" not in metin.lower() or "Mustafa ayrıca" in metin,
                         f"{d.name}: ücret / bütçe bilgisi içermiyor"))
    kirmizi = [m for ok, m in sonuclar if not ok]
    for ok, m in sonuclar:
        print(("YEŞİL   " if ok else "KIRMIZI ") + m)
    print(f"\n{len(sonuclar) - len(kirmizi)}/{len(sonuclar)} kontrol geçti.")
    return 1 if kirmizi else 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(2)
    sys.exit(main(sys.argv[1]))

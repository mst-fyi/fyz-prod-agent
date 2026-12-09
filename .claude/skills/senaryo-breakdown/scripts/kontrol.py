#!/usr/bin/env python3
"""Breakdown kontrolü: bir breakdown.md dosyasını şablona ve kurallara göre denetler.

Kullanım:  python3 kontrol.py <breakdown.md>
Her madde YEŞİL ya da KIRMIZI yazdırılır. Bir tane bile KIRMIZI varsa çıkış kodu 1 olur.
Kontroller "güzel görünüyor mu" diye bakmaz; sadece bir programın kesin olarak söyleyebileceği şeylere bakar.
"""
import re
import sys
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parent.parent
GEREKLI_BOLUMLER = [
    "Özet ve varsayımlar",
    "Sahneler",
    "Departman ihtiyaçları",
    "Risk kontrol listesi",
    "Açık sorular",
    "Gün tahmini",
]
BOS = {"", "-", "–", "—"}


def tr_lower(s: str) -> str:
    return s.replace("I", "ı").replace("İ", "i").lower()


def basliklar(dosya: Path) -> list[str]:
    return [l[3:].strip() for l in dosya.read_text(encoding="utf-8").splitlines() if l.startswith("## ")]


def bolumlere_ayir(metin: str) -> dict[str, list[str]]:
    bolumler, aktif = {}, None
    for satir in metin.splitlines():
        if satir.startswith("## "):
            aktif = satir[3:].strip()
            bolumler[aktif] = []
        elif aktif:
            bolumler[aktif].append(satir)
    return bolumler


def tablo_satirlari(satirlar: list[str], baslik_ipucu: str) -> list[list[str]]:
    """baslik_ipucu ile başlayan tabloların veri satırlarını döndürür."""
    sonuc, icinde = [], False
    for s in satirlar:
        t = s.strip()
        if not t.startswith("|"):
            icinde = False
            continue
        hucreler = [h.strip() for h in t.strip("|").split("|")]
        if not icinde:
            icinde = hucreler[0].startswith(baslik_ipucu)
            continue
        if all(re.fullmatch(r":?-{3,}:?", h) for h in hucreler):
            continue
        sonuc.append(hucreler)
    return sonuc


def main(yol: str) -> int:
    metin = Path(yol).read_text(encoding="utf-8")
    bolumler = bolumlere_ayir(metin)
    sonuclar: list[tuple[bool, str]] = []

    def kontrol(sart: bool, mesaj: str):
        sonuclar.append((bool(sart), mesaj))

    # 1. Bölümler
    for b in GEREKLI_BOLUMLER:
        kontrol(b in bolumler, f"'{b}' bölümü var")

    # 2. Sahne tabloları
    sahneler = tablo_satirlari(bolumler.get("Sahneler", []), "#")
    kontrol(len(sahneler) > 0, f"Sahne tablolarında satır var ({len(sahneler)} sahne)")
    idler = [s[0] for s in sahneler]
    tekrar = sorted({i for i in idler if idler.count(i) > 1})
    kontrol(not tekrar, "Sahne numaraları tekrarlanmıyor" + (f" (tekrar: {', '.join(tekrar)})" if tekrar else ""))
    for s in sahneler:
        sid = s[0] or "?"
        if len(s) != 7:
            kontrol(False, f"{sid}: 7 sütun olmalı, {len(s)} var")
            continue
        eksik = [ad for ad, h in zip(["#", "Sahne", "İç/Dış", "Cast"], s[:4]) if h in BOS]
        kontrol(not eksik, f"{sid}: zorunlu sütunlar dolu" + (f" (eksik: {', '.join(eksik)})" if eksik else ""))
        zaman = s[2]
        kontrol(re.search(r"İç|Dış", zaman) and re.search(r"Gün|Gece|Akşam|Şafak", zaman),
                f"{sid}: İç/Dış ve Gün/Gece belirtilmiş ('{zaman}')")

    # 3. Departmanlar
    dep_satirlari = bolumler.get("Departman ihtiyaçları", [])
    dep_icerik, aktif = {}, None
    for s in dep_satirlari:
        if s.startswith("### "):
            aktif = s[4:].strip()
            dep_icerik[aktif] = []
        elif aktif and s.strip():
            dep_icerik[aktif].append(s)
    for d in basliklar(SKILL_DIR / "departmanlar.md"):
        kontrol(d in dep_icerik and dep_icerik[d], f"Departman '{d}' ele alınmış (içerik ya da 'Gerekmiyor')")

    # 4. Risk listesi
    riskler = {r[0]: r for r in tablo_satirlari(bolumler.get("Risk kontrol listesi", []), "Kategori")}
    for k in basliklar(SKILL_DIR / "risk-listesi.md"):
        r = riskler.get(k)
        if not r or len(r) < 5:
            kontrol(False, f"Risk '{k}' tabloda var")
            continue
        kontrol(r[1] in ("Var", "Yok"), f"Risk '{k}': durum Var ya da Yok ('{r[1]}')")
        if r[1] == "Var":
            kontrol(r[3] not in BOS, f"Risk '{k}': Var ise önerilen çözüm yazılı")
        else:
            kontrol(r[2] not in BOS, f"Risk '{k}': Yok ise nedeni yazılı")

    # 5. Tutarlılık: sahnelerde görülen bir şey risk listesinde Var olmalı
    sahne_metni = tr_lower(" ".join(" ".join(s) for s in sahneler))
    ozet_casting = tr_lower(" ".join(bolumler.get("Özet ve varsayımlar", []) + dep_icerik.get("Casting", [])))
    kurallar = [
        ("Çocuk oyuncu", "çocuk" in ozet_casting or "çocuk" in sahne_metni, "metinde çocuk geçiyor"),
        ("Hareketli araç", "hareket" in tr_lower(" ".join(s[2] for s in sahneler if len(s) > 2)), "araç sahnesi 'hareket' olarak işaretli"),
        ("Gece çekimi", any("Gece" in s[2] for s in sahneler if len(s) > 2), "gece sahnesi var"),
        ("Stunt ve dublör", "dublör" in sahne_metni.replace("el dublörü", ""), "sahnede dublör geçiyor"),
        ("Özel ekipman ve uçuş", "drone" in sahne_metni or "crane" in sahne_metni, "drone/crane geçiyor"),
    ]
    for kategori, tetik, neden in kurallar:
        if tetik:
            durum = riskler.get(kategori, [None, None])[1]
            kontrol(durum == "Var", f"Tutarlılık: {neden}, '{kategori}' Var olmalı (şu an: {durum})")

    # 6. Açık sorular
    acik = bolumler.get("Açık sorular", [])
    kontrol(any(l.strip().startswith("- [") for l in acik) or any("Açık soru yok" in l for l in acik),
            "Açık sorular listelenmiş (ya da 'Açık soru yok' yazılmış)")

    # Rapor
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

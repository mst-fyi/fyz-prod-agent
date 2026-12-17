#!/usr/bin/env python3
"""Storyboard panosu: kareler.json -> kontroller, promptlar.md ve storyboard.pdf

Kullanım:  python3 pano.py <kareler.json> [breakdown.md]
breakdown.md verilmezse kareler.json ile aynı proje klasöründeki breakdown.md aranır.
Görseller: <kareler.json klasörü>/gorseller/<film>-<kare>.png (örn. 1-01.png). Olmayanların yerine tarif kutusu basılır.
"""
import json
import re
import sys
import textwrap
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H = 2000, 1125
SIYAH, TURUNCU, BEYAZ, GRI = (11, 11, 11), (255, 106, 43), (245, 245, 245), (38, 38, 38)
KARE_W, KARE_H = 640, 360
SUTUN_X = [20, 680, 1340]
SATIR_Y = [180, 640]
REC_EK = ("Shown as a smartphone video recording screen: red dot with \"REC\" in the top left corner, "
          "battery icon in the top right corner, thin viewfinder corner marks.")

FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")


def font(ad, boyut):
    for aday in [FONT_DIR / ad, Path("/Library/Fonts") / ad, Path("C:/Windows/Fonts/arialbd.ttf")]:
        if aday.exists():
            return ImageFont.truetype(str(aday), boyut)
    return ImageFont.load_default()


BASLIK = "STORYBOARD STORYBOARD STORYBOARD STORYBOARD"


def sigan_font(ad, metin, genislik, en_buyuk):
    olcer = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    boyut = en_buyuk
    while boyut > 20 and olcer.textlength(metin, font=font(ad, boyut)) > genislik:
        boyut -= 2
    return font(ad, boyut)


F_BASLIK = sigan_font("DejaVuSansCondensed-Bold.ttf", BASLIK, W - 90, 80)
F_FILM = font("DejaVuSans-Bold.ttf", 40)
F_NO = font("DejaVuSerif-Bold.ttf", 40)
F_METIN = font("DejaVuSans-BoldOblique.ttf", 22)
F_TARIF = font("DejaVuSans.ttf", 22)
F_KUCUK = font("DejaVuSans.ttf", 18)


def kontrol(veri, breakdown):
    sorunlar = []
    karakterler = set(veri.get("karakterler", {}))
    sahneler = set()
    for film in veri["filmler"]:
        nolar = [k["no"] for k in film["kareler"]]
        if len(nolar) != len(set(nolar)):
            sorunlar.append(f"Film {film['no']}: tekrar eden kare numarası")
        for k in film["kareler"]:
            etiket = f"Film {film['no']} kare {k.get('no')}"
            for alan in ["no", "sahne", "plan", "tarif", "prompt", "metin"]:
                if not str(k.get(alan, "")).strip():
                    sorunlar.append(f"{etiket}: '{alan}' boş")
            for c in k.get("karakterler", []):
                if c not in karakterler:
                    sorunlar.append(f"{etiket}: '{c}' karakter kartlarında yok")
            for s in re.split(r"[,\s]+", k.get("sahne", "")):
                if s:
                    sahneler.add(s)
    if breakdown and breakdown.exists():
        idler = re.findall(r"^\|\s*([0-9]+[A-Z])\s*\|", breakdown.read_text(encoding="utf-8"), re.M)
        eksik = [i for i in idler if i not in sahneler]
        if eksik:
            sorunlar.append(f"Breakdown'daki şu sahneler hiçbir karede yok: {', '.join(eksik)}")
    return sorunlar


def tam_prompt(veri, k):
    parcalar = [veri.get("stil", "")]
    if k.get("rec"):
        parcalar.append(REC_EK)
    for c in k.get("karakterler", []):
        if c in veri.get("karakterler", {}):
            parcalar.append(f"{c}: {veri['karakterler'][c]}.")
    parcalar.append(k["prompt"])
    return " ".join(p.strip() for p in parcalar if p.strip())


def satirla(cizim, metin, f, genislik):
    satirlar = []
    for paragraf in metin.split("\n"):
        kelimeler, satir = paragraf.split(), ""
        for kel in kelimeler:
            deneme = (satir + " " + kel).strip()
            if cizim.textlength(deneme, font=f) <= genislik:
                satir = deneme
            else:
                satirlar.append(satir)
                satir = kel
        satirlar.append(satir)
    return satirlar


def kare_bas(sayfa, cizim, x, y, film_no, k, gorsel_dir):
    yol = gorsel_dir / f"{film_no}-{k['no']}.png"
    if yol.exists():
        img = Image.open(yol).convert("RGB")
        oran = max(KARE_W / img.width, KARE_H / img.height)
        img = img.resize((int(img.width * oran), int(img.height * oran)))
        sol, ust = (img.width - KARE_W) // 2, (img.height - KARE_H) // 2
        sayfa.paste(img.crop((sol, ust, sol + KARE_W, ust + KARE_H)), (x, y))
    else:
        cizim.rectangle([x, y, x + KARE_W, y + KARE_H], fill=GRI)
        cizim.text((x + 20, y + 18), f"{k['plan']} · sahne {k['sahne']}" + (" · REC" if k.get("rec") else ""),
                   font=F_KUCUK, fill=TURUNCU)
        ty = y + 56
        for s in satirla(cizim, k["tarif"], F_TARIF, KARE_W - 40)[:9]:
            cizim.text((x + 20, ty), s, font=F_TARIF, fill=BEYAZ)
            ty += 30
        cizim.text((x + 20, y + KARE_H - 34), "görsel bekleniyor", font=F_KUCUK, fill=(140, 140, 140))
    cizim.rectangle([x, y, x + KARE_W, y + KARE_H], outline=BEYAZ, width=3)
    nw, nh = 74, 58
    cizim.rectangle([x + KARE_W - nw, y + KARE_H - nh, x + KARE_W, y + KARE_H], fill=BEYAZ)
    cizim.text((x + KARE_W - nw / 2, y + KARE_H - nh / 2), k["no"], font=F_NO, fill=SIYAH, anchor="mm")
    my = y + KARE_H + 12
    alan = (SATIR_Y[1] - 12 if y == SATIR_Y[0] else H - 8) - my  # metne kalan yükseklik
    metin = k["metin"].replace(" / ", "\n")
    # Uzun diyalog kesilmesin: sığana kadar yazı küçülür (en az 13 px).
    for boyut in range(22, 12, -1):
        f = font("DejaVuSans-BoldOblique.ttf", boyut)
        satir_h = int(boyut * 1.3)
        satirlar = satirla(cizim, metin, f, KARE_W - 10)
        if len(satirlar) * satir_h <= alan:
            break
    for s in satirlar[: max(1, alan // satir_h)]:
        cizim.text((x + 4, my), s, font=f, fill=BEYAZ)
        my += satir_h


def pano(veri, gorsel_dir, cikti):
    sayfalar, sayfa_no = [], 0
    for film in veri["filmler"]:
        kareler = film["kareler"]
        for i in range(0, len(kareler), 6):
            sayfa_no += 1
            sayfa = Image.new("RGB", (W, H), SIYAH)
            c = ImageDraw.Draw(sayfa)
            c.text((12, 18), BASLIK, font=F_BASLIK, fill=TURUNCU)
            c.text((W - 20, 40), str(sayfa_no), font=F_KUCUK, fill=BEYAZ, anchor="ra")
            c.line([0, 108, W, 108], fill=TURUNCU, width=2)
            c.text((12, 120), film["baslik"], font=F_FILM, fill=TURUNCU)
            for j, k in enumerate(kareler[i:i + 6]):
                kare_bas(sayfa, c, SUTUN_X[j % 3], SATIR_Y[j // 3], film["no"], k, gorsel_dir)
            sayfalar.append(sayfa)
    sayfalar[0].save(cikti, save_all=True, append_images=sayfalar[1:], resolution=150)
    return len(sayfalar)


def main(json_yol, breakdown_yol=None):
    json_yol = Path(json_yol)
    veri = json.loads(json_yol.read_text(encoding="utf-8"))
    klasor = json_yol.parent
    breakdown = Path(breakdown_yol) if breakdown_yol else klasor.parent / "breakdown.md"

    sorunlar = kontrol(veri, breakdown)
    for s in sorunlar:
        print("KIRMIZI " + s)

    gorsel_dir = klasor / "gorseller"
    gorsel_dir.mkdir(exist_ok=True)
    satirlar = [f"# {veri['proje']} – Storyboard görsel promptları", "",
                "Her görseli `gorseller/<film>-<kare>.png` adıyla kaydet.", ""]
    toplam, hazir = 0, 0
    for film in veri["filmler"]:
        satirlar += [f"## {film['baslik']}", ""]
        for k in film["kareler"]:
            toplam += 1
            ad = f"{film['no']}-{k['no']}.png"
            var = (gorsel_dir / ad).exists()
            hazir += var
            satirlar += [f"### {ad}{'  (hazır)' if var else ''}", "", tam_prompt(veri, k), ""]
    (klasor / "promptlar.md").write_text("\n".join(satirlar), encoding="utf-8")

    sayfa = pano(veri, gorsel_dir, klasor / "storyboard.pdf")
    print(f"\n{toplam} kare, {sayfa} sayfa. Görseli hazır: {hazir}/{toplam}.")
    print(f"Yazıldı: {klasor / 'promptlar.md'}, {klasor / 'storyboard.pdf'}")
    print("Kontroller: " + ("hepsi YEŞİL" if not sorunlar else f"{len(sorunlar)} sorun"))
    return 1 if sorunlar else 0


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    sys.exit(main(*sys.argv[1:3]))

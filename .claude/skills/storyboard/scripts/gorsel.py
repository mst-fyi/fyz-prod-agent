#!/usr/bin/env python3
"""Storyboard görsellerini OpenAI Images API ile üretir.

Kullanım:
  python3 gorsel.py <kareler.json>                 # eksik kareleri üret
  python3 gorsel.py <kareler.json> --deneme        # API'ye gitmeden ne üretileceğini listele
  python3 gorsel.py <kareler.json> --sadece 1-03 2-05
  python3 gorsel.py <kareler.json> --yeniden       # var olanların üzerine yaz
  python3 gorsel.py <kareler.json> --model gpt-image-2.6-sunburst --kalite high

Anahtar: bulut oturumunda ortamın network secret'ı (api.openai.com); yerelde OPENAI_API_KEY ya da .env.
.env .gitignore'dadır; anahtar hiçbir zaman depoya, sohbete ya da log'a yazılmaz.
Görseller pano.py'nin beklediği yere yazılır: <kareler.json klasörü>/gorseller/<film>-<kare>.png
Sonra: python3 pano.py <kareler.json>  -> storyboard.pdf görsellerle yeniden basılır.
"""
import argparse
import base64
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from pano import tam_prompt  # aynı prompt pano.py'nin promptlar.md'sine yazılanla birebir

API = "https://api.openai.com/v1/images/generations"
VARSAYILAN_MODEL = "gpt-image-2.6-flare"   # hızlı taslak; detay için gpt-image-2.6-sunburst
BOYUT = "1536x1024"                          # yatay kare (pano 16:9 kutuya kırparak yerleştirir)


def anahtar_bul() -> str:
    if os.environ.get("OPENAI_API_KEY"):
        return os.environ["OPENAI_API_KEY"]
    for klasor in [Path.cwd(), *Path(__file__).resolve().parents]:
        env = klasor / ".env"
        if env.exists():
            for satir in env.read_text(encoding="utf-8").splitlines():
                if satir.strip().startswith("OPENAI_API_KEY="):
                    return satir.split("=", 1)[1].strip().strip('"').strip("'")
    # Bulut oturumunda anahtar ortamın "network secret"ı olarak durur; proxy isteğe kendisi ekler.
    return ""


def uret(anahtar, model, kalite, prompt) -> bytes:
    govde = json.dumps({"model": model, "prompt": prompt, "n": 1, "size": BOYUT, "quality": kalite}).encode()
    basliklar = {"Content-Type": "application/json"}
    if anahtar:
        basliklar["Authorization"] = f"Bearer {anahtar}"
    istek = urllib.request.Request(API, data=govde, method="POST", headers=basliklar)
    with urllib.request.urlopen(istek, timeout=300) as yanit:
        veri = json.loads(yanit.read())
    return base64.b64decode(veri["data"][0]["b64_json"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("kareler")
    ap.add_argument("--sadece", nargs="*", help="film-kare kimlikleri, örn. 1-03")
    ap.add_argument("--yeniden", action="store_true")
    ap.add_argument("--deneme", action="store_true")
    ap.add_argument("--model", default=VARSAYILAN_MODEL)
    ap.add_argument("--kalite", default="medium", choices=["low", "medium", "high"])
    a = ap.parse_args()

    yol = Path(a.kareler)
    veri = json.loads(yol.read_text(encoding="utf-8"))
    hedef = yol.parent / "gorseller"
    hedef.mkdir(exist_ok=True)

    isler = []
    for film in veri["filmler"]:
        for k in film["kareler"]:
            kimlik = f"{film['no']}-{k['no']}"
            if a.sadece and kimlik not in a.sadece:
                continue
            dosya = hedef / f"{kimlik}.png"
            if dosya.exists() and not a.yeniden:
                continue
            isler.append((kimlik, dosya, tam_prompt(veri, k)))

    print(f"{len(isler)} görsel üretilecek · model {a.model} · kalite {a.kalite} · {BOYUT}")
    if a.deneme:
        for kimlik, _, p in isler:
            print(f"  {kimlik}: {p[:110]}…")
        return

    anahtar = anahtar_bul()
    hatalar = []
    for i, (kimlik, dosya, p) in enumerate(isler, 1):
        for deneme in range(3):
            try:
                dosya.write_bytes(uret(anahtar, a.model, a.kalite, p))
                print(f"  [{i}/{len(isler)}] {kimlik} ✓")
                break
            except urllib.error.HTTPError as e:
                mesaj = e.read().decode(errors="replace")[:300]
                if e.code in (429, 500, 502, 503) and deneme < 2:
                    time.sleep(10 * (deneme + 1))
                    continue
                hatalar.append(f"{kimlik}: HTTP {e.code} {mesaj}")
                print(f"  [{i}/{len(isler)}] {kimlik} ✗ HTTP {e.code}")
                break
            except Exception as e:  # ağ, zaman aşımı
                if deneme < 2:
                    time.sleep(10)
                    continue
                hatalar.append(f"{kimlik}: {e}")
                print(f"  [{i}/{len(isler)}] {kimlik} ✗ {e}")
    if hatalar:
        print("\nÜretilemeyenler (görev bunları Mustafa'ya raporlar):")
        print("\n".join(f"  - {h}" for h in hatalar))
        sys.exit(1)
    print("\nTamam. Şimdi: python3 pano.py", yol)


if __name__ == "__main__":
    main()

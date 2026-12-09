#!/usr/bin/env python3
"""Görev planı: şablon + Mustafa'nın verdiği takvim + breakdown riskleri -> onay önizlemesi (markdown) ve Notion'a yazılacak plan (json).

Kullanım:
  python3 plan.py <proje klasörü> --ad "<Proje adı>" --preprod YYYY-MM-DD --ppm YYYY-MM-DD --cekim YYYY-MM-DD [--cekim-son YYYY-MM-DD]
                  --offline YYYY-MM-DD --color YYYY-MM-DD --online YYYY-MM-DD --teslim YYYY-MM-DD

Bütün tarihler Mustafa'dan alınır; script hiçbir tarihi varsaymaz.
Yapı fyz.fyi düzenindedir (hafiza/notion-duzeni.md): ana görevler aşamalar, alt görevler kısa başlıklar.
Hafta sonuna ya da hafiza/tatiller.md içindeki resmi tatile düşen tarih önceki iş gününe çekilir.
Çıktı: <proje>/notion/plan.json ve <proje>/notion/onizleme.md
"""
import argparse
import json
import re
from datetime import date, timedelta
from pathlib import Path

SKILL = Path(__file__).resolve().parent.parent
GUNLER = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"]
TATILLER = set()


def tatilleri_yukle(dosya: Path):
    if dosya.exists():
        for satir in dosya.read_text(encoding="utf-8").splitlines():
            m = re.match(r"^- (\d{4}-\d{2}-\d{2})", satir)
            if m:
                TATILLER.add(date.fromisoformat(m[1]))


def is_gunu(d: date) -> date:
    while d.weekday() >= 5 or d in TATILLER:
        d -= timedelta(days=1)
    return d


def var_olan_riskler(breakdown: Path) -> dict:
    """Risk tablosunda Var olan kategoriler -> görev sayfasına yazılacak gerekçe."""
    riskler, icinde = {}, False
    if not breakdown.exists():
        return riskler
    for satir in breakdown.read_text(encoding="utf-8").splitlines():
        if satir.startswith("## "):
            icinde = satir.strip() == "## Risk kontrol listesi"
            continue
        if icinde and satir.startswith("|"):
            h = [x.strip() for x in satir.strip("|").split("|")]
            if len(h) > 1 and h[1] == "Var":
                riskler[h[0]] = " ".join(x for x in h[2:4] if x and x != "–")
    return riskler


def tablo_satirlari(dosya: Path, baslik: str) -> list:
    """Markdown dosyasında '## <baslik>' altındaki tablonun veri satırları (başlık ve ayraç hariç)."""
    if not dosya.exists():
        return []
    satirlar, icinde = [], False
    for satir in dosya.read_text(encoding="utf-8").splitlines():
        if satir.startswith("## "):
            icinde = satir.strip() == f"## {baslik}"
            continue
        if icinde and satir.startswith("|") and not set(satir) <= set("|- "):
            satirlar.append([x.strip() for x in satir.strip("|").split("|")])
    return satirlar[1:]


def props_kalemleri(proje: Path) -> list:
    """Sanat brief'indeki props listesi -> '<nesne> / Satın Alım' alt görevleri."""
    return [{"ad": f"{h[1]} / Satın Alım", "not": f"Sahne {h[2]} · {h[3]} · Adet: {h[4]}"}
            for h in tablo_satirlari(proje / "briefler" / "sanat-brief.md", "Props listesi") if len(h) >= 5 and h[1]]


def teslim_kalemleri(proje: Path) -> list:
    """Mustafa'nın yazdığı teslimler.md -> her çıktı için bir alt görev. Dosya yoksa plan durur."""
    dosya = proje / "teslimler.md"
    if not dosya.exists():
        raise SystemExit("Teslim listesi yok: Mustafa'ya sor (çıktı adı, süre, format/oran, kanal) ve "
                         f"{dosya} dosyasına yaz. Teslimler varsayılmaz.")
    kalemler = []
    for h in tablo_satirlari(dosya, "Teslimler"):
        if len(h) >= 4 and h[0]:
            kalemler.append({"ad": " · ".join(x for x in h[:3] if x), "not": f"Kanal: {h[3]}" if h[3] else ""})
    if not kalemler:
        raise SystemExit(f"{dosya} içinde teslim satırı yok. Mustafa'ya sor.")
    return kalemler


def ekibi_oku(dosya: Path) -> dict:
    ekip = {}
    for satir in dosya.read_text(encoding="utf-8").splitlines():
        m = re.match(r"^\|\s*(\w+)\s*\|\s*([^|]+?)\s*\|[^|]*\|\s*([0-9a-f-]{36})\s*\|", satir)
        if m:
            ekip[m[1]] = {"isim": m[2], "id": m[3]}
    return ekip


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("proje")
    ap.add_argument("--ad", required=True)
    for alan in ["preprod", "ppm", "cekim", "offline", "color", "online", "teslim"]:
        ap.add_argument(f"--{alan}", required=True)
    ap.add_argument("--cekim-son")
    a = ap.parse_args()

    proje = Path(a.proje)
    hafiza = proje.parent.parent
    tatilleri_yukle(hafiza / "tatiller.md")
    ekip = ekibi_oku(hafiza / "ic-ekip.md")
    riskler = var_olan_riskler(proje / "breakdown.md")
    sablon = json.loads((SKILL / "gorev-sablonu.json").read_text(encoding="utf-8"))

    d = lambda s: date.fromisoformat(s)
    capa = {"PREPROD": d(a.preprod), "PPM": d(a.ppm), "T": d(a.cekim), "TSON": d(a.cekim_son or a.cekim),
            "OFFLINE": d(a.offline), "COLOR": d(a.color), "ONLINE": d(a.online), "TESLIM": d(a.teslim)}
    sira = ["PREPROD", "PPM", "T", "TSON", "OFFLINE", "COLOR", "ONLINE", "TESLIM"]
    for c1, c2 in zip(sira, sira[1:]):
        if capa[c2] < capa[c1]:
            raise SystemExit(f"Takvim tutarsız: {c2} ({capa[c2]}) {c1} ({capa[c1]}) tarihinden önce. Mustafa'ya sor.")

    bugun = date.today()
    uyarilar, atlanan = [], []

    def kisiler(kisa_adlar):
        return [ekip[k] for k in kisa_adlar]

    plan = {"proje": {"ad": a.ad, "acc": ekip["mustafa"]["id"], "status": "In progress", "stage": "PRE",
                      "takvim": {k.lower(): v.isoformat() for k, v in capa.items()}},
            "asamalar": []}
    for asama in sablon["asamalar"]:
        bitis = is_gunu(capa[asama["bitis"]["ref"]] + timedelta(days=asama["bitis"]["gun"]))
        s = {"ad": f"{a.ad} - {asama['ad']}", "asama": asama["ad"], "due": bitis.isoformat(),
             "assigned": [k["id"] for k in kisiler(asama["sorumlu"])],
             "sorumlu": ", ".join(k["isim"] for k in kisiler(asama["sorumlu"])), "gorevler": []}
        for g in asama["gorevler"]:
            if g.get("kosul") and g["kosul"] not in riskler:
                atlanan.append(f"{asama['ad']}: {g['ad']} (breakdown'da '{g['kosul']}' Yok)")
                continue
            if g.get("cok_gun") and capa["TSON"] == capa["T"]:
                continue
            tarih = capa[g["ref"]] + timedelta(days=g["gun"])
            if not (g["ref"] in ("T", "TSON") and g["gun"] == 0):  # set günleri olduğu gibi kalır
                tarih = is_gunu(tarih)
            if tarih < bugun:
                uyarilar.append(f"{asama['ad']}: '{g['ad']}' tarihi geçmişte ({tarih})")
            elif tarih < capa["PREPROD"] and asama["ad"] != "Conception":
                uyarilar.append(f"{asama['ad']}: '{g['ad']}' pre-prod başlangıcından önceye düşüyor ({tarih})")
            s["gorevler"].append({"ad": g["ad"], "due": tarih.isoformat(),
                                  "assigned": [k["id"] for k in kisiler(g["sorumlu"])],
                                  "sorumlu": ", ".join(k["isim"].split()[0] for k in kisiler(g["sorumlu"])),
                                  "brief": g.get("brief"),
                                  "neden": (f"Senaryoya bağlı görev ({g['kosul']}): " + riskler[g["kosul"]]) if g.get("kosul") else None,
                                  "alt_gorevler": {"props": props_kalemleri, "teslimler": teslim_kalemleri}[g["alt_kaynak"]](proje) if g.get("alt_kaynak") else []})
        s["gorevler"].sort(key=lambda x: x["due"])
        plan["asamalar"].append(s)

    cikti = proje / "notion"
    cikti.mkdir(exist_ok=True)
    (cikti / "plan.json").write_text(json.dumps(plan, ensure_ascii=False, indent=2), encoding="utf-8")

    def f(iso):
        x = date.fromisoformat(iso)
        return f"{x.strftime('%d.%m')} {GUNLER[x.weekday()]}"

    toplam = sum(len(s["gorevler"]) for s in plan["asamalar"])
    alt_toplam = sum(len(g["alt_gorevler"]) for s in plan["asamalar"] for g in s["gorevler"])
    t = plan["proje"]["takvim"]
    md = [f"# Notion önizlemesi: {a.ad}", "",
          f"Pre-prod {f(t['preprod'])} · PPM {f(t['ppm'])} · Set {f(t['t'])}–{f(t['tson'])} · Offline {f(t['offline'])}"
          f" · Color {f(t['color'])} · Online {f(t['online'])} · Teslim {f(t['teslim'])}", "",
          f"**Projects:** 1 kayıt · ACC Mustafa · Status In progress · Stage PRE",
          f"**Tasks:** {len(plan['asamalar'])} aşama (ana görev), {toplam} alt görev, {alt_toplam} kalem (alt görevin altında) · Status, Priority, Notes boş bırakılır", ""]
    for s in plan["asamalar"]:
        md += [f"## {s['ad']} → {s['sorumlu']} · bitiş {f(s['due'])}", "", "| Son tarih | Görev | Sorumlu |", "| --- | --- | --- |"]
        for g in s["gorevler"]:
            md.append(f"| {f(g['due'])} | {g['ad']}{' (brief sayfaya eklenir)' if g['brief'] else ''} | {g['sorumlu']} |")
            md += [f"| | ↳ {k['ad']} | |" for k in g["alt_gorevler"]]
        md.append("")
    if atlanan:
        md += ["## Bu projede gerekmediği için eklenmeyenler", ""] + [f"- {x}" for x in atlanan] + [""]
    if uyarilar:
        md += ["## Uyarılar", ""] + [f"- {x}" for x in uyarilar] + [""]
    (cikti / "onizleme.md").write_text("\n".join(md), encoding="utf-8")
    print(f"{len(plan['asamalar'])} aşama, {toplam} alt görev, {alt_toplam} kalem, {len(atlanan)} atlandı, {len(uyarilar)} uyarı.")


if __name__ == "__main__":
    main()

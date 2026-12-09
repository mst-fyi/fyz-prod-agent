# Çekim akışı şablonu

fyz.fyi set programı formatına dayanır (`ornekler/call-sheet/`). Başlıkları ve sütun adlarını değiştirme: kontrol script'i bunları arar.

## Standart saatler (aksi söylenmedikçe)

| Blok | Saat |
|---|---|
| Ekip set / kahvaltı | 06.30–07.00 |
| Hazırlık | 07.00–08.30 |
| Kayıt başlangıcı | 08.30 |
| Öğle yemeği | 13.00–13.45 |
| Paydos ve akşam yemeği | 19.00 |

Kayıt penceresi 08.30–19.00, yemek arası hariç 9 saat 45 dakika.

## Dosya yapısı

```markdown
# <Müşteri> – <İş adı> – Çekim Akışı v<N>

Kaynak: senaryo.txt, breakdown.md · Tarih: YYYY-MM-DD · Durum: Taslak / Onaylandı / Reji'ye teslim edildi

## Özet

<gün sayısı, lokasyon stratejisi, hafif çözüme çevrilen riskli sahneler: 3-4 cümle>

## Gün 1

Tarih: [?] · Mekan: <lokasyon> · Gün doğumu: [?] · Gün batımı: [?] · Hava: [?]
Ekip set / kahvaltı: 06.30–07.00 · Hazırlık: 07.00–08.30 · Kayıt: 08.30 · Öğle: 13.00–13.45 · Paydos: 19.00

| Saat | Plan ve diyalog | Teknik notlar | Sanat / kostüm |
| --- | --- | --- | --- |
| 07.00–08.30 | HAZIRLIK FİLM 1: <başlık> | | |
| 08.30–08.50 | [1A] <plan tarifi>. Defne: "<replik>" | Kamera sabit | 1. kostüm, tablet, telsiz |
| 13.00–13.45 | YEMEK ARASI | | |

Cast: <isim / rol listesi>

2. ünite (drone): <gün içinde çekilecek packshot ve beauty planları>

## Gün 2
...

## Açık sorular

- [ ] <soru>
```

Kurallar:
- Saat sütunu `SS.DD–SS.DD` biçiminde (nokta ile, araya tire).
- HAZIRLIK, YEMEK ARASI, TAŞINMA blokları da tabloda satırdır; "Plan ve diyalog" sütunu bu kelimelerle başlar.
- Çekim slotunun planı köşeli parantez içinde breakdown sahne numarasıyla başlar: `[1A]`, birden fazlaysa `[2B, 2C]`.

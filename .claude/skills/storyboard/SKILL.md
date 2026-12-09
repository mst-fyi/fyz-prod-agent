---
name: storyboard
description: Senaryodan ya da akıştan kare kare storyboard üretir. Önce kare listesini, karakter kartlarını ve her kare için görsel promptunu yazar, sonra görselleri üretir ve fyz.fyi storyboard formatında (siyah zemin, turuncu başlık, sayfa başına 6 numaralı kare, altında diyalog) PDF'e dizer. "Storyboard çıkar", "storyboard'u hazırla", "kareleri üret" dendiğinde ya da yeni bir senaryo geldiğinde breakdown'dan sonra kullan.
argument-hint: "[proje adı]"
---

# Storyboard

Amaç: senaryoyu reji, ajans ve müşterinin aynı şeyi görmesini sağlayan bir görsel plana çevirmek. Storyboard akışla aynı kare numaralarını kullanır; akıştaki her çekim slotu storyboard'daki bir ya da birkaç kareye karşılık gelir.

Format örneği: `ornekler/storyboard/Toyota_RAV4_Stb.pdf`. Görsel dil ve prompt kuralları: [stil.md](stil.md).

## Adımlar

1. **Girdiyi oku.** `hafiza/projeler/<proje>/senaryo.txt` ve `breakdown.md`. Akış varsa `akis-v<N>.md` dosyasının son versiyonu.
2. **Karakter kartlarını yaz.** Senaryodaki her karakter ve ürün için tek bir sabit görünüm tarifi: yaş, saç, gözlük, kıyafet, elindeki nesneler. Kartlar `hafiza/projeler/<proje>/storyboard/kareler.json` içindeki `karakterler` bölümüne girer. Her karede aynı tarif kullanılır; bu, karakterlerin kareden kareye aynı görünmesini sağlar. Görsel üretim aracı referans görsel kabul ediyorsa önce her karakter için bir karakter sayfası üret ve sonraki karelerde referans olarak ver.
3. **Kareleri çıkar.** Her film için kare listesi. Bir kare = bir plan. Kural:
   - Her diyalog değişimi ya da kamera açısı değişimi yeni bir kare.
   - Ürün özelliğini gösteren her an (ekran, uyarı, sensör) ayrı bir insert karesi.
   - Her filmin son karesi packshot ve süper.
   - Her kare breakdown'daki sahne numarasını taşır (`sahne` alanı).
4. **Her karenin alanlarını doldur** (`kareler.json` yapısı için [stil.md](stil.md)): `no`, `sahne`, `plan`, `rec`, `karakterler`, `tarif` (Türkçe, insanlar için), `prompt` (İngilizce, görsel model için), `metin` (diyalog ya da süper, senaryodan birebir).
5. **Promptları dışa aktar ve panoyu bas:**
   `python3 .claude/skills/storyboard/scripts/pano.py hafiza/projeler/<proje>/storyboard/kareler.json`
   Bu komut kontrolleri çalıştırır, `promptlar.md` dosyasını yazar ve `storyboard.pdf` dosyasını üretir. Görseli henüz olmayan karelerin yerine tarif kutusu koyar.
6. **Görselleri üret.** Her karenin tam promptu `promptlar.md` içinde. Görseller `storyboard/gorseller/<film>-<kare>.png` adıyla kaydedilir (örnek: `1-01.png`). Görsel üretim aracı bağlandığında bu adım otomatik çalışır; bağlanmadıysa promptlar mevcut araca elle yapıştırılır. Ardından 5. adımdaki komutu tekrar çalıştır.
7. **Kontrol et ve sun.** Script'in uyarılarını gider. Mustafa'ya kare sayısını, görseli eksik kareleri ve senaryodan yorumladığın planları söyle.

## Bitmiş storyboard şunları sağlar

- Breakdown'daki her sahne en az bir karede var (script kontrol eder).
- Her karede diyalog ya da süper var; sessiz karelerde `metin` "—".
- Karakterler bütün karelerde aynı kartla tarif edilmiş; karakter kartında olmayan bir karakter karede geçmiyor (script kontrol eder).

## Kurallar ve nedenleri

- **Diyaloğu değiştirme.** `metin` senaryodan birebir alınır. Storyboard müşteriye gidebilir; değişen bir kelime onay sürecini bozar.
- **Kamera kendisine konuşan karakter = REC arayüzü.** Karakter kameraya, vlog çeker gibi konuşuyorsa kare `rec: true` olur ve prompta kayıt arayüzü eklenir. fyz.fyi formatında bu, anlatıcı karakterin bakış açısını gösterir.
- **Gerçek kişileri çizme.** Oyuncular seçilmiş olsa bile görsel promptlarında gerçek kişi isimleri kullanılmaz; karakter kartındaki tarif kullanılır.
- **Ürün doğru görünmeli.** Ürün kartı müşterinin verdiği model ve renkle yazılır; emin değilsen açık soru olarak sor.

## Görsel üretimi (OpenAI Images API)

- Script: `scripts/gorsel.py <kareler.json>`. Eksik kareleri üretir, `gorseller/<film>-<kare>.png` olarak kaydeder; sonra `pano.py` PDF'i görsellerle yeniden basar.
- Önce `--deneme` ile kaç görsel üretileceğini ve promptları göster; Mustafa onaylayınca gerçek çalıştır (API ücretli).
- Model: taslak için `gpt-image-2.6-flare` (varsayılan), son pano için `--model gpt-image-2.6-sunburst --kalite high`.
- Anahtar: depo kökündeki `.env` dosyasında `OPENAI_API_KEY=` satırı (örnek: `.env.ornek`). `.env` gitignore'da. Anahtarı sohbete yapıştırtma, log'a yazma.
- Tek kareyi yeniden üretmek: `--sadece 1-03 --yeniden`.

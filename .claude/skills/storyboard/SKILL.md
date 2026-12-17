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

## Görsel üretimi (Higgsfield, GPT Image 2.6)

Görseller şirketin Higgsfield hesabından, Higgsfield bağlantısıyla (`mcp__Higgsfield__*` araçları) üretilir. Ayrı OpenAI hesabı ya da anahtar gerekmez. Karar: `hafiza/kararlar/2026-12-17-storyboard-higgsfield.md`.

1. **Fiyatı göster, onay al.** `estimate_image_cost` ile üretilecek kare sayısının toplam kredisini sor; Mustafa'ya kare sayısı + toplam kredi + kalan bakiye (`balance`) olarak göster. "Evet" demeden üretme (krediler şirketin).
2. **Üret.** `generate_image_batch` ile 12'lik gruplar halinde. Her istek:
   `model: gpt_image_2_6`, `quality: medium`, `resolution: 1k`, `aspect_ratio: 16:9`, `use_case: film_story`, `prompt`: `promptlar.md`'deki tam prompt (stil + karakter kartları + kare promptu). `index` olarak kare sırasını ver ve kare numarasıyla eşleştir.
3. **Bekle ve göster.** `jobs_wait` (en fazla 12 iş, 15 sn), tamamlanınca bütün işleri tek bir `show_generation_by_ids` ile Mustafa'ya göster. Başarısız ya da `nsfw`/`ip_detected` dönen kareleri listele; prompt'u düzeltip yalnızca onları yeniden üret.
4. **İndir ve diz.** Her işin `result_url`'ini `storyboard/gorseller/<film>-<kare>.png` adıyla indir (`curl -o`). Sonra `pano.py` ile PDF'i yeniden bas. İndirme için ortamın izinli alan adlarında `d8j0ntlcm91z4.cloudfront.net` olmalı; erişim reddedilirse Mustafa'ya bunu söyle ve görselleri Higgsfield'da bırak.
5. **Tek kareyi yeniden üretmek** yine 1 kare fiyatıdır; Mustafa'ya söyleyerek yap.

Maliyet (17 Ara 2026): kare başı 1 kredi, 40 karelik storyboard ≈ 40 kredi. Ucuz modeller (Z Image 0,15 kredi) denendi; kalite yetersiz bulundu.

Yedek yol: `scripts/gorsel.py` doğrudan OpenAI API'si ile çalışır (anahtar ve api.openai.com erişimi gerekir); Higgsfield kullanılamazsa.

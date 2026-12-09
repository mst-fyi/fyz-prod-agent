---
name: departman-brief
description: Breakdown, akış ve storyboard'dan dış ekiplere ve tedarikçilere (casting ajansı, kostüm, mekan/lokasyon, sanat, araç) gönderilecek brief'leri yazar. "Cast brief'i çıkar", "kostüm brief'i", "mekan brief'i", "brief'leri hazırla" dendiğinde ya da akış onaylandıktan sonra, Notion'a görev açılmadan önce kullan.
argument-hint: "[proje adı] [brief türleri: cast, kostum, mekan, sanat, arac]"
---

# Departman brief'leri

Amaç: her dış ekibin işe başlamak için ihtiyaç duyduğu her şeyi tek bir belgede, onların dilinde vermek. İyi bir brief, ekipten gelen ilk soruların cevabını önceden içerir; kötü bir brief bir gün kaybettirir.

Girdi: `breakdown.md`, son `akis-v<N>.md`, `storyboard/kareler.json` (karakter kartları) ve `senaryo.txt`.
Çıktı: `hafiza/projeler/<proje>/briefler/<tur>-brief.md`. Şablonlar ve zorunlu başlıklar: [sablon.md](sablon.md).

## Adımlar

1. **Hangi brief'ler gerekiyor?** Breakdown'daki departman ihtiyaçlarına bak. Casting, Kostüm ve Lokasyon her projede vardır; Sanat, Araç ve diğerleri ihtiyaç varsa yazılır.
2. **Her brief'i kendi şablonuyla yaz.** Bilgiyi breakdown ve akıştan al, karakter tariflerini storyboard karakter kartlarından al. Aynı bilgi bütün brief'lerde aynı olmalı (tarih, lokasyon, karakter yaşı).
3. **Alıcının bilmesi gerekeni yaz, fazlasını değil.**
   - Senaryonun tamamını gönderme; proje özeti ve ilgili sahneler yeterli. Senaryo gizlidir.
   - Bütçe ve ücretleri yazma; Mustafa ayrıca konuşur.
   - Müşteri adı yazılır mı? Bilmiyorsan "Açık sorular"a ekle; varsayılan olarak "otomotiv markası" yaz.
4. **Bilinmeyeni uydurma.** Tarih, saat, teslim günü bilinmiyorsa `[?]` yaz ve brief'in sonundaki "Gönderilmeden önce doldurulacaklar" listesine ekle.
5. **Kontrol:** `python3 .claude/skills/departman-brief/scripts/kontrol.py hafiza/projeler/<proje>/briefler/`
6. **Mustafa'ya sun.** Brief'ler TASLAKTIR; gönderen her zaman Mustafa'dır. Onaylanan brief'ler Notion'da ilgili departmanın ana görevine bağlanır ("Casting brief'i gönderildi → aday listesi bekleniyor").

## Kurallar ve nedenleri

- **Çocuk oyuncu varsa** cast brief'inde ayrı bir bölüm: veli onayı, çalışma saatleri, refakatçi. Ajans aday seçerken buna göre filtreler.
- **Kostümde ürünle çakışma:** ürünün rengi ve kamera açısından sorun yaratacak ince çizgili desenler (moire) kaçınılacaklar listesine girer. Logolu ve markalı kıyafet girmez.
- **Mekan brief'i görüntü kadar lojistik de içerir:** araç erişimi, ekip ve araç parkı, güneş yönü, ses, elektrik, tuvalet. Keşif fotoğrafları için hangi açıların istendiğini yaz.
- **Her brief bir teslim tarihi ister.** Ekip ne zaman ne teslim edeceğini bilmeli; tarih yoksa `[?]`.

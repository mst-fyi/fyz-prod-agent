---
name: senaryo-breakdown
description: Yönetmenden ya da ajanstan gelen reklam senaryosunu sahne sahne ve departman bazlı prodüksiyon ihtiyaçlarına ayırır; riskleri, izinleri ve açık soruları çıkarır. "Senaryoyu breakdown'la", "bu senaryonun ihtiyaçlarını çıkar", "yeni senaryo geldi" dendiğinde ya da bir senaryo dosyası (Word, PDF, metin) verildiğinde kullan.
argument-hint: "[senaryo dosyası ya da proje adı]"
---

# Senaryo breakdown

Amaç: prodüktörün senaryoyu okuyup kafasında yaptığı ihtiyaç listesini eksiksiz ve kontrol edilebilir bir belgeye dökmek. Bu belge çekim planının, departman brief'lerinin ve Notion görevlerinin kaynağıdır; burada atlanan bir kalem sonraki bütün adımlarda da eksik kalır.

## Adımlar

1. **Senaryoyu al.** Word ise metne çevir (`pandoc dosya.docx -t plain`). Metni `hafiza/projeler/<proje-adi>/senaryo.txt` olarak kaydet. Proje klasörü yoksa aç ve bir `INDEX.md` oluştur.
2. **Hafızaya bak.** `hafiza/hafiza.md`, projenin `INDEX.md` dosyası ve `ornekler/` klasöründeki gerçek fyz.fyi breakdown'ları.
3. **Baştan sona bir kez oku, sonra sahnelere ayır.** Sahne = lokasyon, zaman ya da araç durumu (park / hareket / arazi) değiştiğinde yeni satır. Aynı mekânda sürekli akan diyaloglar tek satırdır. Insert ve packshot'lar ayrı satırdır, çünkü ayrı bir ünitede çekilebilirler.
4. **Her sahne için yedi sütunu doldur** (şablon: [sablon.md](sablon.md)). Senaryoda yazmayanı uydurma; yorum yaptıysan "Özet ve varsayımlar" bölümüne yaz.
5. **Departman ihtiyaçlarını çıkar.** [departmanlar.md](departmanlar.md) dosyasındaki her departmanı tek tek düşün. İhtiyaç yoksa başlığın altına "Gerekmiyor" yaz; başlığı silme. Bu liste freelance ekiplere gidecek brief'lerin ham hali.
6. **Risk kontrol listesini doldur.** [risk-listesi.md](risk-listesi.md) dosyasındaki her kategori için Var ya da Yok yaz. Var ise etkiyi, önerilen çözümü ve sorumluyu yaz. Yok ise neden yok olduğunu bir cümleyle söyle.
7. **Açık soruları topla.** Senaryodaki tutarsızlıklar, eksik bilgiler, müşteri teyidi gereken ürün özellikleri. Her biri `- [ ]` ile başlayan bir satır.
8. **Kaba gün tahmini ver.** Sahneleri lokasyona ve araç durumuna göre grupla, kaç gün gerektiğini ve gerekçesini yaz. Detaylı plan `cekim-plani` skill'inin işi.
9. **Belgeyi kaydet:** `hafiza/projeler/<proje-adi>/breakdown.md`.
10. **Kontrolü çalıştır:** `python3 .claude/skills/senaryo-breakdown/scripts/kontrol.py hafiza/projeler/<proje-adi>/breakdown.md`. KIRMIZI çıkan her maddeyi düzelt ve tekrar çalıştır. Hepsi YEŞİL olmadan Mustafa'ya sunma.
11. **Mustafa'ya sun.** En kritik 3 riski ve açık soru sayısını söyle. Projenin `INDEX.md` dosyasını güncelle.

## Bitmiş breakdown şunları sağlar

- Kontrol script'i bütün maddelerde YEŞİL.
- Her filmin her sahnesi tabloda; senaryoda geçen her karakter en az bir sahnenin Cast sütununda.
- Senaryoda geçen her nesne (tablet, pusula, balon...) Props sütununda ve Sanat departmanı listesinde.
- Ürün özelliği ya da iddia içeren her replik risk listesinde "Ürün iddiaları" satırında anılmış.

## Kurallar ve nedenleri

- **Uydurma, işaretle.** Senaryo "kadranda uyarı ışığı yanar" diyorsa bunun sette tetiklenip tetiklenemeyeceğini bilmiyorsun. "Post'ta ekran değişimi gerekebilir, müşteriyle teyit" yaz. Yanlış bir kesinlik, prodüktöre doğru bir sorudan daha pahalıya gelir.
- **Çocuk oyuncu her zaman risk listesine girer.** Çalışma saatleri günlük planı doğrudan kısaltır ve gün sayısını değiştirir.
- **Hareket halindeki araçta oyuncu varsa** low loader, process trailer ya da kontrollü düşük hız seçeneklerini yaz. Araçta çocuk varken dublör ya da yakın kaçış sahnesi aynı çekimde yapılmaz; ayrı ünite öner.
- **Kamera notlarını ciddiye al.** "Her replik karşı açıdan da çekilecek" gibi bir not iki kamera ya da iki kat çekim süresi demektir; gün tahminini etkiler.
- **Markalara dikkat.** Senaryodaki meyve suyu, tablet, bisiklet gibi nesneler markasız olmalı; Sanat ve risk listesine not düş.

## Daha önce yapılan hatalar

(Mustafa'nın düzeltmeleri buraya tarihli olarak eklenir.)

- 2026-12-08: Senaryoda konuşmacı adı ile replik sahibi tutmuyordu ("Duygu yandan konuşur" / replik Defne'nin). Bu tür tutarsızlıklar sessizce düzeltilmez, açık soru olur.

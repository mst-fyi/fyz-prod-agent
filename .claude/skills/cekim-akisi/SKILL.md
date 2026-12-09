---
name: cekim-akisi
description: Senaryodan ve breakdown'dan fyz.fyi'nin set programı (call sheet) formatında gün gün çekim akışı çıkarır; bu akış reji ekibine teslim edilen tek kaynak belgedir. "Akışı çıkar", "set programı hazırla", "call sheet yap", "çekim planı" dendiğinde ya da breakdown onaylandıktan sonra kullan.
argument-hint: "[proje adı]"
---

# Çekim akışı

Amaç: senaryo ile set arasındaki kopukluğu kapatmak. Akış prodüksiyonun hazırladığı ve reji ekibine teslim ettiği **tek kaynak belgedir**. Reji değişiklik isterse yeni bir akış yazılmaz; bu belgenin yeni versiyonu çıkarılır ve neyin etkilendiği gösterilir. Bu yüzden akış hem reji ekibinin okuyacağı kadar net hem de prodüksiyonun bütün ihtiyaçlarını taşıyacak kadar eksiksiz olmalı.

## Girdi

- `hafiza/projeler/<proje>/breakdown.md` (yoksa önce `senaryo-breakdown` skill'ini çalıştır)
- `hafiza/projeler/<proje>/senaryo.txt`
- Format örnekleri: `ornekler/call-sheet/` (fyz.fyi'nin gerçek set programları)

## Adımlar

1. **Lokasyonu topla.** Önce sor: bütün sahneler tek bir kontrollü lokasyonda (site, kampüs, özel arazi) çekilebilir mi? Farklı ev önleri, sokaklar, bahçeler ayrı lokasyon gibi kullanılabilir. Site içi yollar kapalı yol izni ihtiyacını ortadan kaldırabilir. Gerçekten ayrı lokasyon gereken sahneleri (orman, arazi, manzara) günün sonuna, taşınma bloğuyla koy.
2. **Riskli sahneleri hafiflet.** Breakdown'daki her riskli sahne için iki çözüm yaz: ağır çözüm (low loader, dublör, kapalı yol) ve hafif çözüm (drone planı, kadran ve head-up display insert'i, illüstrasyon ya da post). Akışa hafif çözümü koy, ağır çözümü "Teknik notlar"a alternatif olarak yaz. Kararı reji ve prodüktör verir.
3. **Günleri kur.** Kurallar ve standart saatler için [sablon.md](sablon.md). Özetle:
   - Çocuklu sahneler günün ilk yarısına.
   - Aynı kostümle çekilen sahneler arka arkaya; her film bloğunun başında kostüm değişimi.
   - Her filmin önünde bir "HAZIRLIK" bloğu (ilk film 30–45 dk, sonrakiler 15–30 dk).
   - Çekim slotları 10–20 dakikalık; her slot bir plan ya da bir diyalog grubu.
   - Araç içi insert'ler ve ekran planları ayrı bir blokta, oyuncu gerektirmiyorsa el dublörüyle.
   - Drone ekibi packshot ve beauty planlarını gün içinde 2. ünite olarak çeker; ana akışa slot olarak yazılmaz, ayrı bölümde belirtilir.
   - Açık hava, manzara ve arazi planları gün batımından önceki son 1–1,5 saate.
4. **Her slotu doldur.** Saat · Plan ve diyalog · Teknik notlar · Sanat/kostüm. Diyalogları senaryodan birebir al. Storyboard karesi yoksa planı tek cümleyle tarif et ("Defne kameraya konuşur, arkada bagajı açık RAV4").
5. **Bilinmeyeni uydurma.** Tarih, gün doğumu ve batımı, hava, ekip isimleri bilinmiyorsa `[?]` yaz ve "Açık sorular" bölümüne ekle.
6. **Kaydet:** `hafiza/projeler/<proje>/akis-v<N>.md`. İlk versiyon v1. Önceki versiyonları asla değiştirme.
7. **Kontrol et:** `python3 .claude/skills/cekim-akisi/scripts/kontrol.py hafiza/projeler/<proje>/akis-v<N>.md`. KIRMIZI varsa düzelt.
8. **Kapsam kontrolü:** breakdown'daki her sahne numarası akışta en az bir slotta geçmeli. Kontrol script'ine breakdown'ı ikinci argüman olarak ver.
9. **Mustafa'ya sun:** gün sayısı, her günün yükü, hafif çözüme çevrilen riskli sahneler ve açık sorular. Onaydan sonra reji ekibine teslim edilecek versiyon budur. Projenin `INDEX.md` dosyasına hangi versiyonun teslim edildiğini yaz.

## Bitmiş akış şunları sağlar

- Kontrol script'i bütün maddelerde YEŞİL: slotlar çakışmıyor, kayıt ve paydos arasında, yemek arası var, breakdown'daki her sahne akışta.
- Reji ekibi akışı okuyunca hangi saatte nerede, hangi oyuncuyla, hangi kostümle, hangi ekipmanla ne çekileceğini başka bir belgeye bakmadan bilebiliyor.

## Daha önce yapılan hatalar

- 2026-12-08: Breakdown'da Toyota için 3,5 gün tahmin edildi; gerçek iş tek sitede 2 günde çekildi. Neden: lokasyon toplama ve riskli sahnelerin drone/insert ile hafifletilmesi düşünülmemişti. Adım 1 ve 2 bu yüzden var.

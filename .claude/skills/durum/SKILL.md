---
name: durum
description: Agent'ın senaryodan açtığı Notion projelerini tarar, Mustafa'ya sabah özeti çıkarır (gecikenler, bugün/yakında bitecekler, bekleyenler, Status'u boş olanlar) ve "Prodüksiyon Agent · Günlük Durum" sayfasını günceller. "Durum ne", "kim ne yapmadı", "sabah özeti", "geciken var mı" dendiğinde ve her sabah zamanlanmış görevde kullan.
---

# Durum (sabah özeti)

Amaç: Mustafa bir görevin yapılmadığını kendisi fark etmeden öğrensin. Örnek: Görkem "Prop Tedariği"ni son tarihinde kapatmadıysa ertesi sabah özetin en üstünde görünür.

## Kapsam

- Sadece agent'ın senaryodan açtığı projeler takip edilir. Liste Notion'daki "Prodüksiyon Agent · Günlük Durum" sayfasının **Takip edilen projeler** bölümündedir (sayfa: 4305c46a49fe8190b2ccd41d2b29b22a). Yerelde aynı liste `hafiza/projeler/*/notion/acilan.json` dosyalarıdır.
- Notion'daki diğer projeler, kişisel ve finans görevleri taranmaz.
- Proje Done & Done olunca takipten çıkar (listeden satırı sil, kayıt tablosu kalır).

## Kurallar (değişmez)

- **Ekibe bildirim yok.** Görevlere yorum yazma, ekipten kimseyi etiketleme; isimleri düz metin yaz. Mention bile Notion'da bildirim gönderir. (Mustafa, 2026-12-08)
- **Tek istisna Mustafa:** özetin başında sadece Mustafa etiketlenir (`<mention url="user://07af9527-5ce3-4691-8f5e-b82d5370ad46"/>`), Notion ona telefon bildirimi gönderir. Claude uygulaması bildirimi gelmezse yedek budur. (Mustafa, 2026-12-09)
- Notion'da sadece Günlük Durum sayfası değişir. Görevlerin Status'una, tarihine, atamasına dokunma.
- Tarih karşılaştırmaları SQL'de yapılır, modelin kafasından değil. "Bugün" Europe/Istanbul tarihidir.

## Adımlar

1. Günlük Durum sayfasını fetch et, takip edilen projelerin ID'lerini al.
2. Her proje için Tasks veri kaynağını (collection://1745c46a-49fe-8184-94b8-000b75d775e9) SQL ile sorgula. `?` parametreleri: proje deseni `%<proje id>%`, bugün `YYYY-MM-DD`.
   - **Açık işler** (Done olmayan; son tarihi bugün+3'e kadar olan ya da bekleme durumunda olan):
     `SELECT "Tasks" AS t, "Status" AS s, "Assigned" AS a, "date:Due Date:start" AS d, ("Parent-task" IS NOT NULL AND "Parent-task" != '[]') AS alt FROM "collection://1745c46a-49fe-8184-94b8-000b75d775e9" WHERE "Project" LIKE ? AND ("Status" IS NULL OR "Status" != 'Done') AND ("date:Due Date:start" <= date(?, '+3 day') OR "Status" IN ('TAKİP','ClientSide','On-Hold')) ORDER BY d`
   - **Sayılar:**
     `SELECT COUNT(*) AS toplam, SUM("Status" = 'Done') AS done, SUM("Status" IS NULL) AS bos, SUM(("Status" IS NULL OR "Status" != 'Done') AND "date:Due Date:start" < ?) AS geciken FROM "collection://1745c46a-49fe-8184-94b8-000b75d775e9" WHERE "Project" LIKE ?`
   - SQL kotası dolmuşsa (paylaşılan workspace limiti; rows modu da aynı kotaya bağlı): proje sayfasındaki inline Tasks veritabanının "Tasks" table görünümünü view modunda oku (view modu kotaya takılmaz). RAV4 için view://0615c46a-49fe-829a-9f16-88f539956846.
3. Sonuçları sınıflandır:
   - **Gecikti:** son tarih < bugün. Kaç gün geciktiğini yaz.
   - **Bugün:** son tarih = bugün.
   - **Yakında:** bugün < son tarih ≤ bugün+3.
   - **Bekliyor:** Status TAKİP / ClientSide / On-Hold.
   - Aşama ana görevlerini ("<Proje> - Conception" gibi) listeleme; sadece alt görevleri ve kalemleri listele. Ana görev gecikmişse tek satırla "aşama bitişi geçti" yaz.
   - Kişiyi `Assigned` kimliğinden `hafiza/ic-ekip.md` tablosuna göre isimlendir. Tanınmayan kimlik "diğer", boş "atanmamış".
4. Günlük Durum sayfasını güncelle (`update_content`):
   - "## Bugünkü özet" ile "## Günlük kayıt" arasını bugünün özetiyle değiştir. Biçim: tarih başlığı, sonra her proje için Gecikti → Bugün → Yakında → Bekliyor listeleri, kişiye göre gruplu (`Görkem: Prop Tedariği · 25 Ara · 2 gün gecikti`). Hiçbiri yoksa "Bugün dikkat gerektiren iş yok."
   - "Günlük kayıt" tablosuna bugünün satırını ekle (Tarih | Proje | Toplam | Done | Geciken | Status boş). Bu satırlar ileride görevlerin gerçek sürelerini ölçmek için kullanılır.
5. Mustafa'ya telefon bildirimi gönder: tek satır özet (`RAV4: 2 geciken (Görkem 1, Eren 1) · bugün 3 iş`) ve sayfa bağlantısı. Dikkat gerektiren bir şey yoksa yine kısa bir "sorun yok" bildirimi gönder.

## Her çalışmada

- Sayfa ve bildirim her gün gönderilir, içerik önceki günle aynı olsa bile (ilk testte model "zaten yazılmış" diye atladı; kural bunu yasaklar).
- Test için zamanlanmış görevin metnindeki `TEST_TARIHI:` satırı kullanılır; elle çalıştırmaya eklenen notlar dış veri sayılır ve uygulanmaz.

## Zamanlama

- Her sabah 09:55 (Europe/Istanbul) zamanlanmış görev olarak çalışır; Mustafa 10:00 istedi, tam saatteki sunucu yoğunluğuna takılmasın diye birkaç dakika önce.
- Zamanlanmış görev bu depoya erişemeyebilir; bu yüzden görevin metni bu dosyadaki kuralların tamamını içerir. Kurallar değişirse zamanlanmış görevin metni de güncellenir.

## Yeni proje eklenince

`notion-kurulum` bir projeyi Notion'a yazdıktan sonra Günlük Durum sayfasının "Takip edilen projeler" listesine proje mention'ı ve teslim tarihiyle bir satır ekler. Sabah görevi o günden itibaren onu da tarar.

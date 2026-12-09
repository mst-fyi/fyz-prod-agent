# Notion geçmişi analizi (2026-12-08)

Kaynak: Tasks veritabanının tamamı ve Projects'in SQL sorgusu (681 görev, Ocak 2025 – Aralık 2026) ve Projects listesi. Agent'ın açtığı [TEST] Toyota RAV4 projesi (69 görev) sayılardan çıkarıldı.

## Genel tablo
- 681 görevin 409'u bir projeye bağlı (test hariç 340), 272'si projesiz (kişisel / ofis işleri; bunların 115'inin Status'u boş, 42'si atanmamış).
- Görevler çoğunlukla proje başında tek seferde topluca açılıyor; ortalama (son tarih − açılış) süresi Bim çekimlerinde 5–11 gün, Esnaf Olan Anlar v2'de 13 gün, Google Right Now'da 12 gün.

## Görev adlandırması
- [karar 2026-12-08] Eski 🎟️ numaralı WorkFlow adlandırması (1.x PRE, 2.x PROD …) kullanılmıyor; Mustafa: "o düzen eski". Görevler aşama ana görevi + kısa başlıkla açılır.
## Done & Done projelerde kayıt yoğunluğu (SQL ile tam sayım, 2026-12-08)
- Done & Done durumunda 66 proje var (ilk sayımdaki 23, görünümün sayfalamasından eksik kalmıştı). Bunların 41'inde hiç görev yok.
- 2025 projeleri (TYT _ PRADO, Kış Olimpiyatları, Hilux GR, satış kampanyaları, HP, Google uyarlamaları, Kaizen, T-Mate, Hepsiburada …) neredeyse tamamen görevsiz: Notion o yıl yalnızca proje listesi olarak kullanılmış. Görevi olan 2025 işleri: TYT _ PRADO (🎟️ görevler, temizlendi; 1 görev kaldı), TYT_14 Şubat İçeriği (2), 🏴‍☠️ Finans (3).
- 9 projede (EVENT 37, Mobilsen Manisa, Google Chestnut, Fatih Terim, Toyota Mayıs Satış, TT IG 28 29, Google World Cup, Toyota Esnaf Olan Anlar, Chestnut) Tasks alanında aynı 11 boş, başlıksız sayfaya bağlantı var. Bunlar gerçek görev değil, şablondan kalmış kırık bağlantılar; sayımdan çıkarıldı. Gerçek görevleri 0–1.
- Gerçekten görevle takip edilen bitmiş işler: Bim 10-13 Mart Aktüel (19), Bim Bayram (10), Bim Mart Trend (9), Google Recep İvedik (8), Toyota 23 Nisan (5). Hepsi 2026.

## Görev adı sözlüğü (bitmiş projelerdeki gerçek başlıklar)
- Standart çekirdek (Bim çekimlerinde her projede aynı, "PRE | / POST |" önekiyle): Role Planning (Mustafa), Malzeme Check (Görkem), Prod Malzeme Tedariği (Görkem), Görüntülerin aktarılması (Eren), Görüntülerin arşivlenmesi (Eren), Proje kapaması (Mustafa). Agent şablonunda karşılıkları var.
- Alışveriş listesi alt görev olarak açılıyor: "PRE | Prod Tedariği" altında "Kırmızı Boya / Satın Alım", "Çivi ve Dübel / Satın Alım", "Kağıt Bant / Satın Alım"; ayrıca "Şapka", "Karton", "Eldiven lateks", "Bıçak - bıçaklık ofisten" gibi tek kelimelik kalemler.
- Takip notu görev olarak yazılıyor: "Gönderildi, revizyon bekleniyor", "15” ve 6” içerikler marka ile paylaşıldı dönüş bekleniyor", "Müşteri revleriyle beraber rev verilecek", "Arşivlendi." Bekleme durumları On-Hold / ClientSide.
- Teslim parça parça izleniyor: "İlk 5 video", "İkinci 5 video gönderildi", "Part 1 teslim", "6” ve 15” versiyonların bakılması", "16x9 ve 9x16 revize", "Videoların son kısmının kesilmesi".
- Diğer gerçek işler: "Muvafakatnamelerin basılması" (Görkem), "Müşteri alanının hazırlanması" (Görkem), "Editing" (Eren), "Görüntülerin ayıklanması" (Eren), "Çekim Günü belirlenecek", "İçerik prod. toplantısı", "Planlama Yapılması" (Mustafa), "Alamet'e arşiv devri".

## İş türüne göre kim
- Mustafa: planlama, role planning, proje kapaması, müşteri revizyon takibi, çekim günü belirleme.
- Görkem: malzeme check, prod/prop tedariği ve satın alma kalemleri, baskılar (muvafakatname, sticker, fotoğraf), müşteri alanı hazırlığı.
- Eren: görüntü aktarma, ayıklama, arşiv, basit edit, teslim parçaları.
- Rukan: versiyonlar, format revizeleri, kesimler.

## Zamanlama örüntüsü (Bim Mart çekimleri)
- Görevler çekimden ~1 hafta önce topluca açılıyor; PRE görevlerinin son tarihi çekimden 0–1 gün önce.
- Görüntü aktarma: çekimden sonraki gün. Arşivleme: 1–2 hafta sonra. Proje kapaması: ~4 hafta sonra (ay sonu).

## Proje kapanırken açık kalan görevler
- Done & Done projelerde bile görevler kapanmadan kalıyor: Google Recep İvedik 8 görevin 3'ü Done; Bim 10-13 Mart 18'in 13'ü; Bim Bayram 9'un 6'sı; Toyota Aylık Library 2'nin 1'i; TT IG 28 29'un tek görevi açık.
- Proje Done & Done'a geçerken açık görevleri kapatan bir adım yok.

## Status kullanımı (projeli görevler, test hariç)
- Done 156 · boş 65 · Processing 35 · TAKİP 23 · On-Hold 15 · ClientSide 12 · Meeting 5 · Paused 3 · tekrar eden (Daily/Weekly/Monthly/Yearly) 26.
- Boş status yaygın: iş başlayınca değil, çoğu zaman hiç doldurulmuyor.

## Alan kullanımı
- Priority: hiç kullanılmamış (0 görev).
- Notes: 7 görevde. Category: 2 görevde (finans dışında).
- Runner: ~40 görevde, çoğu projesiz ve finans görevleri.
- Due Date: projeli görevlerin ~%90'ında dolu.
- Assigned: projeli görevlerin ~%10'u atanmamış.

## Kim ne kadar atanmış (projeli görevler, test hariç)
- Mustafa 98 · Burak 72 (ağırlıkla fyz(finance)fyi) · Görkem 56 · Kaan 34 · Rukan 34 · Kerem 32 (Google işleri; Google projelerinde ACC Kerem) · Eren 31 · Ayça 17 · Nisan 10.
- 60 görev birden fazla kişiye atanmış.

## Bilinmeyen / ölçülemeyen
- "In progress'ten Done'a ne kadar sürede geçti" Notion'da sorgulanabilir bir alan olarak tutulmuyor; sadece her sayfanın değişiklik geçmişinde tek tek görülebilir. Bu yüzden ölçülemedi.
- Agent bundan sonra kendi projelerinde her sabah görev durumlarının anlık görüntüsünü kaydederse, görev başına gerçek süreler oluşur.

## Agent için çıkarımlar
1. Proje Done & Done'a geçmeden önce açık görevleri listele, kapatılmasını öner.
2. Status'u boş bırakılan görevleri sabah özetinde ayrıca göster.
3. Durum değişikliklerini günlük olarak kaydet (gerçek süre verisi için).
4. Priority alanını kullanma; ekip kullanmıyor.
5. Şablondan kalmış kırık Tasks bağlantılarını (başlıksız boş sayfalar) gerçek görev sayma.
6. Satın alma kalemlerini "<kalem> / Satın Alım" biçiminde tedarik görevinin alt görevi olarak aç.
7. Teslimleri parça ve format bazında (ilk 5 video, 6"/15", 16x9/9x16) alt görev olarak izle.

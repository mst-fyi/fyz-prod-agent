---
name: set-dosyasi
description: Onaylanmış çekim akışından sette elde takip edilen set dosyasını (fyz.fyi kimliğinde pptx) çıkarır. Her sahne bir sayfa; senaryo metni birebir, props, teknik, b team ve bir sonraki sahnenin kurulum notu. "Set dosyası çıkar", "sette takip edeceğimiz dosya", "set pptx'i" dendiğinde ya da akış onaylandıktan sonra kullan.
argument-hint: "[proje adı]"
---

# Set dosyası

Amaç: sette tek elde tutulan, sayfa sayfa çevrilen belge. Reji ve prodüksiyon hangi saatte nerede ne çekildiğini, söylenecek cümleyi, hazır olması gereken props'u ve bir sonraki sahne için neyin kurulacağını aynı sayfada görür. Akışın yerine geçmez; akışın sette okunan halidir.

## Girdi

- `hafiza/projeler/<proje>/akis-v<N>.md` (Mustafa'nın onayladığı son versiyon)
- `breakdown.md` (props, teknik, iç/dış, park/hareket)
- `senaryo.txt` ve `storyboard/kareler.json` (kare numaraları)
- Kimlik: `hafiza/kimlik.md` (Kode Mono, mavi palet, fyz(·)fyi)

## Adımlar

1. **Senaryo metnini sahnelere böl:** `sahne-metin.json` = `{ "<sahne>": [[tür, metin], ...] }`, tür `aksiyon` / `replik` / `super`. Senaryodaki her satır bir sahnede olmalı; satırı kısaltma, düzeltme, sıralamayı bozma. Aynı sayfaya katılan sahnelerin birleşik metni gerekiyorsa `sayfa-metin.json` (aynı biçim). İkisi de repoya girmez (gitignore).
2. **`set-dosyasi.json` yaz** (örnek: `hafiza/projeler/toyota-proace-fkt/set-dosyasi.json`):
   - `kunye`: 4 bilgi kartı (tarih, kahvaltı/çıkış, ilk motor, gün batımı/paydos), `akis` kartları (en çok 12: saat, ad, ne), `alt` satırları (cast, 2. ünite).
   - `sayfalar`: önce sabah bloğu (`tip: "blok"`), sonra çekim sırasıyla sahne sayfaları: `saat, yer, baslik, alt` (İç/Dış Gün · kare aralığı), `metin` (anahtar listesi; iki sahne aynı seansta ise araya `{"ayrac": "<sahne adı>"}`), `props`, `teknik`, `bteam`, `kurulum`.
   - `acik_sorular`, `ihtiyaclar` (kimden ne gelecek; sütun başına bir taraf).
3. **Bas:** `node scripts/sunum/set-dosyasi.js hafiza/projeler/<proje>`. UYARI satırı çıkarsa düzelt (metni olmayan sayfa, sağ sütuna sığmayan kutu).
4. **Kontrol et:** `slide_text.py` ile metni oku, pdf'e çevirip her sayfaya bak (taşma, üst üste binme). Senaryodaki her satır dosyada mı, bir kez daha kontrol et.
5. **Mustafa'ya gönder**; düzeltmelerini `set-dosyasi.json`'a işle, yeniden bas. Projenin `INDEX.md`'sine hangi akış versiyonundan çıktığını yaz.

## Sayfa kuralları (Mustafa'nın düzeltmeleri, 2026-12-17)

- **Çekim sırası senaryo sırasıdır.** Akışı senaryoya lineer kur; ayrı mekânda aynı seansta çekilecek sahne varsa (açılış ile senaryo içinde ona dönülen sahne gibi) onları tek sayfada birleştir, araya ayraç koy.
- **Sahne kodu yok.** Başlık anlamlı ad: "Yükleme, Smart Cargo". Teslimat sahneleri numaralı: "1. teslimat · Dar sokak". Uydurma terim yok ("soğuk açılış" gibi).
- **Insert ve kısa sahneler ayrı sayfa olmaz**, aynı anda çekildikleri ana sahnenin sayfasına katılır; ekran yazıları senaryodaki yerinde kalır.
- **Senaryo büyük ve eksiksiz**; uzun sahnede punto küçülür (11,5 → 9,5), gerekirse 2 sayfa. Props, teknik küçük.
- **Teknik = kısa notlar**: helmet rig, yaka mik, yolcu koltuğu kamera... Cümle yok. Post notu set dosyasına girmez.
- **Işık yazma**, projede ışık yoksa (Proace FKT'de yoktu). Ekipmanı Mustafa'nın verdiğinden yaz.
- **b team kutusu** yalnızca aracın bir adresten diğerine yolda olduğu sahnelere (araç takip). Ayrı insert ünitesi varsayma.
- **Kurulum şeridi**: her sahne sayfasının altında, o sahne çekilirken bir SONRAKİ sahne için hazırlanacaklar ("Yükleme için: Proace'in yanına halılar ve yorganlar taşınır"). İlk sahnenin kurulumu sabah hazırlık satırına yazılır. Senaryodaki aksiyon ve props'tan çıkar, emin olmadığını yazma.
- **Kaldırılanlar, geri ekleme**: "sıradaki" bölümü, sahne altı küçük saat satırları, cast satırı, ayrı program tablosu sayfaları, öğle yemeği sayfası.
- **Künye**: akış kartlarla (teslimatlar, yol, öğle yemeği ayrı kart, hepsi aynı mavi). Müşteri dışı işletme / yer adlarını (harita linkindeki dükkân adı gibi) dosyaya yazma; "son adres" gibi yaz.
- **Mekân ve bloklar**: başlıkta saat büyük, mekân yanında. Sabah bloğunda scout notu kimlerin gittiğiyle.
- **Fontta olmayan glif kullanma** (Kode Mono'da ↳ → ☐ ✓ yok): onay kutusu "[ ]", ok ">".

## Daha önce yapılan hatalar

- 2026-12-17: Program ayrı tablo sayfalarındaydı, sette işe yaramadı; saat ve mekân sahne sayfasına alındı.
- 2026-12-17: 1A'nın ilk senaryo satırı eksik kaldı; senaryo satırlarının hepsinin dosyada olduğu ayrıca kontrol edilir.

## Uygulama: fyz Set (2026-12-22)

Set dosyasıyla aynı veri "fyz Set" uygulamasına da girer (artifact 1298a71d-4e8f-4a5c-919a-6f6cab1b5e0e, kaynak `app/index.html`). Proje verisi `app/<proje>.json` (senaryo içerir; repoya girmez, Mustafa uygulama için onay verdi):

- `sahneler`: set-dosyasi.json sayfaları + senaryo metni + `kareler` (storyboard kareleri; üretilmiş görsel `stb/NN.jpg` olarak uygulamaya eklenir) + `unutma` maddeleri (senaryo, açık sorular ve ihtiyaçlardan; uydurma yok).
- `konumlar`: Mustafa'nın verdiği harita linkleri. Sezer Tem gibi müşteri dışı işletme adları yazılmaz.
- `notion`: projenin Notion sayfası ve Tasks görünümü (`view://…`). Görevler sekmesi bu görünümü viewer'ın Notion bağlantısıyla okur; tik = Status Done, tik kaldırma = önceki durum. Yorum ve etiket yok.
- Notion'da proje yoksa `notion-kurulum` ile açılır (takvim ve teslimler Mustafa'dan, önizleme ve onay). Proje zaten varsa (ör. ekip elle açtıysa) yenisi açılmaz, var olan bağlanır.
- `ekip`: Notion kullanıcı kimliği → ad (`hafiza/ic-ekip.md`).

# fyz.fyi Notion düzeni (gerçek projelerden, 2026-12-08)

İncelenen projeler: Esnaf Olan Anlar v2 ve v3, Toyota RAV4 Kampanyası, Bim Bayram Çekimi, QNB Konkur Çekimi, Alamet Çekimi.

## Projects
- Sorumlu prodüktör `ACC` alanında (Mustafa'nın işlerinde ACC = Mustafa). `Owner` genelde boş.
- `Status` aktif kullanılıyor: In progress, ClientSide, Paused, Done, Done & Done, Archieve, Cancelled, NEWBIZZ.
- `Stage` çoğu projede PRE'de kalmış, güncellenmiyor. `Type` ve `Dates` boş.

## Tasks: ana görevler aşama bazlı (departman bazlı değil)
- Bir prodüksiyonun ana görevleri aşamalardır: **Conception → Ön Prodüksiyon → Prodüksiyon → Post Prodüksiyon**.
- Başlık: "<Proje adı> - <Aşama>" (Esnaf Olan Anlar v2), ya da sadece aşama adı (v3).
- Aşama sorumluları: Conception → Kaan (+ Mustafa); Ön Prodüksiyon ve Prodüksiyon → Mustafa; Post Prodüksiyon → Rukan (+ Mustafa).
- Ana görevin kendi son tarihi var (aşamanın bitişi). Sayfa içerikleri boş.

## Tasks: alt görevler
- Kısa, sade başlıklar. İki tür:
  - İsim: "Ekip", "Ulaşım Planı", "Konaklama", "Offline Edit", "Online", "Teslim", "Arşiv", "Senaryo".
  - Kısa eylem: "Revize senaryo turşucuya ilet", "Yarına mekan gezisi planla", "Hava durumuna göre çekim günü takibi", "İBB ile izin süreci takip", "Disk ayarlanacak", "Bütçe onayı ve avans fatura".
- Eski projelerde (Bim) ana görev yerine önek kullanılmış: "PRE | Malzeme Check", "POST | Görüntülerin arşivlenmesi".
- **Takip notları alt-alt görev olarak yazılıyor:** "İBB ile izin süreci takip" altında "Muhammet beye ulaşıldı. Hafta içerisinde dönüş yapılacak". `Notes` ve `Updates` alanları kullanılmıyor.
- Ortak işlerde birden fazla kişi atanıyor (Offline onay: Mustafa + Rukan; Teslim: Rukan + Mustafa).

## Kim neye atanıyor
- Kaan: Conception, Senaryo.
- Mustafa: ön prodüksiyon ve prodüksiyonun neredeyse tamamı (izin, mekan gezisi, bütçe, toplantılar, çekim günü).
- Görkem: malzeme ve ekipman (Malzeme Check, Prod Malzeme Tedariği).
- Rukan: post (Offline Edit, Online, Teslim, Arşiv, disk).
- Eren: görüntülerin aktarılması ve arşivlenmesi.

## Alan kullanımı
- `Status`: iş başlayana kadar boş. Üçüncü taraf bekleniyorsa TAKİP, müşteri bekleniyorsa ClientSide, sürüyorsa Processing, durduysa Paused, bittiyse Done.
- `Priority`, `Runner`, `Notes`, `Updates`, `Category`: prodüksiyon görevlerinde kullanılmıyor.
- `Due Date`: ana görevlerde ve alt görevlerin çoğunda dolu.

## Görev ikonu
- Tasks'taki görevler `icons/arrow-up_red` (kırmızı yukarı ok) ikonuyla açılır; bu "New Task" şablonundan gelir. Agent görev açarken ikonu açıkça verir.

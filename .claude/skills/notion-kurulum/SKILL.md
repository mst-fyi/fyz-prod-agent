---
name: notion-kurulum
description: Onaylanmış breakdown, akış ve brief'lerden projenin pre-prod görev ağacını çıkarır, Mustafa'ya önizleme olarak gösterir ve onaydan sonra Notion'daki Projects ve Tasks veritabanlarına yazar. "Notion'a aç", "görevleri çıkar", "to-do'ları ata" dendiğinde ya da brief'ler onaylandıktan sonra kullan.
argument-hint: "[proje adı] [çekim tarihi] [PPM tarihi] [teslim tarihi]"
---

# Notion kurulumu

Amaç: pre-prod'un bütün işlerini tarihli ve sorumlusu belli görevler olarak Notion'a açmak. Böylece takip (`durum` skill'i) bu görevler üzerinden yapılabilir.

Notion yapısı ve değişmez kurallar CLAUDE.md'de. Özellikle: onaysız yazma yok, başkalarının projelerine dokunma yok, silme yok.

## Adımlar

1. **Takvimi Mustafa'ya sor. Her zaman, her projede.** Tarihleri hiçbir zaman varsayma, senaryodan ya da eski projelerden çıkarma, "test için" bile uydurma. Şunları tek mesajda sor:
   - Pre-prod başlangıcı
   - PPM tarihi
   - Çekim günleri (ilk ve son)
   - Offline teslimi
   - Color teslimi
   - Online teslimi
   - Final teslim
   - **Teslim listesi:** her çıktının adı, süresi, formatı/oranı ve kanalı (örnek: "Film 1 Defne · 30" · 16x9 · TV", "Film 1 kısa · 15" · 9x16 · Reels"). Teslimleri senaryodan ya da eski işlerden çıkarma; Mustafa yazar.
   Cevap gelmeden 2. adıma geçme. Eksik bir tarih ya da teslim varsa onu tekrar sor. Teslim listesini `hafiza/projeler/<proje>/teslimler.md` dosyasına "## Teslimler" başlıklı tabloyla yaz (Çıktı | Süre | Format | Kanal). Dosya yoksa `plan.py` durur.
2. **Planı üret:**
   `python3 .claude/skills/notion-kurulum/scripts/plan.py hafiza/projeler/<proje> --preprod YYYY-MM-DD --ppm YYYY-MM-DD --cekim YYYY-MM-DD --cekim-son YYYY-MM-DD --offline YYYY-MM-DD --color YYYY-MM-DD --online YYYY-MM-DD --teslim YYYY-MM-DD --ad "<Notion'daki proje adı>"`
   Script, verilen takvimin tutarlı olduğunu da kontrol eder (pre-prod < PPM < çekim < offline < color < online < teslim) ve pre-prod başlangıcından önceye düşen görevleri uyarı olarak listeler.
   Script [gorev-sablonu.json](gorev-sablonu.json) içindeki görevleri tarihlere göre geriye doğru planlar. Görevler iki türdür:
   - **Sabit görevler** (`kosul` boş): her projede açılır. Bütçe, PPM, call sheet, sözleşmeler, sigorta, ses miksi, QC, Paraşüt, post mortem gibi.
   - **Senaryoya bağlı görevler** (`kosul` dolu): sadece breakdown'daki risk tablosunda o kategori "Var" ise açılır. Çocuk oyuncu → veli muvafakatnamesi ve pedagog; araç → araç talebi ve teslimi; dış ses → VO kaydı; drone → uçuş izni; gece, hayvan, dublör, marka/telif, ekran/VFX, hava durumu. Kategoriler `senaryo-breakdown/risk-listesi.md` dosyasındadır; yeni bir kategori oraya ve şablona birlikte eklenir.
   Senaryoya bağlı her görevin `neden` alanına breakdown'daki açıklama ve önerilen çözüm yazılır; Notion'da görev sayfasının içeriği olur. Atlanan görevler önizlemede "Bu projede gerekmediği için eklenmeyenler" başlığı altında listelenir, Mustafa bir görevi geri istemek isterse oradan görür.
3. **Projeye özel görevleri ekle.** Breakdown'daki açık sorular ve riskler şablonda yoksa, ilgili departmanın altına ekle ve önizlemede ayrıca işaretle.
4. **Önizlemeyi göster.** `notion/onizleme.md` dosyasını Mustafa'ya göster: departman, sorumlu, son tarih, öncelik. "Evet" demeden 5. adıma geçme.
5. **Notion'a yaz** (sadece onaydan sonra). Yapı fyz.fyi'nin kendi düzenidir, ayrıntısı `hafiza/notion-duzeni.md`:
   - Projects'e proje sayfası, **varsayılan şablonla** (`template_id` = Project Temp, 1835c46a49fe8090b19ecbeabc90fce8): şablon sayfaya "Project tasks" görünümünü, Output / Teslim tablolarını ekler (eski 🎟️ WorkFlow listesi şablondan kaldırıldı). Özellikler: `Project name`, `ACC` = Mustafa, `Status` = In progress, `Stage` = PRE, `Dates` = pre-prod başlangıcından teslime. `Owner` ve `Type` boş kalır.
   - Tasks'a 4 aşama ana görevi: "<Proje adı> - Conception", "- Ön Prodüksiyon", "- Prodüksiyon", "- Post Prodüksiyon". `Project`, `Assigned` (aşama sorumluları), `Due Date` (aşama bitişi).
   - Her işi kendi aşamasının alt görevi olarak aç: kısa başlık, `Parent-task`, `Project`, `Assigned`, `Due Date`. `Status`, `Priority`, `Notes`, `Runner` boş kalır.
   - Her görev (ana ve alt) `icon` = `icons/arrow-up_red` ile açılır. Bu, Tasks'ın varsayılan "New Task" şablonunun (1745c46a49fe81a3b60de2704f58ca03) verdiği tek şeydir; API ile açılan sayfalara şablon kendiliğinden uygulanmadığı için ikonu açıkça ver.
   - Alt görev ID'lerini `acilan.json` içinde aşama bazında (`alt_gorevler`) tut; sonradan toplu güncelleme bu listeyle yapılır.
   - `neden` alanı dolu görevlerin sayfa içeriğine o metni yaz.
   - `alt_gorevler` dolu görevlerin her kalemini o görevin alt görevi olarak aç (`Parent-task` = görev, aynı `Project`, `Assigned`, `Due Date`; kalemin `not` metni sayfa içeriği). Props kalemleri "<nesne> / Satın Alım" adıyla Prop Tedariği altına, teslimler Teslim altına açılır. Proje sayfasındaki "Output / Teslim Çıktıları" (Video satırında toplam adet) ve "Teslim listesi" tablolarını da `teslimler.md`'den doldur, her satır Durum = Planlandı. Ekip satın alma ve teslim parçalarını böyle izliyor (`hafiza/notion-gecmis-analizi.md`).
   - Brief görevlerinin (`brief` alanı dolu olanlar) sayfa içeriğine ilgili brief'in metnini ekle; görevi açan kişi brief'i orada görür.
   - `Category`, `Muhasebe`, finans ilişkileri ve `PARAŞÜT` / `SERVER` alanlarına dokunma.
   - Takipte (`durum` skill'i) gelişmeler, ekibin yaptığı gibi ilgili görevin altına alt görev olarak yazılır ("Muhammet beye ulaşıldı, hafta içi dönüş yapılacak").
6. **Takibe ekle.** "Prodüksiyon Agent · Günlük Durum" sayfasının (4305c46a49fe8190b2ccd41d2b29b22a) "Takip edilen projeler" listesine `- <mention url="<proje url>"/> · teslim <tarih>` satırını ekle. `durum` skill'i ertesi sabahtan itibaren projeyi tarar.
7. **Kaydet.** Açılan sayfaların URL'lerini `hafiza/projeler/<proje>/notion/acilan.json` dosyasına yaz. `durum` ve `revizyon-analizi` skill'leri bu dosyayı kullanır. Projenin `INDEX.md` dosyasına Notion proje bağlantısını ekle.
8. **Kontrol et.** Notion'daki projenin görevlerini sorgula, `plan.json` ile sayıları ve tarihleri karşılaştır, farkı raporla.

## Kurallar ve nedenleri

- **Tarih hesabını script yapar.** Geriye doğru gün saymanın tek doğru cevabı var; modelin tahmini bir günlük hata bile yapabilir ve bu, gerçek bir izin başvurusunun kaçması demektir.
- **Görev adları eylem ya da beklenen sonuçtur.** "Casting" değil, "Cast brief'inin casting ajansına gönderilmesi" ya da "Aday listesinin gelmesi". Takipte neyin beklendiği açık olmalı.
- **Test projeleri `[TEST]` ile başlar.** Ortak veritabanında ekibin kafasını karıştırmamak için.

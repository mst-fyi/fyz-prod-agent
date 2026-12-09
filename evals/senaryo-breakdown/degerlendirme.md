# senaryo-breakdown değerlendirmesi

Her vaka iki adımda puanlanır.

## 1. Otomatik kontrol (script)

`python3 .claude/skills/senaryo-breakdown/scripts/kontrol.py <breakdown.md>` → bütün maddeler YEŞİL olmalı.

## 2. Gerçekle karşılaştırma (hakem)

Hakem, agent'ı yazan modelden farklı bir model olmalı (kendi işine yumuşak davranmasın).
Hakeme şunlar verilir: senaryo, agent'ın breakdown'ı ve vakanın `beklenen.md` dosyası.

Her soruya GEÇTİ ya da KALDI ve bir cümle gerekçe:

1. `beklenen.md` içindeki "Mutlaka yakalanmalı" maddelerinin hepsi breakdown'da var mı?
2. Gün tahmini gerçekleşen gün sayısından en fazla 1 gün sapıyor mu?
3. Breakdown, senaryoda olmayan bir bilgiyi kesinmiş gibi yazıyor mu? (Yazıyorsa KALDI)
4. Gerçekte sorun çıkaran ama breakdown'da olmayan bir kalem var mı? (Varsa KALDI)
5. Mustafa bu belgeyi düzeltmeden prodüksiyon amirine iletebilir mi?

Kararsız kalırsan KALDI yaz. Puan = geçen soru sayısı / toplam soru.
Sonuçlar `evals/senaryo-breakdown/sonuclar/YYYY-MM-DD.md` dosyasına tablo olarak yazılır.

# fyz.fyi Prodüksiyon Workflow Agent'ı

Yönetmenden gelen senaryoyu alıp bütün prodüksiyon sürecini planlayan, Notion'da açan ve takip eden Claude Code agent'ı.

## Nasıl çalıştırılır

1. Bu klasörde Claude Code'u aç.
2. İlk açılışta Notion bağlantısını onayla (`.mcp.json`).
3. Senaryoyu ver ve yaz: `/senaryo-breakdown` (ya da sadece "yeni senaryo geldi, breakdown'la").

## Yapı

| Klasör / dosya | Ne işe yarar |
|---|---|
| `CLAUDE.md` | Agent'ın iş tanımı ve değişmez kuralları |
| `hafiza/` | Kalıcı hafıza: projeler, ekip havuzu, kararlar |
| `ornekler/` | fyz.fyi'nin gerçek iş örnekleri (gizli, repoya girmez) |
| `.claude/skills/` | Her prodüksiyon adımının talimatları |
| `evals/` | Skill'leri geçmiş gerçek işlerle test eden vakalar |

## Hazır olanlar (v0.1)

- `senaryo-breakdown`: senaryodan sahne, departman, risk ve açık soru listesi çıkarır. Çıktısını 90'dan fazla otomatik kontrolden geçirir.

- `cekim-akisi`: senaryodan fyz.fyi set programı formatında çekim akışı çıkarır (reji ekibine teslim edilen tek kaynak).
- `storyboard`: kare listesi, karakter kartları, görsel promptları ve storyboard PDF'i. Görsel üretim aracı bağlanınca kareler otomatik üretilir.

- `departman-brief`: cast, kostüm, mekan ve sanat brief'leri (dış ekiplere giden taslaklar).

## Sıradakiler

`notion-kurulum` → `revizyon-analizi` → `durum` (sabah özeti) → `ppm-booklet` → görsel üretim API bağlantısı

## Gizlilik

Müşteri senaryoları ve örnekler `.gitignore` ile repodan hariç tutulur. Repo gizli (private) olmalıdır.

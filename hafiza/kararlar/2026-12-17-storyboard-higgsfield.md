# 2026-12-17 · Storyboard görselleri Higgsfield'dan

**Karar (Mustafa):** Storyboard görselleri şirketin Higgsfield hesabından, GPT Image 2.6 (orta kalite, 1k, 16:9) ile üretilir.

**Neden:**
- Doğrudan OpenAI API'si ayrı hesap ve kredi yüklemesi istiyordu; Mustafa istemedi.
- Claude'un kendi çizimi (SVG) sunum için yetersiz bulundu.
- Ücretsiz seçenekler (Cloudflare Workers AI, Gemini) karakter tutarlılığı açısından zayıf ya da kapalıydı.
- Higgsfield şirkette zaten var (Ultra plan, ~1.600 kredi). İçinde GPT Image 2.6 bulunuyor.

**Denemeler:** RAV4 Film 1, kare 01–03 GPT Image 2.6 ile (3 kredi); kare 01 Z Image ile (0,15 kredi). Mustafa GPT'yi seçti.

**Maliyet:** kare başı 1 kredi; 40 kare ≈ 40 kredi. Her üretimden önce toplam kredi Mustafa'ya gösterilir.

**Açık nokta:** Görselleri PDF'e dizmek için ortamın izinli alan adlarına `d8j0ntlcm91z4.cloudfront.net` eklenmeli (claude.ai/code → oturum ⋯ → Edit environment → Network access → Allowed domains).

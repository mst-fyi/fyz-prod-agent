# Storyboard stili ve kareler.json yapısı

## fyz.fyi varsayılan görsel dili

`ornekler/storyboard/Toyota_RAV4_Stb.pdf` örneğinden:

- Siyah-beyaz, ince çizgili, detaylı karakalem / mürekkep illüstrasyon. Gri tonlar, gerçekçi oranlar, hafif çizgi roman sıcaklığı.
- 16:9 kare.
- Karakter kameraya konuşuyorsa telefon kayıt arayüzü: sol üstte kırmızı nokta ve "REC", sağ üstte pil ikonu, köşelerde ince vizör çerçevesi.
- Ürün özelliği anlatılırken tepeden açı (drone) ya da ekran insert'i; gerekirse sade bilgi etiketleri.
- Packshot kareleri temiz: ürün yolda ya da lokasyonda, REC arayüzü yok.

Varsayılan stil promptu (her karenin başına eklenir):

> Black and white detailed pencil and ink storyboard illustration, fine linework, grey shading, realistic proportions, warm slightly comic-book feel, 16:9 frame, no text except where specified.

REC arayüzü eklentisi (`rec: true` olan karelere):

> Shown as a smartphone video recording screen: red dot with "REC" in the top left corner, battery icon in the top right corner, thin viewfinder corner marks.

## kareler.json yapısı

```json
{
  "proje": "Müşteri – İş adı",
  "stil": "varsayılan stil promptu ya da projeye özel stil",
  "karakterler": {
    "Defne": "10-year-old girl with round glasses and two long braids, light shirt and knitted vest",
    "RAV4": "new generation Toyota RAV4 SUV, light colour"
  },
  "filmler": [
    {
      "no": 1,
      "baslik": "FİLM 1: DEFNE",
      "kareler": [
        {
          "no": "01",
          "sahne": "1A",
          "plan": "Orta plan",
          "rec": true,
          "karakterler": ["Defne", "RAV4"],
          "tarif": "Defne RAV4'ün yanında kameraya konuşur",
          "prompt": "Defne talks to the camera standing next to the RAV4 in front of a suburban house",
          "metin": "Defne: Aile dediğin küçük bir şirket gibidir…"
        }
      ]
    }
  ]
}
```

Tam prompt = stil + (rec ise REC eklentisi) + karede geçen karakterlerin kartları + `prompt`.

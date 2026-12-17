const pptxgen = require("pptxgenjs");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/0810e27e-c0c0-45cc-b7b0-73fa89d042fc_1a2580be-4c03-4409-bd32-ba98d1f19126/pptx/scripts/apply_theme.js");

const D = JSON.parse(fs.readFileSync(__dirname + "/data.json", "utf8"));
const DEP = JSON.parse(fs.readFileSync(__dirname + "/departmanlar.json", "utf8"));

// fyz.fyi kimlik rehberi renkleri
const HEX = {
  deep: "000D21", alice: "EFF8FF", baby: "8ACFEF", munsell: "00DEFF", azure: "0080FF",
  palatinate: "273BE2", electric: "0000FF", zaffre: "0014A8", ultra: "120A8F",
};
const THEME = {
  name: "fyz.fyi deep blue",
  headFontFace: "Kode Mono",
  bodyFontFace: "Kode Mono",
  colors: {
    dk1: HEX.deep, lt1: HEX.alice, dk2: HEX.zaffre, lt2: HEX.baby,
    accent1: HEX.munsell, accent2: HEX.electric, accent3: HEX.azure,
    accent4: HEX.palatinate, accent5: HEX.ultra, accent6: HEX.baby,
    hlink: HEX.munsell, folHlink: HEX.baby,
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Proace Cargo · FKT · Set dosyası";
pres.author = "fyz.fyi prodüksiyon";
pres.company = "fyz.fyi";
const C = pres.SchemeColor;
// renk takma adları (tema rengi olarak yazılır)
const BG = C.text1;        // deep blue (dk1)
const INK = C.background1; // alice (lt1)
const SOFT = C.background2; // baby blue (lt2)
const ACC = C.accent1;     // blue munsell
const ELEC = C.accent2;    // electric
const CARD = C.accent5;    // ultramarine (kart zemini)
const PAL = C.accent4;     // palatinate

const PROJ = "Toyota Proace Cargo · Esnaflar Test Ediyor // FKT";

// ---------- Layouts ----------
pres.defineSlideMaster({
  title: "KAPAK",
  background: { color: BG },
  objects: [],
});
pres.defineSlideMaster({
  title: "BOLUM",
  background: { color: ELEC },
  objects: [
    { text: { text: "fyz(·)fyi", options: { x: 0.5, y: 5.08, w: 2.5, h: 0.3, fontSize: 10, color: INK, margin: 0 } } },
  ],
  slideNumber: { x: 9.0, y: 5.08, w: 0.5, h: 0.3, fontSize: 10, color: INK, align: "right" },
});
pres.defineSlideMaster({
  title: "ICERIK",
  background: { color: BG },
  margin: [0.5, 0.5, 0.6, 0.5],
  objects: [
    { text: { text: "fyz(·)fyi", options: { x: 0.5, y: 5.13, w: 1.4, h: 0.28, fontSize: 9, color: SOFT, margin: 0 } } },
    { text: { text: PROJ + " · set dosyası · 19.12.2026 · Tekirdağ", options: { x: 1.9, y: 5.13, w: 6.8, h: 0.28, fontSize: 8, color: SOFT, margin: 0 } } },
    { placeholder: { options: { name: "etiket", type: "body", x: 0.5, y: 0.3, w: 6, h: 0.28, fontSize: 10, color: ACC, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.55, w: 9, h: 0.6, fontSize: 24, bold: true, color: INK, margin: 0, valign: "top", align: "left" }, text: "" } },
  ],
  slideNumber: { x: 9.0, y: 5.13, w: 0.5, h: 0.28, fontSize: 9, color: SOFT, align: "right" },
});

let objN = 0;
const nm = (s) => `${s}-${++objN}`;

function icerik(section, etiket, baslik) {
  const s = pres.addSlide({ masterName: "ICERIK", sectionTitle: section });
  s.addText(etiket, { placeholder: "etiket" });
  s.addText(baslik, { placeholder: "title" });
  return s;
}
function kart(s, x, y, w, h, fill = CARD) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { type: "none" }, objectName: nm("kart") });
}
function kutuBaslik(s, text, x, y, w, color = ACC) {
  s.addText(text, { x, y, w, h: 0.26, fontSize: 10, bold: true, color, margin: 0, isTextBox: true, objectName: nm("kutu-baslik") });
}
function checklist(s, items, x, y, w, h, size = 11) {
  const runs = items.map((t, i) => ({
    text: "[ ] " + t,
    options: { breakLine: i < items.length - 1, paraSpaceAfter: 3 },
  }));
  s.addText(runs, { x, y, w, h, fontSize: size, color: INK, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("liste") });
}

// ---------- Kısa sahne adları ----------
const KISA = {
  "1A": "Soğuk açılış: paspas", "1B": "Başlık grafiği", "2A": "Dükkân, gömlek yığını",
  "3A": "Yükleme, Smart Cargo", "3B": "Lastik temizliği", "3C": "Insert: yükleme özellikleri",
  "4A": "Yola çıkış, sürüş", "4B": "Insert: ekran ve gösterge", "5A": "Dar sokak, sürgülü kapı",
  "5B": "Apartman, 5. kat şakası", "5C": "Insert: sağ-sol sürgülü kapı", "6A": "Çay teklifi, Uçmakdere park",
  "6B": "Kabinde çay, leke dersi", "6C": "Paspas iddiası", "6D": "Insert: geri görüş, masa",
  "7A": "Son adres: uzun halı", "7B": "Dönüş yolu röportajı", "7C": "Insert: araç yolda",
  "8A": "Dükkâna dönüş, işe alındın",
};
const GUN = {};
D.days.forEach((d) => d[2].split(",").map((x) => x.trim()).forEach((id) => (GUN[id] = d[0])));
const gunAdi = (g) => (g === "0,5" ? "Insert" : g === "–" ? "post" : g + ". gün");

function kareAraligi(id) {
  const f = D.frames[id] || [];
  if (!f.length) return "–";
  const n = f.map(Number);
  const parts = [];
  let a = n[0], b = n[0];
  for (let i = 1; i <= n.length; i++) {
    if (n[i] === b + 1) { b = n[i]; continue; }
    parts.push(a === b ? String(a).padStart(2, "0") : `${String(a).padStart(2, "0")}–${String(b).padStart(2, "0")}`);
    a = b = n[i];
  }
  return parts.join(", ");
}

const SM = JSON.parse(fs.readFileSync(__dirname + "/sahne-metin.json", "utf8"));

// metin akışı: aksiyon soluk, replik parlak (konuşan adı vurgulu), ekran yazısı vurgu renginde
function akisRuns(items) {
  const runs = [];
  items.forEach(([tur, t], i) => {
    const son = i === items.length - 1;
    const ps = { paraSpaceAfter: 5 };
    if (tur === "replik") {
      const m = t.match(/^(FKT|SORU):\s*(.*)$/);
      runs.push({ text: m[1] + ": ", options: { bold: true, color: ACC } });
      runs.push({ text: m[2], options: { color: INK, breakLine: !son, ...ps } });
    } else if (tur === "super") {
      runs.push({ text: t, options: { color: C.accent3, bold: true, breakLine: !son, ...ps } });
    } else {
      runs.push({ text: t, options: { color: SOFT, italic: true, breakLine: !son, ...ps } });
    }
  });
  return runs;
}
// kaba satır tahmini (Kode Mono, 10 pt ≈ 0,083 in/karakter)
function satir(items, cpl) {
  return items.reduce((n, [, t]) => n + Math.ceil(t.length / cpl) + 0.35, 0);
}
function sayfala(items, ilkKapasite, ilkCpl, devamKapasite, devamCpl) {
  const sayfalar = [[]];
  let kap = ilkKapasite, cpl = ilkCpl, dolu = 0;
  items.forEach((it) => {
    const n = Math.ceil(it[1].length / cpl) + 0.35;
    if (dolu + n > kap && sayfalar[sayfalar.length - 1].length) {
      sayfalar.push([]); kap = devamKapasite; cpl = devamCpl; dolu = 0;
    }
    sayfalar[sayfalar.length - 1].push(it);
    dolu += n;
  });
  return sayfalar;
}


function slide(etiket, baslik, section) {
  const s = pres.addSlide({ masterName: "ICERIK", sectionTitle: section });
  s.addText(etiket, { placeholder: "etiket" });
  s.addText(baslik, { placeholder: "title" });
  return s;
}
const PAL2 = PAL;
const P = [
  ["07.00–07.45", "KAHVALTI", "Ramada Tekirdağ", "", "", "b"],
  ["07.45–08.00", "TAŞINMA", "Otel > Dry Freedom Kuru Temizleme", "", "", "b"],
  ["08.00–09.00", "HAZIRLIK", "Dükkân: kamera + helmet rig testi, FKT mikrofon, dükkân ışığı, araç kontrolü, lastik kirletme, yük. Mustafa + reji: mini scout (Sezer Tem, müşteri evi)", "Yolcu koltuğu kamera montajı; insert ünitesi hazır. Scout: park yeri, sürgülü kapı tarafı, 5 katlı bina, güneş yönü", "Gömlekler, halı/yorganlar araç yanında; lastikler kirli", "b"],
  ["09.00–09.30", "2A", "Dükkâna giriş, FKT karşılar, kollarımıza gömlekler, önümüzü göremeyiz", "POV yürüyüş, gömlek yığını geçişi; iç destek ışığı", "Askılı gömlekler, ütü masası, askı rayları", "c"],
  ["09.30–09.50", "3A", "Dışarı: halılar ve yorganlar, \"iki gömlek mi taşıyoruz?\", arka kapılar açılır", "POV; 180° arka kapı", "Rulo halılar, yorganlar", "c"],
  ["09.50–10.10", "3A", "Yorgan yükleme geçişleri; \"hepsi tek seferde sığacak mı?\"", "Kadraj kapanma geçişleri, yük devamlılığı", "Yük sırası planlı", "c"],
  ["10.10–10.30", "3A", "Uzun halı ve Smart Cargo; gömlekler asılır; bezler koltuk altına", "Kabin + yük alanı iki açı; bez detayı", "Uzun halı, askı rayı, kayış, beyaz bezler", "c"],
  ["10.30–10.45", "3C", "Insert: 180° açık kapılar, dolu yük alanı, Smart Cargo'da halı", "Insert ünitesi + ana kamera", "Yük 3A sonu hali", "c"],
  ["10.45–11.25", "3B", "Lastik: parmak, thumbs up, kova-fırça, yarım lastik, \"öbür yarısını kim yapacak?\"", "Alçak POV, iki yarı planı; hızlandırılmış: insert ünitesi", "Kova, sabunlu su, lastik fırçası, havlu", "c"],
  ["11.25–11.35", "4A, 4B", "FKT telefonu multimedya ekranına bağlar, ilk adresi açar", "Park; ekran insert'i", "FKT telefonu, kablo", "c"],
  ["11.35–12.05", "4A, 4B", "Uçmakdere yolunda sürüş: \"Benim günümün yarısı arabada geçiyor…\"; gösterge", "Yolcu koltuğu sabit kamera; araçta FKT + operatör", "–", "c"],
  ["12.05–12.30", "TAŞINMA", "Uçmakdere'ye devam (yol toplam 55 dk)", "Ekip aracı arkadan", "–", "b"],
  ["12.30–13.15", "YEMEK", "Öğle yemeği · Uçmakdere", "", "", "b"],
  ["13.15–13.25", "6A", "Park halinde araçta: telefon kapanır, \"Gel, sana bir çay ısmarlayayım.\"", "Yolcu koltuğundan", "Uzun halı Smart Cargo'da (devamlılık)", "c"],
  ["13.25–13.40", "6A, 6D", "Manzaraya geri park, geri görüş ekranı: \"Kameranın açısı bayağı genişmiş…\"", "Ekran insert'i; insert ünitesi dıştan", "–", "c"],
  ["13.40–14.20", "6B", "Masa, çay, simit; çay dökülür, bezler, leke dersi; \"iddiaya girelim\"", "Kabin içi LED; ılık çay, kontrollü döküm", "Termos, 2 bardak, simit, bezler, açık renk pantolon x3–4", "c"],
  ["14.20–14.55", "6C, 1A, 1B", "Paspas iddiası + soğuk açılış; fırça, kum makro, \"Eee? Hani tertemizdi bu?\"", "Makro: insert ünitesi; 1B post'ta", "Paspas + yedek, kum, halı fırçası", "c"],
  ["14.55–15.40", "7B", "Dönüş yolu röportajı (sürüş), Garanti ON cevabı", "Yolcu koltuğundan uzun alım", "–", "c"],
  ["15.40–15.50", "7C", "Araç yolda: yol kenarından geçiş planı", "Insert ünitesi önden kurar", "Araç dış temizliği", "c"],
  ["15.50–16.00", "TAŞINMA", "Tekirdağ'a giriş > Sezer Tem (dönüş 45 + 10 = 55 dk)", "", "Yük teslimat öncesi haline", "b"],
  ["16.00–16.15", "7A", "Sezer Tem, halı teslimi: uzun halıyı birlikte indiririz", "POV iki kişi taşıma", "Uzun paketli halı", "c"],
  ["16.15–16.25", "TAŞINMA", "Sezer Tem > müşteri evi (≈ 3,4 km)", "", "Gömlekler ve paketler geri yüklenir", "b"],
  ["16.25–16.45", "5A, 5C", "Müşteri evi sokağı: yan sürgülü kapıdan gömlekler; üstten iki kapı", "5C: pole/yüksek nokta", "Askılı gömlekler, arkada halılar", "c"],
  ["16.45–17.00", "5B", "5 katlı apartman (müşteri evi yakını, scout): \"Beşinci kat. Asansör yok.\"", "Binaya alt açı", "Paketli halı, kıyafet poşetleri", "c"],
  ["17.00–17.05", "TAŞINMA", "Müşteri evi > dükkân (≈ 1 km)", "", "", "b"],
  ["17.05–17.25", "8A", "Dükkâna dönüş: \"İşe aldım seni.\" … \"Daha üç tane lastik var!\" kahkaha", "SON IŞIK: gün batımı 17.44", "Lastik fırçası, dükkân ışıkları açık", "c"],
  ["17.25–18.15", "TOPLANMA", "Ekipman, araç kontrolü, Toyota'ya teslim hazırlığı", "", "Araç iç temizliği (çay, kum)", "b"],
];


pres.addSection({ title: "Program" });
// 1. sayfa: künye
{
  const s = slide("> set dosyası · çekim akışı v4", "Cumartesi 19.12 · Tekirdağ", "Program");
  const bilgi = [
    ["tarih", "Cumartesi 19.12.2026"], ["kahvaltı / çıkış", "07.00 / 07.45 · Ramada"], ["dükkân · hazırlık", "08.00"],
    ["ilk motor", "09.00"], ["öğle", "12.30–13.45 · Uçmakdere"], ["son sahne (8A)", "17.10–17.30"],
    ["gün batımı", "17.44 (karanlık ≈ 18.15)"], ["paydos", "18.15"],
  ];
  bilgi.forEach(([k, v], i) => {
    const x = 0.5 + (i % 4) * 2.3, y = 1.3 + Math.floor(i / 4) * 1.05;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.1, h: 0.9, fill: { color: CARD }, line: { type: "none" }, objectName: nm("kart") });
    s.addText(k, { x: x + 0.15, y: y + 0.1, w: 1.85, h: 0.25, fontSize: 9, color: ACC, margin: 0, isTextBox: true, objectName: nm("k") });
    s.addText(v, { x: x + 0.15, y: y + 0.38, w: 1.85, h: 0.45, fontSize: 12, bold: true, color: INK, margin: 0, isTextBox: true, fit: "shrink", objectName: nm("v") });
  });
  s.addText([
    { text: "akış: ", options: { bold: true, color: ACC } },
    { text: "DÜKKÂN ÖNÜ 09.00–11.25 (1A soğuk açılışla başlar) > YOL 11.25–12.30 > yemek > UÇMAKDERE 13.45–15.15 > YOL 15.15–17.10 (dönüş, Sezer Tem, müşteri evi) > DÜKKÂN ÖNÜ 17.10–17.30", options: { color: INK, breakLine: true } },
    { text: "cast: ", options: { bold: true, color: ACC } },
    { text: "FKT · kamera operatörü (helmet rig, elleri kadrajda)", options: { color: INK, breakLine: true } },
    { text: "2. ünite (insert): ", options: { bold: true, color: ACC } },
    { text: "3C, 4B, 5C, 6D, 7C, hızlandırılmış lastik, kum makrosu, geri park dış planı", options: { color: INK } },
  ], { x: 0.5, y: 3.5, w: 9, h: 1.4, fontSize: 11, margin: 0, valign: "top", paraSpaceAfter: 6, isTextBox: true, objectName: "ozet" });
}

// ================= SAHNELER (çekim sırasıyla) =================

pres.defineSlideMaster({
  title: "AKIS", background: { color: BG },
  objects: [
    { text: { text: "fyz(·)fyi", options: { x: 0.5, y: 5.13, w: 1.4, h: 0.28, fontSize: 9, color: SOFT, margin: 0 } } },
    { text: { text: PROJ + " · set dosyası · 19.12.2026 · Tekirdağ", options: { x: 1.9, y: 5.13, w: 6.8, h: 0.28, fontSize: 8, color: SOFT, margin: 0 } } },
  ],
  slideNumber: { x: 9.0, y: 5.13, w: 0.5, h: 0.28, fontSize: 9, color: SOFT, align: "right" },
});
pres.defineSlideMaster({
  title: "BLOK", background: { color: ELEC },
  objects: [
    { text: { text: "fyz(·)fyi", options: { x: 0.5, y: 5.13, w: 1.4, h: 0.28, fontSize: 9, color: INK, margin: 0 } } },
    { text: { text: PROJ + " · set dosyası · 19.12.2026 · Tekirdağ", options: { x: 1.9, y: 5.13, w: 6.8, h: 0.28, fontSize: 8, color: INK, margin: 0 } } },
  ],
  slideNumber: { x: 9.0, y: 5.13, w: 0.5, h: 0.28, fontSize: 9, color: INK, align: "right" },
});

// Akış: çekim sırası. blok = hazırlık / taşınma / yemek; sahne = sahne sayfası
const FLOW = [
  { tip: "blok", saat: "07.00–09.00", baslik: "Sabah", satir: [
    ["07.00–07.45", "Kahvaltı · Ramada Tekirdağ", ""],
    ["07.45–08.00", "Çıkış > Dry Freedom Kuru Temizleme", ""],
    ["08.00–09.00", "Dükkân: kamera + helmet rig testi, FKT yaka mikrofonu, dükkân ışığı, araç teslim kontrolü, lastik kirletme, yük hazırlığı", "yolcu koltuğu kamera montajı; insert ünitesi hazır"],
    ["08.00–09.00", "Mustafa + reji mini scout: Sezer Tem ve müşteri evi", "park yeri, sürgülü kapı tarafı, 5 katlı bina, 16.00 sonrası güneş"],
  ]},
  { tip: "sahne", id: "1A", saat: "09.00–09.20", yer: "DÜKKÂN ÖNÜ · soğuk açılış", pt: "günün ilk çekimi; aracın yanına dar kadraj (6C Uçmakdere'de, arka plan tutmalı)", pp: "1B başlık grafiği bu kesmeye gelir" },
  { tip: "sahne", id: "2A", saat: "09.20–09.45", yer: "DÜKKÂN ÖNÜ · içeride", pt: "iç destek ışığı" },
  { tip: "sahne", id: "3A", saat: "09.45–10.35", yer: "DÜKKÂN ÖNÜ", slot: "09.45 dışarı, arka kapılar · 10.05 yorgan geçişleri · 10.20 uzun halı, Smart Cargo, bezler" },
  { tip: "sahne", id: "3C", saat: "10.35–10.50", yer: "DÜKKÂN ÖNÜ", pt: "insert ünitesi + ana kamera" },
  { tip: "sahne", id: "3B", saat: "10.50–11.25", yer: "DÜKKÂN ÖNÜ", pt: "hızlandırılmış: insert ünitesi sabit kamera" },
  { tip: "sahne", id: "4A", saat: "11.25–12.30", yer: "YOL · Uçmakdere'ye gidiş", slot: "11.25 park: telefon multimedyaya · 11.35–12.30 yolda sürüş (55 dk boyunca çekim)" },
  { tip: "sahne", id: "4B", saat: "11.25–12.30", yer: "YOL · insert", pt: "gösterge planları gidiş yolunda" },
  { tip: "blok", saat: "12.30–13.45", baslik: "Öğle yemeği · Uçmakdere", satir: [
    ["12.30–13.45", "Öğle yemeği", "insert ünitesi: Uçmakdere noktasını hazırlar, geri park dış planı için yer seçer"],
  ]},
  { tip: "sahne", id: "6A", saat: "13.45–14.05", yer: "UÇMAKDERE", slot: "13.45 park halinde araçta telefon, çay teklifi · 13.55 manzaraya geri park, geri görüş ekranı" },
  { tip: "sahne", id: "6D", saat: "13.55–14.05", yer: "UÇMAKDERE · insert ünitesi", pt: "dıştan geri park; masa ve koltuk altı detayları 6C sırasında" },
  { tip: "sahne", id: "6B", saat: "14.05–14.40", yer: "UÇMAKDERE · kabin içi" },
  { tip: "sahne", id: "6C", saat: "14.40–15.15", yer: "UÇMAKDERE", pt: "açılıştaki ana dönüş: paspas, kostüm ve FKT'nin duruşu sabahki 1A ile aynı; kum makrosu insert ünitesinde" },
  { tip: "sahne", id: "7B", saat: "15.15–16.10", yer: "YOL · dönüş", pt: "Uçmakdere'den 15.15'te çıkış; röportaj 55 dk boyunca" },
  { tip: "sahne", id: "7C", saat: "15.15–16.10", yer: "YOL · insert ünitesi", pt: "insert ünitesi önden gider, yol kenarından geçişi çeker; ana araç durmaz", sonra: "16.10–16.25 · 7A Son adres: uzun halı · YOL · Sezer Tem (sanat yükü teslimat öncesine getirir)" },
  { tip: "sahne", id: "7A", saat: "16.10–16.25", yer: "YOL · Sezer Tem (halı teslimi)", sonra: "16.25–16.35 taşınma > müşteri evi (≈ 3,4 km) · gömlekler ve paketler geri yüklenir" },
  { tip: "sahne", id: "5A", saat: "16.35–16.50", yer: "YOL · müşteri evi sokağı" },
  { tip: "sahne", id: "5C", saat: "16.35–16.50", yer: "YOL · müşteri evi (insert)" },
  { tip: "sahne", id: "5B", saat: "16.50–17.05", yer: "YOL · apartman, müşteri evi yakını", sonra: "17.05–17.10 taşınma > dükkân (≈ 1 km)" },
  { tip: "sahne", id: "8A", saat: "17.10–17.30", yer: "DÜKKÂN ÖNÜ · SON IŞIK", pt: "gün batımı 17.44, 14 dk pay", sonra: "17.30–18.15 toplanma: ekipman, araç kontrolü, Toyota'ya teslim hazırlığı, araç iç temizliği · paydos 18.15" },
];
const SAHNE = Object.fromEntries(D.scenes.map((r) => [r[0], r]));
function sonrakiMetin(i) {
  const f = FLOW[i];
  if (f.sonra) return f.sonra;
  const n = FLOW[i + 1];
  if (!n) return "";
  if (n.tip === "blok") return `${n.saat} · ${n.baslik.toLowerCase()}`;
  return `${n.saat} · ${n.id} ${KISA[n.id]} · ${n.yer}`;
}
function baslikBandi(s, saat, yer, alt, baslik) {
  s.addText(saat, { x: 0.5, y: 0.28, w: 3.1, h: 0.55, fontSize: 26, bold: true, color: ACC, margin: 0, valign: "middle", isTextBox: true, objectName: nm("saat") });
  s.addText(yer, { x: 3.6, y: 0.28, w: 5.9, h: 0.55, fontSize: 18, bold: true, color: INK, margin: 0, valign: "middle", isTextBox: true, fit: "shrink", objectName: nm("yer") });
  s.addText(baslik, { x: 0.5, y: 0.88, w: 5.6, h: 0.4, fontSize: 16, color: INK, margin: 0, valign: "middle", isTextBox: true, objectName: nm("baslik") });
  s.addText(alt, { x: 6.1, y: 0.88, w: 3.4, h: 0.4, fontSize: 9, color: SOFT, margin: 0, align: "right", valign: "middle", isTextBox: true, objectName: nm("alt") });
}
function sonrakiSerit(s, metin) {
  if (!metin) return;
  s.addText([{ text: "sıradaki  ", options: { bold: true, color: ACC } }, { text: metin, options: { color: INK } }], {
    x: 0.5, y: 4.8, w: 9, h: 0.26, fontSize: 9.5, margin: 0, valign: "middle", isTextBox: true, fit: "shrink", objectName: nm("siradaki") });
}

pres.addSection({ title: "Akış" });
FLOW.forEach((f, i) => {
  if (f.tip === "blok") {
    const s = pres.addSlide({ masterName: "BLOK", sectionTitle: "Akış" });
    s.addText(f.saat, { x: 0.5, y: 0.35, w: 9, h: 0.6, fontSize: 28, bold: true, color: INK, margin: 0, isTextBox: true, objectName: nm("blok-saat") });
    s.addText(f.baslik, { x: 0.5, y: 0.95, w: 9, h: 0.45, fontSize: 18, color: INK, margin: 0, isTextBox: true, objectName: nm("blok-baslik") });
    f.satir.forEach(([saat, ne, not], j) => {
      const y = 1.65 + j * 0.72;
      s.addText(saat, { x: 0.5, y, w: 1.6, h: 0.6, fontSize: 13, bold: true, color: INK, margin: 0, valign: "top", isTextBox: true, objectName: nm("b-saat") });
      s.addText([{ text: ne, options: { color: INK, breakLine: !!not } }].concat(not ? [{ text: not, options: { color: SOFT, fontSize: 10 } }] : []), {
        x: 2.2, y, w: 7.3, h: 0.66, fontSize: 13, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("b-ne") });
    });
    s.addText([{ text: "sıradaki  ", options: { bold: true, color: INK } }, { text: sonrakiMetin(i), options: { color: INK } }], {
      x: 0.5, y: 4.8, w: 9, h: 0.26, fontSize: 9.5, margin: 0, valign: "middle", isTextBox: true, objectName: nm("siradaki") });
    return;
  }
  const r = SAHNE[f.id];
  const [id, tanim, zaman, cast, props, teknik, post] = r;
  const metin = SM[id] || [];
  const sayfalar = sayfala(metin, 19, 56, 19, 110);
  const alt = `${zaman.replace(" · ", " ")} · kare ${kareAraligi(id)}`;
  sayfalar.forEach((parca, pi) => {
    const devam = pi > 0;
    const s = pres.addSlide({ masterName: "AKIS", sectionTitle: "Akış" });
    baslikBandi(s, f.saat, f.yer, alt, `${id} · ${KISA[id]}` + (devam ? ` (devam ${pi + 1}/${sayfalar.length})` : ""));
    const Y = 1.42;
    if (!devam) {
      let ust = Y;
      if (f.slot) {
        s.addText(f.slot, { x: 0.5, y: Y, w: 9, h: 0.25, fontSize: 9.5, color: ACC, margin: 0, isTextBox: true, fit: "shrink", objectName: nm("slot") });
        ust = Y + 0.3;
      }
      kutuBaslik(s, "senaryo ve replikler" + (sayfalar.length > 1 ? ` · 1/${sayfalar.length}` : ""), 0.5, ust, 4.6);
      s.addText(akisRuns(parca), { x: 0.5, y: ust + 0.28, w: 4.6, h: 4.7 - ust - 0.28, fontSize: 10, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("akis") });
      const X = 5.3, W = 4.2;
      kart(s, X, ust, W, 1.62);
      kutuBaslik(s, "props / sanat", X + 0.15, ust + 0.08, W - 0.3);
      if (/^[–-]/.test(props)) {
        s.addText("Gerekmiyor", { x: X + 0.15, y: ust + 0.38, w: W - 0.3, h: 0.3, fontSize: 10, color: SOFT, margin: 0, isTextBox: true, objectName: nm("props-yok") });
      } else {
        const items = props.split(/,\s*(?![^()]*\))/).map((t) => t.trim()).filter(Boolean);
        if (items.length > 6) {
          const yari = Math.ceil(items.length / 2), cw = (W - 0.4) / 2;
          checklist(s, items.slice(0, yari), X + 0.15, ust + 0.36, cw, 1.1, 9);
          checklist(s, items.slice(yari), X + 0.25 + cw, ust + 0.36, cw, 1.1, 9);
        } else {
          checklist(s, items, X + 0.15, ust + 0.36, W - 0.3, 1.22, 9.5);
        }
      }
      s.addText([{ text: "cast  ", options: { bold: true, color: ACC } }, { text: cast, options: { color: INK } }], {
        x: X, y: ust + 1.67, w: W, h: 0.28, fontSize: 9.5, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("cast") });
      const ty = ust + 1.98, th = 4.7 - ty, hw = (W - 0.1) / 2;
      kart(s, X, ty, hw, th);
      kutuBaslik(s, "teknik / kamera", X + 0.12, ty + 0.07, hw - 0.2);
      const tek = (f.pt ? f.pt + ". " : "") + teknik;
      s.addText(tek, { x: X + 0.12, y: ty + 0.33, w: hw - 0.2, h: th - 0.4, fontSize: 8.5, color: INK, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("teknik") });
      const X2 = X + hw + 0.1;
      kart(s, X2, ty, hw, th);
      kutuBaslik(s, "post", X2 + 0.12, ty + 0.07, hw - 0.2);
      const pst = (f.pp ? f.pp + ". " : "") + post;
      s.addText(pst, { x: X2 + 0.12, y: ty + 0.33, w: hw - 0.2, h: th - 0.4, fontSize: 8.5, color: INK, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("post") });
    } else {
      kutuBaslik(s, `senaryo ve replikler · ${pi + 1}/${sayfalar.length}`, 0.5, Y, 9);
      s.addText(akisRuns(parca), { x: 0.5, y: Y + 0.28, w: 9, h: 4.7 - Y - 0.28, fontSize: 10, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("akis") });
    }
    if (pi === sayfalar.length - 1) sonrakiSerit(s, sonrakiMetin(i));
  });
});

// ================= AÇIK SORULAR =================
pres.addSection({ title: "Sonuç" });
{
  const s = slide("> açık sorular · çekimden önce", "Kapanması gerekenler", "Sonuç");
  checklist(s, [
    "1A dükkân önünde, 6C Uçmakdere'de: arka plan kurguda tutacak mı? (dar kadraj ya da 6C paspas kısmı da dükkân önünde)",
    "5B için 5 katlı apartman: müşteri evi mi, yakınında bir bina mı? (sabah scout)",
    "Uçmakdere'de kesin nokta: geri geri park, açık manzara",
    "Hava durumu 19.12: yağmurda yedek plan",
    "4A ve 5A repliklerinde \"İstanbul\": FKT Tekirdağ'a göre mi söyleyecek?",
    "7B soruları VO mu, ekranda yazı mı? 2. sorunun cevabı yarım",
    "Insert ünitesinin aracı ayrı mı? (7C için önden gidecek)",
    "Şerit takip ve ön çarpışma uyarısı sette gösterilebilir mi?",
    "Sezer Tem ve müşteri evinde izin / haber",
  ], 0.5, 1.3, 9, 3.6, 13);
}
// ================= İHTİYAÇLAR (tek sayfa) =================
{
  const s = slide("> ihtiyaçlar · kimden ne gelecek", "fyz.fyi · kuru temizlemeci · Toyota", "Sonuç");
  const KOL = [
    ["fyz.fyi", [
      "Helmet rig + operatör, hafif kamera, geniş lens",
      "Yolcu koltuğu kamera rig'i",
      "Insert ünitesi: 2. kamera, tripod, slider, makro, pole",
      "Yaka mikrofonu x2, ses kayıtçı",
      "Reflektör, difüzör, kabin içi LED",
      "Kum, termos, 2 çay bardağı, simit, peçete",
      "Lastik kirletme, durulama suyu, havlu",
      "Markasızlaştırma bantları",
      "Operatör üstü; açık renk pantolon x3–4",
      "İzinler, muvafakatnameler, Ramada, ulaşım, catering",
    ]],
    ["kuru temizlemeci", [
      "Askılı ütülü gömlekler, naylon kılıflı (çok)",
      "Uzun, katlanmayan halı + rulo halılar",
      "Katlı yorganlar",
      "Teslimat paketleri, kıyafet poşetleri",
      "Halı paspas + yedek",
      "Halı fırçası, lastik fırçası, kova",
      "Temiz beyaz bezler",
      "Dükkân: ütü masası, ütü, askı rayları",
      "Dükkân + önü kullanımı, elektrik",
      "FKT: muvafakat, ehliyet, iş kıyafeti, telefon",
    ]],
    ["Toyota", [
      "Proace Cargo: renk / versiyon",
      "Teslim: 19.12 sabahı, 08.00 dükkânda (teyit)",
      "Yakıt dolu, temiz, yedek anahtar, plaka kararı",
      "Sette teknisyen",
      "Çalışır: kapılar, Smart Cargo, masa, koltuk altı",
      "Multimedya, geri görüş; şerit / çarpışma demo",
      "Yazılı teyit: 6,6 m³ · 1.360 kg · 116 cm",
      "Garanti ON yasal yazı metni",
      "İzin: FKT sürer (sigorta), lastik yıkama, kabinde çay",
      "Paspas aracın kendi paspası mı? (kum izni)",
    ]],
  ];
  KOL.forEach(([ad, items], i) => {
    const x = 0.5 + i * 3.05, w = 2.85;
    kart(s, x, 1.22, w, 3.75);
    kutuBaslik(s, ad, x + 0.15, 1.3, w - 0.3);
    checklist(s, items, x + 0.15, 1.6, w - 0.25, 3.3, 9);
  });
}

(async () => {
  const out = __dirname + "/Proace FKT set dosyasi 19.12.pptx";
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("ok");
})();

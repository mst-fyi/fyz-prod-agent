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

function notlar(s, items, x, y, w, h, size) {
  const runs = items.map((t, i) => ({ text: "· " + t, options: { breakLine: i < items.length - 1, paraSpaceAfter: 3 } }));
  s.addText(runs, { x, y, w, h, fontSize: size, color: INK, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("teknik") });
}

// ---------- Kısa sahne adları ----------
const KISA = {
  "1A": "Açılış: paspas", "1B": "Başlık grafiği", "2A": "Dükkân, gömlek yığını",
  "3A": "Yükleme, Smart Cargo", "3B": "Lastik temizliği", "3C": "Insert: yükleme özellikleri",
  "4A": "Yola çıkış, sürüş", "4B": "Insert: ekran ve gösterge", "5A": "Dar sokak, sürgülü kapı",
  "5B": "Apartman, 5. kat şakası", "5C": "Insert: sağ-sol sürgülü kapı", "6A": "Çay teklifi, Uçmakdere park",
  "6B": "Kabinde çay, leke dersi", "6C": "Paspas iddiası", "6D": "Insert: geri görüş, masa",
  "7A": "Son adres: uzun halı", "7B": "Dönüş yolu röportajı", "7C": "Yol takip",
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
    } else if (tur === "ayrac") {
      runs.push({ text: "> " + t, options: { color: ACC, bold: true, breakLine: !son, paraSpaceBefore: 6, ...ps } });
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
  const s = slide("> set dosyası · çekim akışı v6", "Cumartesi 19.12 · Tekirdağ", "Program");
  const bilgi = [
    ["tarih", "19.12.2026 Cumartesi"], ["kahvaltı / çıkış", "07.00 / 07.45 · Ramada"],
    ["ilk motor", "09.00 · dükkân"], ["gün batımı / paydos", "17.44 / 18.15"],
  ];
  bilgi.forEach(([k, v], i) => {
    const x = 0.5 + i * 2.3, y = 1.25;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.1, h: 0.72, fill: { color: CARD }, line: { type: "none" }, objectName: nm("kart") });
    s.addText(k, { x: x + 0.12, y: y + 0.08, w: 1.9, h: 0.22, fontSize: 8.5, color: ACC, margin: 0, isTextBox: true, objectName: nm("k") });
    s.addText(v, { x: x + 0.12, y: y + 0.32, w: 1.9, h: 0.32, fontSize: 11.5, bold: true, color: INK, margin: 0, isTextBox: true, fit: "shrink", objectName: nm("v") });
  });
  s.addText("günün akışı", { x: 0.5, y: 2.12, w: 4, h: 0.22, fontSize: 9, color: ACC, margin: 0, isTextBox: true, objectName: nm("akis-etiket") });
  const AKIS = [
    ["09.00–11.05", "DÜKKÂN ÖNÜ", "dükkân, yükleme, lastik", 1],
    ["11.05–11.35", "YOLA ÇIKIŞ", "sürüş, Tekirdağ içi", 1],
    ["11.40–11.55", "1. TESLİMAT", "dar sokak, müşteri evi", 1],
    ["11.55–12.10", "2. TESLİMAT", "5 katlı apartman", 1],
    ["12.10–13.05", "UÇMAKDERE YOLU", "55 dk", 0],
    ["13.05–13.55", "ÖĞLE YEMEĞİ", "Uçmakdere", 0],
    ["13.55–15.45", "UÇMAKDERE", "çay, leke, açılış + paspas", 1],
    ["15.45–16.40", "DÖNÜŞ YOLU", "55 dk, son adrese", 0],
    ["16.40–16.55", "3. TESLİMAT", "son adres, uzun halı", 1],
    ["16.55–17.25", "DÖNÜŞ RÖPORTAJI", "yolda, dükkâna", 1],
    ["17.25–17.40", "DÜKKÂN ÖNÜ", "dükkâna dönüş, son ışık", 1],
  ];
  const AW = 1.42, AG = 0.1, AH = 0.78;
  AKIS.forEach(([saat, yer, ne, cekim], i) => {
    const x = 0.5 + (i % 6) * (AW + AG), y = 2.4 + Math.floor(i / 6) * (AH + 0.1);
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: AW, h: AH, fill: { color: CARD }, line: { type: "none" }, objectName: nm("akis-kart") });
    s.addText([
      { text: saat, options: { bold: true, color: ACC, fontSize: 8.5, breakLine: true } },
      { text: yer, options: { bold: true, color: INK, fontSize: 9, breakLine: true } },
      { text: ne, options: { color: SOFT, fontSize: 7.5 } },
    ], { x: x + 0.08, y: y + 0.07, w: AW - 0.16, h: AH - 0.12, margin: 0, valign: "top", paraSpaceAfter: 2, isTextBox: true, fit: "shrink", objectName: nm("akis-ic") });
  });
  s.addText([
    { text: "cast: ", options: { bold: true, color: ACC } },
    { text: "FKT · kamera operatörü (helmet rig, elleri kadrajda)", options: { color: INK, breakLine: true } },
    { text: "2. ünite (b team): ", options: { bold: true, color: ACC } },
    { text: "sadece yol takipleri, araç takip (FX3, Movmax + Osmo Pocket 3)", options: { color: INK } },
  ], { x: 0.5, y: 4.25, w: 9, h: 0.7, fontSize: 9, margin: 0, valign: "top", paraSpaceAfter: 2, isTextBox: true, fit: "shrink", objectName: "ozet" });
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
function baslikBandi(s, saat, yer, alt, baslik) {
  s.addText(saat, { x: 0.5, y: 0.28, w: 3.1, h: 0.55, fontSize: 26, bold: true, color: ACC, margin: 0, valign: "middle", isTextBox: true, objectName: nm("saat") });
  s.addText(yer, { x: 3.6, y: 0.28, w: 5.9, h: 0.55, fontSize: 18, bold: true, color: INK, margin: 0, valign: "middle", isTextBox: true, fit: "shrink", objectName: nm("yer") });
  s.addText(baslik, { x: 0.5, y: 0.88, w: 5.6, h: 0.4, fontSize: 16, color: INK, margin: 0, valign: "middle", isTextBox: true, objectName: nm("baslik") });
  s.addText(alt, { x: 6.1, y: 0.88, w: 3.4, h: 0.4, fontSize: 9, color: SOFT, margin: 0, align: "right", valign: "middle", isTextBox: true, objectName: nm("alt") });
}
const SM2 = JSON.parse(fs.readFileSync(__dirname + "/sayfa-metin.json", "utf8"));
// Akış: çekim sırası. ek = aynı sayfaya katılan insert sahneleri
const FLOW = [
  { tip: "blok", saat: "07.00–09.00", baslik: "Sabah", satir: [
    ["07.00–07.45", "Kahvaltı · Ramada Tekirdağ", ""],
    ["07.45–08.00", "Çıkış > Dry Freedom Kuru Temizleme", ""],
    ["08.00–09.00", "Dükkân: kamera + helmet rig testi, FKT yaka mikrofonu, araç teslim kontrolü, lastik kirletme, yük hazırlığı; askılı gömlekler dükkân içinde hazır", "yolcu koltuğu kamera montajı; b team araç takip hazırlığı"],
    ["08.00–09.00", "Mustafa + Görkem + Kaan mini scout: teslimat noktalarını buluruz", "1. teslimat dar sokak, 2. teslimat 5 katlı apartman, 3. teslimat son adres (uzun halı); park yeri, sürgülü kapı tarafı"],
  ]},
  { id: "2A", saat: "09.00–09.25", yer: "DÜKKÂN ÖNÜ · içeride" },
  { id: "3A", ek: ["3C"], saat: "09.25–10.30", yer: "DÜKKÂN ÖNÜ" },
  { id: "3B", saat: "10.30–11.05", yer: "DÜKKÂN ÖNÜ" },
  { id: "4A", bteam: true, ek: ["4B"], saat: "11.05–11.35", yer: "YOL · Tekirdağ içi" },
  { id: "5A", ek: ["5C"], teslim: 1, saat: "11.40–11.55", yer: "MÜŞTERİ EVİ" },
  { id: "5B", bteam: true, teslim: 2, saat: "11.55–12.10", yer: "MÜŞTERİ EVİ · 5 katlı apartman" },
  { id: "6A", bteam: true, ek: ["6D"], saat: "13.55–14.15", yer: "UÇMAKDERE" },
  { id: "6B", saat: "14.15–14.50", yer: "UÇMAKDERE · kabin içi" },
  { id: "1A", ek: ["6C"], kisa: "Açılış + paspas iddiası", ayni: true, props: ["araç paspası (yedekli)", "kum (paspasa yedirilmiş)", "halı fırçası", "ilk silkelemenin kum öbeği"], saat: "14.50–15.45", yer: "UÇMAKDERE" },
  { id: "7A", bteam: true, teslim: 3, saat: "16.40–16.55", yer: "SON ADRES" },
  { id: "7B", bteam: true, ek: ["7C"], saat: "16.55–17.25", yer: "YOL · dönüş" },
  { id: "8A", bteam: true, saat: "17.25–17.40", yer: "DÜKKÂN ÖNÜ · SON IŞIK" },
];
const TEK = {"1A": ["helmet rig","yaka mik","açılış ve iddia aynı seans, aynı paspas","her tekrarda kum yeniden","kum makro"],"2A": ["helmet rig","yaka mik"],"3A": ["helmet rig","yaka mik","araç içi + kabin açısı","devamlılık: yük doluluğu","tripod / slider"],"3B": ["helmet rig, alçak açı","yaka mik","sabit kamera (hızlandırılmış)","zemin ıslanır"],"4A": ["yolcu koltuğu kamera","yaka mik","gerçek trafik","ekran makro"],"6A": ["yolcu koltuğu kamera","yaka mik","geri görüş ekranı","ekran yansıması"],"6B": ["helmet rig","yaka mik","dar kabin","kontrollü çay dökümü","yedek pantolon"],"6C": ["helmet rig","yaka mik","devamlılık: 1A ile aynı","kum makro"],"7B": ["yolcu koltuğu kamera","yaka mik (FKT + soru)","röportaj 30 dk, sürüşte","yol takip: ilk 15 dk"],"7A": ["helmet rig","yaka mik"],"5A": ["helmet rig","yaka mik","yüksek açı: pole / crane"],"5B": ["helmet rig","yaka mik","tilt up"],"8A": ["helmet rig","yaka mik","son ışık: gün batımı 17.44"]};
const KUR = {
  "2A": "Yükleme için: Proace'in yanına halılar ve yorganlar taşınır, arka kapılar kapalı. Uzun halı ve Smart Cargo bölmesi hazır.",
  "3A": "Lastik için: kova, sabunlu su, lastik fırçası ve havlu aracın yanında; lastikler kirli. Hızlandırılmış için sabit kamera kurulur.",
  "3B": "Sürüş için: FKT'nin telefonu ve kablosu, navigasyonda örnek adres, yolcu koltuğu kamerası. Gömlekler yan sürgülü kapı tarafında askıda.",
  "4A": "1. teslimat için: dar sokakta park yeri; gömlekler yan sürgülü kapıdan alınacak şekilde, halılar ve yorganlar yerinde.",
  "5A": "2. teslimat için: 5 katlı apartman önü; paketli halı ve kıyafet poşetleri arka kapının ağzında.",
  "5B": "Uçmakdere için: katlanabilir masa, termos (çay), 2 bardak, simit, peçete, temiz bezler, yedek pantolon araçta. Paspas, kum ve halı fırçası da yanımızda.",
  "6A": "Kabinde çay için: masa açılmaya hazır, termos dolu, bardaklar ve simitler; dökülecek çay ılık, yedek pantolonlar elde.",
  "6B": "Açılış + paspas için: araç paspasına kum yedirilir, yedek paspas ve kum hazır, halı fırçası; FKT kostümü ve duruşu açılışa göre.",
  "1A": "Son adres için: uzun paketli halı araçta, ucu tutulabilir durumda. Kabinde çay ve kum temizlenir.",
  "7A": "Dönüş röportajı için: FKT yaka mik, sorular hazır, yolcu koltuğu kamerası; b team araç takip yerinde.",
  "7B": "Dükkâna dönüş için: dükkân ışıkları açık, lastik fırçası elimizde.",
};
const SAHNE = Object.fromEntries(D.scenes.map((r) => [r[0], r]));
const bosMu = (t) => /^[–-]\s*$/.test((t || "").trim()) || /^[–-]\s/.test((t || "").trim());
function propsListe(t) { return bosMu(t) ? [] : t.split(/,\s*(?![^()]*\))/).map((x) => x.trim()).filter(Boolean); }

pres.addSection({ title: "Akış" });
FLOW.forEach((f) => {
  if (f.tip === "blok") {
    const s = pres.addSlide({ masterName: "BLOK", sectionTitle: "Akış" });
    s.addText(f.saat, { x: 0.5, y: 0.35, w: 9, h: 0.6, fontSize: 28, bold: true, color: INK, margin: 0, isTextBox: true, objectName: nm("blok-saat") });
    s.addText(f.baslik, { x: 0.5, y: 0.95, w: 9, h: 0.45, fontSize: 18, color: INK, margin: 0, isTextBox: true, objectName: nm("blok-baslik") });
    f.satir.forEach(([saat, ne, not], j) => {
      const y = 1.7 + j * 0.78;
      s.addText(saat, { x: 0.5, y, w: 1.6, h: 0.6, fontSize: 13, bold: true, color: INK, margin: 0, valign: "top", isTextBox: true, objectName: nm("b-saat") });
      s.addText([{ text: ne, options: { color: INK, breakLine: !!not } }].concat(not ? [{ text: not, options: { color: SOFT, fontSize: 10 } }] : []), {
        x: 2.2, y, w: 7.3, h: 0.7, fontSize: 13, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("b-ne") });
    });
    return;
  }
  const ids = [f.id].concat(f.ek || []);
  const r = SAHNE[f.id];
  const zaman = r[2];
  const metin = f.ayni ? ids.flatMap((x, k) => (k ? [["ayrac", KISA[x]]] : []).concat(SM2[x] || SM[x] || [])) : SM2[f.id] || SM[f.id] || [];
  let props = f.props ? f.props.slice() : [];
  if (!f.props) ids.forEach((x) => propsListe(SAHNE[x][4]).forEach((p) => { if (!props.includes(p)) props.push(p); }));
  props = props.map((p) => p.replace(/\s*\([1-8][A-D] ile aynı\)/, ""));
  const tekP = [f.pt, r[5]].filter((x) => x && !bosMu(x));
  (f.ek || []).forEach((x) => { if (!bosMu(SAHNE[x][5])) tekP.push(`${x} insert: ${SAHNE[x][5]}`); });
  const postP = [f.pp, r[6]].concat((f.ek || []).map((x) => SAHNE[x][6])).filter((x) => x && !bosMu(x));
  const birlesik = [...new Set(ids.flatMap((x) => D.frames[x] || []))].sort();
  D.frames["_" + f.id] = birlesik;
  const kareler = kareAraligi("_" + f.id);
  const baslik = (f.teslim ? f.teslim + ". teslimat · " : "") + (f.kisa || KISA[f.id]);
  const alt = `${zaman.replace(" · ", " ")} · kare ${kareler}`;
  const kur = KUR[f.id];
  const kap = kur ? 18.5 : 20.5;
  const oran = satir(metin, 64) / kap;
  const sigdir = oran <= 1.5;
  const sayfalar = sigdir ? [metin] : sayfala(metin, kap, 64, 20.5, 98);
  const punto = !sigdir || oran <= 1 ? 11.5 : oran <= 1.28 ? 10 : 9.5;
  sayfalar.forEach((parca, pi) => {
    const devam = pi > 0;
    const s = pres.addSlide({ masterName: "AKIS", sectionTitle: "Akış" });
    baslikBandi(s, f.saat, f.yer, alt, baslik + (sayfalar.length > 1 ? `  ${pi + 1}/${sayfalar.length}` : ""));
    let ust = 1.42;
    if (false) {
      s.addText(f.slot, { x: 0.5, y: ust, w: 9, h: 0.25, fontSize: 9.5, color: ACC, margin: 0, isTextBox: true, fit: "shrink", objectName: nm("slot") });
      ust += 0.32;
    }
    const SW = devam ? 9 : 6.25;
    s.addText(akisRuns(parca), { x: 0.5, y: ust, w: SW, h: (kur ? 4.55 : 5.0) - ust, fontSize: punto, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("akis") });
    if (kur) {
      kart(s, 0.5, 4.62, 9, 0.42);
      s.addText([{ text: "kurulum > ", options: { bold: true, color: ACC } }, { text: kur, options: { color: INK } }],
        { x: 0.6, y: 4.65, w: 8.8, h: 0.36, fontSize: 8.5, margin: 0, valign: "middle", isTextBox: true, fit: "shrink", objectName: nm("kurulum") });
    }
    if (!devam) {
      const X = 6.95, W = 2.55;
      const ph = Math.min(2.0, 0.34 + Math.max(1, props.length) * 0.17);
      kart(s, X, ust, W, ph);
      kutuBaslik(s, "props", X + 0.1, ust + 0.05, W - 0.2);
      if (!props.length) {
        s.addText("–", { x: X + 0.1, y: ust + 0.3, w: W - 0.2, h: 0.2, fontSize: 8.5, color: SOFT, margin: 0, isTextBox: true, objectName: nm("props-yok") });
      } else {
        checklist(s, props, X + 0.1, ust + 0.3, W - 0.2, ph - 0.34, 8);
      }
      const ty = ust + ph + 0.1, th = Math.min((kur ? 4.52 : 5.0) - ty, 0.42 + 0.2 * (TEK[f.id] || []).length);
      kart(s, X, ty, W, th);
      kutuBaslik(s, "teknik", X + 0.1, ty + 0.05, W - 0.2);
      notlar(s, TEK[f.id] || [], X + 0.1, ty + 0.3, W - 0.2, Math.min(th - 0.35, 0.2 * (TEK[f.id] || []).length + 0.1), 8);
      if (f.bteam) {
        const by = ty + th + 0.1, bh = 0.42 + 0.2 * 2;
        kart(s, X, by, W, bh);
        kutuBaslik(s, "b team", X + 0.1, by + 0.05, W - 0.2);
        notlar(s, ["araç takip: FX3", "Movmax + Osmo Pocket 3"], X + 0.1, by + 0.3, W - 0.2, bh - 0.35, 8);
      }
    }
  });
});

// ================= AÇIK SORULAR =================
pres.addSection({ title: "Sonuç" });
{
  const s = slide("> açık sorular · çekimden önce", "Kapanması gerekenler", "Sonuç");
  checklist(s, [
    "5. kat şakası için 5 katlı apartman: müşteri evi mi, yakınında bir bina mı? (sabah scout)",
    "Uçmakdere'de kesin nokta: geri geri park, açık manzara",
    "Hava durumu 19.12: yağmurda yedek plan",
    "Sürüş ve dar sokak repliklerinde \"İstanbul\": FKT Tekirdağ'a göre mi söyleyecek?",
    "Dönüş röportajı soruları VO mu, ekranda yazı mı? 2. sorunun cevabı yarım",
    "Şerit takip ve ön çarpışma uyarısı sette gösterilebilir mi?",
    "Teslimat noktalarında izin / haber",
  ], 0.5, 1.3, 9, 3.6, 13);
}
// ================= İHTİYAÇLAR (tek sayfa) =================
{
  const s = slide("> ihtiyaçlar · kimden ne gelecek", "fyz.fyi · kuru temizlemeci · Toyota", "Sonuç");
  const KOL = [
    ["fyz.fyi", [
      "Helmet rig + operatör, hafif kamera, geniş lens",
      "Yolcu koltuğu kamera rig'i",
      "Tripod, slider, makro, pole",
      "Yaka mikrofonu x2, ses kayıtçı",
      "B team araç takip: FX3, Movmax + Osmo Pocket 3",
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

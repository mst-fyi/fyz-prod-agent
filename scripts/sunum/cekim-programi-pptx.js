const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/root/.claude/skills/synced/0810e27e-c0c0-45cc-b7b0-73fa89d042fc_1a2580be-4c03-4409-bd32-ba98d1f19126/pptx/scripts/apply_theme.js");

const HEX = { deep: "000D21", alice: "EFF8FF", baby: "8ACFEF", munsell: "00DEFF", azure: "0080FF", palatinate: "273BE2", electric: "0000FF", zaffre: "0014A8", ultra: "120A8F" };
const THEME = {
  name: "fyz.fyi deep blue", headFontFace: "Kode Mono", bodyFontFace: "Kode Mono",
  colors: { dk1: HEX.deep, lt1: HEX.alice, dk2: HEX.zaffre, lt2: HEX.baby, accent1: HEX.munsell, accent2: HEX.electric, accent3: HEX.azure, accent4: HEX.palatinate, accent5: HEX.ultra, accent6: HEX.baby, hlink: HEX.munsell, folHlink: HEX.baby },
};
const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.theme = { headFontFace: "Kode Mono", bodyFontFace: "Kode Mono" };
pres.title = "Proace Cargo · FKT · Çekim programı v2";
pres.company = "fyz.fyi";
const C = pres.SchemeColor;
const BG = C.text1, INK = C.background1, SOFT = C.background2, ACC = C.accent1, CARD = C.accent5, PAL = C.accent4;
const PROJ = "Toyota Proace Cargo · Esnaflar Test Ediyor // FKT · çekim programı v2 · 19.12.2026";

pres.defineSlideMaster({
  title: "ICERIK", background: { color: BG }, margin: [0.5, 0.5, 0.6, 0.5],
  objects: [
    { text: { text: "fyz(·)fyi", options: { x: 0.5, y: 5.13, w: 1.4, h: 0.28, fontSize: 9, color: SOFT, margin: 0 } } },
    { text: { text: PROJ, options: { x: 1.9, y: 5.13, w: 6.8, h: 0.28, fontSize: 8, color: SOFT, margin: 0 } } },
    { placeholder: { options: { name: "etiket", type: "body", x: 0.5, y: 0.3, w: 9, h: 0.28, fontSize: 10, color: ACC, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.55, w: 9, h: 0.6, fontSize: 24, bold: true, color: INK, margin: 0, valign: "top", align: "left" }, text: "" } },
  ],
  slideNumber: { x: 9.0, y: 5.13, w: 0.5, h: 0.28, fontSize: 9, color: SOFT, align: "right" },
});
pres.addSection({ title: "Program" });
let n = 0; const nm = (s) => `${s}-${++n}`;
function slide(etiket, baslik) {
  const s = pres.addSlide({ masterName: "ICERIK", sectionTitle: "Program" });
  s.addText(etiket, { placeholder: "etiket" });
  s.addText(baslik, { placeholder: "title" });
  return s;
}

// [saat, sahne, plan, teknik, sanat, tip]  tip: c=çekim, b=blok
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

// 1. sayfa: künye
{
  const s = slide("> çekim programı v2 · taslak", "Cumartesi 19.12 · Tekirdağ");
  const bilgi = [
    ["tarih", "Cumartesi 19.12.2026"], ["kahvaltı / çıkış", "07.00 / 07.45 · Ramada"], ["dükkân · hazırlık", "08.00"],
    ["ilk motor", "09.00"], ["öğle", "12.30–13.15 · Uçmakdere"], ["son sahne (8A)", "17.05–17.25"],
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
    { text: "dükkân ve yükleme > gidiş yolu sürüş (55 dk) > Uçmakdere > dönüş röportajı > Sezer Tem > müşteri evi > son ışıkta dükkân", options: { color: INK, breakLine: true } },
    { text: "cast: ", options: { bold: true, color: ACC } },
    { text: "FKT · kamera operatörü (helmet rig, elleri kadrajda)", options: { color: INK, breakLine: true } },
    { text: "2. ünite (insert): ", options: { bold: true, color: ACC } },
    { text: "3C, 4B, 5C, 6D, 7C, hızlandırılmış lastik, kum makrosu, geri park dış planı", options: { color: INK } },
  ], { x: 0.5, y: 3.5, w: 9, h: 1.4, fontSize: 11, margin: 0, valign: "top", paraSpaceAfter: 6, isTextBox: true, objectName: "ozet" });
}

// program tablosu
const head = ["saat", "sahne", "plan", "teknik", "sanat / kostüm"].map((t) => ({ text: t, options: { bold: true, color: ACC } }));
const PER = 7;
for (let i = 0; i < P.length; i += PER) {
  const s = slide(`> program · ${i / PER + 1}/${Math.ceil(P.length / PER)}`, P[i][0].split("–")[0] + " – " + P[Math.min(i + PER, P.length) - 1][0].split("–")[1]);
  const rows = [head];
  P.slice(i, i + PER).forEach(([saat, sahne, plan, tek, san, tip]) => {
    const blok = tip === "b";
    const o = { fill: { color: blok ? PAL : BG } };
    rows.push([
      { text: saat, options: { ...o, bold: true, color: INK } },
      { text: sahne, options: { ...o, bold: true, color: blok ? INK : ACC } },
      { text: plan, options: { ...o, color: INK } },
      { text: tek, options: { ...o, color: SOFT } },
      { text: san, options: { ...o, color: SOFT } },
    ]);
  });
  s.addTable(rows, {
    x: 0.5, y: 1.25, w: 9, colW: [1.05, 0.85, 3.3, 1.95, 1.85], fontSize: 9, valign: "top",
    border: { type: "solid", pt: 0.5, color: HEX.zaffre }, margin: [3, 4, 3, 4], objectName: nm("tablo"),
  });
}

(async () => {
  const out = __dirname + "/Proace FKT cekim programi v2.pptx";
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("ok");
})();

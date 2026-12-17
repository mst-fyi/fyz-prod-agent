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
pres.title = "Proace Cargo · FKT · Breakdown v0.1";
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

const PROJ = "Toyota Proace Cargo · Esnaflar Test Ediyor // Freedom Kuru Temizleme";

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
    { text: { text: PROJ + " · breakdown v0.1", options: { x: 1.9, y: 5.13, w: 6.8, h: 0.28, fontSize: 8, color: SOFT, margin: 0 } } },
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

// ================= KAPAK =================
pres.addSection({ title: "Kapak" });
{
  const s = pres.addSlide({ masterName: "KAPAK", sectionTitle: "Kapak" });
  s.addText("fyz(·)fyi", { x: 0.6, y: 0.5, w: 4, h: 0.5, fontSize: 22, color: INK, margin: 0, isTextBox: true, objectName: "logo" });
  s.addText("fyz(breakdown)fyi", { x: 0.6, y: 1.55, w: 8.8, h: 0.8, fontSize: 40, bold: true, color: INK, margin: 0, isTextBox: true, objectName: "kapak-baslik" });
  s.addText("Toyota Proace Cargo", { x: 0.6, y: 2.45, w: 8.8, h: 0.45, fontSize: 20, color: ACC, margin: 0, isTextBox: true, objectName: "kapak-musteri" });
  s.addText("Esnaflar Test Ediyor // Freedom Kuru Temizleme", { x: 0.6, y: 2.9, w: 8.8, h: 0.4, fontSize: 16, color: SOFT, margin: 0, isTextBox: true, objectName: "kapak-is" });
  s.addText([
    { text: "senaryo breakdown v0.1 · 17.12.2026", options: { breakLine: true } },
    { text: "sette takip: her sahnede [ ] kutularını [x] yap" },
  ], { x: 0.6, y: 4.3, w: 8.8, h: 0.6, fontSize: 11, color: SOFT, margin: 0, isTextBox: true, objectName: "kapak-alt" });
  s.addText("( · )", { x: 7.2, y: 0.35, w: 2.3, h: 0.7, fontSize: 32, color: ELEC, align: "right", margin: 0, isTextBox: true, objectName: "ikon" });
}

// ================= ÖZET =================
pres.addSection({ title: "Özet" });
{
  const s = icerik("Özet", "> özet", "Tek film, gerçek esnaf, POV");
  s.addText("Kamera esnafın yeni yardımcısı: ellerimiz kadrajda, hiç konuşmayız. Replikler örnek; FKT kendi sözleriyle söyler.", {
    x: 0.5, y: 1.2, w: 9, h: 0.5, fontSize: 13, color: SOFT, margin: 0, isTextBox: true, objectName: "ozet-metin" });
  const stats = [
    ["19", "sahne satırı", "14 hikâye + 5 insert"],
    ["2 + 0,5", "çekim günü", "İstanbul, Uçmakdere, insert"],
    ["11", "ürün süperi", "hepsi Toyota teyidi ister"],
    ["16", "açık soru", "çekim öncesi kapanmalı"],
  ];
  stats.forEach(([n, l, a], i) => {
    const x = 0.5 + i * 2.3;
    kart(s, x, 1.9, 2.1, 1.45);
    s.addText(n, { x: x + 0.15, y: 2.0, w: 1.8, h: 0.6, fontSize: 30, bold: true, color: ACC, margin: 0, isTextBox: true, objectName: nm("stat") });
    s.addText(l, { x: x + 0.15, y: 2.6, w: 1.8, h: 0.3, fontSize: 12, color: INK, margin: 0, isTextBox: true, objectName: nm("stat-etiket") });
    s.addText(a, { x: x + 0.15, y: 2.9, w: 1.85, h: 0.35, fontSize: 9, color: SOFT, margin: 0, isTextBox: true, objectName: nm("stat-alt") });
  });
  kutuBaslik(s, "en kritik 3 risk", 0.5, 3.6, 4);
  const riskler = [
    "Esnaf oyuncu değil ve gerçek trafikte sürerek konuşuyor",
    "11 ürün iddiası: değerler araç versiyonuna bağlı, yazılı teyit",
    "Uçmakdere uzak (2–2,5 saat): ayrı gün, aralıkta hava riski",
  ];
  s.addText(riskler.map((t, i) => ({ text: `0${i + 1}  ${t}`, options: { breakLine: i < 2, paraSpaceAfter: 4 } })), {
    x: 0.5, y: 3.9, w: 9, h: 1.0, fontSize: 12, color: INK, margin: 0, valign: "top", isTextBox: true, objectName: "ozet-riskler" });
}

// ================= GÜN PLANI =================
{
  const s = icerik("Özet", "> gün tahmini", "2 gün + yarım gün insert");
  D.days.forEach((d, i) => {
    const x = 0.5 + i * 3.05, y = 1.3, w = 2.85, h = 3.6;
    kart(s, x, y, w, h, i === 2 ? PAL : CARD);
    s.addText(gunAdi(d[0]), { x: x + 0.2, y: y + 0.15, w: w - 0.4, h: 0.4, fontSize: 18, bold: true, color: ACC, margin: 0, isTextBox: true, objectName: nm("gun") });
    s.addText(d[1], { x: x + 0.2, y: y + 0.55, w: w - 0.4, h: 0.5, fontSize: 10, color: SOFT, margin: 0, isTextBox: true, objectName: nm("gun-lok") });
    const ids = d[2].split(",").map((t) => t.trim());
    s.addText(ids.map((id, j) => ({ text: `${id}  ${KISA[id]}`, options: { breakLine: j < ids.length - 1, paraSpaceAfter: 2 } })), {
      x: x + 0.2, y: y + 1.1, w: w - 0.35, h: 2.35, fontSize: 10.5, color: INK, margin: 0, valign: "top", isTextBox: true, objectName: nm("gun-sahne") });
  });
}

// ================= SAHNELER =================
pres.addSection({ title: "Sahneler" });
{
  const s = icerik("Sahneler", "> sahneler", "Sahne listesi ve storyboard kareleri");
  const rows = [[
    { text: "", options: { bold: true } }, { text: "#", options: { bold: true } }, { text: "sahne", options: { bold: true } },
    { text: "zaman", options: { bold: true } }, { text: "gün", options: { bold: true } }, { text: "kareler", options: { bold: true } },
  ]];
  D.scenes.forEach((r) => rows.push(["[ ]", r[0], KISA[r[0]], r[2].replace("İç · ", "İç ").replace("Dış · ", "Dış "), gunAdi(GUN[r[0]] || "–"), kareAraligi(r[0])]));
  s.addTable(rows, {
    x: 0.5, y: 1.25, w: 9, colW: [0.45, 0.5, 2.9, 2.35, 0.8, 2.0], fontSize: 8.5, color: INK,
    fill: { color: BG }, border: { type: "solid", pt: 0.5, color: HEX.zaffre }, rowH: 0.18, margin: [1, 4, 1, 4],
    objectName: "sahne-tablosu",
  });
}

D.scenes.forEach((r) => {
  const [id, tanim, zaman, cast, props, teknik, post] = r;
  const s = icerik("Sahneler", `> sahne · ${gunAdi(GUN[id] || "–")} · storyboard ${kareAraligi(id)}`, KISA[id]);
  // sol: numara ve tanım
  s.addText(id, { x: 0.5, y: 1.2, w: 1.6, h: 0.85, fontSize: 46, bold: true, color: ACC, margin: 0, isTextBox: true, objectName: nm("sahne-no") });
  s.addText(zaman, { x: 2.1, y: 1.35, w: 2.4, h: 0.55, fontSize: 11, color: INK, margin: 0, valign: "middle", isTextBox: true, objectName: nm("zaman") });
  s.addText(tanim, { x: 0.5, y: 2.15, w: 4.0, h: 1.75, fontSize: 12, color: INK, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("tanim") });
  kutuBaslik(s, "cast", 0.5, 4.05, 4);
  s.addText(cast, { x: 0.5, y: 4.32, w: 4.0, h: 0.6, fontSize: 11, color: SOFT, margin: 0, valign: "top", isTextBox: true, objectName: nm("cast") });
  // sağ: kartlar
  kart(s, 4.8, 1.2, 4.7, 1.85);
  kutuBaslik(s, "props / sanat", 5.0, 1.3, 4.3);
  if (/^[–-]/.test(props)) {
    s.addText("Gerekmiyor", { x: 5.0, y: 1.6, w: 4.35, h: 0.3, fontSize: 10.5, color: SOFT, margin: 0, isTextBox: true, objectName: nm("props-yok") });
  } else {
    const items = props.split(/,\s*(?![^()]*\))/).map((t) => t.trim()).filter(Boolean);
    checklist(s, items, 5.0, 1.6, 4.35, 1.38, 10.5);
  }
  kart(s, 4.8, 3.15, 2.3, 1.75);
  kutuBaslik(s, "teknik / kamera", 4.95, 3.25, 2.1);
  s.addText(teknik, { x: 4.95, y: 3.52, w: 2.05, h: 1.3, fontSize: 9.5, color: INK, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("teknik") });
  kart(s, 7.2, 3.15, 2.3, 1.75);
  kutuBaslik(s, "post", 7.35, 3.25, 2.1);
  s.addText(post, { x: 7.35, y: 3.52, w: 2.05, h: 1.3, fontSize: 9.5, color: INK, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("post") });
});

// ================= DEPARTMANLAR =================
pres.addSection({ title: "Departmanlar" });
{
  const s = pres.addSlide({ masterName: "BOLUM", sectionTitle: "Departmanlar" });
  s.addText("fyz(departmanlar)fyi", { x: 0.6, y: 2.1, w: 8.8, h: 0.8, fontSize: 34, bold: true, color: INK, margin: 0, isTextBox: true, objectName: "bolum-dep" });
  s.addText("11 departman · brief'lerin ham hali", { x: 0.6, y: 2.9, w: 8.8, h: 0.4, fontSize: 14, color: INK, margin: 0, isTextBox: true, objectName: "bolum-dep-alt" });
}
const depGrup = [["Casting", "Araç"], ["Sanat", "Kostüm"], ["Lokasyon", "Kamera ve grip"], ["Işık", "Ses", "Makyaj ve saç"], ["Post ve VFX", "Güvenlik ve set"]];
depGrup.forEach((grup) => {
  const s = icerik("Departmanlar", "> departman ihtiyaçları", grup.join(" · "));
  const n = grup.length, gap = 0.2, w = (9 - gap * (n - 1)) / n;
  grup.forEach((d, i) => {
    const x = 0.5 + i * (w + gap);
    kart(s, x, 1.3, w, 3.6);
    kutuBaslik(s, d.toLowerCase(), x + 0.18, 1.42, w - 0.3);
    checklist(s, DEP[d], x + 0.18, 1.75, w - 0.32, 3.05, n === 3 ? 10 : 11);
  });
});

// ================= RİSKLER =================
pres.addSection({ title: "Riskler" });
const varRisk = D.risks.filter((r) => r[1] === "Var");
const yokRisk = D.risks.filter((r) => r[1] === "Yok");
const RP = 5;
for (let p = 0; p < varRisk.length; p += RP) {
  const s = icerik("Riskler", `> risk kontrol listesi · ${p / RP + 1}/${Math.ceil(varRisk.length / RP)}`, "Riskler ve önerilen çözümler");
  varRisk.slice(p, p + RP).forEach((r, i) => {
    const y = 1.22 + i * 0.75;
    kart(s, 0.5, y, 9, 0.7);
    s.addText(r[0], { x: 0.65, y: y + 0.08, w: 1.8, h: 0.55, fontSize: 10.5, bold: true, color: ACC, margin: 0, valign: "top", isTextBox: true, objectName: nm("risk-ad") });
    s.addText(r[3], { x: 2.55, y: y + 0.07, w: 5.55, h: 0.58, fontSize: 9, color: INK, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("risk-cozum") });
    s.addText("sorumlu: " + r[4], { x: 8.2, y: y + 0.07, w: 1.2, h: 0.58, fontSize: 9, color: SOFT, margin: 0, valign: "top", isTextBox: true, objectName: nm("risk-sorumlu") });
  });
  if (p + RP >= varRisk.length) {
    s.addText("risk yok: " + yokRisk.map((r) => r[0].toLowerCase()).join(" · "), {
      x: 0.5, y: 1.22 + (varRisk.length - p) * 0.75 + 0.05, w: 9, h: 0.3, fontSize: 10, color: SOFT, margin: 0, isTextBox: true, objectName: nm("risk-yok") });
  }
}

// ================= AÇIK SORULAR =================
pres.addSection({ title: "Açık sorular" });
for (let p = 0; p < D.qs.length; p += 8) {
  const s = icerik("Açık sorular", `> açık sorular · ${p + 1}–${Math.min(p + 8, D.qs.length)} / ${D.qs.length}`, "Çekimden önce kapanmalı");
  checklist(s, D.qs.slice(p, p + 8), 0.5, 1.3, 9, 3.6, 12);
}

// ================= KAPANIŞ =================
{
  const s = pres.addSlide({ masterName: "KAPAK", sectionTitle: "Açık sorular" });
  s.addText("fyz(sıradaki)fyi", { x: 0.6, y: 1.3, w: 8.8, h: 0.7, fontSize: 32, bold: true, color: INK, margin: 0, isTextBox: true, objectName: "son-baslik" });
  const adim = [
    "Açık soruların cevapları > breakdown v0.2",
    "Çekim akışı (gün gün set programı)",
    "Departman brief taslakları",
    "Storyboard görselleri (53 kare, onayla)",
    "Takvim ve teslim listesi > Notion",
  ];
  s.addText(adim.map((t, i) => ({ text: `0${i + 1}  ${t}`, options: { breakLine: i < adim.length - 1, paraSpaceAfter: 6 } })), {
    x: 0.6, y: 2.2, w: 8.8, h: 2.2, fontSize: 15, color: INK, margin: 0, valign: "top", isTextBox: true, objectName: "son-adimlar" });
  s.addText("fyz(·)fyi", { x: 0.6, y: 4.85, w: 3, h: 0.35, fontSize: 12, color: ACC, margin: 0, isTextBox: true, objectName: "son-logo" });
}

(async () => {
  const out = __dirname + "/Proace FKT breakdown v0.1.pptx";
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("ok");
})();

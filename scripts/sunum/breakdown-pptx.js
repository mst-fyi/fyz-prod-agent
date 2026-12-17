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
pres.title = "Proace Cargo · FKT · Breakdown v0.3";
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
    { text: { text: PROJ + " · breakdown v0.3 · set Tekirdağ", options: { x: 1.9, y: 5.13, w: 6.8, h: 0.28, fontSize: 8, color: SOFT, margin: 0 } } },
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

const TED = JSON.parse(fs.readFileSync(__dirname + "/tedarik.json", "utf8"));
pres.addSection({ title: "Tedarik" });
TED.forEach((g) => {
  g.gruplar.forEach((gr, gi) => {
    const s = icerik("Tedarik", `> kimden ne istenecek · ${g.kisa} · ${gi + 1}/${g.gruplar.length}`, `${g.kim} · ${gr.ad}`);
    kart(s, 0.5, 1.25, 9, 3.7);
    checklist(s, gr.maddeler, 0.7, 1.45, 8.6, 3.4, 13.5);
  });
});

pres.addSection({ title: "Sahneler" });
D.scenes.forEach((r) => {
  const [id, tanim, zaman, cast, props, teknik, post] = r;
  const metin = SM[id] || [];
  const sayfalar = sayfala(metin, 22, 56, 22, 110);
  const etiket = `> ${gunAdi(GUN[id] || "–")} · ${zaman} · storyboard ${kareAraligi(id)}`;
  sayfalar.forEach((parca, pi) => {
    const devam = pi > 0;
    const s = icerik("Sahneler", etiket, `${id} · ${KISA[id]}` + (devam ? ` (devam ${pi + 1}/${sayfalar.length})` : ""));
    if (!devam) {
      // sol: senaryo ve replikler
      kutuBaslik(s, "senaryo ve replikler" + (sayfalar.length > 1 ? ` · 1/${sayfalar.length}` : ""), 0.5, 1.22, 4.6);
      s.addText(akisRuns(parca), { x: 0.5, y: 1.52, w: 4.6, h: 3.45, fontSize: 10, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("akis") });
      // sağ: ihtiyaçlar
      const X = 5.3, W = 4.2;
      kart(s, X, 1.22, W, 1.72);
      kutuBaslik(s, "props / sanat", X + 0.15, 1.3, W - 0.3);
      if (/^[–-]/.test(props)) {
        s.addText("Gerekmiyor", { x: X + 0.15, y: 1.6, w: W - 0.3, h: 0.3, fontSize: 10, color: SOFT, margin: 0, isTextBox: true, objectName: nm("props-yok") });
      } else {
        const items = props.split(/,\s*(?![^()]*\))/).map((t) => t.trim()).filter(Boolean);
        if (items.length > 6) {
          const yari = Math.ceil(items.length / 2), cw = (W - 0.4) / 2;
          checklist(s, items.slice(0, yari), X + 0.15, 1.58, cw, 1.3, 9.5);
          checklist(s, items.slice(yari), X + 0.25 + cw, 1.58, cw, 1.3, 9.5);
        } else {
          checklist(s, items, X + 0.15, 1.58, W - 0.3, 1.3, 10);
        }
      }
      kart(s, X, 3.02, W, 0.5, BG);
      s.addText([{ text: "cast  ", options: { bold: true, color: ACC } }, { text: cast, options: { color: INK } }], {
        x: X, y: 3.02, w: W, h: 0.42, fontSize: 10, margin: 0, valign: "top", isTextBox: true, objectName: nm("cast") });
      kart(s, X, 3.5, (W - 0.1) / 2, 1.45);
      kutuBaslik(s, "teknik / kamera", X + 0.12, 3.58, (W - 0.1) / 2 - 0.2);
      s.addText(teknik, { x: X + 0.12, y: 3.85, w: (W - 0.1) / 2 - 0.2, h: 1.05, fontSize: 8.5, color: INK, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("teknik") });
      const X2 = X + (W - 0.1) / 2 + 0.1;
      kart(s, X2, 3.5, (W - 0.1) / 2, 1.45);
      kutuBaslik(s, "post", X2 + 0.12, 3.58, (W - 0.1) / 2 - 0.2);
      s.addText(post, { x: X2 + 0.12, y: 3.85, w: (W - 0.1) / 2 - 0.2, h: 1.05, fontSize: 8.5, color: INK, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("post") });
    } else {
      kutuBaslik(s, `senaryo ve replikler · ${pi + 1}/${sayfalar.length}`, 0.5, 1.22, 9);
      s.addText(akisRuns(parca), { x: 0.5, y: 1.52, w: 9, h: 3.45, fontSize: 10, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("akis") });
    }
  });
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

(async () => {
  const out = __dirname + "/Proace FKT breakdown v0.3.pptx";
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("ok");
})();

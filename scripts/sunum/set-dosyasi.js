const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");
const { applyTheme } = (() => {
  const adaylar = [process.env.PPTX_SKILL, ...require("child_process").execSync("ls -d /root/.claude/skills/synced/*/pptx 2>/dev/null || true").toString().split(/\n/)].filter(Boolean);
  for (const a of adaylar) { const p = path.join(a, "scripts/apply_theme.js"); if (fs.existsSync(p)) return require(p); }
  throw new Error("pptx skill'inin apply_theme.js dosyası bulunamadı (PPTX_SKILL ile yol ver)");
})();

// Kullanım: node scripts/sunum/set-dosyasi.js hafiza/projeler/<proje>
// Girdi: <proje>/set-dosyasi.json (sayfalar, künye, açık sorular, ihtiyaçlar)
//        <proje>/sahne-metin.json ve varsa sayfa-metin.json (senaryo satırları; repoya girmez)
const PROJE = path.resolve(process.argv[2] || ".");
const oku = (f, varsayilan) => (fs.existsSync(path.join(PROJE, f)) ? JSON.parse(fs.readFileSync(path.join(PROJE, f), "utf8")) : varsayilan);
const SD = oku("set-dosyasi.json");
if (!SD) { console.error("set-dosyasi.json yok: " + PROJE); process.exit(1); }
const METIN = Object.assign({}, oku("sahne-metin.json", {}), oku("sayfa-metin.json", {}));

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

const ALT = SD.alt_bilgi;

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
    { text: { text: ALT, options: { x: 1.9, y: 5.13, w: 6.8, h: 0.28, fontSize: 8, color: SOFT, margin: 0 } } },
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

function slide(etiket, baslik, section) {
  const s = pres.addSlide({ masterName: "ICERIK", sectionTitle: section });
  s.addText(etiket, { placeholder: "etiket" });
  s.addText(baslik, { placeholder: "title" });
  return s;
}

// ================= KÜNYE =================
pres.addSection({ title: "Program" });
{
  const K = SD.kunye;
  const s = slide(K.etiket, K.baslik, "Program");
  K.bilgi.slice(0, 4).forEach(([k, v], i) => {
    const x = 0.5 + i * 2.3, y = 1.25;
    kart(s, x, y, 2.1, 0.72);
    s.addText(k, { x: x + 0.12, y: y + 0.08, w: 1.9, h: 0.22, fontSize: 8.5, color: ACC, margin: 0, isTextBox: true, objectName: nm("k") });
    s.addText(v, { x: x + 0.12, y: y + 0.32, w: 1.9, h: 0.32, fontSize: 11.5, bold: true, color: INK, margin: 0, isTextBox: true, fit: "shrink", objectName: nm("v") });
  });
  s.addText("günün akışı", { x: 0.5, y: 2.12, w: 4, h: 0.22, fontSize: 9, color: ACC, margin: 0, isTextBox: true, objectName: nm("akis-etiket") });
  const AW = 1.42, AG = 0.1, AH = 0.78;
  K.akis.slice(0, 12).forEach(([saat, yer, ne], i) => {
    const x = 0.5 + (i % 6) * (AW + AG), y = 2.4 + Math.floor(i / 6) * (AH + 0.1);
    kart(s, x, y, AW, AH);
    s.addText([
      { text: saat, options: { bold: true, color: ACC, fontSize: 8.5, breakLine: true } },
      { text: yer, options: { bold: true, color: INK, fontSize: 9, breakLine: true } },
      { text: ne, options: { color: SOFT, fontSize: 7.5 } },
    ], { x: x + 0.08, y: y + 0.07, w: AW - 0.16, h: AH - 0.12, margin: 0, valign: "top", paraSpaceAfter: 2, isTextBox: true, fit: "shrink", objectName: nm("akis-ic") });
  });
  const runs = [];
  (K.alt || []).forEach(([k, v], i, a) => {
    runs.push({ text: k + ": ", options: { bold: true, color: ACC } });
    runs.push({ text: v, options: { color: INK, breakLine: i < a.length - 1 } });
  });
  if (runs.length) s.addText(runs, { x: 0.5, y: 4.25, w: 9, h: 0.7, fontSize: 9, margin: 0, valign: "top", paraSpaceAfter: 2, isTextBox: true, fit: "shrink", objectName: "ozet" });
}

pres.defineSlideMaster({
  title: "AKIS", background: { color: BG },
  objects: [
    { text: { text: "fyz(·)fyi", options: { x: 0.5, y: 5.13, w: 1.4, h: 0.28, fontSize: 9, color: SOFT, margin: 0 } } },
    { text: { text: ALT, options: { x: 1.9, y: 5.13, w: 6.8, h: 0.28, fontSize: 8, color: SOFT, margin: 0 } } },
  ],
  slideNumber: { x: 9.0, y: 5.13, w: 0.5, h: 0.28, fontSize: 9, color: SOFT, align: "right" },
});
pres.defineSlideMaster({
  title: "BLOK", background: { color: ELEC },
  objects: [
    { text: { text: "fyz(·)fyi", options: { x: 0.5, y: 5.13, w: 1.4, h: 0.28, fontSize: 9, color: INK, margin: 0 } } },
    { text: { text: ALT, options: { x: 1.9, y: 5.13, w: 6.8, h: 0.28, fontSize: 8, color: INK, margin: 0 } } },
  ],
  slideNumber: { x: 9.0, y: 5.13, w: 0.5, h: 0.28, fontSize: 9, color: INK, align: "right" },
});

function baslikBandi(s, saat, yer, alt, baslik) {
  s.addText(saat, { x: 0.5, y: 0.28, w: 3.1, h: 0.55, fontSize: 26, bold: true, color: ACC, margin: 0, valign: "middle", isTextBox: true, objectName: nm("saat") });
  s.addText(yer, { x: 3.6, y: 0.28, w: 5.9, h: 0.55, fontSize: 18, bold: true, color: INK, margin: 0, valign: "middle", isTextBox: true, fit: "shrink", objectName: nm("yer") });
  s.addText(baslik, { x: 0.5, y: 0.88, w: 5.6, h: 0.4, fontSize: 16, color: INK, margin: 0, valign: "middle", isTextBox: true, objectName: nm("baslik") });
  s.addText(alt, { x: 6.1, y: 0.88, w: 3.4, h: 0.4, fontSize: 9, color: SOFT, margin: 0, align: "right", valign: "middle", isTextBox: true, objectName: nm("alt") });
}

// metin anahtarları: ["2A"] ya da ["1A", {"ayrac": "Paspas iddiası"}, "6C"]
function metinTopla(anahtarlar) {
  return anahtarlar.flatMap((a) => (typeof a === "string" ? METIN[a] || [] : [["ayrac", a.ayrac]]));
}

pres.addSection({ title: "Akış" });
SD.sayfalar.forEach((f) => {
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
  const metin = metinTopla(f.metin);
  if (!metin.length) console.warn("UYARI: senaryo metni yok: " + f.baslik);
  const props = f.props || [], tek = f.teknik || [], bt = f.bteam || [], kur = f.kurulum || "";
  const kap = kur ? 18.5 : 20.5;
  const oran = satir(metin, 64) / kap;
  const sigdir = oran <= 1.5;
  const sayfalar = sigdir ? [metin] : sayfala(metin, kap, 64, 20.5, 98);
  const punto = !sigdir || oran <= 1 ? 11.5 : oran <= 1.28 ? 10 : 9.5;
  sayfalar.forEach((parca, pi) => {
    const devam = pi > 0;
    const s = pres.addSlide({ masterName: "AKIS", sectionTitle: "Akış" });
    baslikBandi(s, f.saat, f.yer, f.alt || "", f.baslik + (sayfalar.length > 1 ? `  ${pi + 1}/${sayfalar.length}` : ""));
    const ust = 1.42;
    s.addText(akisRuns(parca), { x: 0.5, y: ust, w: devam ? 9 : 6.25, h: (kur ? 4.55 : 5.0) - ust, fontSize: punto, margin: 0, valign: "top", isTextBox: true, fit: "shrink", objectName: nm("akis") });
    if (kur) {
      kart(s, 0.5, 4.62, 9, 0.42);
      s.addText([{ text: "kurulum > ", options: { bold: true, color: ACC } }, { text: kur, options: { color: INK } }],
        { x: 0.6, y: 4.65, w: 8.8, h: 0.36, fontSize: 8.5, margin: 0, valign: "middle", isTextBox: true, fit: "shrink", objectName: nm("kurulum") });
    }
    if (devam) return;
    const X = 6.95, W = 2.55, alt = kur ? 4.52 : 5.0;
    const ph = Math.min(2.0, 0.34 + Math.max(1, props.length) * 0.17);
    kart(s, X, ust, W, ph);
    kutuBaslik(s, "props", X + 0.1, ust + 0.05, W - 0.2);
    if (!props.length) s.addText("–", { x: X + 0.1, y: ust + 0.3, w: W - 0.2, h: 0.2, fontSize: 8.5, color: SOFT, margin: 0, isTextBox: true, objectName: nm("props-yok") });
    else checklist(s, props, X + 0.1, ust + 0.3, W - 0.2, ph - 0.34, 8);
    let y = ust + ph + 0.1;
    [["teknik", tek], ["b team", bt]].forEach(([ad, liste]) => {
      if (!liste.length) return;
      const h = Math.min(alt - y, 0.42 + 0.2 * liste.length);
      if (h < 0.4) { console.warn("UYARI: sağ sütuna sığmadı: " + f.baslik + " / " + ad); return; }
      kart(s, X, y, W, h);
      kutuBaslik(s, ad, X + 0.1, y + 0.05, W - 0.2);
      notlar(s, liste, X + 0.1, y + 0.3, W - 0.2, Math.min(h - 0.35, 0.2 * liste.length + 0.1), 8);
      y += h + 0.1;
    });
  });
});

// ================= AÇIK SORULAR + İHTİYAÇLAR =================
pres.addSection({ title: "Sonuç" });
if ((SD.acik_sorular || []).length) {
  const s = slide("> açık sorular · çekimden önce", "Kapanması gerekenler", "Sonuç");
  checklist(s, SD.acik_sorular, 0.5, 1.3, 9, 3.6, SD.acik_sorular.length > 9 ? 11 : 13);
}
if ((SD.ihtiyaclar || []).length) {
  const s = slide("> ihtiyaçlar · kimden ne gelecek", SD.ihtiyaclar_baslik || SD.ihtiyaclar.map((k) => k[0]).join(" · "), "Sonuç");
  const n = SD.ihtiyaclar.length, gw = 9 / n;
  SD.ihtiyaclar.forEach(([ad, items], i) => {
    const x = 0.5 + i * gw, w = gw - 0.2;
    kart(s, x, 1.22, w, 3.75);
    kutuBaslik(s, ad, x + 0.15, 1.3, w - 0.3);
    checklist(s, items, x + 0.15, 1.6, w - 0.25, 3.3, 9);
  });
}

(async () => {
  const out = path.join(PROJE, SD.dosya || "set dosyasi.pptx");
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log("ok: " + out);
})();

// One entry per project image. Which brand kit: SpeedyLabX for lab research, hei for personal and team work.
// Real screenshots and the paper's own figure are placed unaltered: cropped and framed, never recoloured.
const LAB = { bg: "#0A0A0A", line: "#808080", ink: "#F5F5F5", focus: "#C8FF32", block: "#191919", mute: "#B4B4B4" };
const HEI = { ink: "#152344", cobalt: "#214CE8", mist: "#EDF1F5", paper: "#F7F9FB", haze: "#A8C2EB", leaf: "#D7ED91" };

const text = (x, y, s, size, { fill = LAB.ink, w = 600, f = "Grotesk", a = "start" } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" font-family="${f}" fill="${fill}" text-anchor="${a}">${s}</text>`;
const arrow = (d, c = LAB.line) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="4" marker-end="url(#${c === LAB.focus ? "af" : "a"})"/>`;
const defs = `<defs>${[["a", LAB.line], ["af", LAB.focus]].map(([id, c]) => `<marker id="${id}" markerUnits="userSpaceOnUse" markerWidth="26" markerHeight="26" refX="20" refY="13" orient="auto"><path d="M4 3 20 13 4 23" fill="none" stroke="${c}" stroke-width="4"/></marker>`).join("")}</defs>`;
const box = (x, y, w, h, title, lines = [], { focus = false, size = 38 } = {}) => {
  const c = focus ? "#0A0A0A" : LAB.ink, m = focus ? "#0A0A0A" : LAB.mute, total = size + lines.length * 40, top = y + (h - total) / 2 + size * .8;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${focus ? LAB.focus : LAB.block}" ${focus ? "" : 'stroke="#4A4A4A" stroke-width="2"'}/>` + text(x + 28, top, title, size, { fill: c }) + lines.map((l, i) => text(x + 28, top + 42 + i * 40, l, 29, { fill: m, w: 450, f: "Inter" })).join("");
};
// modular grid ground, name and one plain line at the foot, the lab symbol once
const lab = (name, line, body, logo) => ({ w: 1600, h: 900, html: `<svg width="1600" height="900" viewBox="0 0 1600 900"><rect width="1600" height="900" fill="${LAB.bg}"/>${defs}
<g stroke="#1B1B1B" stroke-width="2">${Array.from({ length: 15 }, (_, i) => `<path d="M${(i + 1) * 100} 0V900"/>`).join("")}${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${(i + 1) * 100}H1600"/>`).join("")}</g>
${body}${text(70, 812, name, 62, { w: 700 })}${text(70, 858, line, 29, { fill: LAB.mute, w: 450, f: "Inter" })}</svg><img src="${logo}" style="position:absolute;right:70px;bottom:42px;height:58px">` });

const rnd = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const leaf = (x, y, s, r, c, rib) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C62-70 66-190 0-290C-66-190-62-70 0 0Z" fill="${c}"/><path d="M0 0V-262M0-60 34-104M0-60-34-104M0-120 38-166M0-120-38-166M0-180 28-222M0-180-28-222" stroke="${rib}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const plant = (x, y, s, c, rib, turn = 0) => [-78, -40, 0, 38, 76].map((r, i) => leaf(x, y, s * (i === 2 ? 1.15 : 1), r + turn, c, rib)).join("");
const hei = (w, h, bg, plants, body) => ({ w, h, html: `<div style="position:absolute;inset:0;background:${bg}"></div><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;inset:0">${plants}</svg>${body}` });
// a real screenshot: x,y,width of the window, then which part of the source it shows
const shot = (src, sw, x, y, w, h, sx, sy, zoom, r = 22) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;overflow:hidden;box-shadow:0 26px 60px #15234466,0 0 0 2px #15234422;background:url(${src}) ${-sx * zoom}px ${-sy * zoom}px/${sw * zoom}px auto no-repeat"></div>`;

export const art = ({ image, svg, logo }) => ({
  "smokenet-system": lab("SmokeNet", "48 hours of history in. Next-day mean PM₂.₅ out.", [
    box(70, 400, 290, 200, "OpenWeather", ["API data"], { size: 36 }),
    box(430, 330, 330, 340, "Data pipeline", ["Ingestion", "Preprocessing", "Feature engineering"]),
    box(430, 80, 330, 160, "Storage", ["Raw and processed"]),
    box(840, 330, 330, 150, "SmokeNet", ["Transformer"], { focus: true, size: 46 }), box(840, 520, 330, 150, "XGBoost", ["Gradient boosting"]),
    box(840, 80, 330, 160, "SHAP", ["Explanations"]),
    box(1250, 80, 280, 590, "Dashboard", ["Main view", "Long forecast", "History", "Analytics"]),
    arrow("M360 500H422"), arrow("M595 330V248"), arrow("M760 405H832"), arrow("M760 595H832"), arrow("M1005 330V248", LAB.focus), arrow("M1170 405H1242", LAB.focus), arrow("M1170 160H1242"), arrow("M595 80V44H1390V72"),
  ].join(""), logo),
  "morl-training-paths": lab("Preference MORL", "The training paths in the repository. The demo runs frozen weights.", [
    box(70, 90, 400, 220, "Frozen protocol", ["Preferences, seeds", "and budgets"]), box(70, 420, 400, 220, "MO-Gymnasium", ["State and", "vector reward"]),
    box(600, 90, 420, 220, "PCQN", ["Double DQN,", "vector Q update"]), box(600, 420, 420, 220, "PPO", ["Vector critic,", "PopArt scaling"], { focus: true, size: 54 }),
    box(1150, 90, 380, 220, "Validation", ["Returns, utility,", "Pareto, hypervolume"]), box(1150, 420, 380, 220, "Local demo", ["Move the preference,", "see the policy"]),
    arrow("M470 200H592"), arrow("M470 530H592"), arrow("M470 250H535V480H592"), arrow("M470 480H512V260H592"), arrow("M1020 200H1142"), arrow("M1020 530H1142", LAB.focus), arrow("M1020 475H1085V255H1142", LAB.focus),
  ].join(""), logo),
  "scenecrc-method": lab("SceneCRC-3D", "Method schematic, not model output.", (() => {
    const views = [[24, -24], [12, -12], [0, 0]].map(([dx, dy]) => `<rect x="${70 + dx}" y="${300 + dy}" width="210" height="160" fill="#191919" stroke="#808080" stroke-width="3"/>`).join("") + `<path d="M84 438 140 372 180 412 208 384 266 440" fill="none" stroke="#F5F5F5" stroke-width="5"/><circle cx="232" cy="338" r="13" fill="none" stroke="#F5F5F5" stroke-width="5"/>`;
    // the cloud is drawn from a formula: a table top and a vase, with some points that miss
    const radius = h => [[0, 42], [.16, 74], [.4, 92], [.62, 62], [.8, 30], [.92, 32], [1, 50]].reduce((r, [t, v], i, all) => { const n = all[i + 1]; return n && h >= t && h <= n[0] ? v + (n[1] - v) * (h - t) / (n[0] - t) : r; }, 50);
    const dot = ([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.4" fill="#F5F5F5"/>`;
    const pts = [...Array.from({ length: 300 }, (_, i) => { const h = Math.floor(i / 20) / 14, a = (i % 20) / 20 * 6.283 + h, r = radius(h); return [930 + Math.cos(a) * r, 498 - h * 285 + Math.sin(a) * r * .2]; }),
      ...Array.from({ length: 200 }, (_, i) => { const a = i * 2.39996, q = Math.sqrt((i + 60) / 260); return [930 + Math.cos(a) * 205 * q, 535 + Math.sin(a) * 58 * q]; }).filter(([x, y]) => y > 520 || Math.abs(x - 930) > 75)].map(dot).join("");
    const wrong = Array.from({ length: 26 }, (_, i) => { const x = 730 + rnd(i + 40) * 400, y = 190 + rnd(i + 80) * 300; return Math.abs(x - 930) < 115 ? "" : `<path d="M${x - 8} ${y - 8}l16 16m0-16-16 16" stroke="#808080" stroke-width="3.5"/>`; }).join("");
    return views + text(70, 512, "Scene photos", 34) + arrow("M320 380H382") + box(390, 290, 230, 180, "Frozen", ["3D model"], { size: 42 }) + arrow("M620 380H694") + `<rect x="702" y="130" width="456" height="500" fill="none" stroke="#4A4A4A" stroke-width="2"/>` + pts + wrong + `<circle cx="735" cy="664" r="6" fill="#F5F5F5"/>` + text(752, 675, "kept", 29, { w: 450, f: "Inter", fill: LAB.mute }) + `<path d="M860 657l14 14m0-14-14 14" stroke="#808080" stroke-width="3.5"/>` + text(886, 675, "dropped by the gate", 29, { w: 450, f: "Inter", fill: LAB.mute }) + arrow("M1158 380H1212") + box(1220, 130, 310, 330, "Risk control", ["Calibrated on", "whole scenes,", "not on pixels"], { focus: true, size: 42 }) + arrow("M1295 460V542", LAB.focus) + arrow("M1455 460V542", LAB.focus) + `<rect x="1220" y="550" width="150" height="80" fill="none" stroke="#C8FF32" stroke-width="3"/><rect x="1380" y="550" width="150" height="80" fill="none" stroke="#808080" stroke-width="3"/>` + text(1295, 601, "Certify", 31, { a: "middle" }) + text(1455, 601, "Abstain", 31, { a: "middle" });
  })(), logo),
  "merr-gat-architecture": lab("MERR-GAT", "Research in progress. Schematic of the public repository, not measured output.", (() => {
    const N = [[0, -118], [102, -59], [102, 59], [0, 118], [-102, 59], [-102, -59]], c = [975, 335];
    const net = N.flatMap((p, i) => N.slice(i + 1).map(q => `<path d="M${c[0] + p[0]} ${c[1] + p[1]}L${c[0] + q[0]} ${c[1] + q[1]}"/>`)).join("");
    const wave = Array.from({ length: 13 }, (_, i) => { const h = 12 + 44 * Math.abs(Math.sin(i * 1.25 + .6)); return `<path d="M${84 + i * 14} ${195 - h}V${195 + h}"/>`; }).join("");
    return `<g stroke="#F5F5F5" stroke-width="6">${wave}</g>` + text(70, 300, "Audio", 36) + `<g stroke="#F5F5F5" stroke-width="6"><path d="M74 482H256M74 514H222M74 546H240"/></g>` + text(70, 612, "Text", 36)
      + arrow("M285 195H342") + box(350, 110, 200, 170, "WavLM") + arrow("M550 195H577") + box(585, 110, 215, 170, "Conformer", ["Compact"], { size: 34 }) + arrow("M285 515H342") + box(350, 430, 450, 170, "BERT / RoBERTa")
      + `<rect x="835" y="180" width="280" height="370" fill="#C8FF32"/><g stroke="#0A0A0A" stroke-width="2.5" opacity=".55">${net}</g>${N.map(p => `<circle cx="${c[0] + p[0]}" cy="${c[1] + p[1]}" r="17" fill="#0A0A0A"/>`).join("")}` + text(975, 522, "GAT fusion", 36, { fill: "#0A0A0A", a: "middle" })
      + arrow("M800 240H827") + arrow("M800 490H827") + arrow("M1115 365H1182", LAB.focus) + box(1190, 275, 340, 180, "BiGRU + pool", ["Emotion classifier"]) + `<path d="M975 550V640H1190" fill="none" stroke="#808080" stroke-width="3" stroke-dasharray="4 10"/><path d="M1360 455V600" stroke="#808080" stroke-width="3" stroke-dasharray="4 10"/>` + text(1205, 640, "Attention, SHAP, IG", 31, { fill: LAB.mute, w: 450, f: "Inter" });
  })(), logo),
  "evening-peak-cover": (() => { const p = lab("Evening Peak", "Fig. 2 of the paper, unaltered.", "", logo); return { ...p, html: p.html + `<div style="position:absolute;left:70px;top:90px;width:1460px;box-sizing:border-box;background:#fff;padding:22px 20px"><img src="${image("evening-peak-pipeline.webp")}" style="width:1420px;display:block"></div>` }; })(),

  "firstfork-cover": hei(1600, 900, HEI.cobalt, plant(1500, 960, 1.6, "#1A3EC4", "#214CE8") + plant(30, 980, 1.15, "#1A3EC4", "#214CE8", 20), shot(image("firstfork-report.webp"), 1200, 170, 90, 1500, 900, 0, 0, 1.52)),
  "docdefer-cover": hei(1600, 900, HEI.leaf, plant(60, 960, 1.5, "#C3DC74", "#D7ED91", 10) + plant(1560, 330, 1.2, "#C3DC74", "#D7ED91", -60), shot(image("docdefer-review.webp"), 1360, 90, 100, 690, 720, 18, 8, 1, 12) + shot(image("docdefer-review.webp"), 1360, 640, 170, 890, 640, 730, 252, 1.42)),
  "warnworth-cover": hei(1600, 900, HEI.haze, plant(1530, 980, 1.7, "#8FAEE0", "#A8C2EB") + plant(40, 300, 1, "#8FAEE0", "#A8C2EB", 60), shot(image("warnworth-page.webp"), 960, 150, 90, 1300, 900, 12, 8, 1.4)),
  "toneless-cover": hei(1600, 900, HEI.cobalt, plant(1540, 970, 1.5, "#1A3EC4", "#214CE8") + plant(40, 330, 1.05, "#1A3EC4", "#214CE8", 60), shot(image("toneless-page.webp"), 1200, 150, 90, 1300, 900, 60, 20, 1.2)),
  "nenbench-cover": hei(1600, 900, HEI.leaf, plant(60, 970, 1.5, "#C3DC74", "#D7ED91", 10) + plant(1560, 340, 1.1, "#C3DC74", "#D7ED91", -60), shot(image("nenbench-page.webp"), 1180, 150, 90, 1300, 900, 16, 6, 1.14)),
  "placebit-cover": hei(1600, 900, HEI.haze, plant(1560, 940, 1.5, "#8FAEE0", "#A8C2EB", -10) + plant(40, 330, 1.05, "#8FAEE0", "#A8C2EB", 60), shot(image("placebit-page.webp"), 1000, 150, 90, 1300, 900, 0, 20, 1.3)),
  "halfsure-cover": hei(1600, 900, HEI.leaf, plant(60, 970, 1.5, "#C3DC74", "#D7ED91", 10) + plant(1560, 340, 1.1, "#C3DC74", "#D7ED91", -60), shot(image("halfsure-page.webp"), 1200, 150, 90, 1300, 900, 20, 24, 1.13)),
  "quackdream-cover": hei(1600, 900, HEI.cobalt, plant(1540, 970, 1.5, "#1A3EC4", "#214CE8") + plant(40, 330, 1.05, "#1A3EC4", "#214CE8", 60), shot(image("quackdream-page.webp"), 1200, 130, 90, 1340, 900, 0, 0, 1340 / 1200)),
  "hetquan-cover": hei(1600, 900, HEI.mist, plant(1560, 960, 1.5, "#DCE5EF", "#EDF1F5", -8) + plant(40, 330, 1.05, "#DCE5EF", "#EDF1F5", 60), shot(image("hetquan-page.webp"), 1200, 150, 80, 1300, 900, 102, 62, 1.3)),
  "agent-lab-cover": hei(1600, 900, HEI.haze, plant(1570, 600, 1.4, "#8FAEE0", "#A8C2EB", -50) + plant(30, 620, 1.3, "#8FAEE0", "#A8C2EB", 50), shot(image("agent-lab-live.webp"), 1440, 140, 75, 1320, 900, 0, 0, 1320 / 1440)),
  "noopgate-cover": hei(1600, 900, HEI.mist, plant(1560, 960, 1.5, "#DCE5EF", "#EDF1F5", -8), (() => {
    // kept changes per public loop: held up, not enough evidence, did not hold up (noopgate docs/REPORT.md)
    const rows = [["autoresearch-ladder, level 2", 5, 0, 0], ["autoresearch-ladder, level 3", 7, 1, 0], ["autoresearch-cpu", 4, 1, 0], ["autoresearch-and-micrograd", 2, 2, 0], ["mnist-autoresearch", 4, 2, 1]];
    const t = (x, y, s, size, o = {}) => text(x, y, s, size, { f: "Manrope", fill: HEI.ink, w: 600, ...o });
    const dot = (k, x, y, r = 23) => k === 0 ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${HEI.cobalt}"/>` : k === 1 ? `<circle cx="${x}" cy="${y}" r="${r - 3}" fill="none" stroke="#7E93BC" stroke-width="5"/>` : `<path d="M${x - r * .7} ${y - r * .7}l${r * 1.4} ${r * 1.4}m0 ${-r * 1.4}l${-r * 1.4} ${r * 1.4}" stroke="${HEI.ink}" stroke-width="8" stroke-linecap="round"/>`;
    return `<svg width="1600" height="900" viewBox="0 0 1600 900" style="position:absolute;inset:0">${t(100, 205, "22 of 29", 150, { w: 800, fill: HEI.cobalt })}${t(745, 150, "changes kept by five public loops", 40)}${t(745, 203, "held up on ten new seeds", 40)}`
      + rows.map(([n, ...c], i) => { const y = 340 + i * 88; let k = -1; return t(100, y + 12, n, 34, { w: 500 }) + c.flatMap((m, j) => Array.from({ length: m }, () => dot(j, 700 + ++k * 66, y))).join(""); }).join("")
      + dot(0, 118, 815, 17) + t(148, 827, "held up", 32) + dot(1, 350, 815, 19) + t(382, 827, "not enough evidence", 32) + dot(2, 778, 815, 17) + t(808, 827, "did not hold up", 32) + "</svg>";
  })()),
  "agrotwin-cover": hei(1600, 1000, HEI.haze, plant(1560, 640, 1.5, "#8FAEE0", "#A8C2EB", -50) + plant(30, 620, 1.4, "#8FAEE0", "#A8C2EB", 50), shot(image("agrotwin-dashboard.png"), 1440, 140, 80, 1320, 1000, 0, 0, 1320 / 1440)),
  "biolisten-cover": hei(1600, 1000, HEI.leaf, plant(1570, 620, 1.5, "#C3DC74", "#D7ED91", -50) + plant(30, 660, 1.4, "#C3DC74", "#D7ED91", 50), shot(image("biolisten-interface.jpg"), 1440, 140, 100, 1320, 668, 0, 0, 1320 / 1440)),
  "cosmicoptic-cover": { w: 1200, h: 700, html: svg("cosmicoptic-lightcurve.svg").replaceAll("Arial,sans-serif", "Manrope").replace("<svg ", '<svg width="1200" height="700" ') },
  "nutritrack-cover": hei(1600, 940, HEI.cobalt, "", `<div style="position:absolute;left:60px;top:90px;width:1480px;background:#fff;border-radius:22px;padding:24px;box-sizing:border-box;box-shadow:0 26px 60px #15234466"><img src="${image("nutritrack-architecture.png")}" style="width:1432px;display:block"></div>`),
});

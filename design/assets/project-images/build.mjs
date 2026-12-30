// Draws the project images into public/images/project.   node design/assets/project-images/build.mjs [name ...]
// Kit files (fonts, lab symbol) are read from the brand skills on this computer and are not stored in this repository.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { createRequire } from "node:module"; import { fileURLToPath } from "node:url";
import { art } from "./art.mjs";
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, "../../.."), out = path.join(root, "public/images/project");
const skills = process.env.BRAND_SKILLS || path.join(os.homedir(), ".claude/skills"), doc = path.join(skills, "speedylabx-document/starter/brand");
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(skills, "showcase-film/vendor/playwright-core"));
const data = (f, type) => `data:${type};base64,${fs.readFileSync(f).toString("base64")}`;
const kind = f => ({ ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" })[path.extname(f)];
const pieces = art({ image: f => data(path.join(out, f), kind(f)), svg: f => fs.readFileSync(path.join(out, f), "utf8"), logo: data(path.join(doc, "logos/slx-symbol-signal.svg"), "image/svg+xml") });
const fonts = [["Grotesk", path.join(doc, "fonts/SpaceGrotesk.ttf")], ["Inter", path.join(doc, "fonts/Inter.ttf")], ["Manrope", path.join(skills, "hei-brand/assets/type/Manrope-wght.ttf")]]
  .map(([n, f]) => `@font-face{font-family:${n};src:url(${data(f, "font/ttf")});font-weight:200 800}`).join("");
const find = () => { const d = path.join(os.homedir(), ".cache/ms-playwright"); const s = fs.readdirSync(d).filter(x => x.startsWith("chromium_headless_shell")).sort().pop(); return fs.readdirSync(path.join(d, s), { recursive: true }).map(f => path.join(d, s, f)).find(f => /[\/](chrome-)?headless[-_]shell$/.test(f) && fs.statSync(f).isFile()); };
const want = process.argv.slice(2), browser = await chromium.launch({ executablePath: process.env.CHROMIUM || find() });
await Promise.all(Object.entries(pieces).filter(([n]) => !want.length || want.includes(n)).map(async ([name, p]) => {
  const page = await browser.newPage({ viewport: { width: p.w, height: p.h }, deviceScaleFactor: 1.5 });
  await page.setContent(`<style>${fonts}*{margin:0}body{position:relative;width:${p.w}px;height:${p.h}px;overflow:hidden}svg{display:block}</style>${p.html}`); await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: "png" });
  const url = await page.evaluate(async src => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; c.getContext("2d").drawImage(i, 0, 0); return c.toDataURL("image/webp", .88); }, `data:image/png;base64,${png.toString("base64")}`);
  const file = path.join(out, `${name}.webp`); fs.writeFileSync(file, Buffer.from(url.split(",")[1], "base64")); console.log(name, p.w + "x" + p.h, Math.round(fs.statSync(file).size / 1024) + " KB"); await page.close();
}));
await browser.close();

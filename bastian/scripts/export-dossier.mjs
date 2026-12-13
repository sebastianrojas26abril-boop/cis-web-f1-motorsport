/* ============================================================
   export-dossier.mjs — genera el dossier sin capturas manuales.

   Uso:
     npm run build && npm start        (en otra terminal)
     npm run export:dossier            (o: node scripts/export-dossier.mjs http://localhost:3000)

   Resultado en public/dossier/:
     con-precios/01-portada.png … 06-reunion.png   (1080 × 1350)
     sin-precios/01-portada.png … 06-reunion.png
     bastian-dossier.pdf
     bastian-dossier-sin-precios.pdf

   Requiere Playwright con Chromium (npm i -D playwright && npx playwright install chromium).
   ============================================================ */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const BASE = (process.argv[2] || process.env.DOSSIER_URL || "http://localhost:3000").replace(/\/$/, "");
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "dossier");
const NAMES = ["portada", "experiencia", "marcas", "servicios", "tarifario", "reunion"];
const VERSIONS = [
  { v: "precios", dir: "con-precios", pdf: "bastian-dossier.pdf" },
  { v: "sin-precios", dir: "sin-precios", pdf: "bastian-dossier-sin-precios.pdf" },
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });

for (const { v, dir, pdf } of VERSIONS) {
  await mkdir(path.join(OUT, dir), { recursive: true });
  await page.goto(`${BASE}/dossier/print?v=${v}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));

  const pages = await page.$$("[data-dossier-page]");
  for (let i = 0; i < pages.length; i++) {
    const file = path.join(OUT, dir, `${String(i + 1).padStart(2, "0")}-${NAMES[i] ?? i + 1}.png`);
    await pages[i].screenshot({ path: file });
    console.log("✓", path.relative(process.cwd(), file));
  }

  await page.pdf({
    path: path.join(OUT, pdf),
    width: "1080px",
    height: "1350px",
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });
  console.log("✓", path.relative(process.cwd(), path.join(OUT, pdf)));
}

await browser.close();

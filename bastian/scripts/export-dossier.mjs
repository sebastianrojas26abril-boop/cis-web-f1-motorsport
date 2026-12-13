/* ============================================================
   export-dossier.mjs — exporta el dossier sin capturas manuales.

   Uso:
     npm run build && npm start             (terminal 1)
     npm run export:dossier                 (terminal 2)
     # o contra otra URL: node scripts/export-dossier.mjs https://tu-dominio.vercel.app

   Genera en public/:
     dossier/completo/{con-precios,sin-precios}/NN-nombre.png   (9 piezas 1080×1350)
     dossier/breve/{con-precios,sin-precios}/NN-nombre.png      (4 piezas)
     dossier/bastian-dossier.pdf                (completo, con tarifas)
     dossier/bastian-dossier-sin-precios.pdf
     dossier/bastian-dossier-breve.pdf
     dossier/bastian-dossier-breve-sin-precios.pdf
     dossier/*.zip                              (PNG de cada versión)
     og.jpg                                     (vista previa al compartir el enlace)

   Además verifica cada salida: tamaño exacto de cada PNG, número de
   páginas del PDF (sin páginas en blanco) y desbordes de contenido.
   Requiere Playwright con Chromium.
   ============================================================ */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const JSZip = require("jszip");

const BASE = (process.argv[2] || process.env.DOSSIER_URL || "http://localhost:3000").replace(/\/$/, "");
const PUBLIC = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public");
const OUT = path.join(PUBLIC, "dossier");

const JOBS = [
  { set: "completo", v: "precios", dir: "completo/con-precios", pdf: "bastian-dossier.pdf" },
  { set: "completo", v: "sin-precios", dir: "completo/sin-precios", pdf: "bastian-dossier-sin-precios.pdf" },
  { set: "breve", v: "precios", dir: "breve/con-precios", pdf: "bastian-dossier-breve.pdf" },
  { set: "breve", v: "sin-precios", dir: "breve/sin-precios", pdf: "bastian-dossier-breve-sin-precios.pdf" },
];

const problems = [];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });

async function load(url) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 30000 });
}

for (const job of JOBS) {
  const dir = path.join(OUT, job.dir);
  await mkdir(dir, { recursive: true });
  await load(`${BASE}/dossier/print?set=${job.set}&v=${job.v}`);

  // Desbordes: ningún elemento puede salirse de su página
  const overflow = await page.$$eval("[data-dossier-page]", (pages) =>
    pages.flatMap((pg, i) => {
      const r = pg.getBoundingClientRect();
      const foot = pg.querySelector("footer").getBoundingClientRect();
      const body = pg.querySelector(":scope > div.relative.z-10");
      // 1) nada fuera de la página  2) el contenido no invade el pie
      const outside = [...pg.querySelectorAll("*")].filter((el) => {
        const b = el.getBoundingClientRect();
        return b.width > 0 && (b.bottom > r.bottom + 1 || b.right > r.right + 1);
      });
      const intoFooter = body
        ? [...body.querySelectorAll("*")].filter((el) => {
            const b = el.getBoundingClientRect();
            return b.width > 0 && b.height > 0 && b.bottom > foot.top - 8;
          })
        : [];
      return [...outside, ...intoFooter]
        .slice(0, 3)
        .map((el) => `página ${i + 1}: <${el.tagName.toLowerCase()}> "${(el.textContent || "").trim().slice(0, 40)}"`);
    }),
  );
  overflow.forEach((o) => problems.push(`${job.dir} — desborde en ${o}`));

  // Nombres de archivo desde el propio HTML
  const names = await page.$$eval(".print-page", (els) => els.map((e) => e.getAttribute("data-name")));
  const zip = new JSZip();
  const pages = await page.$$("[data-dossier-page]");
  for (let i = 0; i < pages.length; i++) {
    const name = `${String(i + 1).padStart(2, "0")}-${names[i] || i + 1}.png`;
    const buf = await pages[i].screenshot({ path: path.join(dir, name) });
    const w = buf.readUInt32BE(16);
    const h = buf.readUInt32BE(20);
    if (w !== 1080 || h !== 1350) problems.push(`${job.dir}/${name}: ${w}×${h}`);
    zip.file(name, buf);
  }
  const zipName = `bastian-${job.set}-${job.v === "precios" ? "con-precios" : "sin-precios"}.zip`;
  await writeFile(path.join(OUT, zipName), await zip.generateAsync({ type: "nodebuffer" }));

  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: path.join(OUT, job.pdf),
    width: "1080px",
    height: "1350px",
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });
  await page.emulateMedia({ media: "screen" });
  const pdfPages = ((await readFile(path.join(OUT, job.pdf), "latin1")).match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (pdfPages !== pages.length) problems.push(`${job.pdf}: ${pdfPages} páginas en el PDF, se esperaban ${pages.length}`);
  console.log(`✓ ${job.dir}: ${pages.length} PNG · ${job.pdf} (${pdfPages} págs.) · ${zipName}`);
}

await page.setViewportSize({ width: 1200, height: 630 });
await load(`${BASE}/dossier/print?og=1`);
await (await page.$("[data-og]")).screenshot({ path: path.join(PUBLIC, "og.jpg"), type: "jpeg", quality: 88 });
console.log("✓ og.jpg");

await browser.close();
if (problems.length) {
  console.error("\n✗ Revisar:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log("\nTodo verificado: tamaños, páginas y sin desbordes.");

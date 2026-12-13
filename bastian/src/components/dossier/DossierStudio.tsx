"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { contact, profile } from "@/data/site";
import { Icon, btn } from "@/components/ui";
import { pad2 } from "@/lib/links";
import { PAGE_H, PAGE_W, buildDossier, type DossierSet, type DossierVersion } from "./DossierPages";

const tag = (set: DossierSet, v: DossierVersion) => (set === "instagram" ? "instagram" : `dossier-${v === "precios" ? "con-precios" : "sin-precios"}`);
const fileName = (set: DossierSet, v: DossierVersion, i: number, name: string) => `bastian-${tag(set, v)}-${pad2(i + 1)}-${name}.png`;

async function renderPng(node: HTMLElement) {
  const { toPng } = await import("html-to-image");
  const opts = { width: PAGE_W, height: PAGE_H, pixelRatio: 1, cacheBust: true, backgroundColor: "#101010" };
  // Primera pasada "en caliente": Safari a veces omite imágenes en el primer render.
  await toPng(node, opts);
  return toPng(node, opts);
}

async function dataUrlToBlob(url: string) {
  return (await fetch(url)).blob();
}

function save(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

const noop = () => () => {};
let shareCache: boolean | undefined;
function shareSupported() {
  if (shareCache === undefined) {
    const test = new File([new Blob()], "t.png", { type: "image/png" });
    shareCache = !!navigator.canShare?.({ files: [test] });
  }
  return shareCache;
}

export function DossierStudio({ initialVersion, initialSet }: { initialVersion: DossierVersion; initialSet: DossierSet }) {
  const [version, setVersion] = useState<DossierVersion>(initialVersion);
  const [set, setSet] = useState<DossierSet>(initialSet);
  const [busy, setBusy] = useState<string | null>(null);
  const canShare = useSyncExternalStore(noop, shareSupported, () => false);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const pages = buildDossier(set, version);

  useEffect(() => {
    const u = new URL(window.location.href);
    u.searchParams.set("v", version);
    u.searchParams.set("set", set);
    window.history.replaceState(null, "", u);
  }, [version, set]);

  const node = (i: number) => refs.current[i]?.querySelector<HTMLElement>("[data-dossier-page]") ?? null;

  async function run(label: string, fn: () => Promise<void>) {
    setBusy(label);
    try {
      await document.fonts.ready;
      await fn();
    } catch (e) {
      console.error(e);
      alert("No se pudo generar el archivo. Intenta de nuevo o usa los PDF ya generados.");
    } finally {
      setBusy(null);
    }
  }

  const downloadOne = (i: number) =>
    run(`png-${i}`, async () => {
      const n = node(i);
      if (!n) return;
      save(await dataUrlToBlob(await renderPng(n)), fileName(set, version, i, pages[i].name));
    });

  const allPngs = async () => {
    const out: { name: string; blob: Blob }[] = [];
    for (let i = 0; i < pages.length; i++) {
      const n = node(i);
      if (n) out.push({ name: fileName(set, version, i, pages[i].name), blob: await dataUrlToBlob(await renderPng(n)) });
    }
    return out;
  };

  const downloadZip = () =>
    run("zip", async () => {
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();
      for (const f of await allPngs()) zip.file(f.name, f.blob);
      save(await zip.generateAsync({ type: "blob" }), `bastian-${tag(set, version)}.zip`);
    });

  const downloadPdf = () =>
    run("pdf", async () => {
      const { jsPDF } = await import("jspdf");
      const pdf = new jsPDF({ unit: "px", format: [PAGE_W, PAGE_H], orientation: "portrait", hotfixes: ["px_scaling"] });
      for (let i = 0; i < pages.length; i++) {
        const n = node(i);
        if (!n) continue;
        if (i > 0) pdf.addPage([PAGE_W, PAGE_H], "portrait");
        pdf.addImage(await renderPng(n), "PNG", 0, 0, PAGE_W, PAGE_H, undefined, "FAST");
      }
      pdf.save(`bastian-${tag(set, version)}.pdf`);
    });

  const share = () =>
    run("share", async () => {
      const files = (await allPngs()).map((f) => new File([f.blob], f.name, { type: "image/png" }));
      await navigator.share({ files, title: `Dossier ${profile.alias}` }).catch(() => {});
    });

  const staticPdf = `/dossier/bastian-dossier${version === "precios" ? "" : "-sin-precios"}.pdf`;

  return (
    <div className="container-x py-10 md:py-16">
      <div className="mb-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Link href="/" className="mono text-mute hover:text-pearl">
            ← {profile.alias} · inicio
          </Link>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Dossier</h1>
          <p className="mt-3 max-w-lg text-mute">
            Piezas de 1080 × 1350 px para enviar por mensaje directo desde {contact.instagramUser}. Dossier de 7 páginas, con o
            sin tarifas, y 5 piezas para Instagram (4 sin precios y 1 tarifario). Descarga en PNG, ZIP o PDF.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
        <div className="inline-flex rounded-full border border-line p-1" role="tablist" aria-label="Extensión">
          {(
            [
              ["dossier", "Dossier · 7"],
              ["instagram", "Instagram · 5"],
            ] as const
          ).map(([v, t]) => (
            <button
              key={v}
              role="tab"
              aria-selected={set === v}
              onClick={() => setSet(v)}
              className={`h-10 rounded-full px-4 text-sm transition-colors ${set === v ? "bg-pearl text-obsidian" : "text-mute hover:text-pearl"}`}
            >
              {t}
            </button>
          ))}
        </div>
        {set === "dossier" && (
        <div className="inline-flex rounded-full border border-line p-1" role="tablist" aria-label="Versión">
          {(
            [
              ["precios", "Con tarifas"],
              ["sin-precios", "Sin tarifas"],
            ] as const
          ).map(([v, t]) => (
            <button
              key={v}
              role="tab"
              aria-selected={version === v}
              onClick={() => setVersion(v)}
              className={`h-10 rounded-full px-4 text-sm transition-colors ${version === v ? "bg-pearl text-obsidian" : "text-mute hover:text-pearl"}`}
            >
              {t}
            </button>
          ))}
        </div>
        )}
        </div>
      </div>

      <div className="sticky top-0 z-30 -mx-5 mb-8 flex gap-2 overflow-x-auto border-y border-line bg-obsidian px-5 py-3 [scrollbar-width:none] md:mx-0 md:rounded-full md:border md:px-3">
        {canShare && (
          <button onClick={share} disabled={!!busy} className={btn.lime}>
            <Icon name="arrow" /> {busy === "share" ? "Preparando…" : "Compartir (Instagram)"}
          </button>
        )}
        <button onClick={downloadZip} disabled={!!busy} className={canShare ? btn.line : btn.lime}>
          <Icon name="download" /> {busy === "zip" ? "Generando…" : "Todas en PNG (ZIP)"}
        </button>
        <button onClick={downloadPdf} disabled={!!busy} className={btn.line}>
          <Icon name="download" /> {busy === "pdf" ? "Generando…" : "PDF"}
        </button>
        {set === "dossier" && (
          <a href={staticPdf} download className={btn.line}>
            PDF optimizado
          </a>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((p, i) => (
          <figure key={`${set}-${version}-${p.name}`}>
            <Scaled
              ref={(el) => {
                refs.current[i] = el;
              }}
            >
              {p.node}
            </Scaled>
            <figcaption className="mt-3 flex items-center justify-between">
              <span className="mono text-mute">
                {pad2(i + 1)} · {p.name}
              </span>
              <button
                onClick={() => downloadOne(i)}
                disabled={!!busy}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm hover:border-pearl disabled:opacity-50"
              >
                <Icon name="download" /> {busy === `png-${i}` ? "…" : "PNG"}
              </button>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/** Muestra una página de 1080 × 1350 escalada al ancho de su columna.
    La página en sí no lleva transform, así que se exporta a tamaño real. */
function Scaled({ children, ref }: { children: React.ReactNode; ref: (el: HTMLDivElement | null) => void }) {
  const box = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / PAGE_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={(el) => {
        box.current = el;
        ref(el);
      }}
      className="relative aspect-[1080/1350] w-full overflow-hidden rounded-sm ring-1 ring-line"
    >
      <div className="absolute top-0 left-0" style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: PAGE_W, height: PAGE_H }}>
        {children}
      </div>
    </div>
  );
}

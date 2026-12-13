import type { Metadata } from "next";
import { dossierPages, type DossierVersion } from "@/components/dossier/DossierPages";

/* Vista "en crudo" del dossier: páginas a tamaño real, una tras otra.
   La usa `npm run export:dossier` para generar PNG y PDF, y sirve
   también para Imprimir → Guardar como PDF desde el navegador. */

export const metadata: Metadata = { title: "Dossier — impresión", robots: { index: false } };

export default async function PrintPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { v } = await searchParams;
  const version: DossierVersion = v === "sin-precios" ? "sin-precios" : "precios";
  return (
    <>
      <style>{`@page{size:1080px 1350px;margin:0}html,body{background:#101010;margin:0}.print-page{break-after:page}`}</style>
      <div className="flex flex-col">
        {dossierPages(version).map((p) => (
          <div key={p.name} className="print-page">
            {p.node}
          </div>
        ))}
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { OgImage, buildDossier, type DossierSet, type DossierVersion } from "@/components/dossier/DossierPages";

/* Vista "en crudo": páginas a tamaño real, una tras otra.
   La usa `npm run export:dossier` para generar PNG, PDF e imagen OG.
   ?set=dossier|instagram  &v=precios|sin-precios  (?og=1 para la imagen OG) */

export const metadata: Metadata = { title: "Dossier — impresión", robots: { index: false } };

type SP = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function PrintPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  if (sp.og) return <OgImage />;
  const set: DossierSet = sp.set === "instagram" ? "instagram" : "dossier";
  const version: DossierVersion = sp.v === "sin-precios" ? "sin-precios" : "precios";
  return (
    <>
      {/* Sin página en blanco al final: el salto va solo ENTRE páginas */}
      <style>{`@page{size:1080px 1350px;margin:0}html,body{margin:0;background:#08090B}.grain{display:none}.print-page+.print-page{break-before:page}@media print{.dossier-grain{display:none}}`}</style>
      {buildDossier(set, version).map((p) => (
        <div key={p.name} className="print-page" data-name={p.name}>
          {p.node}
        </div>
      ))}
    </>
  );
}

import type { Metadata } from "next";
import { DossierStudio } from "@/components/dossier/DossierStudio";
import type { DossierSet, DossierVersion } from "@/components/dossier/DossierPages";
import { profile } from "@/data/site";

export const metadata: Metadata = {
  title: `Dossier — ${profile.alias}`,
  description: `Dossier de ${profile.name} en formato Instagram (1080 × 1350) y PDF.`,
  robots: { index: false },
};

export default async function DossierPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { v, set } = await searchParams;
  const version: DossierVersion = v === "sin-precios" ? "sin-precios" : "precios";
  const dossierSet: DossierSet = set === "instagram" ? "instagram" : "dossier";
  return <DossierStudio initialVersion={version} initialSet={dossierSet} />;
}

import { contact, meeting, projects, sectors, siteUrl, videoBase, viaAgency, type Category, type Project, type SectorSlug } from "@/data/site";

export function whatsappHref(text?: string) {
  const n = contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** Reunión: agenda real si existe; si no, WhatsApp con mensaje predeterminado. */
export function meetingHref() {
  return meeting.meetingUrl || whatsappHref(meeting.whatsappMessage);
}

export const mailtoHref = `mailto:${contact.email}`;

export const frameSrc = (id: string) => `/work/${id}.jpg`;

/** Video alojado en este sitio (campo src del proyecto), si existe. */
const localSrc = (id: string) => projects.find((p) => p.id === id)?.src;

export const fullSrc = (id: string) => localSrc(id) ?? `${videoBase}full/${id}.mp4`;
export const previewSrc = (id: string) => {
  const s = localSrc(id);
  return s ? s.replace(/\.mp4$/, "-prev.mp4") : `${videoBase}prev/${id}.mp4`;
};

const abs = (path: string) => (siteUrl ? siteUrl.replace(/\/$/, "") + path : path);

/** Portafolio por sectores. absolute = para el PDF. */
export const sectorHref = (slug?: SectorSlug, absolute = false) => {
  const path = slug ? `/trabajos?sector=${slug}` : "/trabajos";
  return absolute ? abs(path) : path;
};

export const sectorOf = (category: Category) => sectors.find((s) => s.name === category)!;

export const pad2 = (n: number) => String(n).padStart(2, "0");
export const usd = (n: number) => `US$${n}`;

/** Marca con asterisco si el trabajo fue a través de una agencia. */
export const brandLabel = (name: string) => (viaAgency.includes(name) ? `${name}*` : name);

/** Línea de créditos: participación · agencia. Sin rol confirmado, solo el sector. */
export const projectMeta = (p: Project) =>
  [p.role || p.category, p.via ? `vía ${p.via}` : ""].filter(Boolean).join(" · ");

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

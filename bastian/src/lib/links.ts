import { contact, meeting, projects, siteUrl, videoBase, type Project } from "@/data/site";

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

/** Enlace absoluto para el PDF. Los videos alojados aquí necesitan siteUrl. */
export const absoluteVideoHref = (id: string) => {
  const s = fullSrc(id);
  if (!s.startsWith("/")) return s;
  return siteUrl ? siteUrl.replace(/\/$/, "") + s : undefined;
};

export const pad2 = (n: number) => String(n).padStart(2, "0");
export const usd = (n: number) => `US$${n}`;

/** Línea de créditos de un proyecto: categoría · participación · agencia. */
export const projectMeta = (p: Project) =>
  [p.category, p.role, p.via ? "vía agencia" : ""].filter(Boolean).join(" · ");

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/** Mensaje de WhatsApp para elegir un plan. */
export const planHref = (name: string) =>
  whatsappHref(`Hola Sebastián, me interesa el plan ${name}. ¿Podemos conversar?`);

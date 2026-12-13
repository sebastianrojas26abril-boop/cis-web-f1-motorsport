import { contact, meeting, videoBase } from "@/data/site";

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
export const previewSrc = (id: string) => `${videoBase}prev/${id}.mp4`;
export const fullSrc = (id: string) => `${videoBase}full/${id}.mp4`;

export const pad2 = (n: number) => String(n).padStart(2, "0");
export const usd = (n: number) => `US$${n}`;

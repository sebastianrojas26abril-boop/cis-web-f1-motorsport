import { contact, meeting, videoBase } from "@/data/site";

export function mailto(subject: string, body = "") {
  const q = new URLSearchParams({ subject, body }).toString().replace(/\+/g, "%20");
  return `mailto:${contact.email}?${q}`;
}

/** Enlace de reunión: el real si existe, si no un correo prellenado. */
export function meetingHref() {
  return meeting.meetingUrl || mailto(meeting.emailSubject, meeting.emailBody);
}

export function whatsappHref(text?: string) {
  if (!contact.whatsapp) return "";
  const n = contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const posterSrc = (id: string) => `/work/${id}.jpg`;
export const previewSrc = (id: string) => `${videoBase}prev/${id}.mp4`;
export const fullSrc = (id: string) => `${videoBase}full/${id}.mp4`;

export const perVideo = (price: number, videos: number) =>
  (price / videos).toLocaleString("es-PE", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export const pad2 = (n: number) => String(n).padStart(2, "0");

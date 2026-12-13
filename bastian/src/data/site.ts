/* ============================================================
   site.ts — TODOS los datos editables de la landing y el dossier.
   Bastian · Sebastián Rojas

   Cambia textos, tarifas, marcas o proyectos aquí y se actualizan
   a la vez la landing (/) y el dossier (/dossier).

   Regla de la casa: nada inventado. Solo clientes, proyectos y
   cifras reales. Si algo deja de ser cierto, bórralo de aquí.
   ============================================================ */

/* ---------- Identidad y contacto ---------- */

export const profile = {
  name: "Sebastián Rojas",
  alias: "Bastian",
  role: "Realizador audiovisual y editor de video",
  city: "Lima, Perú",
  since: 2023, // "editando desde" (dato de bastian-edicion.vercel.app)
  // Retrato del hero y la portada. Reemplaza el archivo en /public/img
  portrait: "/img/retrato.jpg",
  portraitWide: "/img/retrato-ancho.jpg",
  tagline: "Contenido audiovisual para marcas que necesitan publicar con criterio, todos los meses.",
  intro:
    "Dirijo, grabo y edito contenido para redes de marcas de gastronomía, automotriz, eventos, empresas y medios. Me encargo del proceso de producción para que tú solo apruebes.",
};

export const contact = {
  instagramUser: "@bastian.rojaz",
  instagramUrl: "https://www.instagram.com/bastian.rojaz/",
  email: "sebastianrojas26abril@gmail.com",
  // WhatsApp público de tus webs. Déjalo en "" para ocultarlo.
  whatsapp: "+51 959 058 050",
  portfolioUrl: "https://portfolio-delta-pearl-k8zycqp160.vercel.app",
};

/* Reunión por Google Meet.
   NO se inventa ningún enlace: mientras meetingUrl esté vacío, el botón
   abre un correo prellenado para coordinar la reunión.
   Cuando tengas tu página de citas de Google Calendar (o un enlace de
   Meet fijo), pégalo aquí y el botón llevará directo a él. */
export const meeting = {
  meetingUrl: "",
  durationMin: 30,
  platform: "Google Meet",
  emailSubject: "Reunión por Google Meet — contenido audiovisual",
  emailBody:
    "Hola Sebastián,\n\nMe gustaría agendar una reunión de 30 min por Google Meet para conversar sobre contenido para mi marca.\n\nMarca / empresa:\nRubro:\nRed social principal:\nDías y horarios que me acomodan:\n\nGracias.",
};

/* ---------- Experiencia ---------- */

export const stats = [
  { value: "+700", label: "videos editados" },
  { value: "+100", label: "clientes" },
  { value: "+1M", label: "vistas en un solo clip" },
];

/* Experiencia destacada (textos de tu portafolio). */
export const highlights = [
  {
    title: "Editor de redes · Más QTV",
    detail: "+20 clips por día de programa en streaming.",
  },
  {
    title: "Editor de redes · Másquefútbol",
    detail: "7 clips diarios para redes.",
  },
  {
    title: "Agencias creativas",
    detail: "Raw Creative Studio y Flama Creators.",
  },
  {
    title: "Cobertura en vivo",
    detail: "Conciertos y festivales: Waves Sessions, Drum Class, Emergent.pe.",
  },
];

export const tools = ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut"];

/* ---------- Marcas ----------
   Lista tomada de tu portafolio. Revisa contra tu CV y deja solo las
   que figuren ahí (borra la línea si alguna no va). */
export const brandGroups: { sector: string; brands: string[] }[] = [
  { sector: "Automotriz", brands: ["Mitsubishi", "FUSO", "Ford", "F1 Motorsport"] },
  { sector: "Gastronomía y retail", brands: ["Plaza Vea", "Timbó", "Teisters", "Decantorino", "Qchurros"] },
  { sector: "Empresas", brands: ["Costagas", "Sun Valley", "Puntualab", "Artseven", "TCS"] },
  { sector: "Medios y streaming", brands: ["Más QTV", "Másquefútbol"] },
  { sector: "Eventos y música", brands: ["Travex", "T.I Audio", "Waveando", "Emergent.pe"] },
  { sector: "Agencias", brands: ["Raw Creative Studio", "Flama Creators"] },
];

/* ---------- Portafolio ----------
   poster: imagen en /public/work (primer cuadro del video).
   video:  archivo en tu portafolio (se arma con videoBase).
   Para cambiar el orden, mueve las líneas. Los 6 primeros aparecen
   en el dossier; los 4 primeros en el hero. */
export const videoBase = "https://portfolio-delta-pearl-k8zycqp160.vercel.app/assets/video/";

export type Project = {
  id: string; // nombre del archivo, sin extensión
  brand: string;
  title: string;
  sector: "Automotriz" | "Gastronomía" | "Empresas" | "Eventos";
};

export const projects: Project[] = [
  { id: "automotriz-mitsubishi-3", brand: "Mitsubishi", title: "Outlander", sector: "Automotriz" },
  { id: "gastronomia-plaza-vea-1", brand: "Plaza Vea", title: "Perú pasión", sector: "Gastronomía" },
  { id: "automotriz-f1-motorsport-3", brand: "F1 Motorsport", title: "Porsche Macan GTS", sector: "Automotriz" },
  { id: "empresas-costagas-3", brand: "Costagas", title: "Video de marca", sector: "Empresas" },
  { id: "gastronomia-timbo-3", brand: "Timbó", title: "Proceso vs resultado", sector: "Gastronomía" },
  { id: "automotriz-fuso-1", brand: "FUSO", title: "Campaña comercial", sector: "Automotriz" },
  { id: "gastronomia-teisters-5", brand: "Teisters", title: "Dot cake", sector: "Gastronomía" },
  { id: "empresas-puntualab-1", brand: "Puntualab", title: "Un QR en la entrada", sector: "Empresas" },
  { id: "eventos-travex-1", brand: "Travex", title: "Recap de mundiales", sector: "Eventos" },
  { id: "gastronomia-decantorino-4", brand: "Decantorino", title: "Recap", sector: "Gastronomía" },
  { id: "empresas-sun-valley-1", brand: "Sun Valley", title: "Serie de reels", sector: "Empresas" },
  { id: "gastronomia-qchurros-1", brand: "Qchurros", title: "Navidad", sector: "Gastronomía" },
  { id: "eventos-tiaudio-1", brand: "T.I Audio", title: "Evento en Tacna", sector: "Eventos" },
  { id: "empresas-artseven-1", brand: "Artseven", title: "Contenido TikTok", sector: "Empresas" },
  { id: "automotriz-fuso-2", brand: "FUSO", title: "Canter 4x4", sector: "Automotriz" },
  { id: "automotriz-f1-motorsport-1", brand: "F1 Motorsport", title: "Agosto 2026", sector: "Automotriz" },
  { id: "gastronomia-timbo-1", brand: "Timbó", title: "Chilcanos", sector: "Gastronomía" },
];

/* Conciertos en YouTube (formato horizontal). yt = id del video. */
export const liveSessions = [
  { brand: "Waves Sessions", title: "Mimo — La Samba (en vivo)", yt: "na1V0nXCfkQ" },
  { brand: "Waves Sessions", title: "Waveando en Casa Bagre", yt: "r9GOdsIvnho" },
  { brand: "Drum Class", title: "Alexis Wong #20", yt: "GwfRIbMcpoQ" },
];

/* ---------- Servicios ---------- */
export const services = [
  {
    title: "Contenido mensual para redes",
    detail: "Reels, TikToks y shorts con propuesta creativa, grabación coordinada y edición. Un flujo fijo cada mes.",
  },
  {
    title: "Edición de video",
    detail: "Tú grabas, yo edito: ritmo, gancho, color, sonido y subtítulos, en el formato de cada red.",
  },
  {
    title: "Eventos y conciertos",
    detail: "Cobertura y recap: corporativos, activaciones, festivales y shows en vivo.",
  },
  {
    title: "Producto y lanzamientos",
    detail: "Piezas para concesionarias, gastronomía, retail y marcas que presentan algo nuevo.",
  },
  {
    title: "Clips para streaming y TV",
    detail: "Recorte y edición diaria de programas para redes, con volumen y velocidad.",
  },
];

/* ---------- Metodología ---------- */
export const method = [
  { step: "01", title: "Reunión", detail: "30 min por Google Meet para entender tu marca, tu público y tus objetivos." },
  { step: "02", title: "Propuesta creativa", detail: "Ideas, ganchos y estructura de cada video antes de grabar." },
  { step: "03", title: "Grabación coordinada", detail: "Fecha, locación y lista de tomas acordadas con anticipación." },
  { step: "04", title: "Edición", detail: "Montaje, color, sonido y subtítulos, en el formato de cada red." },
  { step: "05", title: "Revisión", detail: "Una ronda de cambios incluida por video." },
  { step: "06", title: "Entrega", detail: "Archivos listos para publicar, en las fechas acordadas." },
];

/* ---------- Tarifario (USD, mensual) ---------- */
export const currency = "USD";

export const plans = [
  { name: "Starter", videos: 4, price: 130, featured: false },
  { name: "Growth", videos: 8, price: 250, featured: true }, // featured = resaltado como recomendado
  { name: "Pro", videos: 12, price: 360, featured: false },
  { name: "Premium", videos: 16, price: 470, featured: false },
  { name: "Elite", videos: 20, price: 580, featured: false },
];

export const featuredLabel = "Recomendado";

export const included = [
  "Propuesta creativa",
  "Grabación coordinada",
  "Edición",
  "Color",
  "Sonido",
  "Subtítulos",
  "Una ronda de cambios",
];

export const terms = {
  extras: "Producciones especiales y traslados extraordinarios se cotizan aparte.",
  payment: "50% de adelanto y 50% antes de las últimas entregas.",
};

/* ---------- Video de cortesía ---------- */
export const courtesy = {
  title: "Un video de cortesía",
  detail:
    "Antes de elegir un plan, edito un video con tu material para que veas cómo trabajo. Sin costo y sin compromiso.",
  cta: "Pedir mi video de cortesía",
  message: "Hola Sebastián, me interesa el video de cortesía para mi marca.",
};

/* ---------- Dossier ---------- */
export const dossier = {
  // Archivos generados con `npm run export:dossier` (carpeta /public/dossier)
  pdfWithPrices: "/dossier/bastian-dossier.pdf",
  pdfNoPrices: "/dossier/bastian-dossier-sin-precios.pdf",
  noPricesNote: "Tarifas y alcance a medida en la reunión.",
};

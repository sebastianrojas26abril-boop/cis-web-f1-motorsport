/* ============================================================
   site.ts — FUENTE ÚNICA de datos de Bastian. (V4 · release final)

   La landing (/), el portafolio por sectores (/trabajos), el dossier
   PDF y las piezas PNG salen de aquí. Cambia un precio, un proyecto o
   un texto y vuelve a exportar (ver README).

   Regla de la casa: nada inventado. Solo clientes, proyectos, cifras
   y resultados reales. Lo que no está confirmado queda vacío o con
   `confirmed: false`, y entonces NO se publica.
   ============================================================ */

/* ---------- Identidad ---------- */

export const profile = {
  name: "Sebastián Rojas",
  alias: "Bastian",
  role: "Realizador audiovisual y editor de video",
  city: "Lima, Perú",
  hello: ["Hola,", "soy Bastian."],
  slogan: ["Imagen de cine.", "Ritmo de redes."],
  intro: "Realizador audiovisual y editor de video. Transformo ideas en contenido con identidad propia.",
  /* Fotografía real (no generada con IA), vertical 4:5, en /public/img.
     Vacía = el hero usa la composición tipográfica y deja el espacio listo. */
  photo: "",
};

/* URL pública de la web. Con ella el PDF enlaza el portafolio por
   sectores y los videos alojados en este sitio. */
export const siteUrl: string = "https://bastian-studio.vercel.app";

export const contact = {
  instagramUser: "@bastian.rojaz",
  instagramUrl: "https://www.instagram.com/bastian.rojaz/",
  whatsapp: "+51 959 058 050",
  email: "sebastianrojas26abril@gmail.com",
  /* Portafolio anterior: de ahí se sirven los videos. */
  portfolioUrl: "https://portfolio-delta-pearl-k8zycqp160.vercel.app",
};

/* Reunión por Google Meet (20 min). No hay agenda configurada: el botón
   abre WhatsApp con este mensaje. Si creas una página de citas de Google
   Calendar, pégala en meetingUrl. */
export const meeting = {
  meetingUrl: "",
  durationMin: 20,
  platform: "Google Meet",
  whatsappMessage:
    "Hola Sebastián, quiero agendar una reunión de 20 minutos por Google Meet para conversar sobre mi marca. ¿Qué horario te queda bien?",
};

/* ---------- Experiencia ----------
   Respaldo: CV 2026 (+700, +100) y captura publicada del clip de MVP (1,7 M). */
export const stats = [
  { value: "+700", label: "videos editados" },
  { value: "+100", label: "clientes atendidos" },
  { value: "1,7 M", label: "visualizaciones en un clip" },
];

/* ---------- Sectores ----------
   La landing presenta la experiencia por industria; cada sector enlaza
   a /trabajos?sector=<slug>, donde están los proyectos detallados.
   brands = marcas con material en el portafolio (* = vía agencia).
   images = fotogramas reales del collage, verticales 9:16 (el primero es el
   principal y es también el de la página Sectores del dossier). */
export const sectors = [
  {
    slug: "automotriz",
    name: "Automotriz",
    brands: ["F1 Motorsport", "Mitsubishi", "FUSO"],
    images: ["/work/automotriz-f1-motorsport-3.jpg", "/work/automotriz-mitsubishi-3.jpg", "/work/automotriz-fuso-1.jpg"],
  },
  {
    slug: "fitness-y-deportes",
    name: "Fitness y deportes",
    brands: ["Sun Warriors", "Másquefútbol"],
    images: ["/work/fitness-sun-warriors-1.jpg", "/img/casos/mqf-clip-1.jpg", "/img/casos/mqf-clip-2.jpg"],
  },
  {
    slug: "gastronomia",
    name: "Gastronomía",
    brands: ["Timbó", "Decantorino", "Qchurros"],
    images: ["/work/gastronomia-timbo-4.jpg", "/work/gastronomia-decantorino-2.jpg", "/work/gastronomia-qchurros-2.jpg"],
  },
  {
    slug: "creadores-y-medios",
    name: "Creadores y medios",
    brands: ["+QTV", "Teisters"],
    images: ["/img/casos/mvp-1-7m.jpg", "/work/gastronomia-teisters-5.jpg", "/work/gastronomia-teisters-4.jpg"],
  },
  {
    slug: "producto-y-publicidad",
    name: "Producto y publicidad",
    brands: ["Costagas", "Plaza Vea", "Puntualab"],
    images: ["/work/gastronomia-plaza-vea-1.jpg", "/work/empresas-costagas-3.jpg", "/work/empresas-puntualab-1.jpg"],
  },
  {
    slug: "lifestyle-y-experiencias",
    name: "Lifestyle y experiencias",
    brands: ["Artseven", "Sun Valley"],
    images: ["/work/empresas-artseven-2.jpg", "/work/empresas-artseven-1.jpg", "/work/empresas-sun-valley-2.jpg"],
  },
  {
    slug: "eventos-y-musica",
    name: "Eventos y música",
    brands: ["Travex", "Camifest", "Wave Sessions"],
    images: ["/work/eventos-travex-1.jpg", "/work/eventos-tiaudio-1.jpg", "/work/eventos-costagas-1.jpg"],
  },
] as const;
export type Sector = (typeof sectors)[number];
export type SectorSlug = Sector["slug"];
export type Category = Sector["name"];

/* ---------- Proyectos ----------
   id     = nombre del archivo: fotograma en /public/work/<id>.jpg y
            video en <videoBase>full/<id>.mp4 (tu portafolio anterior).
   role   = tu participación. Vacío = no se publica (pendiente).
   via    = agencia, si el trabajo fue a través de una.
   src    = video alojado en este sitio (/public/video/work). */

export const videoBase = "https://portfolio-delta-pearl-k8zycqp160.vercel.app/assets/video/";

export type Project = {
  id: string;
  brand: string;
  title: string;
  category: Category;
  role?: string;
  via?: string;
  src?: string;
};

const ED = "Edición";
const RAW = "Raw Creative Studio";

export const projects: Project[] = [
  { id: "automotriz-f1-motorsport-3", brand: "F1 Motorsport", title: "Porsche Macan GTS", category: "Automotriz", role: ED },
  { id: "automotriz-mitsubishi-3", brand: "Mitsubishi", title: "Outlander", category: "Automotriz", role: ED },
  { id: "automotriz-mitsubishi-2", brand: "Mitsubishi", title: "Un modelo para cada plan", category: "Automotriz", role: ED },
  { id: "automotriz-fuso-1", brand: "FUSO", title: "El favorito de las mudanzas", category: "Automotriz", role: ED },
  { id: "automotriz-fuso-3", brand: "FUSO", title: "Carrocería", category: "Automotriz", role: ED },
  { id: "automotriz-f1-motorsport-1", brand: "F1 Motorsport", title: "Diagnóstico con escáner", category: "Automotriz", role: ED },
  // Sun Warriors: participación pendiente de confirmar (¿grabación y edición?).
  { id: "fitness-sun-warriors-1", brand: "Sun Warriors", title: "Sesión de ropa deportiva", category: "Fitness y deportes", src: "/video/work/fitness-sun-warriors-1.mp4" },
  { id: "gastronomia-timbo-2", brand: "Timbó", title: "Carta y bebidas", category: "Gastronomía", role: ED, via: RAW },
  { id: "gastronomia-decantorino-2", brand: "Decantorino", title: "El regalo para el vino", category: "Gastronomía", role: ED },
  { id: "gastronomia-timbo-3", brand: "Timbó", title: "Nosotros lo hacemos", category: "Gastronomía", role: ED, via: RAW },
  { id: "gastronomia-qchurros-4", brand: "Qchurros", title: "Churros de pistacho", category: "Gastronomía", role: ED, via: RAW },
  { id: "gastronomia-timbo-4", brand: "Timbó", title: "San Valentín", category: "Gastronomía", role: ED, via: RAW },
  { id: "gastronomia-timbo-5", brand: "Timbó", title: "Suspiro, desde el siglo XIX", category: "Gastronomía", role: ED, via: RAW },
  { id: "gastronomia-qchurros-2", brand: "Qchurros", title: "Xmas box", category: "Gastronomía", role: ED, via: RAW },
  { id: "gastronomia-teisters-5", brand: "Teisters", title: "Dot cake", category: "Creadores y medios", role: ED, via: RAW },
  { id: "gastronomia-teisters-4", brand: "Teisters", title: "Cata de dulces", category: "Creadores y medios", role: ED, via: RAW },
  { id: "gastronomia-teisters-7", brand: "Teisters", title: "Las mejores empanadas", category: "Creadores y medios", role: ED, via: RAW },
  { id: "empresas-costagas-2", brand: "Costagas", title: "Reel de marca", category: "Producto y publicidad", role: ED },
  { id: "empresas-costagas-3", brand: "Costagas", title: "47 años en tu cocina", category: "Producto y publicidad", role: ED },
  { id: "empresas-puntualab-1", brand: "Puntualab", title: "Sin instalar nada", category: "Producto y publicidad", role: ED },
  { id: "gastronomia-plaza-vea-1", brand: "Plaza Vea", title: "Perú pasión", category: "Producto y publicidad", role: ED },
  { id: "empresas-artseven-2", brand: "Artseven", title: "Experiencia inmersiva", category: "Lifestyle y experiencias", role: ED },
  { id: "empresas-artseven-1", brand: "Artseven", title: "Genios del Arte", category: "Lifestyle y experiencias", role: ED },
  { id: "empresas-sun-valley-2", brand: "Sun Valley", title: "Serie de reels", category: "Lifestyle y experiencias", role: ED },
  { id: "empresas-sun-valley-5", brand: "Sun Valley", title: "¿Cómo se siente tu cuerpo?", category: "Lifestyle y experiencias", role: ED },
  { id: "eventos-travex-1", brand: "Travex", title: "Recap de mundiales", category: "Eventos y música", role: ED },
  { id: "eventos-camifest-1", brand: "Camifest", title: "Festival", category: "Eventos y música", role: ED },
  { id: "eventos-tiaudio-1", brand: "T.I Audio", title: "Evento en Tacna", category: "Eventos y música", role: ED },
  { id: "eventos-costagas-1", brand: "Costagas", title: "Activación", category: "Eventos y música", role: ED },
];

/* Música en vivo (YouTube, horizontal). Van en Eventos y música. */
export const liveSessions = [
  { brand: "Wave Sessions", title: "Mimo — La Samba (en vivo)", yt: "na1V0nXCfkQ" },
  { brand: "Wave Sessions", title: "Waveando en Casa Bagre", yt: "r9GOdsIvnho" },
  { brand: "Drum Class", title: "Alexis Wong #20", yt: "GwfRIbMcpoQ" },
];

/* Showreel: solo en el portafolio (/trabajos), nunca en reproducción automática. */
export const showreel = {
  src: "/video/showreel.mp4",
  poster: "/video/showreel-poster.jpg",
  seconds: 44,
  /* Pista con licencia: pon aquí la ruta cuando la tengas. */
  music: "",
};

/* ---------- Resultados verificables ----------
   Van dentro del portafolio, en su sector. Cifras de capturas publicadas.
   link = publicación original (vacío hasta tenerla). */
export type Result = {
  sector: SectorSlug;
  brand: string;
  program: string;
  work: string;
  metric: { value: string; label: string };
  credit: string;
  image: string;
  link?: string;
};

export const results: Result[] = [
  {
    sector: "creadores-y-medios",
    brand: "MVP",
    program: "+QTV · con Paolo Guerrero y Aldo Miyashiro",
    work: "Edición de clips para redes: más de 20 por programa, +120 publicados.",
    metric: { value: "1,7 M", label: "visualizaciones en un clip" },
    credit: "Resultado del canal y su equipo; mi parte fue seleccionar y editar los clips.",
    image: "/img/casos/mvp-1-7m.jpg",
    link: "",
  },
  {
    sector: "fitness-y-deportes",
    brand: "Másquefútbol",
    program: "+QTV · podcast",
    work: "Edición de clips para redes: 7 a 8 diarios, +175 publicados.",
    metric: { value: "494,6 mil", label: "visualizaciones en un clip" },
    credit: "Resultado del programa y su equipo.",
    image: "/img/casos/mqf-494mil.jpg",
    link: "",
  },
];

/* ---------- Servicios ----------
   Una frase por servicio. La IA va como capacidad en desarrollo hasta
   tener una pieza real publicada. */
export const services = [
  { name: "Dirección creativa", line: "Ideas, ganchos y guiones pensados para tu marca antes de grabar.", status: "" },
  { name: "Producción audiovisual", line: "Grabación por bloques, con criterio de cine y lista de tomas acordada.", status: "" },
  { name: "Edición profesional", line: "Ritmo, color, sonido y subtítulos para que cada segundo retenga.", status: "" },
  { name: "Creatividad con IA", line: "Exploración de conceptos y recursos visuales con inteligencia artificial.", status: "En desarrollo" },
];

/* Marcas que no aparecen en los sectores (sin material en el portafolio)
   y agencias con las que colaboras. Lista de tu CV. */
export const moreBrands = ["Ford", "Emergent.pe", "Pethub", "Circular"];
export const agencies = ["Raw Creative Studio", "Flama Creators"];
/* Marcas trabajadas a través de una agencia (se marcan con *). */
export const viaAgency = ["Timbó", "Qchurros", "Teisters", "Pethub", "Circular"];

/* ---------- Planes mensuales (USD) ---------- */
export const pricingNote = "Tarifas base para contenido recurrente. Campañas y producciones complejas se cotizan aparte.";

export type Plan = { name: string; videos: number; sessions: number; price: number; featured?: boolean };
export const plans: Plan[] = [
  { name: "Starter", videos: 4, sessions: 1, price: 130 },
  { name: "Growth", videos: 8, sessions: 2, price: 250, featured: true },
  { name: "Pro", videos: 12, sessions: 2, price: 360 },
  { name: "Premium", videos: 16, sessions: 3, price: 470 },
  { name: "Elite", videos: 20, sessions: 4, price: 580 },
];
export const mainPlans = plans.slice(0, 3);
export const volumePlans = plans.slice(3);

export const customPlan = {
  name: "Custom Production",
  detail: "Campañas, brand films, eventos o formatos distintos.",
  price: "Cotización personalizada",
};

/* Incluido en todos los planes (se muestra una sola vez). */
export const included = [
  "Planificación creativa",
  "Grabación por bloques",
  "Edición profesional",
  "Color y diseño sonoro",
  "Subtítulos cuando corresponda",
  "1 ronda de cambios por video",
];

export const conditions = [
  "Sesiones de hasta 2 horas, en 1 locación.",
  "Videos verticales de hasta 60 segundos.",
  "Producciones especiales, actores, alquileres, locaciones, IA avanzada y traslados se cotizan aparte.",
  "No incluye gestión de redes ni inversión publicitaria.",
];

/* Condiciones comerciales. Solo se publican las que tengan confirmed: true. */
export const terms = {
  payment: { text: "50% de adelanto y 50% antes de las últimas entregas.", confirmed: true },
  paymentMethods: { text: "PayPal, Wise o transferencia.", confirmed: false },
  cancellation: { text: "Puedes cambiar o cancelar el plan avisando con 15 días de anticipación.", confirmed: false },
  usageRights: { text: "Una vez pagado, el material final es de tu marca.", confirmed: false },
};
export const publishedTerms = Object.values(terms)
  .filter((t) => t.confirmed)
  .map((t) => t.text);

/* ---------- Contacto ---------- */
export const closing = {
  title: "¿Qué vamos a crear hoy?",
  lead: "Conversemos sobre tu marca y tu próximo proyecto.",
  meet: "Una reunión de 20 minutos por Google Meet. Coordinamos el horario por WhatsApp.",
  cta: "Agendar una reunión",
};

export const courtesy = {
  line: "¿Empezamos con un primer video de cortesía? Lo vemos juntos, sujeto a evaluación y disponibilidad.",
};

/* ---------- Archivos generados ---------- */
export const dossier = {
  pdf: "/dossier/bastian-dossier.pdf",
  pdfNoPrices: "/dossier/bastian-dossier-sin-precios.pdf",
};

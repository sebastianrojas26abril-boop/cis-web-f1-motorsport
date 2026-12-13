/* ============================================================
   site.ts — FUENTE ÚNICA de datos de Bastian. (V3 · release final)

   La landing (/), el dossier PDF y las piezas PNG salen de aquí.
   Cambia un precio, un proyecto o un texto y vuelve a exportar
   (ver README).

   Regla de la casa: nada inventado. Solo clientes, proyectos, cifras
   y resultados reales. Lo que no está confirmado queda vacío o con
   `confirmed: false`, y entonces NO se publica.
   ============================================================ */

/* ---------- Identidad ---------- */

export const profile = {
  name: "Sebastián Rojas",
  alias: "Bastian",
  studio: "Independent creative studio",
  role: "Realizador audiovisual y editor de video",
  city: "Lima, Perú",
  slogan: ["Imagen de cine.", "Ritmo de redes."],
  heroLine: "Dirección creativa, producción y edición audiovisual para marcas que buscan diferenciarse.",
  valueProp:
    "Contenido audiovisual diseñado para captar atención, conectar con tu audiencia y potenciar tu marca.",
  bio: "Soy Sebastián Rojas. Trabajo de forma independiente con marcas, agencias y creadores: pienso cada pieza desde el gancho de los primeros segundos hasta el último cuadro, con criterio de cine y lenguaje de redes.",
  /* Fotografía real (no generada con IA), 4:5, en /public/img.
     Vacía = la sección personal se muestra sin foto. */
  photo: "",
};

/* Información profesional secundaria (no va en primer plano). */
export const professional = {
  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut", "Photoshop", "Lightroom", "Higgsfield (IA)"],
  formats: ["Reels", "TikTok", "Shorts", "YouTube", "Clips de podcast", "Aftermovies", "Anuncios"],
  education: "Comunicación Audiovisual en Medios Digitales · UCAL (en curso)",
  extra: "Fotografía y operación de cámara",
};

/* URL pública de la web una vez desplegada. Con ella el PDF enlaza
   también los videos alojados en este sitio (Sun Warriors). */
export const siteUrl: string = "https://bastian-studio.vercel.app";

export const contact = {
  instagramUser: "@bastian.rojaz",
  instagramUrl: "https://www.instagram.com/bastian.rojaz/",
  whatsapp: "+51 959 058 050",
  email: "sebastianrojas26abril@gmail.com",
  portfolioUrl: "https://portfolio-delta-pearl-k8zycqp160.vercel.app",
};

/* Reunión por Google Meet (20 min). No hay agenda configurada: los
   botones abren WhatsApp con este mensaje. Si creas una página de
   citas de Google Calendar, pégala en meetingUrl. */
export const meeting = {
  meetingUrl: "",
  durationMin: 20,
  platform: "Google Meet",
  whatsappMessage:
    "Hola Sebastián, quiero agendar una reunión de 20 minutos por Google Meet para conversar sobre contenido para mi marca.",
};

/* ---------- Experiencia ----------
   Respaldo: CV 2026 (+700, +100) y captura publicada del clip de MVP (1,7 M). */
export const stats = [
  { value: "+700", label: "videos editados" },
  { value: "+100", label: "clientes atendidos" },
  { value: "1,7 M", label: "visualizaciones en un solo clip" },
];

/* ---------- Proyectos ----------
   id     = nombre del archivo: fotograma en /public/work/<id>.jpg y
            video en <videoBase>full/<id>.mp4 (tu portafolio actual).
   role   = tu participación. Vacío = no se publica (pendiente).
   via    = agencia, si el trabajo fue a través de una.
   src    = video alojado en este sitio (/public/video/work). */

export const videoBase = "https://portfolio-delta-pearl-k8zycqp160.vercel.app/assets/video/";

export const categories = [
  "Automotriz",
  "Fitness",
  "Gastronomía",
  "Lifestyle y experiencias",
  "Creadores",
  "Producto y publicidad",
  "Eventos",
] as const;
export type Category = (typeof categories)[number];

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
  // Sun Warriors: participación pendiente de confirmar (¿grabación y edición?).
  { id: "fitness-sun-warriors-1", brand: "Sun Warriors", title: "Sesión de ropa deportiva", category: "Fitness", src: "/video/work/fitness-sun-warriors-1.mp4" },
  { id: "automotriz-mitsubishi-3", brand: "Mitsubishi", title: "Outlander", category: "Automotriz", role: ED },
  { id: "gastronomia-timbo-2", brand: "Timbó", title: "Carta y bebidas", category: "Gastronomía", role: ED, via: RAW },
  { id: "gastronomia-decantorino-2", brand: "Decantorino", title: "El regalo para el vino", category: "Gastronomía", role: ED },
  { id: "gastronomia-teisters-5", brand: "Teisters", title: "Dot cake", category: "Creadores", role: ED, via: RAW },
  { id: "empresas-artseven-2", brand: "Artseven", title: "Experiencia inmersiva", category: "Lifestyle y experiencias", role: ED },
  { id: "eventos-travex-1", brand: "Travex", title: "Recap de mundiales", category: "Eventos", role: ED },
  { id: "empresas-costagas-2", brand: "Costagas", title: "Reel de marca", category: "Producto y publicidad", role: ED },
  { id: "empresas-sun-valley-2", brand: "Sun Valley", title: "Serie de reels", category: "Lifestyle y experiencias", role: ED },
  { id: "gastronomia-timbo-3", brand: "Timbó", title: "Nosotros lo hacemos", category: "Gastronomía", role: ED, via: RAW },
  { id: "automotriz-mitsubishi-2", brand: "Mitsubishi", title: "Un modelo para cada plan", category: "Automotriz", role: ED },
  { id: "empresas-artseven-1", brand: "Artseven", title: "Genios del Arte", category: "Lifestyle y experiencias", role: ED },
  { id: "gastronomia-teisters-4", brand: "Teisters", title: "Cata de dulces", category: "Creadores", role: ED, via: RAW },
  { id: "empresas-puntualab-1", brand: "Puntualab", title: "Sin instalar nada", category: "Producto y publicidad", role: ED },
  { id: "eventos-tiaudio-1", brand: "T.I Audio", title: "Evento en Tacna", category: "Eventos", role: ED },
  { id: "automotriz-fuso-1", brand: "FUSO", title: "El favorito de las mudanzas", category: "Automotriz", role: ED },
  { id: "gastronomia-qchurros-4", brand: "Qchurros", title: "Churros de pistacho", category: "Gastronomía", role: ED, via: RAW },
  { id: "empresas-sun-valley-5", brand: "Sun Valley", title: "¿Cómo se siente tu cuerpo?", category: "Lifestyle y experiencias", role: ED },
  { id: "gastronomia-teisters-7", brand: "Teisters", title: "Las mejores empanadas", category: "Creadores", role: ED, via: RAW },
  { id: "gastronomia-plaza-vea-1", brand: "Plaza Vea", title: "Perú pasión", category: "Producto y publicidad", role: ED },
  { id: "eventos-camifest-1", brand: "Camifest", title: "Festival", category: "Eventos", role: ED },
  { id: "automotriz-fuso-3", brand: "FUSO", title: "Carrocería", category: "Automotriz", role: ED },
  { id: "gastronomia-timbo-4", brand: "Timbó", title: "San Valentín", category: "Gastronomía", role: ED, via: RAW },
  { id: "automotriz-f1-motorsport-1", brand: "F1 Motorsport", title: "Diagnóstico con escáner", category: "Automotriz", role: ED },
  { id: "empresas-costagas-3", brand: "Costagas", title: "47 años en tu cocina", category: "Producto y publicidad", role: ED },
  { id: "gastronomia-timbo-5", brand: "Timbó", title: "Suspiro, desde el siglo XIX", category: "Gastronomía", role: ED, via: RAW },
  { id: "eventos-costagas-1", brand: "Costagas", title: "Activación", category: "Eventos", role: ED },
  { id: "gastronomia-qchurros-2", brand: "Qchurros", title: "Xmas box", category: "Gastronomía", role: ED, via: RAW },
];

/* Selected Work: los 8 destacados (en este orden encajan en la
   galería asimétrica de la landing y en la página 3 del dossier). */
export const featuredIds = [
  "automotriz-f1-motorsport-3",
  "fitness-sun-warriors-1",
  "gastronomia-timbo-2",
  "automotriz-mitsubishi-3",
  "gastronomia-decantorino-2",
  "gastronomia-teisters-5",
  "empresas-artseven-2",
  "eventos-travex-1",
];
export const featured = featuredIds.map((id) => projects.find((p) => p.id === id)!);

/* Showreel completo y loops cortos del hero (solo material real, sin audio). */
export const showreel = {
  src: "/video/showreel.mp4",
  poster: "/video/showreel-poster.jpg",
  seconds: 44,
  /* Pista con licencia: pon aquí la ruta cuando la tengas. */
  music: "",
};
export const heroLoops = ["a", "b", "c"].map((k) => ({ src: `/video/hero-${k}.mp4`, poster: `/video/hero-${k}.jpg` }));

/* Música y eventos en vivo (YouTube, horizontal). */
export const liveSessions = [
  { brand: "Wave Sessions", title: "Mimo — La Samba (en vivo)", yt: "na1V0nXCfkQ" },
  { brand: "Wave Sessions", title: "Waveando en Casa Bagre", yt: "r9GOdsIvnho" },
  { brand: "Drum Class", title: "Alexis Wong #20", yt: "GwfRIbMcpoQ" },
];

/* ---------- Casos ----------
   Cifras tomadas de capturas publicadas. link = publicación original
   (vacío hasta tenerla). credit aclara que es un resultado de equipo. */
export type CaseStudy = {
  brand: string;
  program?: string;
  challenge: string;
  solution: string;
  role: string;
  result?: string;
  metric?: { value: string; label: string };
  credit?: string;
  images: string[];
  link?: string;
};

export const cases: CaseStudy[] = [
  {
    brand: "MVP",
    program: "+QTV · con Paolo Guerrero y Aldo Miyashiro",
    challenge: "Llevar cada emisión a redes el mismo día, en formato corto.",
    solution: "Selección de momentos, gancho inicial, subtítulos y edición vertical: más de 20 clips por programa.",
    role: "Edición de clips para redes",
    result: "+120 videos publicados.",
    metric: { value: "1,7 M", label: "visualizaciones en un clip" },
    credit: "Resultado del canal y su equipo; mi parte fue seleccionar y editar los clips.",
    images: ["/img/casos/mvp-1-7m.jpg", "/img/casos/mvp-clips.jpg"],
    link: "",
  },
  {
    brand: "Másquefútbol",
    program: "+QTV · podcast",
    challenge: "Presencia diaria con lo más comentado del programa.",
    solution: "Entre 7 y 8 clips diarios, unos 40 por semana.",
    role: "Edición de clips para redes",
    result: "+175 videos publicados.",
    metric: { value: "494,6 mil", label: "visualizaciones en un clip" },
    credit: "Resultado del programa y su equipo.",
    images: ["/img/casos/mqf-494mil.jpg", "/img/casos/mqf-clip-1.jpg"],
    link: "",
  },
  {
    brand: "Mitsubishi",
    program: "Outlander · Xpander Cross · L200",
    challenge: "Presentar cada modelo según el estilo de vida de quien lo maneja.",
    solution: "Un concepto por pieza: «Para salir a una cita», «Para emprender», «Para rutear».",
    role: ED,
    images: ["/work/automotriz-mitsubishi-3.jpg", "/work/automotriz-mitsubishi-2.jpg"],
    link: "",
  },
];

/* ---------- Marcas ----------
   Lista de tu CV, más Sun Warriors (material enviado).
   via = a través de una agencia. logo = SVG/PNG autorizado en /public/logos. */
export type Brand = { name: string; sector: string; via?: string; logo?: string };

export const brands: Brand[] = [
  { name: "Mitsubishi", sector: "Automotriz" },
  { name: "FUSO", sector: "Automotriz" },
  { name: "Ford", sector: "Automotriz" },
  { name: "F1 Motorsport", sector: "Automotriz" },
  { name: "Sun Warriors", sector: "Fitness" },
  { name: "Plaza Vea", sector: "Retail" },
  { name: "Decantorino", sector: "Gastronomía" },
  { name: "Costagas", sector: "Energía" },
  { name: "Sun Valley", sector: "Bienestar" },
  { name: "Puntualab", sector: "Software" },
  { name: "Artseven", sector: "Experiencias" },
  { name: "+QTV", sector: "Streaming" },
  { name: "Travex", sector: "Eventos" },
  { name: "Emergent.pe", sector: "Eventos" },
  { name: "Timbó", sector: "Gastronomía", via: RAW },
  { name: "Qchurros", sector: "Gastronomía", via: RAW },
  { name: "Teisters", sector: "Creadores", via: RAW },
  { name: "Pethub", sector: "Mascotas", via: RAW },
  { name: "Circular", sector: "Moda", via: RAW },
];

/* Agencias con las que colaboras (según tu CV). */
export const agencies = [
  { name: "Raw Creative Studio", note: "Qchurros, Teisters, Triphasik, Circular, Daniel Reátegui, Pethub y Timbó" },
  { name: "Flama Creators", note: "Edición de contenido para marcas de la agencia" },
];

/* ---------- Divisiones creativas ----------
   Líneas de trabajo de un estudio independiente (no departamentos). */
export const divisions = [
  {
    name: "Social Content Studio",
    lead: "Contenido mensual para redes y marcas personales: reels, TikToks y shorts con edición profesional.",
    benefit: "Una presencia digital constante, con contenido planificado.",
    tags: ["Contenido mensual", "Marcas personales", "Reels · TikTok · Shorts", "Edición para retención"],
    image: "/img/division-social.jpg",
    status: "",
  },
  {
    name: "Creative Production",
    lead: "Campañas, brand films, lanzamientos de producto, eventos y producciones especiales.",
    benefit: "La identidad de tu marca en piezas de mayor impacto visual.",
    tags: ["Campañas", "Brand films", "Lanzamientos", "Eventos"],
    image: "/img/division-production.jpg",
    status: "",
  },
  {
    name: "AI Creative Lab",
    lead: "Inteligencia artificial integrada al proceso audiovisual: recursos visuales, exploración de conceptos y previsualización.",
    benefit: "Más posibilidades creativas para cada producción.",
    tags: ["Recursos visuales", "Exploración de conceptos", "Previsualización"],
    image: "",
    status: "Capacidad en desarrollo",
  },
];

/* ---------- Metodología ---------- */
export const method = [
  { step: "01", name: "Estrategia y dirección creativa", detail: "Objetivos, público, ideas, ganchos y guiones antes de grabar." },
  { step: "02", name: "Producción", detail: "Grabación coordinada por bloques, con lista de tomas acordada." },
  { step: "03", name: "Postproducción", detail: "Edición, color, diseño sonoro y subtítulos." },
  { step: "04", name: "Revisión y entrega", detail: "Una ronda de cambios por video y archivos listos para publicar." },
];

/* ---------- Planes mensuales (USD) ---------- */
export const currency = "USD";
export const pricingNote =
  "Tarifas base mensuales para contenido recurrente. Campañas y producciones de mayor complejidad se cotizan de forma personalizada.";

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
export const featuredLabel = "Recomendado";

export const customPlan = {
  name: "Custom Production",
  detail: "Campañas, brand films, eventos o formatos distintos.",
  price: "Cotización personalizada",
};

export const included = [
  "Planificación creativa",
  "Propuestas de contenido",
  "Grabación por bloques",
  "Edición profesional",
  "Color",
  "Diseño sonoro",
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

/* ---------- Video de cortesía ---------- */
export const courtesy = {
  title: "Antes de trabajar juntos, creemos algo.",
  lead: "Una primera pieza audiovisual para conocer mi forma de trabajar y explorar lo que podemos construir para tu marca.",
  detail: "Puede ser edición remota o una sesión breve de grabación y edición, previa evaluación del proyecto.",
  terms: "Una pieza por marca, sujeta a disponibilidad y coordinación.",
  cta: "Conversemos sobre tu marca",
  whatsappMessage: "Hola Sebastián, me gustaría conversar sobre una primera pieza para mi marca.",
};

/* ---------- Contacto ---------- */
export const closing = {
  title: ["Tu marca.", "Nuestra próxima historia."],
  lead: "Una conversación de 20 minutos por Google Meet para conocer tu marca y proponerte ideas. La coordinamos por WhatsApp.",
};

/* ---------- Preguntas frecuentes ---------- */
const termFaq = [
  terms.paymentMethods.confirmed && { q: "¿Qué medios de pago aceptas?", a: terms.paymentMethods.text },
  terms.usageRights.confirmed && { q: "¿De quién es el contenido?", a: terms.usageRights.text },
  terms.cancellation.confirmed && { q: "¿Puedo cambiar o cancelar el plan?", a: terms.cancellation.text },
].filter(Boolean) as { q: string; a: string }[];

export const faq = [
  {
    q: "¿Cuánto dura una sesión de grabación?",
    a: "Hasta dos horas, en una sola locación. En ese tiempo grabamos el material de varios videos.",
  },
  {
    q: "¿Qué no está incluido?",
    a: "Gestión de redes, inversión publicitaria, actores, alquileres, locaciones, IA avanzada y traslados. Se cotizan aparte si los necesitas.",
  },
  {
    q: "¿Qué duración tienen los videos?",
    a: "Los planes contemplan videos verticales de hasta 60 segundos. Formatos más largos u horizontales van como Custom Production.",
  },
  { q: "¿Cómo es el pago?", a: terms.payment.text },
  ...termFaq,
];

/* ---------- Archivos generados ---------- */
export const dossier = {
  pdf: "/dossier/bastian-dossier.pdf",
  pdfNoPrices: "/dossier/bastian-dossier-sin-precios.pdf",
};

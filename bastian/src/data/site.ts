/* ============================================================
   site.ts — FUENTE ÚNICA de datos de Bastian. (V2)

   Todo lo que ves en la landing (/), el dossier PDF y las piezas PNG
   sale de aquí. Cambia un precio, un proyecto o un texto en este
   archivo y luego vuelve a exportar (ver README).

   Regla de la casa: nada inventado. Solo clientes, proyectos, cifras
   y resultados reales. Si algo deja de ser cierto, bórralo de aquí.
   Los campos marcados "CONFIRMAR" son datos que conviene revisar.
   ============================================================ */

/* ---------- Identidad ---------- */

export const profile = {
  name: "Sebastián Rojas",
  alias: "Bastian",
  role: "Realizador audiovisual y editor de video",
  city: "Lima, Perú",
  since: 2023,
  slogan: ["Imagen de cine.", "Ritmo de redes."],
  valueProp:
    "Contenido audiovisual diseñado para captar atención, conectar con tu audiencia y potenciar tu marca.",
  // Retratos (en /public/img). Ya aclarados respecto a la V1.
  portrait: "/img/retrato.jpg", // 4:5 — landing
  portraitCover: "/img/retrato-cover.jpg", // horizontal — portada del dossier
  portraitWide: "/img/retrato-ancho.jpg",
};

/* URL pública de esta landing una vez desplegada en Vercel.
   Déjala vacía hasta tener el dominio: mientras esté vacía, el PDF
   no muestra el enlace a la web. */
export const siteUrl: string = "";

export const contact = {
  instagramUser: "@bastian.rojaz",
  instagramUrl: "https://www.instagram.com/bastian.rojaz/",
  whatsapp: "+51 959 058 050",
  email: "sebastianrojas26abril@gmail.com",
  portfolioUrl: "https://portfolio-delta-pearl-k8zycqp160.vercel.app",
};

/* Reunión por Google Meet (20 min).
   No hay agenda configurada: el botón abre WhatsApp con este mensaje.
   Si creas una página de citas de Google Calendar, pégala en
   meetingUrl y todos los botones de reunión irán directo ahí. */
export const meeting = {
  meetingUrl: "",
  durationMin: 20,
  platform: "Google Meet",
  whatsappMessage:
    "Hola Sebastián, quiero agendar una reunión de 20 minutos por Google Meet para conversar sobre contenido para mi marca.",
};

/* ---------- Experiencia ---------- */

export const stats = [
  { value: "+700", label: "videos editados" },
  { value: "+100", label: "clientes atendidos" },
  { value: "+1M", label: "visualizaciones en un solo clip" },
];

/* Cómo trabajo: propuesta de valor (página 02 y landing). */
export const pillars = [
  { title: "Narrativa", detail: "Cada pieza tiene un inicio que engancha, una idea clara y un cierre que invita a actuar." },
  { title: "Ritmo", detail: "Edito pensando en el pulgar: cortes, sonido y texto para que se queden hasta el final." },
  { title: "Imagen", detail: "Encuadre, luz y color con criterio de cine, también en formato vertical." },
  { title: "Plataformas", detail: "Conozco cómo se consume en Instagram, TikTok y YouTube y edito para cada una." },
];

export const tools = ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut", "Photoshop", "Lightroom", "Higgsfield (IA)"];

/* ---------- Proyectos ----------
   id     = nombre del archivo (imagen en /public/work/<id>.jpg y video
            <videoBase>full/<id>.mp4 en tu portafolio actual).
   role   = tu participación real. Tu CV confirma edición en todas las
            marcas; cambia a "Grabación y edición" donde también grabaste.
   via    = agencia, si el trabajo fue a través de una (según tu CV,
            Raw Creative Studio: Qchurros, Teisters, Circular, Pethub, Timbó…).
   src    = video alojado en este sitio (/public/video/work). Si no se pone,
            se usa <videoBase>full/<id>.mp4 del portafolio actual.
   El orden importa: los 6 primeros forman el "Selected Work". */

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
  role: string;
  via?: string;
  src?: string;
};

const ED = "Edición";
const RAW = "Raw Creative Studio";

export const projects: Project[] = [
  // Selected Work (6)
  { id: "automotriz-mitsubishi-3", brand: "Mitsubishi", title: "Outlander", category: "Automotriz", role: ED },
  { id: "fitness-sun-warriors-1", brand: "Sun Warriors", title: "Sesión de ropa deportiva", category: "Fitness", role: ED, src: "/video/work/fitness-sun-warriors-1.mp4" },
  { id: "gastronomia-timbo-2", brand: "Timbó", title: "Carta y bebidas", category: "Gastronomía", role: ED, via: RAW },
  { id: "gastronomia-teisters-5", brand: "Teisters", title: "Dot cake", category: "Creadores", role: ED, via: RAW },
  { id: "empresas-costagas-2", brand: "Costagas", title: "Reel de marca", category: "Producto y publicidad", role: ED },
  { id: "eventos-travex-1", brand: "Travex", title: "Recap de mundiales", category: "Eventos", role: ED },
  // Resto del portafolio
  { id: "empresas-sun-valley-2", brand: "Sun Valley", title: "Serie de reels", category: "Lifestyle y experiencias", role: ED },
  { id: "automotriz-f1-motorsport-3", brand: "F1 Motorsport", title: "Porsche Macan GTS", category: "Automotriz", role: ED },
  { id: "gastronomia-timbo-3", brand: "Timbó", title: "Nosotros lo hacemos", category: "Gastronomía", role: ED, via: RAW },
  { id: "automotriz-mitsubishi-2", brand: "Mitsubishi", title: "Un modelo para cada plan", category: "Automotriz", role: ED },
  { id: "gastronomia-decantorino-2", brand: "Decantorino", title: "El regalo para el vino", category: "Gastronomía", role: ED },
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

export const selectedWork = projects.slice(0, 6);

/* Showreel (generado con tus videos reales, sin audio). */
export const showreel = {
  src: "/video/showreel.mp4",
  poster: "/video/showreel-poster.jpg",
  seconds: 44,
};

/* Conciertos en YouTube (horizontal). */
export const liveSessions = [
  { brand: "Wave Sessions", title: "Mimo — La Samba (en vivo)", yt: "na1V0nXCfkQ" },
  { brand: "Wave Sessions", title: "Waveando en Casa Bagre", yt: "r9GOdsIvnho" },
  { brand: "Drum Class", title: "Alexis Wong #20", yt: "GwfRIbMcpoQ" },
];

/* ---------- Casos ----------
   Solo datos verificables. "result" se muestra únicamente si existe.
   Las cifras de vistas salen de capturas publicadas en tu portafolio. */
export type CaseStudy = {
  brand: string;
  program?: string;
  context: string;
  goal: string;
  solution: string;
  role: string;
  result?: string;
  images: string[]; // rutas en /public
};

export const cases: CaseStudy[] = [
  {
    brand: "MVP con Paolo Guerrero y Aldo Miyashiro",
    program: "+QTV",
    context: "Programa de streaming de entretenimiento y deporte.",
    goal: "Llevar cada emisión a redes en formato corto, el mismo día.",
    solution: "Selección de momentos, gancho inicial, subtítulos y edición vertical: más de 20 clips por día de programa.",
    role: "Editor de redes y clipero",
    result: "+120 videos publicados. Un clip superó 1,7 M de visualizaciones.",
    images: ["/img/casos/mvp-1-7m.jpg", "/img/casos/mvp-clips.jpg"],
  },
  {
    brand: "Másquefútbol",
    program: "+QTV",
    context: "Programa de análisis y conversación de fútbol.",
    goal: "Mantener presencia diaria en redes con lo más comentado del programa.",
    solution: "Entre 7 y 8 clips diarios, unos 40 por semana, con titulares claros, ritmo de conversación y formato vertical.",
    role: "Editor de redes y clipero",
    result: "+175 videos publicados. Un clip alcanzó 494,6 mil visualizaciones.",
    images: ["/img/casos/mqf-494mil.jpg", "/img/casos/mqf-clip-1.jpg"],
  },
  {
    brand: "Mitsubishi",
    context: "Contenido de producto para la línea Outlander, Xpander Cross y L200.",
    goal: "Presentar cada modelo según el estilo de vida de quien lo maneja.",
    solution: "Piezas verticales con un concepto por modelo: «Para salir a una cita», «Para emprender», «Para rutear».",
    role: ED,
    images: ["/work/automotriz-mitsubishi-2.jpg", "/work/automotriz-mitsubishi-3.jpg"],
  },
];

/* ---------- Marcas ----------
   logo: ruta a un logo oficial autorizado (SVG/PNG en /public/logos).
   Mientras esté vacío se muestra el nombre. */
export type Brand = { name: string; sector: string; image?: string; logo?: string; via?: string };

/* Marcas de tu CV (más Sun Warriors, del material que enviaste).
   via = trabajo hecho a través de una agencia; se indica en la ficha. */
export const brands: Brand[] = [
  { name: "Mitsubishi", sector: "Automotriz", image: "/work/automotriz-mitsubishi-2.jpg" },
  { name: "FUSO", sector: "Automotriz", image: "/work/automotriz-fuso-1.jpg" },
  { name: "F1 Motorsport", sector: "Automotriz", image: "/work/automotriz-f1-motorsport-3.jpg" },
  { name: "Ford", sector: "Automotriz" },
  { name: "Sun Warriors", sector: "Fitness", image: "/work/fitness-sun-warriors-1.jpg" },
  { name: "Plaza Vea", sector: "Retail", image: "/work/gastronomia-plaza-vea-1.jpg" },
  { name: "Decantorino", sector: "Gastronomía", image: "/work/gastronomia-decantorino-2.jpg" },
  { name: "Timbó", sector: "Gastronomía", image: "/work/gastronomia-timbo-3.jpg", via: RAW },
  { name: "Qchurros", sector: "Gastronomía", image: "/work/gastronomia-qchurros-4.jpg", via: RAW },
  { name: "Teisters", sector: "Creadores", image: "/work/gastronomia-teisters-5.jpg", via: RAW },
  { name: "Costagas", sector: "Energía", image: "/work/empresas-costagas-2.jpg" },
  { name: "Sun Valley", sector: "Bienestar", image: "/work/empresas-sun-valley-2.jpg" },
  { name: "Puntualab", sector: "Software", image: "/work/empresas-puntualab-1.jpg" },
  { name: "Artseven", sector: "Experiencias", image: "/work/empresas-artseven-1.jpg" },
  { name: "+QTV", sector: "Streaming", image: "/img/casos/mvp-1-7m.jpg" },
  { name: "Másquefútbol", sector: "Streaming", image: "/img/casos/mqf-494mil.jpg" },
  { name: "Travex", sector: "Eventos", image: "/work/eventos-travex-1.jpg" },
  { name: "Emergent.pe", sector: "Eventos" },
];

/* Agencias con las que trabajas y sus marcas (según tu CV). */
export const agencies = [
  { name: "Raw Creative Studio", brands: ["Qchurros", "Teisters", "Triphasik", "Circular", "Daniel Reátegui", "Pethub", "Timbó"] },
  { name: "Flama Creators", brands: [] as string[] },
];

/* ---------- Soluciones ---------- */
export const services = [
  {
    name: "Social Content",
    es: "Contenido mensual para redes",
    benefit: "Presencia constante y con estilo propio, sin que tengas que pensar cada video.",
    image: "/work/gastronomia-timbo-2.jpg",
  },
  {
    name: "Brand Films",
    es: "Narrativa y posicionamiento",
    benefit: "Tu historia contada con lenguaje de cine para que tu marca se recuerde.",
    image: "/work/gastronomia-timbo-5.jpg",
  },
  {
    name: "Product Campaigns",
    es: "Producto y lanzamientos",
    benefit: "Que el producto se vea como se siente tenerlo: deseo antes que ficha técnica.",
    image: "/work/automotriz-mitsubishi-2.jpg",
  },
  {
    name: "Personal Branding",
    es: "Creadores, profesionales y emprendedores",
    benefit: "Tu voz y tu criterio convertidos en contenido que genera confianza.",
    image: "/work/gastronomia-teisters-4.jpg",
  },
  {
    name: "Performance Editing",
    es: "Edición para retener",
    benefit: "Ganchos, ritmo, sonido y subtítulos para que vean hasta el final.",
    image: "/work/empresas-costagas-2.jpg",
  },
  {
    name: "AI Creative Production",
    es: "IA en el proceso creativo",
    benefit: "Recursos de IA integrados con criterio cuando aportan a la idea, no como efecto.",
    image: "", // Sin muestra real todavía: añade una cuando la tengas
  },
  {
    name: "Event Coverage",
    es: "Cobertura y recaps",
    benefit: "Del evento al recap listo para publicar, para que el momento siga generando valor.",
    image: "/work/eventos-travex-1.jpg",
  },
];

/* ---------- Metodología ---------- */
export const methodIntro = "Cada proyecto empieza entendiendo tus objetivos, no la cámara.";
export const method = [
  { step: "01", name: "Discovery", detail: "Conversamos sobre tu marca, tu público y qué quieres lograr." },
  { step: "02", name: "Creative Direction", detail: "Propuesta de ideas, ganchos y guiones antes de grabar." },
  { step: "03", name: "Production", detail: "Grabación coordinada por bloques, con lista de tomas acordada." },
  { step: "04", name: "Post-production", detail: "Edición, color, diseño sonoro y subtítulos." },
  { step: "05", name: "Review", detail: "Una ronda de modificaciones por video, con comentarios claros." },
  { step: "06", name: "Delivery", detail: "Archivos listos para publicar en las fechas acordadas." },
];

/* ---------- Tarifario (tarifas base mensuales, USD) ---------- */
export const currency = "USD";
export const pricingNote = "Tarifas base mensuales. Producciones distintas se cotizan según alcance.";

export const plans = [
  { name: "Starter", videos: 4, sessions: 1, price: 130, featured: false },
  { name: "Growth", videos: 8, sessions: 2, price: 250, featured: true },
  { name: "Pro", videos: 12, sessions: 2, price: 360, featured: false },
  { name: "Premium", videos: 16, sessions: 3, price: 470, featured: false },
  { name: "Elite", videos: 20, sessions: 4, price: 580, featured: false },
];
export const featuredLabel = "Recomendado";

export const customPlan = {
  name: "Custom Production",
  detail: "Campañas, brand films, eventos o volúmenes distintos.",
  price: "Cotización personalizada",
};

export const included = [
  "Planificación creativa",
  "Propuestas de contenido",
  "Grabación coordinada por bloques",
  "Edición profesional",
  "Corrección de color",
  "Diseño sonoro",
  "Subtítulos cuando corresponda",
  "Una ronda de modificaciones por video",
];

export const conditions = [
  "Máximo dos horas por sesión.",
  "Una locación por sesión.",
  "Videos verticales de hasta 60 segundos.",
  "Producciones especiales, actores, alquileres, locaciones, recursos avanzados de IA y traslados extraordinarios se cotizan por separado.",
  "No incluye gestión de redes sociales ni inversión publicitaria.",
  "50% de adelanto y 50% antes de las últimas entregas.",
];

/* ---------- Video de cortesía ---------- */
export const courtesy = {
  title: "Video de cortesía",
  lead: "Conoce mi forma de trabajar a través de una primera pieza audiovisual, sin costo y sin compromiso.",
  options: [
    "Edición de material que tú me proporcionas.",
    "Una sesión breve de grabación y edición.",
  ],
  terms: "Una pieza por marca, previa coordinación y evaluación del proyecto.",
  whatsappMessage: "Hola Sebastián, me interesa el video de cortesía para mi marca.",
};

/* ---------- Preguntas frecuentes ----------
   Respuestas basadas en tus condiciones y en lo que ya publicas en
   bastian-edicion.vercel.app (medios de pago, propiedad, cambios). */
export const faq = [
  {
    q: "¿Qué incluye cada plan?",
    a: "Planificación creativa, propuestas de contenido, grabación coordinada por bloques, edición, color, diseño sonoro, subtítulos cuando corresponda y una ronda de modificaciones por video.",
  },
  {
    q: "¿Cuánto dura una sesión de grabación?",
    a: "Hasta dos horas, en una sola locación. En ese tiempo grabamos el material de varios videos.",
  },
  {
    q: "¿Qué no está incluido?",
    a: "Gestión de redes, inversión publicitaria, actores, alquileres, locaciones, recursos avanzados de IA y traslados extraordinarios. Todo eso se cotiza aparte si lo necesitas.",
  },
  {
    q: "¿Qué duración tienen los videos?",
    a: "Los planes contemplan videos verticales de hasta 60 segundos. Formatos más largos u horizontales van como Custom Production.",
  },
  {
    q: "¿Cómo es el pago?",
    a: "50% de adelanto y 50% antes de las últimas entregas. Precios en USD por PayPal, Wise o transferencia.",
  },
  {
    q: "¿De quién es el contenido?",
    a: "Tuyo. Una vez pagado, el material final es de tu marca.",
  },
  {
    q: "¿Puedo cambiar o cancelar el plan?",
    a: "Sí, avisando con 15 días de anticipación.",
  },
];

/* ---------- Archivos generados ---------- */
export const dossier = {
  pdf: "/dossier/bastian-dossier.pdf",
  pdfNoPrices: "/dossier/bastian-dossier-sin-precios.pdf",
};

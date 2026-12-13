# Bastian. — landing + dossier (V2)

Landing comercial, dossier PDF y piezas PNG (1080 × 1350) de Sebastián Rojas, alias Bastian, realizador audiovisual y editor de video en Lima.
Hecho con Next.js 16, Tailwind CSS 4 y TypeScript. Es una app independiente dentro de la carpeta `bastian/`.

Los tres entregables leen de **una sola fuente de datos**: `src/data/site.ts`.

## Rutas

| Ruta | Qué es |
| --- | --- |
| `/` | Landing, pensada para el link de la bio de Instagram |
| `/dossier` | Estudio de descargas: elige Breve (4) o Completo (9) y Con o Sin tarifas. Descarga PNG por página, ZIP o PDF, o usa Compartir en el móvil |
| `/dossier/print?set=completo&v=precios` | Páginas a tamaño real. La usa el script de exportación. `set` = `completo` o `breve`; `v` = `precios` o `sin-precios` |
| `/dossier/print?og=1` | Imagen Open Graph de 1200 × 630 |

La landing tiene estas secciones, en orden:

1. Hero
2. Showreel
3. Propuesta de valor
4. Experiencia
5. Selected Work, con filtros por categoría
6. Casos
7. Marcas
8. Servicios
9. Metodología
10. Planes
11. FAQ
12. Video de cortesía
13. Contacto

En el móvil hay una barra fija con WhatsApp y "Solicitar reunión".

## Editar contenido: `src/data/site.ts`

Cada cambio actualiza a la vez la landing, el dossier y los PNG (estos últimos después de volver a exportarlos).

| Qué | Dónde |
| --- | --- |
| Nombre, eslogan, propuesta de valor, retrato | `profile` |
| WhatsApp, Instagram, correo | `contact` |
| Reunión | `meeting.meetingUrl`. Está vacío: mientras no tenga valor, "Solicitar reunión" abre WhatsApp con un mensaje prellenado. Si creas una página de citas de Google Calendar, pega su URL aquí |
| Cifras | `stats` |
| Proyectos | `projects`. Los 6 primeros forman el Selected Work del dossier. Cada uno necesita `public/work/<id>.jpg` (vertical 720 × 1280). El video se carga desde `videoBase`; si pones `src`, sale de este sitio (`public/video/work/<id>.mp4` y una vista previa `<id>-prev.mp4`) |
| Casos | `cases`. Solo con resultados verificables |
| Marcas y agencias | `brands` y `agencies`. Para un logo oficial, pon el archivo en `public/logos/` y añade `logo: "/logos/x.svg"` |
| Servicios | `services` |
| Metodología | `method` |
| Planes | `plans`: videos, sesiones y precio. `featured: true` marca el plan recomendado |
| Plan a medida | `customPlan` |
| Qué incluye | `included` |
| Condiciones | `conditions` |
| Video de cortesía | `courtesy` |
| FAQ | `faq` |
| Dominio | `siteUrl`. Ponlo cuando tengas el dominio final; sirve para SEO y Open Graph |

- **Showreel:** está en `public/video/showreel.mp4`, con su póster `showreel-poster.jpg`. Si lo cambias, mantenlo en H.264, vertical y por debajo de 8 MB.
- **Colores y tipografía:** están en `src/app/globals.css` (`@theme`).

## Exportar dossier y PNG

```bash
npm run build && npm start            # terminal 1 (puerto 3000)
npm run export:dossier                # terminal 2 (usa Playwright + Chromium)
```

El script genera estos archivos dentro de `public/`:

```
dossier/bastian-dossier.pdf                    completo, con tarifas (9 págs.)
dossier/bastian-dossier-sin-precios.pdf        completo, sin tarifas
dossier/bastian-dossier-breve.pdf              breve, con tarifas (4 págs.)
dossier/bastian-dossier-breve-sin-precios.pdf  breve, sin tarifas
dossier/completo|breve/con-precios|sin-precios/NN-nombre.png
dossier/bastian-{completo|breve}-{con|sin}-precios.zip
og.jpg
```

El script también verifica lo siguiente y termina con error si algo falla:

- que cada PNG mida 1080 × 1350;
- que cada PDF tenga el número de páginas correcto;
- que ningún elemento se salga de la página ni choque con el pie.

El PDF guarda el texto seleccionable y los enlaces activos (WhatsApp, Instagram, correo y videos).
Haz commit de los archivos generados para que la landing sirva la versión al día.

## Desarrollo

```bash
npm install
npm run dev
```

## Despliegue en Vercel

1. En Vercel: **Add New → Project** e importa este repositorio.
2. En **Root Directory**, pon `bastian`. El framework se detecta como Next.js. No hacen falta variables de entorno.
3. Pulsa Deploy. Vercel da HTTPS automáticamente.
4. Opcional: en **Settings → Domains**, añade tu dominio.
5. Pon la URL final en `siteUrl` y vuelve a desplegar.
6. Pega esa URL en la bio de Instagram.

Para actualizar después: edita `site.ts`, ejecuta `npm run export:dossier` y haz commit y push. Vercel vuelve a desplegar solo.

## Versión HTML de un solo archivo

`entregables/bastian-landing.html` es la landing completa en un solo archivo: se abre con doble clic, sin servidor.
Lleva incrustados las imágenes, las fuentes, el showreel, el video de Sun Warriors y el PDF. Los demás videos se cargan desde tu portafolio, así que necesita internet.
Sirve para revisar o enviar una vista previa. Para la bio de Instagram usa el despliegue en Vercel.

Lo pendiente de confirmar o entregar está en `PENDIENTES.md`.

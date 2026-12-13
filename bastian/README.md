# Bastian. — landing + portafolio + dossier (V4 · Final Creative Release)

Sitio personal, portafolio por sectores, dossier PDF y piezas PNG (1080 × 1350) de Sebastián Rojas (Bastian), realizador audiovisual y editor de video en Lima.
Hecho con Next.js 16, Tailwind CSS 4 y TypeScript. Es una app independiente dentro de la carpeta `bastian/`.

Todo sale de **una sola fuente de datos**: `src/data/site.ts`.

## Rutas

| Ruta | Qué es |
| --- | --- |
| `/` | Landing de 5 secciones (link de la bio de Instagram) |
| `/trabajos` | Portafolio completo: showreel, 7 sectores, resultados, 29 proyectos y 3 sesiones en vivo |
| `/trabajos?sector=automotriz` | El portafolio filtrado por un sector. El filtro va en la URL, así que se puede compartir y funciona sin JavaScript |
| `/dossier` | Estudio de descargas: Dossier (5 págs., o 4 sin tarifario) o el set Instagram (3 piezas + tarifario). PNG, ZIP, PDF o Compartir en el móvil |
| `/dossier/print?set=dossier&v=precios` | Páginas a tamaño real para el script de exportación. `set` = `dossier` o `instagram`; `v` = `precios` o `sin-precios` |
| `/dossier/print?og=1` | Imagen Open Graph de 1200 × 630 |

Slugs de sector: `automotriz`, `fitness-y-deportes`, `gastronomia`, `creadores-y-medios`, `producto-y-publicidad`, `lifestyle-y-experiencias`, `eventos-y-musica`. Un slug que no existe muestra todo el portafolio.

## La landing

1. **Hola, soy Bastian.** Composición tipográfica con el espacio del retrato listo, eslogan, presentación, CTA "Conoce mi trabajo" y cifras.
2. **Mi universo creativo.** 7 sectores en collage con frames reales. Cada uno enlaza a `/trabajos?sector=…`.
3. **Lo que puedo hacer por tu marca.** 4 servicios y una línea discreta de marcas y agencias.
4. **Trabajemos juntos.** Starter, Growth y Pro; desplegables con Premium, Elite y Custom, y con detalles y condiciones.
5. **Contacto.** "Agendar una reunión" abre WhatsApp con el mensaje listo. Debajo: Instagram, WhatsApp, correo, dossier PDF y portafolio.

El showreel, la galería completa, los resultados y las sesiones en vivo se trasladaron a `/trabajos`.

## Arquitectura

- Todo el HTML se genera en el servidor y se lee sin JavaScript.
- La interacción está en **un solo script sin dependencias**, `src/lib/enhance.ts` (lo ejecuta `Enhance.tsx`), y se activa con atributos `data-*`:
  - `data-reveal`: animaciones de entrada.
  - `data-nav`: cambio de la barra al hacer scroll.
  - `data-play`: abre el reproductor (`<dialog id="player">`). Funciona con video propio o YouTube (`data-yt`), con flechas, swipe y Esc dentro de cada `data-collection`.
  - `data-preview`: vista previa al pasar el cursor (solo escritorio).
- Las animaciones solo se activan si existe la clase `motion` en `<html>`, que pone el script. Si el script falla, el contenido se ve igual.
- El grano es un `div.grain` fijo con ruido SVG, al 4,5 % y sin modos de fusión, para que el scroll en el móvil no se resienta. El dossier usa su propio grano, que aparece en los PNG y no en el PDF, así el PDF se mantiene liviano y vectorial.

## Editar contenido: `src/data/site.ts`

| Qué | Dónde |
| --- | --- |
| Nombre, saludo, eslogan, presentación | `profile` |
| **Foto real** | `profile.photo`. Hoy está vacío y el hero muestra la tarjeta tipográfica "B." en su lugar. Pon `"/img/bastian.jpg"` (JPG 4:5) y aparece en el hero, el dossier y la imagen OG |
| WhatsApp, Instagram, correo | `contact` |
| Reunión | `meeting`. Mientras `meetingUrl` esté vacío, "Agendar una reunión" abre WhatsApp con `meeting.message` |
| Cifras | `stats` |
| Sectores | `sectors`: slug, nombre, marcas y 3 frames para el collage |
| Proyectos | `projects`. `category` = nombre del sector. Cada uno necesita `public/work/<id>.jpg`. `role` vacío = no se publica la participación. `via` = agencia |
| Resultados | `results`. El campo `link` sirve para enlazar el post original |
| Servicios | `services`. Creatividad con IA aparece como "En desarrollo" |
| Marcas extra y agencias | `moreBrands`, `agencies`, `viaAgency` (las marcas trabajadas a través de agencia llevan *) |
| Planes | `mainPlans`, `volumePlans`, `customPlan`, `included`, `conditions` |
| Condiciones comerciales | `terms`. **Solo se publican las que tengan `confirmed: true`**. Hoy solo el pago 50 % / 50 % |
| Contacto final | `closing`, `courtesy` |
| Dominio | `siteUrl`. Lo usan el canonical y los enlaces absolutos del PDF |

Los colores y la tipografía están en `src/app/globals.css` (`@theme`).

## Exportar dossier y PNG

```bash
npm run build && npm start            # terminal 1 (puerto 3000)
npm run export:dossier                # terminal 2 (Playwright + Chromium)
```

Genera dentro de `public/`:

```
dossier/bastian-dossier.pdf                 5 págs.: quién soy, sectores, servicios, tarifario, contacto
dossier/bastian-dossier-sin-precios.pdf     4 págs. (sin tarifario)
dossier/paginas/con-precios|sin-precios/NN-nombre.png
dossier/instagram/01-quien-soy, 02-sectores, 03-contacto, 04-tarifario.png
dossier/bastian-instagram.zip
og.jpg
```

El script falla si algo no cuadra: tamaño de 1080 × 1350, número de páginas, o un elemento que se sale de la página.
El PDF mantiene el texto seleccionable y los enlaces activos (portafolio, cada sector, WhatsApp, Instagram y correo).
Exporta siempre contra el build de producción: `next dev` añade su indicador a las capturas.

## Desarrollo

```bash
npm install
npm run dev
```

## Despliegue en Vercel

En producción: **https://bastian-studio.vercel.app**. El proyecto de Vercel es `bastian-studio`, con Root Directory `bastian` y framework Next.js; no necesita variables de entorno.
`bastian/vercel.json` evita heredar el cron del `vercel.json` de la raíz del repositorio.
Para actualizar: edita `site.ts`, ejecuta `npm run export:dossier`, haz commit y push, y vuelve a desplegar.

## Versión anterior

`entregables/bastian-landing.html` es la landing V3 en un solo archivo. Se conserva como archivo y no se actualizó a V4.

Lo pendiente está en `PENDIENTES.md`.

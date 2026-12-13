# Bastian. — landing + dossier (V3 · Final Release)

Sitio comercial, dossier PDF y piezas PNG (1080 × 1350) de Sebastián Rojas, alias Bastian, estudio creativo independiente en Lima.
Hecho con Next.js 16, Tailwind CSS 4 y TypeScript. Es una app independiente dentro de la carpeta `bastian/`.

Todo lee de **una sola fuente de datos**: `src/data/site.ts`.

## Rutas

| Ruta | Qué es |
| --- | --- |
| `/` | Landing (link de la bio de Instagram) |
| `/dossier` | Estudio de descargas: Dossier (7 págs.) con o sin precios, o el set Instagram (5 PNG). PNG por página, ZIP, PDF o Compartir en el móvil |
| `/dossier/print?set=dossier&v=precios` | Páginas a tamaño real para el script de exportación. `set` = `dossier` o `instagram`; `v` = `precios` o `sin-precios` |
| `/dossier/print?og=1` | Imagen Open Graph de 1200 × 630 |

Orden de la landing: Hero (montaje de video) · Showreel · Selected Work + archivo de 29 proyectos + música y eventos · Experiencia · Casos · Marcas · Divisiones · Método · Planes + FAQ · Video de cortesía · Contacto.

## Arquitectura

- Todo el HTML se genera en el servidor y se lee sin JavaScript.
- Toda la interacción está en **un solo script sin dependencias**, `src/lib/enhance.ts`, que se activa con atributos `data-*`:
  - `data-reveal`: animaciones de entrada.
  - `video[data-hero]`: loops del hero. Solo cargan los visibles, y no cargan con "reducir movimiento" ni con ahorro de datos.
  - `data-play`: abre el reproductor (`<dialog id="player">`), con flechas, swipe y Esc.
  - `data-preview`: vista previa al pasar el cursor (escritorio).
  - `data-filter` / `data-cat`: filtros del archivo.
  - `data-reel-*`: reproductor del showreel.
- `Enhance.tsx` lo ejecuta en el sitio. El mismo archivo se transpila para la versión HTML de un solo archivo.
- Las animaciones solo se activan si existe la clase `motion` en `<html>`, que pone el script. Si el script falla, el contenido se ve igual.

## Editar contenido: `src/data/site.ts`

| Qué | Dónde |
| --- | --- |
| Nombre, eslogan, bio | `profile` |
| **Foto real** | `profile.photo`. Hoy está vacío y la sección Experiencia se muestra sin foto. Pon `"/img/bastian.jpg"` (JPG 4:5) y aparece sola |
| WhatsApp, Instagram, correo | `contact` |
| Reunión | `meeting.meetingUrl`. Mientras esté vacío, "Agendar" abre WhatsApp con un mensaje prellenado |
| Cifras | `stats` |
| Proyectos | `projects`. Cada uno necesita `public/work/<id>.jpg`. `role` vacío = no se publica la participación. `via` = agencia |
| Destacados | `featuredIds` (8 ids, en orden) |
| Loops del hero | `heroLoops`. Archivos `public/video/hero-*.mp4`: 540 × 960, unos 8 s, sin audio y por debajo de 1 MB |
| Showreel | `showreel`. `music` vacío = mudo. Pon música solo si tiene licencia |
| Casos | `cases`. Hay un campo `link` para el post original |
| Marcas y agencias | `brands` (`via` = a través de agencia; `logo` opcional) y `agencies` |
| Divisiones | `divisions`. AI Creative Lab queda como "capacidad en desarrollo" hasta tener una pieza real |
| Planes | `plans`. Los 3 primeros son los principales; Premium y Elite van en "Mayor volumen" |
| Condiciones | `terms`. **Solo se publican las que tengan `confirmed: true`** (medios de pago, cancelación, derechos de uso) |
| Dominio | `siteUrl`. Activa el canonical y el enlace del video de Sun Warriors en el PDF |

Los colores y la tipografía están en `src/app/globals.css` (`@theme`).

## Exportar dossier y PNG

```bash
npm run build && npm start            # terminal 1 (puerto 3000)
npm run export:dossier                # terminal 2 (Playwright + Chromium)
```

Genera dentro de `public/`:

```
dossier/bastian-dossier.pdf                 7 págs., con precios
dossier/bastian-dossier-sin-precios.pdf     7 págs., sin precios
dossier/paginas/con-precios|sin-precios/NN-nombre.png
dossier/instagram/01-identidad … 05-tarifario.png   (4 piezas sin precios + tarifario)
dossier/bastian-instagram.zip
og.jpg
```

El script falla si algo no cuadra: tamaño de 1080 × 1350, número de páginas, o un elemento que se sale de la página o choca con el pie.
El PDF mantiene el texto seleccionable y los enlaces activos.
Exporta siempre contra el build de producción: `next dev` añade su indicador a las capturas.

## Desarrollo

```bash
npm install
npm run dev
```

## Despliegue en Vercel

En producción: **https://bastian-studio.vercel.app**. El proyecto de Vercel es `bastian-studio`, con Root Directory `bastian` y framework Next.js; no necesita variables de entorno.
Para actualizar: edita `site.ts`, ejecuta `npm run export:dossier`, haz commit y push, y vuelve a desplegar.

## Versión HTML de un solo archivo

`entregables/bastian-landing.html` es la landing completa en un solo archivo, que se abre con doble clic.
Lleva incrustados las imágenes, las fuentes, los loops del hero, el showreel, el video de Sun Warriors y el PDF. Los demás videos se cargan desde el portafolio, así que necesita internet.

Lo pendiente está en `PENDIENTES.md`.

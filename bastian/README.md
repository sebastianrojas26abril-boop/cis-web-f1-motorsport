# Bastian — landing + dossier

Landing comercial y dossier de 6 páginas (1080 × 1350, PNG y PDF) de Sebastián Rojas, alias Bastian, realizador audiovisual y editor de video en Lima.
Hecho con Next.js 16, Tailwind CSS 4 y TypeScript. Es una app independiente dentro de esta carpeta.

## Rutas

| Ruta | Qué es |
| --- | --- |
| `/` | Landing: hero, experiencia, marcas, portafolio, servicios, metodología, tarifario, video de cortesía, contacto y reunión por Google Meet |
| `/dossier` | Vista previa del dossier y descargas: PNG por página, todas las páginas en ZIP, PDF y Compartir, que en el móvil abre Instagram |
| `/dossier?v=sin-precios` | Versión sin precios para el primer contacto |
| `/dossier/print?v=precios` | Las páginas a tamaño real, una tras otra. La usa el script de exportación |

## Editar contenido

**Todo está en `src/data/site.ts`**: textos, cifras, marcas, proyectos, servicios, metodología, tarifas, condiciones, contacto y enlace de reunión.
Lo que cambies ahí se actualiza a la vez en la landing y en el dossier.

- **Tarifas:** el arreglo `plans`. `featured: true` resalta un plan.
- **Proyectos:** el arreglo `projects`. Los 4 primeros salen en el hero y en la página 2 del dossier. El 5.º y el 6.º salen en la página 6.
  - Pon la imagen en `public/work/<id>.jpg`.
  - El video se carga desde `videoBase`, tu portafolio actual.
- **Imágenes:** el retrato está en `public/img/retrato.jpg` (formato 4:5).
- **Reunión:** `meeting.meetingUrl` está vacío a propósito.
  - Mientras siga vacío, el botón abre un correo prellenado para coordinar la reunión.
  - Si pegas tu página de citas de Google Calendar, el botón lleva directo a ella.
- **Colores y tipografía:** están en `src/app/globals.css` (`@theme`).

## Exportar el dossier sin capturas manuales

Hay dos formas:

1. **Desde el navegador:** entra a `/dossier` y descarga cada página en PNG, todas en ZIP o en PDF. En el móvil, **Compartir** envía las imágenes directo a Instagram.
2. **Archivos estáticos:** se regeneran después de editar `site.ts`.

   ```bash
   npm run build && npm start          # terminal 1
   npm run export:dossier              # terminal 2 (requiere Playwright + Chromium)
   ```

   Genera estos archivos en `public/dossier/`:
   - `con-precios/*.png` y `sin-precios/*.png`
   - `bastian-dossier.pdf` y `bastian-dossier-sin-precios.pdf`

   Haz commit de esos archivos para que el botón **Descargar dossier** sirva la versión al día.

## Desarrollo

```bash
npm install
npm run dev
```

## Despliegue en Vercel

1. Crea un proyecto nuevo con este repositorio.
2. En **Root Directory**, pon `bastian`.
3. Framework: Next.js. No necesita variables de entorno.

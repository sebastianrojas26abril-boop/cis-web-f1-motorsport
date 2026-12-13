# Pendientes: archivos y datos por confirmar

Todo lo publicado sale de tus dos webs, el dossier anterior, tu CV 2026 y el video de Sun Warriors que enviaste. No se inventó ningún cliente, cifra ni resultado.
Cuando me pases lo que falta, se actualiza `src/data/site.ts` y se vuelve a exportar.

## Ya resuelto con tu CV y el video

- **Marcas:** la página de marcas usa la lista de tu CV, más Sun Warriors.
  - Salió **TCS**, que no aparece en el CV.
  - **T.I Audio** sigue en el portafolio, pero ya no en la página de marcas.
- **Agencias:** Timbó, Qchurros y Teisters llevan la etiqueta "vía agencia" en la landing y el dossier, porque según tu CV las hiciste a través de Raw Creative Studio.
  - La lista de Raw Creative Studio quedó así: Qchurros, Teisters, Triphasik, Circular, Daniel Reátegui, Pethub y Timbó.
- **Fitness:**
  - Sun Warriors entra en el Selected Work (2.º lugar) y abre una categoría nueva, Fitness.
  - Sumé dos cortes suyos al showreel, que ahora dura 44 s.
- **Herramientas:** se añadieron Photoshop, Lightroom y Higgsfield (IA).
- **Másquefútbol:** el caso ahora dice "entre 7 y 8 clips diarios, unos 40 por semana", como en tu CV.

## 1. Archivos que faltan

| # | Archivo | Para qué | Formato ideal |
| --- | --- | --- | --- |
| 1 | **Logos oficiales autorizados** de las marcas de la página 5 | Hoy se muestra el nombre sobre un fotograma | SVG, o PNG transparente en blanco o negro |
| 2 | **Más material de marcas personales / creadores** (por ejemplo Daniel Reátegui, Tomi Narbondo) | Hoy solo está Teisters, hecho vía agencia | MP4 vertical |
| 3 | **Muestra de AI Creative Production** (Higgsfield) | El servicio aparece sin imagen porque no hay una pieza real | MP4 o fotograma |
| 4 | **Visuales de Ford, Emergent.pe y Pethub** | Están en el CV, pero sin material | MP4 o fotograma |
| 5 | **Aftermovies** (PalestraTechno, ComitivaRavers, Le Aleph) y Master Brasa | Reforzarían Eventos y Gastronomía, y son trabajos directos | MP4 |
| 6 | **Retrato real en buena luz** | El actual viene de un archivo llamado "chatgpt-image" | JPG 4:5, mínimo 1600 px de alto |
| 7 | **Música con licencia para el showreel** | Hoy es mudo | WAV o MP3 |
| 8 | **Marcas de Flama Creators** | El CV no dice cuáles son | Lista y videos |

## 2. Datos por confirmar

1. **Sun Warriors:** ¿grabaste y editaste, o solo editaste? El archivo dice "shooting". Si grabaste, cambia `role` a "Grabación y edición".
2. **Inicio de carrera:** la landing dice "Editando desde 2023", que viene de tu web anterior. El CV empieza en noviembre de 2024. ¿Cuál dejamos?
3. **Másquefútbol:** el CV dice "clips con más de 500 mil vistas". La captura publicada muestra 494,6 mil, y se dejó esa porque es la verificable. Si tienes una captura de más de 500 mil, la cambio.
4. **Agenda:** "Solicitar reunión" abre WhatsApp con un mensaje prellenado. Si creas una página de citas en Google Calendar, pégala en `meeting.meetingUrl`.
5. **Dominio final:** ponlo en `siteUrl`. Además de servir para SEO, activa en el PDF el enlace del video de Sun Warriors, que está alojado en este sitio.
6. **Pagos:** el FAQ dice PayPal, Wise y transferencia, como tu web anterior. Confirma si sigue vigente.

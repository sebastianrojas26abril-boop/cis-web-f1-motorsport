# Pendientes (no bloquean el lanzamiento)

Lo que no está confirmado no se publica. Cada punto queda listo en `src/data/site.ts` para activarlo.

| # | Qué | Estado hoy | Cómo se activa |
| --- | --- | --- | --- |
| 1 | **Foto real tuya** (JPG 4:5, buena luz) | El hero y el dossier usan la tarjeta tipográfica "B." | `profile.photo` |
| 2 | **Tu participación en Sun Warriors**: ¿grabación y edición, o solo edición? | No se publica el rol | `role` del proyecto `fitness-sun-warriors-1` |
| 3 | **Medios de pago, cancelación y derechos de uso** | No se publican. Solo sale "50% de adelanto / 50% antes de las últimas entregas" | `terms.*.confirmed: true` |
| 4 | **Links a los posts originales** de +QTV/MVP y Másquefútbol | Los resultados muestran la captura | `results[].link` |
| 5 | **Música con licencia** para el showreel | Se reproduce sin sonido | `showreel.music` |
| 6 | **Agenda** (Google Calendar) y **dominio propio** | La reunión se pide por WhatsApp; el sitio usa la URL de Vercel | `meeting.meetingUrl` y `siteUrl` |
| 7 | Opcional: una pieza real hecha con IA | "Creatividad con IA" aparece como "En desarrollo" | `services` |

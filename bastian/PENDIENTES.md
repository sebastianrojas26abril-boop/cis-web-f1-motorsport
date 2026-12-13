# Pendientes (no bloquean el lanzamiento)

Lo que no está confirmado no se publica: queda listo en `src/data/site.ts` para activarlo.

| # | Qué | Estado hoy | Cómo se activa |
| --- | --- | --- | --- |
| 1 | **Tu participación en Sun Warriors**: ¿grabación y edición, o solo edición? | No se publica el rol | `role` del proyecto `fitness-sun-warriors-1` |
| 2 | **Foto real tuya** (JPG 4:5, buena luz) | Experiencia sin foto; se quitó el retrato generado con IA | `profile.photo` |
| 3 | **Medios de pago, cancelación y derechos de uso** | No se publican. Solo sale "50% de adelanto / 50% antes de las últimas entregas" | `terms.*.confirmed: true` |
| 4 | **Links a los posts originales** de +QTV/MVP, Másquefútbol y Mitsubishi | Los casos muestran la captura | `cases[].link` |
| 5 | **Música con licencia** para el showreel | Mudo | `showreel.music` |
| 6 | **Agenda** (Google Calendar) y **dominio propio** | La reunión se pide por WhatsApp; el sitio usa la URL de Vercel | `meeting.meetingUrl` y `siteUrl` |
| 7 | Opcional: logos oficiales autorizados y una pieza real para AI Creative Lab | Nombres tipográficos; AI como "capacidad en desarrollo" | `brands[].logo`, `divisions` |

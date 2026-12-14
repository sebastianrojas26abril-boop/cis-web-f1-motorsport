/* eslint-disable @next/next/no-img-element -- <img> simple: se captura igual en PNG y PDF */
import type { CSSProperties, ReactNode } from "react";
import {
  agencies,
  closing,
  conditions,
  contact,
  courtesy,
  customPlan,
  included,
  mainPlans,
  moreBrands,
  profile,
  publishedTerms,
  results,
  sectors,
  services,
  siteUrl,
  stats,
  volumePlans,
} from "@/data/site";
import { brandLabel, frameSrc, mailtoHref, meetingHref, pad2, sectorHref, usd, whatsappHref } from "@/lib/links";

/* ============================================================
   Dossier V4 — lookbook 1080 × 1350 (vertical, se lee en el celular).
   Misma dirección de arte que la web: tipografía grande, collage,
   contraste negro / blanco / lima y textos breves. El texto mínimo es
   de ~20 px. Cada página tiene su propia composición.
   ============================================================ */

export const PAGE_W = 1080;
export const PAGE_H = 1350;
export type DossierVersion = "precios" | "sin-precios";
export type DossierSet = "dossier" | "instagram";

type Tone = "dark" | "light" | "lime";
type P = { label: string; section: string; tone?: Tone };

const bg: Record<Tone, string> = {
  dark: "bg-obsidian text-pearl",
  light: "bg-pearl text-obsidian",
  lime: "bg-lime text-obsidian",
};

function Mono({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={`font-mono text-[20px] tracking-[0.12em] uppercase ${className}`} style={style}>
      {children}
    </span>
  );
}

const dot = <span className="text-lime">.</span>;
const host = (siteUrl || "").replace(/^https?:\/\//, "");

/* Grano cinematográfico, igual que en la web. Solo en PNG: en el PDF se
   oculta (@media print) para que siga siendo liviano y vectorial. */
const grain = (
  <div
    aria-hidden
    className="dossier-grain pointer-events-none absolute inset-0 z-20 opacity-[0.07] mix-blend-overlay"
    style={{
      backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 1.4 -0.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    }}
  />
);

/** Marco común: cabecera y pie. `bleed` va detrás, a sangre. */
function Page({ label, section, tone = "dark", bleed, children }: P & { bleed?: ReactNode; children: ReactNode }) {
  const soft = tone === "dark" ? "text-pearl/68" : "text-obsidian/65";
  return (
    <div data-dossier-page style={{ width: PAGE_W, height: PAGE_H }} className={`relative flex flex-col overflow-hidden font-sans ${bg[tone]}`}>
      {bleed}
      <header className="relative z-10 flex items-center justify-between px-[72px] pt-[56px]">
        <span className="font-display text-[34px] font-semibold tracking-[-0.04em]">
          Bastian<span className={tone === "lime" ? "" : "text-lime"}>.</span>
        </span>
        <Mono className={soft}>{label}</Mono>
      </header>
      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-[72px]">{children}</div>
      <footer className={`relative z-10 flex items-center justify-between px-[72px] pb-[48px] ${soft}`}>
        <Mono>{contact.instagramUser}</Mono>
        <Mono>{section}</Mono>
      </footer>
      {grain}
    </div>
  );
}

/* Tarjeta lima del retrato (misma pieza que el hero de la web).
   Con profile.photo muestra la fotografía real. */
function PortraitCard({ size }: { size: number }) {
  return (
    <div className="relative rotate-[3deg]" style={{ width: size, height: size * 1.25 }}>
      <div className="absolute inset-0 overflow-hidden bg-lime text-obsidian">
        {profile.photo ? (
          <img src={profile.photo} alt="" className="h-full w-full object-cover" />
        ) : (
          <>
            <span className="absolute font-display leading-none font-semibold tracking-[-0.08em]" style={{ fontSize: size * 1.18, left: -size * 0.04, bottom: -size * 0.16 }}>
              B
            </span>
            <span className="absolute font-display leading-none font-semibold" style={{ fontSize: size * 0.3, right: size * 0.08, top: size * 0.07 }}>
              .
            </span>
          </>
        )}
        <Mono className="absolute top-[22px] left-[22px] text-obsidian/70">S.R. — 2026</Mono>
      </div>
      <span className="absolute -top-[16px] left-1/2 h-[34px] w-[120px] -translate-x-1/2 -rotate-6 bg-pearl/85" />
    </div>
  );
}

/* ---------- 01 · Quién soy ---------- */
function Hello(p: P) {
  return (
    <Page {...p}>
      <div className="mt-[30px] flex justify-between text-pearl/60">
        <Mono>Portafolio · 2026</Mono>
        <Mono>{profile.city}</Mono>
      </div>

      <div className="relative mt-[44px]">
        <h1 className="font-display text-[196px] leading-[0.84] font-semibold tracking-[-0.065em] uppercase">
          Hola,
          <br />
          Soy
          <br />
          Bastian{dot}
        </h1>
        <div className="absolute top-[4px] right-[4px]">
          <PortraitCard size={232} />
        </div>
      </div>

      <div className="mt-[52px] grid grid-cols-[1fr_400px] items-end gap-[48px]">
        <p className="font-display text-[60px] leading-[0.98] font-medium tracking-[-0.045em]">
          {profile.slogan[0]}
          <br />
          <span className="text-pearl/45">{profile.slogan[1]}</span>
        </p>
        <p className="text-[25px] leading-[1.4] text-pearl/80">{profile.intro}</p>
      </div>

      <div className="-mx-[72px] mt-auto mb-[36px] grid grid-cols-3 bg-lime px-[72px] text-obsidian">
        {stats.map((s, i) => (
          <div key={s.label} className={`py-[30px] ${i ? "border-l border-obsidian/15 pl-[28px]" : ""}`}>
            <p className="font-display text-[92px] leading-none font-semibold tracking-[-0.06em]">{s.value}</p>
            <Mono className="mt-[10px] block text-obsidian/70">{s.label}</Mono>
          </div>
        ))}
      </div>
    </Page>
  );
}

/* ---------- 02 · Sectores ----------
   Collage de 7 piezas de tamaños distintos (cuadrícula 12 × 6).
   Cada pieza enlaza a su sector en el portafolio. */
/* Los fotogramas son verticales (9:16): cada sector va en una tarjeta
   del mismo formato, así la imagen se ve completa. Cuatro columnas y dos
   filas; el octavo hueco es el acceso al portafolio completo. */
function Sectors(p: P) {
  return (
    <Page {...p} tone="light">
      <h2 className="mt-[34px] font-display text-[86px] leading-[0.88] font-semibold tracking-[-0.06em]">
        Diferentes industrias.
        <br />
        <span className="text-obsidian/35">Una visión creativa.</span>
      </h2>

      <div className="mt-auto grid grid-cols-4 gap-[12px]">
        {sectors.map((s, i) => (
          <a key={s.slug} href={sectorHref(s.slug, true)} className="relative block aspect-[9/16] overflow-hidden bg-graphite">
            <img src={s.images[0]} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "50% 30%" }} />
            <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-obsidian from-25% via-obsidian/70 to-transparent" />
            <div className="absolute inset-x-[14px] bottom-[14px] text-pearl">
              <Mono className="block text-lime">{pad2(i + 1)}</Mono>
              <p className="mt-[6px] font-display text-[28px] leading-[0.95] font-semibold tracking-[-0.04em]">{s.name}</p>
              <p className="mt-[6px] text-[17px] leading-tight text-pearl/75">{s.brands.slice(0, 2).map(brandLabel).join(" · ")}</p>
            </div>
          </a>
        ))}
        <a href={sectorHref(undefined, true)} className="relative flex aspect-[9/16] flex-col justify-between bg-lime p-[18px] text-obsidian">
          <Mono className="block">Portafolio</Mono>
          <div>
            <p className="font-display text-[34px] leading-[0.92] font-semibold tracking-[-0.05em]">
              Ver todos los trabajos
            </p>
            <span className="mt-[18px] grid size-[52px] place-items-center rounded-full bg-obsidian text-[26px] text-lime">→</span>
          </div>
        </a>
      </div>
      <div className="mt-[16px] mb-[24px] flex justify-between text-obsidian/65">
        <Mono>* Vía Raw Creative Studio</Mono>
        <Mono>{host}/trabajos</Mono>
      </div>
    </Page>
  );
}

/* ---------- 03 · Servicios, marcas y resultados ---------- */
function ServicesPage(p: P) {
  const allBrands = [...sectors.flatMap((s) => s.brands), ...moreBrands];
  return (
    <Page {...p}>
      <h2 className="mt-[36px] font-display text-[96px] leading-[0.86] font-semibold tracking-[-0.06em]">
        Ideas que
        <br />
        toman forma{dot}
      </h2>

      <ol className="mt-[32px] border-t border-line">
        {services.map((s, i) => (
          <li key={s.name} className="grid grid-cols-[70px_1fr] items-baseline gap-x-[10px] border-b border-line py-[14px]">
            <Mono className="text-lime">{pad2(i + 1)}</Mono>
            <div className="flex items-baseline justify-between gap-[24px]">
              <p className="font-display text-[42px] leading-none font-medium tracking-[-0.045em]">{s.name}</p>
              {s.status && <Mono className="shrink-0 border border-lime/60 px-[8px] py-[3px] text-lime">{s.status}</Mono>}
            </div>
            <p className="col-start-2 mt-[6px] text-[21px] leading-snug text-pearl/65">{s.line}</p>
          </li>
        ))}
      </ol>

      <div className="mt-auto mb-[30px] grid grid-cols-[1fr_1.1fr] gap-[44px]">
        <div>
          <Mono className="text-pearl/62">Resultados verificables</Mono>
          {results.map((r) => (
            <div key={r.brand} className="mt-[12px]">
              <p className="font-display text-[66px] leading-none font-semibold tracking-[-0.06em] text-lime">{r.metric.value}</p>
              <p className="mt-[4px] text-[20px] leading-snug text-pearl/70">
                {r.metric.label} · {r.brand} ({r.program.split(" · ")[0]})
              </p>
            </div>
          ))}
          <p className="mt-[14px] text-[20px] leading-snug text-pearl/65">Resultados de cada canal y su equipo; mi parte, la edición de clips.</p>
        </div>
        <div>
          <Mono className="text-pearl/62">Marcas</Mono>
          <p className="mt-[14px] font-display text-[24px] leading-[1.3] tracking-[-0.02em] text-pearl/90">{allBrands.map(brandLabel).join(" / ")}</p>
          <p className="mt-[14px] text-[20px] leading-snug text-pearl/65">
            * Vía {agencies[0]}. También con {agencies[1]}.
          </p>
        </div>
      </div>
    </Page>
  );
}

/* ---------- 04 · Tarifario ---------- */
function Rates(p: P) {
  return (
    <Page {...p} tone="lime">
      <div className="mt-[40px] flex items-end justify-between gap-[40px]">
        <h2 className="font-display text-[100px] leading-[0.86] font-semibold tracking-[-0.06em]">
          Planes
          <br />
          mensuales.
        </h2>
        <Mono className="mb-[10px] text-right text-obsidian/60">USD · por mes</Mono>
      </div>

      <div className="mt-[36px] grid grid-cols-3 border-t-[3px] border-obsidian">
        {mainPlans.map((pl, i) => (
          <div key={pl.name} className={`px-[24px] pt-[22px] pb-[24px] ${pl.featured ? "bg-obsidian text-pearl" : i ? "border-l border-obsidian/20" : ""}`}>
            <Mono className="flex items-center gap-[10px]">
              {pl.name}
              {pl.featured && <span className="bg-lime px-[6px] text-obsidian">Top</span>}
            </Mono>
            <p className="mt-[14px] font-display text-[108px] leading-[0.8] font-semibold tracking-[-0.07em]">{pad2(pl.videos)}</p>
            <Mono className={`mt-[12px] block ${pl.featured ? "text-pearl/60" : "text-obsidian/60"}`}>
              videos · {pl.sessions} {pl.sessions === 1 ? "sesión" : "sesiones"}
            </Mono>
            <p className={`mt-[22px] font-display text-[46px] leading-none font-semibold tracking-[-0.045em] ${pl.featured ? "text-lime" : ""}`}>{usd(pl.price)}</p>
          </div>
        ))}
      </div>

      <div className="border-y-[3px] border-obsidian">
        {[...volumePlans, null].map((pl) => (
          <div key={pl?.name ?? "custom"} className="grid grid-cols-[330px_1fr_auto] items-baseline gap-[20px] border-t border-obsidian/20 py-[12px] first:border-t-0">
            <span className="font-display text-[30px] font-medium tracking-[-0.03em]">{pl ? pl.name : customPlan.name}</span>
            <Mono className="text-obsidian/60">{pl ? `${pl.videos} videos · ${pl.sessions} sesiones` : "Campañas y brand films"}</Mono>
            <span className="font-display text-[30px] font-semibold tracking-[-0.035em]">{pl ? usd(pl.price) : <span className="text-[24px]">{customPlan.price}</span>}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto mb-[28px] grid grid-cols-2 gap-[40px] text-[20px] leading-[1.38]">
        <div>
          <Mono className="text-obsidian/65">Incluido</Mono>
          <p className="mt-[10px]">{included.join(" · ")}.</p>
        </div>
        <div>
          <Mono className="text-obsidian/65">Condiciones</Mono>
          <p className="mt-[10px]">{[conditions[0], conditions[1], ...publishedTerms].join(" ")}</p>
          <p className="mt-[6px] text-obsidian/60">{conditions[2]}</p>
        </div>
      </div>
    </Page>
  );
}

/* ---------- 05 · Contacto ---------- */
function Talk(p: P) {
  const rows: [string, string, string][] = [
    ["WhatsApp", contact.whatsapp, whatsappHref()],
    ["Instagram", contact.instagramUser, contact.instagramUrl],
    ["Correo", contact.email, mailtoHref],
    ["Portafolio", `${host}/trabajos`, sectorHref(undefined, true)],
  ];
  const strip = ["automotriz-f1-motorsport-3", "gastronomia-timbo-2", "empresas-artseven-2"];
  return (
    <Page {...p}>
      {/* Collage pequeño de fotogramas reales */}
      <div className="absolute top-[34px] right-[150px] h-[240px] w-[280px]">
        {strip.map((id, i) => (
          <img
            key={id}
            src={frameSrc(id)}
            alt=""
            className="absolute h-[200px] w-[128px] border-[6px] border-pearl object-cover shadow-[0_24px_40px_-20px_rgb(0_0_0/0.7)]"
            style={{ left: i * 72, top: [24, 0, 38][i], rotate: `${[-6, 3, 8][i]}deg` }}
          />
        ))}
        <span className="absolute top-[-8px] left-[96px] z-10 h-[26px] w-[84px] rotate-[-8deg] bg-lime/90" />
      </div>

      <h2 className="mt-[250px] font-display text-[136px] leading-[0.84] font-semibold tracking-[-0.065em]">
        ¿Qué vamos
        <br />a crear hoy<span className="text-lime">?</span>
      </h2>
      <p className="mt-[28px] max-w-[760px] font-display text-[34px] leading-[1.15] tracking-[-0.03em]">{closing.lead}</p>
      <p className="mt-[10px] max-w-[760px] text-[22px] leading-snug text-pearl/65">{closing.meet}</p>

      <a href={meetingHref()} className="mt-[26px] inline-flex h-[70px] w-max items-center gap-[14px] rounded-full bg-lime px-[34px] text-[26px] font-medium text-obsidian">
        {closing.cta} →
      </a>

      <div className="mt-auto mb-[26px]">
        <p className="mb-[14px] flex max-w-[860px] gap-[14px] text-[21px] leading-snug text-pearl/65">
          <span className="mt-[9px] size-[12px] shrink-0 rotate-45 bg-lime" />
          {courtesy.line}
        </p>
        {rows.map(([k, v, href]) => (
          <a key={k} href={href} className="flex items-baseline justify-between gap-[24px] border-t border-line py-[10px]">
            <Mono className="text-pearl/62">{k}</Mono>
            <span className="text-[24px]">{v}</span>
          </a>
        ))}
      </div>
    </Page>
  );
}

export function buildDossier(set: DossierSet, version: DossierVersion): { name: string; node: ReactNode }[] {
  if (set === "instagram") {
    const l = (i: number) => `${pad2(i)} / 03`;
    return [
      { name: "quien-soy", node: <Hello label={l(1)} section="Quién soy" /> },
      { name: "sectores", node: <Sectors label={l(2)} section="Sectores" /> },
      { name: "contacto", node: <Talk label={l(3)} section="Conversemos" /> },
      { name: "tarifario", node: <Rates label="Tarifario" section="Planes mensuales · USD" /> },
    ];
  }
  // Sin precios: el dossier omite el tarifario (4 páginas).
  const pages = [
    { name: "quien-soy", el: (l: string) => <Hello label={l} section="Quién soy" /> },
    { name: "sectores", el: (l: string) => <Sectors label={l} section="Sectores" /> },
    { name: "servicios", el: (l: string) => <ServicesPage label={l} section="Servicios y marcas" /> },
    ...(version === "precios" ? [{ name: "tarifario", el: (l: string) => <Rates label={l} section="Tarifario" /> }] : []),
    { name: "contacto", el: (l: string) => <Talk label={l} section="Conversemos" /> },
  ];
  return pages.map((pg, i) => ({ name: pg.name, node: pg.el(`${pad2(i + 1)} / ${pad2(pages.length)}`) }));
}

/* ---------- Imagen Open Graph 1200 × 630 ---------- */
export function OgImage() {
  return (
    <div data-og style={{ width: 1200, height: 630 }} className="relative flex overflow-hidden bg-obsidian font-sans text-pearl">
      <div className="flex flex-1 flex-col justify-between p-[56px]">
        <span className="font-display text-[34px] font-semibold tracking-[-0.04em]">Bastian{dot}</span>
        <div>
          <p className="font-display text-[118px] leading-[0.84] font-semibold tracking-[-0.065em] uppercase">
            Hola,
            <br />
            soy Bastian{dot}
          </p>
          <p className="mt-[24px] font-mono text-[18px] tracking-[0.12em] text-pearl/70 uppercase">
            {profile.slogan.join(" ")} · {profile.city}
          </p>
        </div>
      </div>
      <div className="flex w-[330px] items-center justify-center bg-carbon">
        <PortraitCard size={220} />
      </div>
    </div>
  );
}

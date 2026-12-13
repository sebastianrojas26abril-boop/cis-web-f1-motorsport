/* eslint-disable @next/next/no-img-element -- <img> simple: se captura igual en PNG/PDF */
import type { ReactNode } from "react";
import {
  brandGroups,
  contact,
  courtesy,
  currency,
  dossier,
  featuredLabel,
  highlights,
  included,
  meeting,
  method,
  plans,
  profile,
  projects,
  services,
  stats,
  terms,
} from "@/data/site";
import { pad2, perVideo, posterSrc } from "@/lib/links";

/* Cada página mide exactamente 1080 × 1350 px (formato vertical de Instagram).
   Todos los textos salen de src/data/site.ts. */

export const PAGE_W = 1080;
export const PAGE_H = 1350;
export const TOTAL = 6;

export type DossierVersion = "precios" | "sin-precios";

export const pageNames = ["portada", "experiencia", "marcas", "servicios", "tarifario", "reunion"];

export function dossierPages(version: DossierVersion): { name: string; node: ReactNode }[] {
  const withPrices = version === "precios";
  return [
    { name: pageNames[0], node: <Cover /> },
    { name: pageNames[1], node: <ExperiencePage /> },
    { name: pageNames[2], node: <BrandsPage /> },
    { name: pageNames[3], node: <ServicesPage /> },
    { name: pageNames[4], node: withPrices ? <PricingPage /> : <PlansNoPrices /> },
    { name: pageNames[5], node: <MeetingPage /> },
  ];
}

/* ---------- Estructura común ---------- */

function Page({
  n,
  section,
  tone = "dark",
  children,
  bleed,
}: {
  n: number;
  section: string;
  tone?: "dark" | "light";
  children: ReactNode;
  bleed?: ReactNode;
}) {
  const light = tone === "light";
  return (
    <div
      data-dossier-page={n}
      style={{ width: PAGE_W, height: PAGE_H }}
      className={`relative flex shrink-0 flex-col overflow-hidden font-sans ${light ? "bg-ivory text-ink" : "bg-ink text-ivory"}`}
    >
      {bleed}
      <header className={`relative z-10 flex items-center justify-between px-[72px] pt-[64px] text-[22px] ${light ? "text-ink/60" : "text-mute"}`}>
        <span className={`text-[30px] font-bold tracking-[-0.04em] ${light ? "text-ink" : "text-ivory"}`}>
          {profile.alias}
          <span className={light ? "text-ink" : "text-lime"}>.</span>
        </span>
        <span className="font-mono tracking-[0.14em] uppercase">
          {pad2(n)} / {pad2(TOTAL)}
        </span>
      </header>
      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-[72px]">{children}</div>
      <footer
        className={`relative z-10 mx-[72px] mb-[56px] flex items-center justify-between border-t pt-[24px] font-mono text-[20px] tracking-[0.14em] uppercase ${
          light ? "border-line-dark text-ink/55" : "border-line text-mute"
        }`}
      >
        <span>{contact.instagramUser}</span>
        <span>{section}</span>
      </footer>
    </div>
  );
}

function Kicker({ i, children, light }: { i: string; children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-[18px] font-mono text-[22px] tracking-[0.14em] uppercase ${light ? "text-ink/60" : "text-mute"}`}>
      <span className={light ? "text-ink" : "text-lime"}>{i}</span>
      <span className={`h-px w-[48px] ${light ? "bg-line-dark" : "bg-line"}`} />
      {children}
    </p>
  );
}

function Title({ children }: { children: ReactNode }) {
  return <h2 className="mt-[28px] text-[84px] leading-[0.98] font-semibold tracking-[-0.045em]">{children}</h2>;
}

/* ---------- 1 · Portada ---------- */

function Cover() {
  return (
    <Page
      n={1}
      section="Dossier"
      bleed={
        <>
          <img src={profile.portrait} alt="" className="absolute inset-0 h-full w-full object-cover" />
          {/* Velo inferior sólo para legibilidad del texto */}
          <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-ink via-ink/85 to-transparent" />
          <CameraFrame />
        </>
      }
    >
      <div className="mt-auto pb-[48px]">
        <p className="flex items-center gap-[16px] font-mono text-[22px] tracking-[0.14em] text-ivory/80 uppercase">
          <span className="inline-block size-[14px] rounded-full bg-lime" />
          Propuesta audiovisual · {new Date().getFullYear()}
        </p>
        <h1 className="mt-[32px] text-[128px] leading-[0.92] font-semibold tracking-[-0.055em]">
          Imagen de cine.
          <br />
          <span className="text-ivory/55">Ritmo de redes.</span>
        </h1>
        <div className="mt-[48px] flex items-end justify-between border-t border-line pt-[28px]">
          <div>
            <p className="text-[40px] font-semibold tracking-[-0.03em]">{profile.name}</p>
            <p className="mt-[6px] text-[26px] text-mute">{profile.role}</p>
          </div>
          <p className="font-mono text-[22px] tracking-[0.14em] text-mute uppercase">{profile.city}</p>
        </div>
      </div>
    </Page>
  );
}

function CameraFrame() {
  const c = "absolute size-[44px] border-ivory/60";
  return (
    <div className="pointer-events-none absolute inset-[40px]">
      <span className={`${c} top-0 left-0 border-t-2 border-l-2`} />
      <span className={`${c} top-0 right-0 border-t-2 border-r-2`} />
      <span className={`${c} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${c} right-0 bottom-0 border-r-2 border-b-2`} />
    </div>
  );
}

/* ---------- 2 · Experiencia ---------- */

function ExperiencePage() {
  const reels = projects.slice(0, 4);
  return (
    <Page n={2} section="Experiencia">
      <div className="mt-[72px]">
        <Kicker i="01">Experiencia</Kicker>
        <Title>Volumen y criterio.</Title>
      </div>
      <dl className="mt-[40px] border-t border-line">
        {stats.map((s) => (
          <div key={s.label} className="flex items-baseline justify-between border-b border-line py-[12px]">
            <dd className="text-[100px] leading-none font-semibold tracking-[-0.055em]">{s.value}</dd>
            <dt className="font-mono text-[24px] tracking-[0.12em] text-mute uppercase">{s.label}</dt>
          </div>
        ))}
      </dl>
      <ul className="mt-[32px] grid grid-cols-2 gap-x-[40px] gap-y-[18px]">
        {highlights.slice(0, 4).map((h) => (
          <li key={h.title}>
            <p className="text-[24px] font-semibold tracking-tight">{h.title}</p>
            <p className="mt-[4px] text-[21px] leading-snug text-mute">{h.detail}</p>
          </li>
        ))}
      </ul>
      <div className="mt-auto mb-[36px] grid grid-cols-4 gap-[16px]">
        {reels.map((p) => (
          <figure key={p.id}>
            <div className="relative h-[150px] overflow-hidden rounded-[4px] bg-graphite">
              <img src={posterSrc(p.id)} alt="" className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-[10px] font-mono text-[18px] tracking-[0.12em] text-mute uppercase">{p.brand}</figcaption>
          </figure>
        ))}
      </div>
    </Page>
  );
}

/* ---------- 3 · Marcas ---------- */

function BrandsPage() {
  return (
    <Page n={3} section="Marcas" tone="light">
      <div className="mt-[72px]">
        <Kicker i="02" light>
          Marcas
        </Kicker>
        <Title>Marcas con las que he trabajado.</Title>
      </div>
      <div className="mt-[56px] border-t border-line-dark">
        {brandGroups.map((g) => (
          <div key={g.sector} className="grid grid-cols-[230px_1fr] gap-[24px] border-b border-line-dark py-[22px]">
            <p className="pt-[8px] font-mono text-[19px] tracking-[0.12em] text-ink/55 uppercase">{g.sector}</p>
            <p className="flex flex-wrap gap-x-[30px] gap-y-[4px] text-[36px] leading-[1.15] font-semibold tracking-[-0.03em]">
              {g.brands.map((b) => (
                <span key={b} className="whitespace-nowrap">
                  {b}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </Page>
  );
}

/* ---------- 4 · Servicios ---------- */

function ServicesPage() {
  return (
    <Page n={4} section="Servicios">
      <div className="mt-[72px]">
        <Kicker i="03">Servicios</Kicker>
        <Title>Lo que hago por tu marca.</Title>
      </div>
      <ol className="mt-[36px] border-t border-line">
        {services.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[64px_1fr] gap-[16px] border-b border-line py-[16px]">
            <span className="pt-[6px] font-mono text-[22px] tracking-[0.12em] text-lime">{pad2(i + 1)}</span>
            <div>
              <h3 className="text-[31px] font-semibold tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-[2px] text-[20px] leading-snug text-mute">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-auto mb-[36px]">
        <p className="font-mono text-[20px] tracking-[0.14em] text-mute uppercase">Cómo trabajo</p>
        <ol className="mt-[18px] grid grid-cols-6 gap-[10px]">
          {method.map((m) => (
            <li key={m.step} className="rounded-[4px] bg-graphite px-[14px] py-[14px]">
              <span className="font-mono text-[18px] text-lime">{m.step}</span>
              <p className="mt-[8px] text-[19px] leading-tight font-semibold tracking-tight">{m.title}</p>
            </li>
          ))}
        </ol>
      </div>
    </Page>
  );
}

/* ---------- 5 · Tarifario ---------- */

function IncludedAndTerms({ showPayment = true }: { showPayment?: boolean }) {
  return (
    <div className="mt-auto mb-[36px]">
      <p className="font-mono text-[20px] tracking-[0.14em] text-mute uppercase">Incluido en todos los planes</p>
      <ul className="mt-[16px] flex flex-wrap gap-[10px]">
        {included.map((i) => (
          <li key={i} className="flex items-center gap-[10px] rounded-full border border-line px-[18px] py-[8px] text-[20px]">
            <span className="size-[10px] rounded-full bg-lime" />
            {i}
          </li>
        ))}
      </ul>
      <div className="mt-[22px] space-y-[6px] text-[20px] leading-snug text-mute">
        <p>
          <span className="text-ivory">Aparte:</span> {terms.extras}
        </p>
        {showPayment && (
          <p>
            <span className="text-ivory">Pago:</span> {terms.payment}
          </p>
        )}
      </div>
    </div>
  );
}

function PricingPage() {
  return (
    <Page n={5} section="Tarifario">
      <div className="mt-[72px]">
        <Kicker i="04">Tarifario mensual · {currency}</Kicker>
        <Title>Planes por volumen.</Title>
      </div>
      <ul className="mt-[36px] border-t border-line">
        {plans.map((p) => (
          <li
            key={p.name}
            className={`grid grid-cols-[1fr_200px_250px] items-center px-[24px] py-[13px] ${
              p.featured ? "rounded-[4px] bg-lime text-ink" : "border-b border-line"
            }`}
          >
            <div>
              <p className="text-[36px] font-semibold tracking-[-0.03em]">{p.name}</p>
              {p.featured && <p className="font-mono text-[17px] tracking-[0.14em] text-ink/60 uppercase">{featuredLabel}</p>}
            </div>
            <p className={`text-[26px] ${p.featured ? "text-ink/75" : "text-mute"}`}>{p.videos} videos/mes</p>
            <div className="text-right">
              <p className="text-[50px] leading-none font-semibold tracking-[-0.05em]">${p.price}</p>
              <p className={`mt-[6px] font-mono text-[16px] tracking-[0.1em] uppercase ${p.featured ? "text-ink/60" : "text-mute"}`}>
                ≈ ${perVideo(p.price, p.videos)} por video
              </p>
            </div>
          </li>
        ))}
      </ul>
      <IncludedAndTerms />
    </Page>
  );
}

function PlansNoPrices() {
  return (
    <Page n={5} section="Planes">
      <div className="mt-[72px]">
        <Kicker i="04">Planes mensuales</Kicker>
        <Title>Planes por volumen.</Title>
      </div>
      <ul className="mt-[44px] grid grid-cols-5 gap-[12px]">
        {plans.map((p) => (
          <li
            key={p.name}
            className={`flex h-[330px] flex-col justify-between rounded-[4px] p-[22px] ${p.featured ? "bg-lime text-ink" : "bg-graphite"}`}
          >
            <p className="text-[26px] font-semibold tracking-tight">{p.name}</p>
            <div>
              <p className="text-[84px] leading-none font-semibold tracking-[-0.05em]">{p.videos}</p>
              <p className={`mt-[6px] text-[20px] ${p.featured ? "text-ink/70" : "text-mute"}`}>videos al mes</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-[40px] max-w-[760px] text-[40px] leading-[1.15] font-semibold tracking-[-0.03em] text-ivory">
        {dossier.noPricesNote}
      </p>
      <IncludedAndTerms showPayment={false} />
    </Page>
  );
}

/* ---------- 6 · Invitación a reunión ---------- */

function MeetingPage() {
  const side = projects.slice(4, 6);
  return (
    <Page n={6} section="Reunión">
      <div className="mt-[72px] grid grid-cols-[1fr_300px] gap-[48px]">
        <div>
          <Kicker i="05">Siguiente paso</Kicker>
          <h2 className="mt-[28px] text-[104px] leading-[0.95] font-semibold tracking-[-0.05em]">
            Agendemos {meeting.durationMin} minutos<span className="text-lime">.</span>
          </h2>
          <p className="mt-[32px] text-[28px] leading-snug text-ivory/80">
            Una reunión por {meeting.platform} para entender tu marca y proponerte un plan de contenido claro, sin compromiso.
          </p>
        </div>
        <div className="flex flex-col gap-[14px]">
          {side.map((p) => (
            <div key={p.id} className="h-[260px] overflow-hidden rounded-[4px] bg-graphite">
              <img src={posterSrc(p.id)} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[40px] rounded-[4px] border border-line p-[32px]">
        <p className="font-mono text-[20px] tracking-[0.14em] text-lime uppercase">{courtesy.title}</p>
        <p className="mt-[10px] text-[24px] leading-snug text-ivory/85">{courtesy.detail}</p>
      </div>

      <ul className="mt-auto mb-[36px] border-t border-line">
        {[
          ["Instagram", contact.instagramUser],
          ["Correo", contact.email],
          ...(contact.whatsapp ? [["WhatsApp", contact.whatsapp]] : []),
        ].map(([k, v]) => (
          <li key={k} className="flex items-baseline justify-between border-b border-line py-[20px]">
            <span className="font-mono text-[20px] tracking-[0.14em] text-mute uppercase">{k}</span>
            <span className="text-[34px] font-semibold tracking-[-0.02em]">{v}</span>
          </li>
        ))}
      </ul>
    </Page>
  );
}

/* eslint-disable @next/next/no-img-element -- <img> simple: se captura igual en PNG y PDF */
import type { ReactNode } from "react";
import {
  agencies,
  brands,
  cases,
  conditions,
  contact,
  courtesy,
  currency,
  customPlan,
  featuredLabel,
  included,
  meeting,
  method,
  methodIntro,
  pillars,
  plans,
  pricingNote,
  profile,
  selectedWork,
  services,
  siteUrl,
  stats,
  tools,
} from "@/data/site";
import { absoluteVideoHref, frameSrc, mailtoHref, meetingHref, pad2, usd, whatsappHref } from "@/lib/links";

/* Cada página mide exactamente 1080 × 1350 px (4:5, Instagram).
   Todo el contenido sale de src/data/site.ts. */

export const PAGE_W = 1080;
export const PAGE_H = 1350;

export type DossierVersion = "precios" | "sin-precios";
export type DossierSet = "completo" | "breve";
type Tone = "dark" | "light" | "graphite";
type P = { n: number; total: number };

/** Casos que entran en el dossier (la landing muestra todos). */
const DOSSIER_CASES = [0, 2];

export function buildDossier(set: DossierSet, version: DossierVersion): { name: string; node: ReactNode }[] {
  const priced = version === "precios";
  const list: [string, (p: P) => ReactNode][] =
    set === "breve"
      ? [
          ["portada", (p) => <Cover {...p} />],
          ["trabajo", (p) => <WorkAndStats {...p} />],
          priced ? ["tarifario", (p) => <Pricing {...p} priced />] : ["soluciones", (p) => <Solutions {...p} />],
          ["conversemos", (p) => <Contact {...p} />],
        ]
      : [
          ["portada", (p) => <Cover {...p} />],
          ["experiencia", (p) => <Experience {...p} />],
          ["selected-work", (p) => <Work {...p} />],
          ["casos", (p) => <Cases {...p} />],
          ["marcas", (p) => <Brands {...p} />],
          ["soluciones", (p) => <Solutions {...p} />],
          ["metodologia", (p) => <Method {...p} />],
          [priced ? "tarifario" : "planes", (p) => <Pricing {...p} priced={priced} />],
          ["conversemos", (p) => <Contact {...p} />],
        ];
  return list.map(([name, render], i) => ({ name, node: render({ n: i + 1, total: list.length }) }));
}

/* ---------- Estructura común ---------- */

const toneCls: Record<Tone, string> = {
  dark: "bg-ink text-ivory",
  light: "bg-ivory text-ink",
  graphite: "bg-graphite text-ivory",
};

function Page({
  n,
  total,
  section,
  tone = "dark",
  bleed,
  footLeft,
  children,
}: P & { section: string; tone?: Tone; bleed?: ReactNode; footLeft?: ReactNode; children: ReactNode }) {
  const light = tone === "light";
  const sub = light ? "text-ink/55" : "text-mute";
  return (
    <div
      data-dossier-page={n}
      style={{ width: PAGE_W, height: PAGE_H }}
      className={`relative flex shrink-0 flex-col overflow-hidden font-sans ${toneCls[tone]}`}
    >
      {bleed}
      <header className="relative z-10 flex items-center justify-between px-[72px] pt-[60px]">
        <span className="text-[32px] font-bold tracking-[-0.04em]">
          {profile.alias}
          <span className={light ? "" : "text-lime"}>.</span>
        </span>
        <span className={`font-mono text-[22px] tracking-[0.14em] uppercase ${bleed ? "text-ivory/80" : sub}`}>
          {pad2(n)} / {pad2(total)}
        </span>
      </header>
      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-[72px]">{children}</div>
      <footer
        className={`relative z-10 mx-[72px] mb-[52px] flex items-center justify-between border-t pt-[22px] font-mono text-[21px] tracking-[0.14em] uppercase ${
          light ? "border-line-dark" : "border-line"
        } ${sub}`}
      >
        <span>{footLeft ?? contact.instagramUser}</span>
        <span>{section}</span>
      </footer>
    </div>
  );
}

function Head({ kicker, title, light, className = "mt-[64px]" }: { kicker: string; title: ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={className}>
      <p className={`flex items-center gap-[16px] font-mono text-[22px] tracking-[0.16em] uppercase ${light ? "text-ink/60" : "text-mute"}`}>
        <span className={`h-[3px] w-[36px] ${light ? "bg-ink" : "bg-lime"}`} />
        {kicker}
      </p>
      <h2 className="mt-[22px] text-[80px] leading-[0.98] font-semibold tracking-[-0.045em] text-balance">{title}</h2>
    </div>
  );
}

const Label = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`font-mono text-[20px] tracking-[0.14em] uppercase ${className}`}>{children}</p>
);

/* ---------- Portada ---------- */

function Cover(p: P) {
  return (
    <Page
      {...p}
      section="Dossier"
      footLeft={profile.name}
      bleed={
        <div className="absolute inset-x-0 top-0 h-[790px] overflow-hidden">
          <img src={profile.portraitCover} alt="" className="h-full w-full object-cover object-[50%_35%]" />
          <span className="absolute inset-x-0 bottom-0 h-[2px] bg-lime" />
        </div>
      }
    >
      <div className="mt-auto mb-[44px]">
        <Label className="text-mute">
          {profile.role} · {profile.city}
        </Label>
        <h1 className="mt-[22px] text-[112px] leading-[0.93] font-semibold tracking-[-0.055em]">
          {profile.slogan[0]}
          <br />
          <span className="text-mute">{profile.slogan[1]}</span>
        </h1>
        <p className="mt-[28px] max-w-[880px] text-[32px] leading-[1.3] text-ivory/85">{profile.valueProp}</p>
      </div>
    </Page>
  );
}

/* ---------- Experiencia y propuesta de valor ---------- */

function StatsRow({ light }: { light?: boolean }) {
  return (
    <dl className={`grid grid-cols-3 border-y ${light ? "border-line-dark" : "border-line"}`}>
      {stats.map((s, i) => (
        <div key={s.label} className={`py-[26px] ${i > 0 ? `border-l pl-[28px] ${light ? "border-line-dark" : "border-line"}` : ""}`}>
          <dd className="text-[104px] leading-none font-semibold tracking-[-0.06em]">{s.value}</dd>
          <dt className={`mt-[12px] text-[24px] leading-tight ${light ? "text-ink/65" : "text-mute"}`}>{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function Experience(p: P) {
  return (
    <Page {...p} section="Experiencia" tone="light">
      <Head light kicker="Experiencia" title={<>Criterio de cine para cada scroll.</>} />
      <div className="mt-[48px]">
        <StatsRow light />
      </div>
      <ul className="mt-[44px] grid grid-cols-2 gap-x-[48px] gap-y-[36px]">
        {pillars.map((x) => (
          <li key={x.title}>
            <p className="text-[34px] font-semibold tracking-[-0.03em]">{x.title}</p>
            <p className="mt-[8px] text-[25px] leading-[1.35] text-ink/70">{x.detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-auto mb-[36px] text-[23px] text-ink/60">
        Editando desde {profile.since} · {tools.join(" · ")}
      </p>
    </Page>
  );
}

/* ---------- Selected Work ---------- */

function Tile({ id, brand, meta, h }: { id: string; brand: string; meta: string; h: number }) {
  return (
    <a href={absoluteVideoHref(id)} className="relative block overflow-hidden rounded-[6px] bg-graphite" style={{ height: h }}>
      <img src={frameSrc(id)} alt="" className="h-full w-full object-cover object-[50%_40%]" />
      <span className="absolute top-[14px] left-[14px] grid size-[44px] place-items-center rounded-full bg-ink/80">
        <span className="ml-[4px] border-y-[9px] border-l-[14px] border-y-transparent border-l-ivory" />
      </span>
      <span className="absolute inset-x-0 bottom-0 bg-ink/85 px-[16px] py-[12px]">
        <span className="block text-[26px] leading-tight font-semibold text-ivory">{brand}</span>
        <span className="mt-[2px] block font-mono text-[17px] tracking-[0.1em] text-mute uppercase">{meta}</span>
      </span>
    </a>
  );
}

function WorkGrid({ h }: { h: number }) {
  return (
    <div className="grid grid-cols-3 gap-[14px]">
      {selectedWork.map((w) => (
        <Tile key={w.id} id={w.id} brand={w.brand} meta={w.via ? `${w.category} · vía agencia` : w.category} h={h} />
      ))}
    </div>
  );
}

function Work(p: P) {
  return (
    <Page {...p} section="Selected Work">
      <Head kicker="Selected Work" title="Trabajo real, en movimiento." className="mt-[56px]" />
      <div className="mt-[36px]">
        <WorkGrid h={384} />
      </div>
      <p className="mt-auto mb-[30px] text-[23px] text-mute">
        Participación: edición en todos. Toca cada pieza para ver el video completo.
      </p>
    </Page>
  );
}

function WorkAndStats(p: P) {
  return (
    <Page {...p} section="Trabajo">
      <div className="mt-[44px]">
        <StatsRow />
      </div>
      <Head kicker="Selected Work" title="Trabajo real." className="mt-[36px]" />
      <div className="mt-[28px]">
        <WorkGrid h={300} />
      </div>
    </Page>
  );
}

/* ---------- Casos ---------- */

function Cases(p: P) {
  const list = DOSSIER_CASES.map((i) => cases[i]).filter(Boolean);
  return (
    <Page {...p} section="Casos" tone="light">
      <Head light kicker="Casos" title="Casos reales." className="mt-[56px]" />
      <div className="mt-[28px] flex flex-col gap-[22px]">
        {list.map((c) => {
          const rows: [string, string | undefined][] = [
            ["Contexto", c.context],
            ["Objetivo", c.goal],
            ["Solución", c.solution],
            ["Rol", c.role],
            ["Resultado", c.result],
          ];
          return (
            <article key={c.brand} className="grid grid-cols-[250px_1fr] gap-[32px] border-t border-line-dark pt-[24px]">
              <img src={c.images[0]} alt="" className="h-[372px] w-[250px] rounded-[6px] object-cover" />
              <div>
                <p className="text-[34px] leading-[1.1] font-semibold tracking-[-0.03em]">
                  {c.brand}
                  {c.program && <span className="ml-[12px] font-mono text-[20px] tracking-[0.1em] text-ink/50">{c.program}</span>}
                </p>
                <dl className="mt-[12px] space-y-[8px]">
                  {rows
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[150px_1fr] gap-[14px]">
                        <dt className="pt-[4px] font-mono text-[18px] tracking-[0.12em] text-ink/50 uppercase">{k}</dt>
                        <dd className={`text-[24px] leading-[1.25] ${k === "Resultado" ? "font-semibold" : "text-ink/80"}`}>{v}</dd>
                      </div>
                    ))}
                </dl>
              </div>
            </article>
          );
        })}
      </div>
    </Page>
  );
}

/* ---------- Marcas ---------- */

function Brands(p: P) {
  return (
    <Page {...p} section="Marcas">
      <Head kicker="Marcas" title="Marcas y proyectos." className="mt-[56px]" />
      <ul className="mt-[30px] grid grid-cols-3 gap-[10px]">
        {brands.map((b) => (
          <li key={b.name} className="relative h-[100px] overflow-hidden rounded-[6px] bg-graphite">
            {b.image && <img src={b.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />}
            <div className="relative flex h-full flex-col justify-between px-[18px] py-[14px]">
              <span className="font-mono text-[16px] tracking-[0.12em] text-ivory/70 uppercase">{b.sector}{b.via && <span className="text-lime"> · vía agencia</span>}</span>
              {b.logo ? (
                <img src={b.logo} alt={b.name} className="h-[40px] w-auto self-start object-contain" />
              ) : (
                <span className="text-[30px] leading-none font-semibold tracking-[-0.03em]">{b.name}</span>
              )}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-auto mb-[30px] border-t border-line pt-[22px]">
        <Label className="text-mute">A través de agencias creativas</Label>
        <ul className="mt-[12px] space-y-[6px] text-[24px] leading-snug">
          {agencies.map((a) => (
            <li key={a.name}>
              <span className="font-semibold">{a.name}</span>
              {a.brands.length > 0 && <span className="text-mute"> — {a.brands.join(", ")}</span>}
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}

/* ---------- Soluciones ---------- */

function Solutions(p: P) {
  return (
    <Page {...p} section="Soluciones" tone="light">
      <Head light kicker="Soluciones" title="Soluciones audiovisuales." className="mt-[48px]" />
      <ul className="mt-[28px] border-t border-line-dark">
        {services.map((s) => (
          <li key={s.name} className="grid grid-cols-[76px_1fr] items-center gap-[24px] border-b border-line-dark py-[11px]">
            {s.image ? (
              <img src={s.image} alt="" className="h-[96px] w-[76px] rounded-[4px] object-cover" />
            ) : (
              <span className="grid h-[96px] w-[76px] place-items-center rounded-[4px] bg-ink font-mono text-[24px] text-lime">IA</span>
            )}
            <div>
              <p className="flex items-baseline gap-[14px]">
                <span className="text-[31px] font-semibold tracking-[-0.03em]">{s.name}</span>
                <span className="font-mono text-[17px] tracking-[0.1em] text-ink/50 uppercase">{s.es}</span>
              </p>
              <p className="mt-[2px] text-[24px] leading-[1.25] text-ink/75">{s.benefit}</p>
            </div>
          </li>
        ))}
      </ul>
    </Page>
  );
}

/* ---------- Metodología ---------- */

function Method(p: P) {
  return (
    <Page {...p} section="Metodología" tone="graphite">
      <Head kicker="Metodología" title="Del objetivo a la entrega." className="mt-[56px]" />
      <p className="mt-[24px] text-[30px] leading-[1.3] text-ivory/85">{methodIntro}</p>
      <ol className="mt-[40px] border-t border-line">
        {method.map((m) => (
          <li key={m.step} className="grid grid-cols-[80px_340px_1fr] items-baseline gap-[16px] border-b border-line py-[24px]">
            <span className="font-mono text-[24px] text-lime">{m.step}</span>
            <span className="text-[36px] font-semibold tracking-[-0.03em]">{m.name}</span>
            <span className="text-[24px] leading-[1.3] text-mute">{m.detail}</span>
          </li>
        ))}
      </ol>
    </Page>
  );
}

/* ---------- Tarifario / Planes ---------- */

function Pricing(p: P & { priced: boolean }) {
  const { priced } = p;
  const cols = priced ? "grid-cols-[1fr_150px_150px_220px]" : "grid-cols-[1fr_200px_200px]";
  return (
    <Page {...p} section={priced ? "Tarifario" : "Planes"} tone="light">
      <Head light kicker={priced ? `Planes mensuales · ${currency}` : "Planes mensuales"} title={priced ? "Tarifas base." : "Planes por volumen."} className="mt-[44px]" />
      <div className="mt-[22px]">
        <div className={`grid ${cols} px-[20px] pb-[10px] font-mono text-[18px] tracking-[0.12em] text-ink/50 uppercase`}>
          <span>Plan</span>
          <span>Videos</span>
          <span>Sesiones</span>
          {priced && <span className="text-right">Inversión</span>}
        </div>
        <ul className="border-t border-line-dark">
          {plans.map((pl) => (
            <li
              key={pl.name}
              className={`grid ${cols} items-center px-[20px] py-[11px] ${pl.featured ? "rounded-[6px] bg-ink text-ivory" : "border-b border-line-dark"}`}
            >
              <span className="flex items-center gap-[14px] text-[32px] font-semibold tracking-[-0.03em]">
                {pl.name}
                {pl.featured && (
                  <span className="rounded-full bg-lime px-[12px] py-[3px] font-mono text-[15px] tracking-[0.1em] text-ink uppercase">
                    {featuredLabel}
                  </span>
                )}
              </span>
              <span className="text-[28px]">{pl.videos}</span>
              <span className="text-[28px]">{pl.sessions}</span>
              {priced && <span className="text-right text-[36px] font-semibold tracking-[-0.04em]">{usd(pl.price)}</span>}
            </li>
          ))}
          <li className={`grid ${priced ? "grid-cols-[1fr_auto]" : "grid-cols-1"} items-center border-b border-line-dark px-[20px] py-[11px]`}>
            <span>
              <span className="block text-[30px] font-semibold tracking-[-0.03em]">{customPlan.name}</span>
              <span className="block text-[21px] text-ink/60">{customPlan.detail}</span>
            </span>
            {priced && <span className="text-right text-[24px] font-semibold">{customPlan.price}</span>}
          </li>
        </ul>
        <p className="mt-[10px] px-[20px] text-[21px] text-ink/60">{priced ? pricingNote : "Tarifas base y alcance en la reunión."}</p>
      </div>
      <div className="mt-auto mb-[26px] grid grid-cols-[390px_1fr] gap-[32px] border-t border-line-dark pt-[16px]">
        <div>
          <Label className="text-ink/55">Incluye</Label>
          <ul className="mt-[10px] space-y-[3px] text-[21px] leading-[1.3]">
            {included.map((i) => (
              <li key={i}>— {i}</li>
            ))}
          </ul>
        </div>
        <div>
          <Label className="text-ink/55">Condiciones</Label>
          <ul className="mt-[10px] space-y-[3px] text-[20px] leading-[1.3] text-ink/75">
            {(priced ? conditions : conditions.slice(0, -1)).map((c) => (
              <li key={c}>— {c}</li>
            ))}
          </ul>
        </div>
      </div>
    </Page>
  );
}

/* ---------- Conversación y video de cortesía ---------- */

function Contact(p: P) {
  const rows: [string, string, string][] = [
    ["WhatsApp", contact.whatsapp, whatsappHref(meeting.whatsappMessage)],
    ["Instagram", contact.instagramUser, contact.instagramUrl],
    ["Correo", contact.email, mailtoHref],
  ];
  if (siteUrl) rows.push(["Web", siteUrl.replace(/^https?:\/\//, ""), siteUrl]);
  return (
    <Page {...p} section="Conversemos">
      <Head kicker="Conversemos" title={<>Hagamos algo diferente<span className="text-lime">.</span></>} className="mt-[56px]" />
      <p className="mt-[24px] text-[30px] leading-[1.32] text-ivory/85">
        Una reunión de {meeting.durationMin} minutos por {meeting.platform} para conocer tu marca, entender lo que necesitas y
        presentarte ideas pensadas para ti.
      </p>
      <a
        href={meetingHref()}
        className="mt-[30px] inline-flex h-[76px] items-center gap-[14px] self-start rounded-full bg-lime px-[34px] text-[27px] font-semibold text-ink"
      >
        Agendar reunión de {meeting.durationMin} min →
      </a>
      <div className="mt-[36px] rounded-[6px] bg-graphite p-[30px]">
        <Label className="text-lime">{courtesy.title}</Label>
        <p className="mt-[12px] text-[27px] leading-[1.32]">{courtesy.lead}</p>
        <ul className="mt-[12px] space-y-[2px] text-[23px] text-ivory/80">
          {courtesy.options.map((o) => (
            <li key={o}>— {o}</li>
          ))}
        </ul>
        <p className="mt-[12px] text-[20px] text-mute">{courtesy.terms}</p>
      </div>
      <ul className="mt-[36px] border-t border-line">
        {rows.map(([k, v, href]) => (
          <li key={k}>
            <a href={href} className="flex items-baseline justify-between border-b border-line py-[16px]">
              <span className="font-mono text-[20px] tracking-[0.14em] text-mute uppercase">{k}</span>
              <span className="text-[30px] font-semibold tracking-[-0.02em]">{v}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-auto mb-[28px] grid grid-cols-6 gap-[8px]">
        {selectedWork.map((w) => (
          <img key={w.id} src={frameSrc(w.id)} alt="" className="h-[150px] w-full rounded-[4px] object-cover" />
        ))}
      </div>
    </Page>
  );
}

/* ---------- Imagen Open Graph (1200 × 630) ---------- */

export function OgImage() {
  return (
    <div data-og style={{ width: 1200, height: 630 }} className="relative flex overflow-hidden bg-ink font-sans text-ivory">
      <img src={profile.portrait} alt="" className="h-full w-[504px] object-cover" />
      <div className="flex flex-1 flex-col justify-between p-[56px]">
        <span className="text-[34px] font-bold tracking-[-0.04em]">
          {profile.alias}
          <span className="text-lime">.</span>
        </span>
        <div>
          <p className="text-[76px] leading-[0.95] font-semibold tracking-[-0.05em]">
            {profile.slogan[0]}
            <br />
            <span className="text-mute">{profile.slogan[1]}</span>
          </p>
          <p className="mt-[24px] text-[26px] text-ivory/80">
            {profile.name} · {profile.role}
          </p>
        </div>
      </div>
    </div>
  );
}

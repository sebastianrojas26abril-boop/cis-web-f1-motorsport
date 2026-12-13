/* eslint-disable @next/next/no-img-element -- <img> simple: se captura igual en PNG y PDF */
import type { CSSProperties, ReactNode } from "react";
import {
  agencies,
  brands,
  cases,
  closing,
  contact,
  courtesy,
  customPlan,
  divisions,
  featured,
  featuredLabel,
  included,
  conditions,
  mainPlans,
  method,
  professional,
  profile,
  stats,
  terms,
  volumePlans,
  type Plan,
} from "@/data/site";
import { absoluteVideoHref, frameSrc, mailtoHref, meetingHref, pad2, usd } from "@/lib/links";

/* ============================================================
   Dossier V3 — lookbook 1080 × 1350 (formato vertical de Instagram).
   Cada página tiene su propia composición. El texto mínimo es de
   ~20 px para que se lea en el celular.
   ============================================================ */

export const PAGE_W = 1080;
export const PAGE_H = 1350;
export type DossierVersion = "precios" | "sin-precios";
export type DossierSet = "dossier" | "instagram";

type Tone = "dark" | "carbon" | "light";
type P = { label: string; section: string; tone?: Tone };

const bg: Record<Tone, string> = {
  dark: "bg-obsidian text-pearl",
  carbon: "bg-carbon text-pearl",
  light: "bg-pearl text-obsidian",
};

function Mono({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={`font-mono text-[20px] tracking-[0.12em] uppercase ${className}`} style={style}>
      {children}
    </span>
  );
}

const dot = <span className="text-lime">.</span>;

/** Marco común: cabecera y pie. `bleed` va detrás, a sangre. */
function Page({ label, section, tone = "dark", bleed, children }: P & { bleed?: ReactNode; children: ReactNode }) {
  const light = tone === "light";
  return (
    <div
      data-dossier-page
      style={{ width: PAGE_W, height: PAGE_H }}
      className={`relative flex flex-col overflow-hidden font-sans ${bg[tone]}`}
    >
      {bleed}
      <header className="relative z-10 flex items-center justify-between px-[72px] pt-[56px]">
        <span className="font-display text-[34px] font-semibold tracking-[-0.04em]">Bastian{dot}</span>
        <Mono className={light ? "text-obsidian/55" : "text-pearl/60"}>{label}</Mono>
      </header>
      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-[72px]">{children}</div>
      <footer className={`relative z-10 flex items-center justify-between px-[72px] pb-[48px] ${light ? "text-obsidian/55" : "text-pearl/55"}`}>
        <Mono>{contact.instagramUser}</Mono>
        <Mono>{section}</Mono>
      </footer>
    </div>
  );
}

/* ---------- 01 · Portada ---------- */
function Cover(p: P) {
  return (
    <Page
      {...p}
      bleed={
        <>
          <img src={frameSrc("empresas-artseven-2")} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_40%]" />
          <div className="absolute inset-0 bg-obsidian/35" />
          <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent" />
        </>
      }
    >
      <div className="mt-[28px] flex justify-between text-pearl/80">
        <Mono>{profile.studio}</Mono>
        <Mono>Lima, Perú{dot}</Mono>
      </div>
      <div className="mt-auto mb-[56px]">
        <h1 className="font-display text-[132px] leading-[0.88] font-medium tracking-[-0.055em]">
          {profile.slogan[0]}
          <br />
          <span className="text-pearl/55">{profile.slogan[1].replace(/\.$/, "")}</span>
          {dot}
        </h1>
        <p className="mt-[40px] max-w-[760px] text-[34px] leading-[1.3] text-pearl/85">{profile.heroLine}</p>
        <div className="mt-[48px] flex items-center gap-[20px] border-t border-line-strong pt-[24px] text-pearl/70">
          <Mono>Dossier</Mono>
          <span className="h-px w-[40px] bg-lime" />
          <Mono>{profile.name}</Mono>
        </div>
      </div>
    </Page>
  );
}

/* ---------- 02 · Experiencia y propuesta de valor ---------- */
function Experience(p: P) {
  return (
    <Page {...p} tone="light">
      <h2 className="mt-[72px] font-display text-[62px] leading-[1.04] font-medium tracking-[-0.045em]">
        Contenido audiovisual diseñado para <span className="text-obsidian/40">captar atención,</span> conectar con tu audiencia{" "}
        <span className="text-obsidian/40">y potenciar tu marca.</span>
      </h2>
      <dl className="mt-[56px]">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="flex items-end justify-between border-t border-obsidian/15 py-[22px]"
            style={{ paddingLeft: i * 110 }}
          >
            <dd className="font-display text-[158px] leading-[0.8] font-medium tracking-[-0.06em]">{s.value}</dd>
            <dt className="max-w-[260px] pb-[10px] text-right">
              <Mono className="text-obsidian/60">{s.label}</Mono>
            </dt>
          </div>
        ))}
      </dl>
      <div className="mt-auto mb-[40px] grid grid-cols-[1fr_300px] gap-[48px] border-t border-obsidian/15 pt-[28px]">
        <p className="text-[27px] leading-[1.4] text-obsidian/85">{profile.bio}</p>
        <div className="space-y-[10px] text-obsidian/60">
          <Mono className="block text-obsidian">Herramientas</Mono>
          <p className="text-[20px] leading-[1.45]">{professional.tools.join(" · ")}</p>
        </div>
      </div>
    </Page>
  );
}

/* ---------- 03 · Portafolio visual ---------- */
const grid = [
  [1, 9, 1, 7],
  [9, 13, 1, 11],
  [1, 5, 7, 12],
  [5, 9, 7, 14],
  [9, 13, 11, 15],
  [1, 5, 12, 19],
  [5, 9, 14, 19],
  [9, 13, 15, 19],
];
const focus = ["50% 50%", "50% 40%", "50% 62%", "50% 58%", "50% 62%", "50% 45%", "50% 45%", "50% 42%"];

function Portfolio(p: P) {
  return (
    <Page {...p}>
      <div className="mt-[44px] flex items-end justify-between">
        <h2 className="font-display text-[76px] leading-[0.92] font-medium tracking-[-0.05em]">
          Proyectos reales,
          <br />
          <span className="text-pearl/50">en movimiento.</span>
        </h2>
        <Mono className="mb-[8px] max-w-[260px] text-right text-pearl/55">Toca una pieza para ver el video</Mono>
      </div>
      <div className="mt-[36px] mb-[34px] grid min-h-0 flex-1 grid-cols-12 grid-rows-[repeat(18,minmax(0,1fr))] gap-[10px]">
        {featured.map((pr, i) => {
          const [c1, c2, r1, r2] = grid[i];
          const href = absoluteVideoHref(pr.id);
          const Tag = href ? "a" : "div";
          return (
            <Tag
              key={pr.id}
              {...(href ? { href } : {})}
              className="relative block overflow-hidden bg-carbon"
              style={{ gridColumn: `${c1} / ${c2}`, gridRow: `${r1} / ${r2}` }}
            >
              <img src={frameSrc(pr.id)} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: focus[i] }} />
              <span className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-obsidian/90 to-transparent" />
              <Mono className="absolute top-[14px] left-[16px] text-[17px] text-pearl/85">{pad2(i + 1)}</Mono>
              {href && (
                <span className="absolute top-[12px] right-[12px] grid size-[40px] place-items-center rounded-full bg-pearl">
                  <span className="ml-[3px] border-y-[8px] border-l-[12px] border-y-transparent border-l-obsidian" />
                </span>
              )}
              <span className="absolute inset-x-[16px] bottom-[14px]">
                <span className="block font-display text-[27px] leading-tight font-medium tracking-[-0.03em]">{pr.brand}</span>
                <Mono className="mt-[2px] block truncate text-[16px] text-pearl/70">
                  {pr.category}
                  {pr.via ? " · vía agencia" : ""}
                </Mono>
              </span>
            </Tag>
          );
        })}
      </div>
    </Page>
  );
}

/* ---------- 04 · Casos y marcas ---------- */
function CasesBrands(p: P) {
  const [lead, ...rest] = cases;
  const direct = brands.filter((b) => !b.via);
  return (
    <Page {...p}>
      <div className="mt-[52px] grid grid-cols-[300px_1fr] gap-[48px]">
        <div>
          <img src={lead.images[0]} alt="" className="aspect-[407/567] w-full object-cover" />
          <Mono className="mt-[10px] block text-[16px] text-dim">Captura de la publicación</Mono>
        </div>
        <div>
          <Mono className="text-pearl/60">{lead.brand} · +QTV</Mono>
          <p className="mt-[18px] font-display text-[150px] leading-[0.8] font-medium tracking-[-0.06em] text-lime">{lead.metric?.value}</p>
          <Mono className="mt-[16px] block text-pearl/75">{lead.metric?.label}</Mono>
          <dl className="mt-[26px] divide-y divide-line border-y border-line text-[22px] leading-[1.35]">
            {[
              ["Desafío", lead.challenge],
              ["Solución", lead.solution],
              ["Rol", lead.role],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[150px_1fr] gap-[18px] py-[12px]">
                <dt>
                  <Mono className="text-[17px] text-dim">{k}</Mono>
                </dt>
                <dd className="text-pearl/85">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-[12px] text-[18px] leading-[1.4] text-dim">{lead.credit}</p>
        </div>
      </div>

      <div className="mt-[34px] grid grid-cols-2 gap-[24px]">
        {rest.map((c) => (
          <div key={c.brand} className="flex gap-[20px] border-t border-line pt-[20px]">
            <img src={c.images[0]} alt="" className="h-[170px] w-[112px] shrink-0 object-cover" />
            <div className="min-w-0">
              <p className="font-display text-[34px] leading-none font-medium tracking-[-0.03em]">{c.brand}</p>
              <p className="mt-[10px] text-[21px] leading-[1.35] text-pearl/75">{c.solution}</p>
              {c.metric && (
                <p className="mt-[10px] text-[21px]">
                  <span className="font-display font-medium text-lime">{c.metric.value}</span>{" "}
                  <span className="text-pearl/60">{c.metric.label}</span>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-[34px] mb-[34px] border-t border-line pt-[22px]">
        <Mono className="text-pearl/55">Marcas</Mono>
        <p className="mt-[12px] font-display text-[34px] leading-[1.25] font-medium tracking-[-0.03em]">
          {direct.map((b, i) => (
            <span key={b.name}>
              {b.name}
              {i < direct.length - 1 && <span className="text-dim"> / </span>}
            </span>
          ))}
        </p>
        <p className="mt-[14px] text-[20px] leading-[1.4] text-pearl/60">
          <span className="text-pearl">Vía agencias:</span> {agencies[0].name} ({agencies[0].note}) · {agencies[1].name}
        </p>
      </div>
    </Page>
  );
}

/* ---------- 05 · Divisiones y metodología ---------- */
function DivisionsMethod(p: P) {
  return (
    <Page {...p} tone="carbon">
      <h2 className="mt-[52px] font-display text-[76px] leading-[0.92] font-medium tracking-[-0.05em]">
        Tres líneas <span className="text-pearl/50">de trabajo.</span>
      </h2>
      <div className="mt-[34px] space-y-[18px]">
        {divisions.map((d, i) => (
          <div key={d.name} className="grid grid-cols-[200px_1fr] gap-[32px] border-t border-line pt-[18px]">
            {d.image ? (
              <img src={d.image} alt="" className="h-[200px] w-[200px] object-cover" />
            ) : (
              <div className="grid h-[200px] w-[200px] place-items-center border border-dashed border-line-strong p-[12px] text-center">
                <Mono className="text-[16px] leading-[1.5] text-lime">{d.status}</Mono>
              </div>
            )}
            <div>
              <div className="flex items-baseline gap-[16px]">
                <Mono className="text-lime">{pad2(i + 1)}</Mono>
                <h3 className="font-display text-[44px] leading-none font-medium tracking-[-0.04em]">{d.name}</h3>
              </div>
              <p className="mt-[14px] text-[23px] leading-[1.38] text-pearl/80">{d.lead}</p>
              <p className="mt-[10px] flex gap-[12px] text-[23px] leading-[1.38]">
                <span className="mt-[16px] h-px w-[24px] shrink-0 bg-lime" />
                {d.benefit}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto mb-[36px]">
        <Mono className="text-pearl/55">Metodología</Mono>
        <ol className="relative mt-[22px] grid grid-cols-4 gap-[24px] pt-[26px]">
          <span className="absolute top-0 right-0 left-0 h-px bg-lime" />
          {method.map((m) => (
            <li key={m.step} className="relative">
              <span className="absolute top-[-30px] left-0 size-[8px] rounded-full bg-lime" />
              <Mono className="text-lime">{m.step}</Mono>
              <p className="mt-[8px] font-display text-[26px] leading-[1.1] font-medium tracking-[-0.02em]">{m.name}</p>
            </li>
          ))}
        </ol>
      </div>
    </Page>
  );
}

/* ---------- 06 · Planes ---------- */
function PlanCol({ plan, prices }: { plan: Plan; prices: boolean }) {
  const f = plan.featured;
  return (
    <div className={`flex flex-col px-[24px] py-[22px] ${f ? "bg-obsidian text-pearl" : "border-l border-obsidian/15 first:border-l-0"}`}>
      <div className="flex h-[34px] items-center justify-between gap-[8px]">
        <Mono>{plan.name}</Mono>
        {f && <Mono className="rounded-full bg-lime px-[10px] py-[3px] text-[14px] tracking-[0.08em] text-obsidian">{featuredLabel}</Mono>}
      </div>
      <p className="mt-[18px] font-display text-[104px] leading-[0.8] font-medium tracking-[-0.06em]">{pad2(plan.videos)}</p>
      <Mono className={`mt-[12px] text-[16px] tracking-[0.08em] whitespace-nowrap ${f ? "text-pearl/60" : "text-obsidian/55"}`}>
        videos · {plan.sessions} {plan.sessions === 1 ? "sesión" : "sesiones"}
      </Mono>
      <p className="mt-[20px] font-display text-[42px] leading-none font-medium tracking-[-0.03em]">
        {prices ? usd(plan.price) : "—"}
        {prices && <span className={`ml-[6px] text-[22px] font-normal ${f ? "text-pearl/55" : "text-obsidian/50"}`}>/ mes</span>}
      </p>
    </div>
  );
}

function Plans({ prices, ...p }: P & { prices: boolean }) {
  return (
    <Page {...p} tone="light">
      <div className="mt-[36px] flex items-end justify-between gap-[40px]">
        <h2 className="font-display text-[66px] leading-[0.92] font-medium tracking-[-0.05em]">
          Planes
          <br />
          <span className="text-obsidian/40">mensuales.</span>
        </h2>
        <p className="mb-[6px] max-w-[440px] text-[21px] leading-[1.4] text-obsidian/70">
          {prices
            ? "Tarifas base en USD para contenido recurrente. Campañas complejas se cotizan aparte."
            : "Planes para contenido recurrente. La inversión te la comparto en nuestra conversación."}
        </p>
      </div>
      <div className="mt-[26px] grid grid-cols-3 border-y border-obsidian/15">
        {mainPlans.map((pl) => (
          <PlanCol key={pl.name} plan={pl} prices={prices} />
        ))}
      </div>
      <div className="divide-y divide-obsidian/10 border-b border-obsidian/15">
        {volumePlans.map((pl) => (
          <div key={pl.name} className="grid grid-cols-[1fr_1fr_auto] items-baseline px-[24px] py-[11px]">
            <span className="font-display text-[34px] font-medium tracking-[-0.03em]">{pl.name}</span>
            <Mono className="text-[17px] text-obsidian/60">
              {pl.videos} videos · {pl.sessions} sesiones
            </Mono>
            <span className="font-display text-[34px] font-medium tracking-[-0.03em]">{prices ? usd(pl.price) : "Mayor volumen"}</span>
          </div>
        ))}
      </div>
      <div className="mt-[12px] flex items-center justify-between bg-obsidian px-[24px] py-[16px] text-pearl">
        <span>
          <span className="font-display text-[32px] font-medium tracking-[-0.03em]">{customPlan.name}</span>
          <span className="ml-[16px] text-[20px] text-pearl/60">{customPlan.detail}</span>
        </span>
        <Mono className="text-[17px] text-lime">A medida</Mono>
      </div>
      <div className="mt-auto mb-[30px] grid grid-cols-2 gap-[36px] pt-[18px] text-[18px] leading-[1.38]">
        <div>
          <Mono className="text-[17px] text-obsidian/55">Incluye</Mono>
          <p className="mt-[10px] text-obsidian/80">{included.join(" · ")}</p>
        </div>
        <div>
          <Mono className="text-[17px] text-obsidian/55">Condiciones</Mono>
          <ul className="mt-[10px] space-y-[4px] text-obsidian/80">
            {conditions.map((c) => (
              <li key={c}>— {c}</li>
            ))}
            {prices && <li className="font-medium text-obsidian">— {terms.payment.text}</li>}
          </ul>
        </div>
      </div>
    </Page>
  );
}

/* ---------- 07 · Invitación y contacto ---------- */
function Invite(p: P) {
  const rows = [
    { k: "WhatsApp", v: contact.whatsapp, href: meetingHref() },
    { k: "Instagram", v: contact.instagramUser, href: contact.instagramUrl },
    { k: "Correo", v: contact.email, href: mailtoHref },
  ];
  return (
    <Page {...p}>
      <h2 className="mt-[48px] font-display text-[96px] leading-[0.9] font-medium tracking-[-0.055em]">
        {closing.title[0]}
        <br />
        <span className="text-pearl/50">{closing.title[1].replace(/\.$/, "")}</span>
        {dot}
      </h2>
      <p className="mt-[26px] max-w-[820px] text-[27px] leading-[1.38] text-pearl/80">{closing.lead}</p>
      <a href={meetingHref()} className="mt-[26px] inline-flex items-center gap-[14px] self-start rounded-full bg-lime px-[32px] py-[16px] text-[25px] font-medium text-obsidian">
        Agendar reunión de 20 min →
      </a>

      <div className="mt-[32px] grid grid-cols-[1fr_220px] gap-[36px] border-t border-line pt-[26px]">
        <div>
          <Mono className="text-lime">Video de cortesía</Mono>
          <p className="mt-[14px] font-display text-[40px] leading-[1.05] font-medium tracking-[-0.035em]">{courtesy.title}</p>
          <p className="mt-[14px] text-[22px] leading-[1.4] text-pearl/75">{courtesy.lead}</p>
          <p className="mt-[10px] text-[19px] leading-[1.4] text-pearl/55">{courtesy.terms}</p>
        </div>
        <img src={frameSrc("gastronomia-timbo-2")} alt="" className="h-[250px] w-[220px] object-cover" />
      </div>

      <ul className="mt-auto mb-[30px]">
        {rows.map((r) => (
          <li key={r.k} className="border-t border-line last:border-b">
            <a href={r.href} className="flex items-center justify-between py-[13px]">
              <Mono className="text-dim">{r.k}</Mono>
              <span className="text-[28px] font-medium tracking-[-0.01em]">{r.v}</span>
            </a>
          </li>
        ))}
      </ul>
    </Page>
  );
}

/* ---------- Instagram 01 · Identidad ---------- */
function Identity(p: P) {
  const strip = ["automotriz-f1-motorsport-3", "fitness-sun-warriors-1", "empresas-artseven-2"];
  return (
    <Page {...p}>
      <div className="mt-[40px] grid h-[560px] grid-cols-3 gap-[8px]">
        {strip.map((id, i) => (
          <img key={id} src={frameSrc(id)} alt="" className="h-full w-full object-cover" style={{ objectPosition: i === 0 ? "38% 50%" : "50% 40%" }} />
        ))}
      </div>
      <div className="mt-auto mb-[44px]">
        <div className="flex justify-between text-pearl/65">
          <Mono>{profile.studio}</Mono>
          <Mono>Lima, Perú{dot}</Mono>
        </div>
        <h1 className="mt-[26px] font-display text-[118px] leading-[0.88] font-medium tracking-[-0.055em]">
          {profile.slogan[0]}
          <br />
          <span className="text-pearl/55">{profile.slogan[1].replace(/\.$/, "")}</span>
          {dot}
        </h1>
        <p className="mt-[32px] max-w-[860px] text-[31px] leading-[1.35] text-pearl/85">{profile.valueProp}</p>
      </div>
    </Page>
  );
}

/* ---------- Instagram 03 · Experiencia y resultados ---------- */
function Results(p: P) {
  const lead = cases[0];
  return (
    <Page {...p} tone="light">
      <h2 className="mt-[64px] font-display text-[76px] leading-[0.92] font-medium tracking-[-0.05em]">
        Experiencia
        <br />
        <span className="text-obsidian/40">y resultados.</span>
      </h2>
      <div className="mt-[40px] grid grid-cols-[1fr_310px] gap-[44px]">
        <dl>
          {stats.map((s) => (
            <div key={s.label} className="border-t border-obsidian/15 py-[18px]">
              <dd className="font-display text-[136px] leading-[0.82] font-medium tracking-[-0.06em]">{s.value}</dd>
              <dt className="mt-[10px]">
                <Mono className="text-obsidian/60">{s.label}</Mono>
              </dt>
            </div>
          ))}
        </dl>
        <div className="pt-[18px]">
          <img src={lead.images[0]} alt="" className="aspect-[407/567] w-full object-cover" />
          <p className="mt-[16px] text-[21px] leading-[1.4] text-obsidian/75">
            Clip de <span className="font-medium text-obsidian">MVP (+QTV)</span> con {lead.metric?.value} de visualizaciones.
          </p>
          <p className="mt-[8px] text-[17px] leading-[1.4] text-obsidian/50">{lead.credit}</p>
        </div>
      </div>
      <p className="mt-auto mb-[40px] border-t border-obsidian/15 pt-[22px] text-[22px] leading-[1.45] text-obsidian/70">
        {brands
          .filter((b) => !b.via)
          .slice(0, 9)
          .map((b) => b.name)
          .join(" · ")}{" "}
        y más.
      </p>
    </Page>
  );
}

/* ---------- Armado ---------- */
export function buildDossier(set: DossierSet, version: DossierVersion): { name: string; node: ReactNode }[] {
  const prices = version === "precios";
  if (set === "instagram") {
    const l = (i: number) => `${pad2(i)} / 04`;
    return [
      { name: "identidad", node: <Identity label={l(1)} section="Identidad" /> },
      { name: "proyectos", node: <Portfolio label={l(2)} section="Proyectos destacados" /> },
      { name: "experiencia", node: <Results label={l(3)} section="Experiencia" /> },
      { name: "invitacion", node: <Invite label={l(4)} section="Conversemos" /> },
      { name: "tarifario", node: <Plans label="Tarifario" section="Planes mensuales · USD" prices /> },
    ];
  }
  const l = (i: number) => `${pad2(i)} / 07`;
  return [
    { name: "portada", node: <Cover label={l(1)} section="Dossier" /> },
    { name: "experiencia", node: <Experience label={l(2)} section="Estudio" /> },
    { name: "portafolio", node: <Portfolio label={l(3)} section="Selected work" /> },
    { name: "casos-y-marcas", node: <CasesBrands label={l(4)} section="Casos y marcas" /> },
    { name: "servicios", node: <DivisionsMethod label={l(5)} section="Servicios y método" /> },
    { name: prices ? "planes" : "planes-sin-precios", node: <Plans label={l(6)} section="Planes mensuales" prices={prices} /> },
    { name: "contacto", node: <Invite label={l(7)} section="Conversemos" /> },
  ];
}

/* ---------- Imagen Open Graph 1200 × 630 ---------- */
export function OgImage() {
  const strip = ["automotriz-f1-motorsport-3", "fitness-sun-warriors-1", "empresas-artseven-2"];
  return (
    <div data-og style={{ width: 1200, height: 630 }} className="relative flex overflow-hidden bg-obsidian font-sans text-pearl">
      <div className="flex flex-1 flex-col justify-between p-[56px]">
        <span className="font-display text-[36px] font-semibold tracking-[-0.04em]">Bastian{dot}</span>
        <div>
          <p className="font-display text-[78px] leading-[0.9] font-medium tracking-[-0.05em]">
            {profile.slogan[0]}
            <br />
            <span className="text-pearl/55">{profile.slogan[1].replace(/\.$/, "")}</span>
            {dot}
          </p>
          <p className="mt-[26px] font-mono text-[18px] tracking-[0.12em] text-pearl/70 uppercase">
            {profile.studio} · {profile.city}
          </p>
        </div>
      </div>
      <div className="grid w-[500px] grid-cols-3 gap-[4px]">
        {strip.map((id) => (
          <img key={id} src={frameSrc(id)} alt="" className="h-full w-full object-cover" />
        ))}
      </div>
    </div>
  );
}


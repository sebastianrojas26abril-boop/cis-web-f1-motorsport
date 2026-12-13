import Image from "next/image";
import { agencies, brands, cases, professional, profile, stats } from "@/data/site";
import { External, Icon, Kicker } from "@/components/ui";

/* ---------- Experiencia y presentación personal (sección clara) ---------- */
export function Experience() {
  return (
    <section id="estudio" aria-labelledby="exp-title" className="bg-pearl py-24 text-obsidian md:py-36">
      <div className="container-x">
        <Kicker index="03" dark>
          Estudio
        </Kicker>
        <h2 id="exp-title" className="mt-6 max-w-5xl text-[2rem] leading-[1.05] font-medium tracking-[-0.04em] text-balance md:text-[3.6rem]" data-reveal>
          Contenido audiovisual diseñado para <span className="text-obsidian/40">captar atención,</span> conectar con tu audiencia{" "}
          <span className="text-obsidian/40">y potenciar tu marca.</span>
        </h2>

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12">
          <dl className="lg:col-span-7">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex items-end justify-between gap-6 border-t border-obsidian/15 py-5 md:py-6 ${i === 1 ? "lg:pl-[12%]" : i === 2 ? "lg:pl-[24%]" : ""}`}
                data-reveal
                style={{ ["--d" as string]: `${i * 110}ms` }}
              >
                <dd className="font-display text-[4.6rem] leading-[0.8] font-medium tracking-[-0.06em] md:text-[8.5rem]">{s.value}</dd>
                <dt className="mono max-w-[9rem] pb-2 text-right text-obsidian/60">{s.label}</dt>
              </div>
            ))}
          </dl>

          <div className="lg:col-span-4 lg:col-start-9" data-reveal style={{ ["--d" as string]: "200ms" }}>
            {profile.photo && (
              <div className="relative mb-8 aspect-[4/5] w-full max-w-xs overflow-hidden bg-obsidian/5">
                <Image src={profile.photo} alt={profile.name} fill sizes="320px" className="object-cover" />
              </div>
            )}
            <p className="mono text-obsidian/55">
              {profile.name} · {profile.city}
            </p>
            <p className="mt-5 text-xl leading-snug tracking-[-0.01em] md:text-2xl">{profile.bio}</p>

            <details className="group/pro mt-10 border-t border-obsidian/15">
              <summary className="mono flex cursor-pointer items-center justify-between py-4 text-obsidian/70">
                Información profesional
                <span className="transition-transform duration-300 group-open/pro:rotate-45">
                  <Icon name="plus" className="size-3.5" />
                </span>
              </summary>
              <dl className="space-y-4 pb-2 text-sm leading-relaxed text-obsidian/75">
                <div>
                  <dt className="mono text-obsidian/45">Herramientas</dt>
                  <dd className="mt-1">{professional.tools.join(" · ")}</dd>
                </div>
                <div>
                  <dt className="mono text-obsidian/45">Formatos</dt>
                  <dd className="mt-1">{professional.formats.join(" · ")}</dd>
                </div>
                <div>
                  <dt className="mono text-obsidian/45">Formación</dt>
                  <dd className="mt-1">{professional.education}</dd>
                </div>
                <div>
                  <dt className="mono text-obsidian/45">Además</dt>
                  <dd className="mt-1">{professional.extra}</dd>
                </div>
              </dl>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Casos ---------- */
function Narrative({ c }: { c: (typeof cases)[number] }) {
  const rows = [
    ["Desafío", c.challenge],
    ["Solución", c.solution],
    ["Mi participación", c.role],
    ...(c.result ? [["Resultado", c.result]] : []),
  ];
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
          <dt className="mono pt-0.5 text-dim">{k}</dt>
          <dd className="leading-relaxed text-pearl/85">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Cases() {
  const [lead, ...rest] = cases;
  return (
    <section id="casos" aria-labelledby="cases-title" className="bg-obsidian py-24 md:py-36">
      <div className="container-x">
        <Kicker index="04">Casos</Kicker>
        <h2 id="cases-title" className="mt-6 text-[2.75rem] leading-[0.92] font-medium tracking-[-0.05em] md:text-[5.5rem]" data-reveal>
          Resultados
          <br />
          <span className="text-pearl/50">verificables.</span>
        </h2>

        {/* Caso destacado: el clip de 1,7 M */}
        <article className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5" data-reveal="clip">
            <div className="relative mx-auto aspect-[407/567] w-full max-w-[380px] overflow-hidden bg-carbon lg:mx-0">
              <Image src={lead.images[0]} alt={`Captura del clip de ${lead.brand} con ${lead.metric?.value} de visualizaciones`} fill sizes="380px" className="object-cover" />
            </div>
            <p className="mono mt-3 text-dim">Captura de la publicación</p>
          </div>
          <div className="lg:col-span-7" data-reveal style={{ ["--d" as string]: "120ms" }}>
            <p className="mono text-mute">
              {lead.brand} · {lead.program}
            </p>
            {lead.metric && (
              <p className="mt-6">
                <span className="block font-display text-[5.5rem] leading-[0.8] font-medium tracking-[-0.06em] text-lime md:text-[10rem]">
                  {lead.metric.value}
                </span>
                <span className="mono mt-4 block text-pearl/70">{lead.metric.label}</span>
              </p>
            )}
            <div className="mt-10">
              <Narrative c={lead} />
            </div>
            {lead.credit && <p className="mt-4 text-sm leading-relaxed text-dim">{lead.credit}</p>}
            {lead.link && (
              <External href={lead.link} className="mono mt-6 inline-flex items-center gap-2 text-pearl hover:text-lime">
                Ver publicación original <Icon name="arrow" className="size-3.5" />
              </External>
            )}
          </div>
        </article>

        <div className="mt-20 grid gap-16 md:mt-32 lg:grid-cols-12 lg:gap-10">
          {rest.map((c, i) => (
            <article key={c.brand} className={i === 0 ? "lg:col-span-6" : "lg:col-span-5 lg:col-start-8 lg:mt-24"} data-reveal>
              <div className="flex items-end gap-3">
                {c.images.slice(0, 2).map((src, j) => (
                  <div key={src} className={`relative overflow-hidden bg-carbon ${j === 0 ? "aspect-[9/14] w-[46%]" : "aspect-[9/16] w-[34%]"}`}>
                    <Image src={src} alt={j === 0 ? `${c.brand}: pieza publicada` : ""} fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover" />
                  </div>
                ))}
                {c.metric && (
                  <p className="ml-auto pb-1 text-right">
                    <span className="block font-display text-3xl font-medium tracking-[-0.04em] md:text-5xl">{c.metric.value}</span>
                    <span className="mono mt-2 block max-w-[8rem] text-pearl/60">{c.metric.label}</span>
                  </p>
                )}
              </div>
              <h3 className="mt-8 text-3xl font-medium tracking-[-0.03em] md:text-4xl">{c.brand}</h3>
              <p className="mono mt-2 text-mute">{c.program}</p>
              <div className="mt-6">
                <Narrative c={c} />
              </div>
              {c.credit && <p className="mt-4 text-sm text-dim">{c.credit}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Marcas: composición tipográfica ---------- */
export function Brands() {
  const direct = brands.filter((b) => !b.via);
  return (
    <section id="marcas" aria-labelledby="brands-title" className="bg-carbon py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Kicker index="05">Marcas</Kicker>
          <h2 id="brands-title" className="mt-6 text-3xl font-medium tracking-[-0.04em] md:text-4xl">
            Con quiénes he trabajado.
          </h2>
        </div>
        <div className="lg:col-span-9">
          <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-2 md:gap-x-8" data-reveal>
            {direct.map((b) => (
              <li key={b.name} className="font-display text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] md:text-[3.75rem]">
                {b.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={b.logo} alt={b.name} className="inline h-[0.8em] w-auto opacity-90 grayscale" />
                ) : (
                  b.name
                )}
                <sup className="mono ml-1.5 align-super text-[0.5625rem] text-dim md:text-[0.625rem]">{b.sector}</sup>
              </li>
            ))}
          </ul>

          <div className="mt-14 border-t border-line pt-8" data-reveal>
            <p className="mono text-mute">A través de agencias creativas</p>
            <ul className="mt-5 space-y-5">
              {agencies.map((a) => (
                <li key={a.name} className="grid gap-1 md:grid-cols-[16rem_1fr] md:gap-8">
                  <span className="font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">{a.name}</span>
                  <span className="leading-relaxed text-mute">{a.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

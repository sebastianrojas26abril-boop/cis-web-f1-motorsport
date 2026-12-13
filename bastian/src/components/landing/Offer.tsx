import Image from "next/image";
import {
  conditions,
  customPlan,
  divisions,
  faq,
  featuredLabel,
  included,
  mainPlans,
  method,
  pricingNote,
  terms,
  volumePlans,
  type Plan,
} from "@/data/site";
import { pad2, planHref, usd, whatsappHref } from "@/lib/links";
import { External, Icon, Kicker } from "@/components/ui";

/* ---------- Tres divisiones creativas ---------- */
export function Divisions() {
  return (
    <section id="servicios" aria-labelledby="div-title" className="bg-obsidian py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12 md:items-end" data-reveal>
          <div className="md:col-span-8">
            <Kicker index="06">Servicios</Kicker>
            <h2 id="div-title" className="mt-6 text-[2.75rem] leading-[0.92] font-medium tracking-[-0.05em] md:text-[5.5rem]">
              Tres líneas
              <br />
              <span className="text-pearl/50">de trabajo.</span>
            </h2>
          </div>
          <p className="max-w-xs leading-relaxed text-mute md:col-span-4 md:justify-self-end">
            Un estudio independiente: dirijo, produzco y edito cada proyecto de principio a fin.
          </p>
        </div>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-32">
          {divisions.map((d, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={d.name} className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
                <div className={`md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}`} data-reveal={d.image ? "clip" : undefined}>
                  {d.image ? (
                    <div className={`relative overflow-hidden bg-carbon ${flip ? "aspect-[16/11]" : "aspect-[4/5]"}`}>
                      <Image src={d.image} alt={`${d.name}: material real`} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" style={{ objectPosition: "50% 45%" }} />
                    </div>
                  ) : (
                    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden border border-dashed border-line-strong">
                      <p className="mono px-6 text-center text-mute">
                        <span className="mb-3 block text-lime">{d.status}</span>
                        Sin campañas publicadas todavía
                      </p>
                    </div>
                  )}
                </div>
                <div className={`md:col-span-6 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-7"}`} data-reveal style={{ ["--d" as string]: "100ms" }}>
                  <p className="mono text-lime">{pad2(i + 1)}</p>
                  <h3 className="mt-4 text-[2.25rem] leading-[0.95] font-medium tracking-[-0.045em] md:text-6xl">{d.name}</h3>
                  {d.status && <p className="mono mt-4 inline-block rounded-full border border-lime/50 px-3 py-1 text-lime">{d.status}</p>}
                  <p className="mt-6 max-w-lg text-lg leading-relaxed text-pearl/80">{d.lead}</p>
                  <p className="mt-5 flex max-w-lg gap-3 leading-relaxed text-pearl">
                    <span className="mt-3 h-px w-6 shrink-0 bg-lime" />
                    {d.benefit}
                  </p>
                  <ul className="mono mt-8 flex flex-wrap gap-2 text-pearl/65">
                    {d.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1.5">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Metodología: horizontal en escritorio, vertical en móvil ---------- */
export function Method() {
  return (
    <section id="metodo" aria-labelledby="method-title" className="bg-carbon py-24 md:py-32">
      <div className="container-x">
        <Kicker index="07">Metodología</Kicker>
        <h2 id="method-title" className="mt-6 text-[2.5rem] leading-[0.95] font-medium tracking-[-0.045em] md:text-6xl" data-reveal>
          Del objetivo a la entrega.
        </h2>
        <ol className="relative mt-14 grid gap-10 pl-8 md:mt-20 lg:grid-cols-4 lg:gap-8 lg:pl-0 lg:pt-12">
          <span data-line aria-hidden className="absolute top-2 bottom-2 left-[3px] w-px bg-lime lg:top-0 lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" />
          {method.map((m, i) => (
            <li key={m.step} className="relative" data-reveal style={{ ["--d" as string]: `${i * 140}ms` }}>
              <span aria-hidden className="absolute top-2 -left-8 size-[7px] rounded-full bg-lime lg:-top-[calc(3rem+3px)] lg:left-0" />
              <p className="mono text-lime">{m.step}</p>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] md:text-[1.75rem]">{m.name}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-mute">{m.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Planes (sección clara) ---------- */
function MainPlan({ p }: { p: Plan }) {
  const f = p.featured;
  return (
    <li
      className={`flex flex-col px-6 py-8 md:px-8 md:py-10 ${f ? "bg-obsidian text-pearl" : "border-t border-obsidian/15 lg:border-t-0 lg:border-l"}`}
      data-reveal
    >
      <div className="flex items-center justify-between gap-3">
        <p className="mono">{p.name}</p>
        {f && <span className="mono rounded-full bg-lime px-2.5 py-1 text-[0.625rem] text-obsidian">{featuredLabel}</span>}
      </div>
      <p className="mt-10 font-display text-[5.5rem] leading-[0.8] font-medium tracking-[-0.06em] md:text-[7rem]">{pad2(p.videos)}</p>
      <p className={`mono mt-4 ${f ? "text-pearl/60" : "text-obsidian/55"}`}>
        videos al mes · {p.sessions} {p.sessions === 1 ? "sesión" : "sesiones"}
      </p>
      <p className="mt-10 font-display text-3xl font-medium tracking-[-0.03em]">
        {usd(p.price)}
        <span className={`ml-1.5 text-base font-normal ${f ? "text-pearl/55" : "text-obsidian/50"}`}>/ mes</span>
      </p>
      <External
        href={planHref(p.name)}
        className={`mt-8 inline-flex items-center gap-2 self-start border-b pb-1 text-[0.9375rem] font-medium transition-colors ${
          f ? "border-lime text-lime hover:text-pearl" : "border-obsidian/40 hover:border-obsidian"
        }`}
      >
        Elegir {p.name} <Icon name="arrow" className="size-3.5" />
      </External>
    </li>
  );
}

export function Plans() {
  return (
    <section id="planes" aria-labelledby="plans-title" className="bg-pearl py-24 text-obsidian md:py-36">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12 md:items-end" data-reveal>
          <div className="md:col-span-7">
            <Kicker index="08" dark>
              Planes mensuales · USD
            </Kicker>
            <h2 id="plans-title" className="mt-6 text-[2.75rem] leading-[0.92] font-medium tracking-[-0.05em] md:text-[5.5rem]">
              Contenido
              <br />
              <span className="text-obsidian/40">recurrente.</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-obsidian/70 md:col-span-5 md:justify-self-end">{pricingNote}</p>
        </div>

        <ul className="mt-14 grid lg:grid-cols-3 md:mt-20">
          {mainPlans.map((p) => (
            <MainPlan key={p.name} p={p} />
          ))}
        </ul>

        <details className="group/vol mt-6 border-y border-obsidian/15">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6">
            <span>
              <span className="mono block text-obsidian/55">Mayor volumen</span>
              <span className="mt-1 block font-display text-2xl font-medium tracking-[-0.03em]">Premium y Elite</span>
            </span>
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-obsidian/25 transition-transform duration-500 group-open/vol:rotate-45">
              <Icon name="plus" />
            </span>
          </summary>
          <ul className="pb-4">
            {volumePlans.map((p) => (
              <li key={p.name} className="grid grid-cols-2 items-baseline gap-x-4 gap-y-2 border-t border-obsidian/10 py-5 md:grid-cols-[1fr_1fr_1fr_auto]">
                <span className="font-display text-2xl font-medium tracking-[-0.03em]">{p.name}</span>
                <span className="mono text-right text-obsidian/60 md:text-left">
                  {p.videos} videos · {p.sessions} sesiones
                </span>
                <span className="font-display text-2xl font-medium tracking-[-0.03em]">
                  {usd(p.price)}
                  <span className="ml-1 text-sm font-normal text-obsidian/50">/ mes</span>
                </span>
                <External href={planHref(p.name)} className="inline-flex items-center justify-end gap-2 text-[0.9375rem] font-medium hover:underline">
                  Elegir {p.name} <Icon name="arrow" className="size-3.5" />
                </External>
              </li>
            ))}
          </ul>
        </details>

        <div className="mt-6 flex flex-col gap-4 bg-obsidian px-6 py-7 text-pearl md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="font-display text-2xl font-medium tracking-[-0.03em]">{customPlan.name}</p>
            <p className="mt-1 text-pearl/65">{customPlan.detail}</p>
          </div>
          <External href={whatsappHref("Hola Sebastián, quiero cotizar una producción personalizada.")} className="inline-flex items-center gap-2 text-lime hover:text-pearl">
            {customPlan.price} <Icon name="arrow" className="size-3.5" />
          </External>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="mono text-obsidian/55">Incluye</p>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {included.map((x) => (
                <li key={x} className="flex gap-3 text-[0.9375rem]">
                  <span className="mt-[0.6rem] h-px w-3 shrink-0 bg-obsidian/50" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="mono text-obsidian/55">Condiciones</p>
            <ul className="mt-5 space-y-2.5 text-[0.9375rem] leading-relaxed text-obsidian/80">
              {conditions.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-obsidian/50" />
                  {x}
                </li>
              ))}
              <li className="flex gap-3 font-medium text-obsidian">
                <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-obsidian" />
                {terms.payment.text}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-12">
          <p className="mono text-obsidian/55 md:col-span-3">Preguntas frecuentes</p>
          <div className="md:col-span-9">
            {faq.map((f) => (
              <details key={f.q} className="group/faq border-t border-obsidian/15 last:border-b">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg font-medium tracking-[-0.01em]">
                  {f.q}
                  <span className="shrink-0 transition-transform duration-300 group-open/faq:rotate-45">
                    <Icon name="plus" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-obsidian/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

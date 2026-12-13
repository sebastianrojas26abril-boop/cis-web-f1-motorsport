import { conditions, courtesy, currency, customPlan, faq, featuredLabel, included, plans, pricingNote } from "@/data/site";
import { Icon, SectionHead, btn } from "@/components/ui";
import { usd, whatsappHref } from "@/lib/links";

export function Plans() {
  return (
    <section id="planes" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHead kicker={`Planes mensuales · ${currency}`} title="Tarifas base, contenido todos los meses." aside={pricingNote} />

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((p) => (
            <li
              key={p.name}
              className={`flex flex-col rounded-[4px] border p-6 ${p.featured ? "border-ivory bg-ivory text-ink" : "border-line"}`}
              data-reveal
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                {p.featured && <span className="label rounded-full bg-lime px-2 py-1 text-[10px] text-ink">{featuredLabel}</span>}
              </div>
              <p className="mt-6 text-4xl font-semibold tracking-[-0.05em]">{usd(p.price)}</p>
              <p className={`label mt-1 ${p.featured ? "text-ink/55" : "text-mute"}`}>al mes</p>
              <dl className={`mt-6 space-y-1.5 border-t pt-4 text-sm ${p.featured ? "border-line-dark" : "border-line"}`}>
                <div className="flex justify-between">
                  <dt className={p.featured ? "text-ink/60" : "text-mute"}>Videos</dt>
                  <dd className="font-semibold">{p.videos}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className={p.featured ? "text-ink/60" : "text-mute"}>Sesiones</dt>
                  <dd className="font-semibold">{p.sessions}</dd>
                </div>
              </dl>
              <a
                href={whatsappHref(`Hola Sebastián, me interesa el plan ${p.name} (${p.videos} videos al mes).`)}
                target="_blank"
                rel="noopener"
                className={`mt-6 ${p.featured ? btn.dark : btn.ghost}`}
              >
                Elegir {p.name}
              </a>
            </li>
          ))}
          <li className="flex flex-col rounded-[4px] border border-dashed border-line p-6" data-reveal>
            <h3 className="text-xl font-semibold tracking-tight">{customPlan.name}</h3>
            <p className="mt-6 text-lg font-semibold leading-snug">{customPlan.price}</p>
            <p className="mt-3 text-sm leading-relaxed text-mute">{customPlan.detail}</p>
            <a
              href={whatsappHref("Hola Sebastián, quiero cotizar una producción personalizada.")}
              target="_blank"
              rel="noopener"
              className={`mt-auto pt-6 ${btn.ghost}`}
            >
              Cotizar
            </a>
          </li>
        </ul>

        <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
          <div data-reveal>
            <p className="label mb-4 text-mute">Todos los planes incluyen</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {included.map((i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-lime" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <p className="label mb-4 text-mute">Condiciones</p>
            <ul className="space-y-2 text-mute">
              {conditions.map((c) => (
                <li key={c} className="leading-relaxed">
                  — {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="preguntas" className="border-t border-line py-20 md:py-28">
      <div className="container-x grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHead kicker="Preguntas frecuentes" title="Antes de empezar." />
        </div>
        <div className="border-t border-line md:col-span-8">
          {faq.map((f) => (
            <details key={f.q} className="group border-b border-line" data-reveal>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                {f.q}
                <Icon name="plus" className="size-5 shrink-0 text-mute transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-6 leading-relaxed text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Courtesy() {
  return (
    <section id="cortesia" className="bg-ivory py-20 text-ink md:py-24">
      <div className="container-x grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7" data-reveal>
          <p className="label mb-4 flex items-center gap-3 text-ink/60">
            <span className="h-[2px] w-6 bg-ink" /> {courtesy.title}
          </p>
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-balance md:text-6xl">Primero, conoce cómo trabajo.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{courtesy.lead}</p>
        </div>
        <div className="md:col-span-5" data-reveal>
          <ul className="space-y-2 border-t border-line-dark pt-5">
            {courtesy.options.map((o) => (
              <li key={o} className="flex gap-2.5">
                <Icon name="check" className="mt-1 size-4 shrink-0" />
                {o}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink/55">{courtesy.terms}</p>
          <a href={whatsappHref(courtesy.whatsappMessage)} target="_blank" rel="noopener" className={`mt-7 w-full sm:w-auto ${btn.dark}`}>
            <Icon name="wa" /> Pedir mi video de cortesía
          </a>
        </div>
      </div>
    </section>
  );
}

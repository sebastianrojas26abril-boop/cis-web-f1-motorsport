import { agencies, conditions, customPlan, included, mainPlans, moreBrands, plans, pricingNote, publishedTerms, services, volumePlans } from "@/data/site";
import { brandLabel, pad2, usd } from "@/lib/links";
import { Icon, Kicker } from "@/components/ui";

/* ---------- 03 · Servicios ---------- */
export function Services() {
  return (
    <section id="servicios" aria-labelledby="services-title" className="bg-obsidian py-24 md:py-36">
      <div className="container-x">
        <div data-reveal>
          <Kicker index="03">Lo que puedo hacer por tu marca</Kicker>
          <h2 id="services-title" className="mt-6 text-[2.9rem] leading-[0.9] font-semibold tracking-[-0.06em] md:text-[6.4rem]">
            Ideas que
            <br />
            toman forma<span className="text-lime">.</span>
          </h2>
        </div>

        <ol className="mt-16 border-t border-line md:mt-24">
          {services.map((s, i) => (
            <li
              key={s.name}
              data-reveal
              style={{ ["--d" as string]: `${i * 70}ms` }}
              className="group grid gap-3 border-b border-line py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
            >
              <span className="mono text-lime md:col-span-1">{pad2(i + 1)}</span>
              <h3 className="font-display text-[2.1rem] leading-[0.95] font-medium tracking-[-0.05em] transition-colors group-hover:text-lime md:col-span-6 md:text-[4.2rem]">
                {s.name}
              </h3>
              <p className="max-w-sm text-pearl/78 md:col-span-5 md:justify-self-end">
                {s.line}
                {s.status && <span className="mono mt-3 block w-max border border-lime/60 px-2 py-1 text-lime">{s.status}</span>}
              </p>
            </li>
          ))}
        </ol>

        {/* Marcas que no aparecen en los sectores + agencias, en una línea editorial */}
        <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-12" data-reveal>
          <p className="mono text-mute md:col-span-3">También con</p>
          <p className="font-display text-2xl leading-snug tracking-[-0.03em] text-pearl/85 md:col-span-9 md:text-4xl">
            {moreBrands.map(brandLabel).join(" / ")}
            <span className="text-pearl/55"> — a través de {agencies.join(" y ")}.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 · Planes ---------- */
export function Plans() {
  return (
    <section id="planes" aria-labelledby="plans-title" className="bg-lime py-24 text-obsidian md:py-36">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-12 md:items-end" data-reveal>
          <div className="md:col-span-8">
            <Kicker index="04" dark>
              Trabajemos juntos
            </Kicker>
            <h2 id="plans-title" className="mt-6 text-[2.9rem] leading-[0.9] font-semibold tracking-[-0.06em] md:text-[6.4rem]">
              Planes
              <br />
              mensuales.
            </h2>
          </div>
          <p className="max-w-xs text-obsidian/78 md:col-span-4 md:justify-self-end">{pricingNote}</p>
        </div>

        <ul className="mt-14 grid border-t-2 border-obsidian md:mt-20 md:grid-cols-3">
          {mainPlans.map((p, i) => (
            <li
              key={p.name}
              data-reveal
              style={{ ["--d" as string]: `${i * 80}ms` }}
              className={`relative grid grid-cols-[1fr_auto] items-end gap-x-4 border-b border-obsidian/20 px-1 py-6 md:block md:border-b-0 md:px-7 md:py-9 ${
                p.featured ? "bg-obsidian px-5 text-pearl md:px-7" : i ? "md:border-l md:border-obsidian/20" : ""
              }`}
            >
              <p className="mono col-span-2 flex items-center gap-3">
                {p.name}
                {p.featured && <span className="bg-lime px-1.5 py-0.5 text-obsidian">Recomendado</span>}
              </p>
              <p className="mt-2 md:mt-6">
                <span className="font-display text-[4.6rem] leading-[0.8] font-semibold tracking-[-0.07em] md:text-[7.5rem]">{pad2(p.videos)}</span>
                <span className={`mono mt-3 block ${p.featured ? "text-pearl/70" : "text-obsidian/70"}`}>
                  videos al mes · {p.sessions} {p.sessions === 1 ? "sesión" : "sesiones"}
                </span>
              </p>
              <p className="text-right md:mt-10 md:text-left">
                <span className={`font-display text-3xl font-semibold tracking-[-0.04em] md:text-[2.6rem] ${p.featured ? "text-lime" : ""}`}>{usd(p.price)}</span>
                <span className={`ml-1 text-sm ${p.featured ? "text-pearl/70" : "text-obsidian/70"}`}>/mes</span>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-2 border-b-2 border-obsidian">
          <details className="group/v border-b border-obsidian/20">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-5">
              <span className="font-display text-xl font-medium tracking-[-0.03em] md:text-2xl">
                Más volumen <span className="text-obsidian/62">— Premium, Elite y Custom</span>
              </span>
              <Icon name="plus" className="size-5 shrink-0 transition-transform duration-500 group-open/v:rotate-45" />
            </summary>
            <ul className="pb-4">
              {[...volumePlans, null].map((p) => (
                <li key={p?.name ?? "custom"} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 border-t border-obsidian/15 py-4 md:grid-cols-[14rem_1fr_auto]">
                  <span className="font-display text-xl font-medium tracking-[-0.02em]">{p ? p.name : customPlan.name}</span>
                  <span className="mono order-3 col-span-2 text-obsidian/70 md:order-none md:col-span-1">
                    {p ? `${p.videos} videos · ${p.sessions} sesiones` : customPlan.detail}
                  </span>
                  <span className="text-right font-display text-xl font-semibold tracking-[-0.03em]">
                    {p ? (
                      <>
                        {usd(p.price)}
                        <span className="ml-1 text-sm font-normal text-obsidian/70">/mes</span>
                      </>
                    ) : (
                      <span className="text-base">{customPlan.price}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </details>

          <details className="group/c">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-5">
              <span className="font-display text-xl font-medium tracking-[-0.03em] md:text-2xl">Detalles y condiciones</span>
              <Icon name="plus" className="size-5 shrink-0 transition-transform duration-500 group-open/c:rotate-45" />
            </summary>
            <div className="grid gap-8 pb-8 md:grid-cols-2 md:gap-16">
              <div>
                <p className="mono text-obsidian/65">Incluido en todos los planes</p>
                <p className="mt-3 leading-relaxed">{included.join(" · ")}.</p>
              </div>
              <div>
                <p className="mono text-obsidian/65">Condiciones</p>
                <ul className="mt-3 space-y-1.5 leading-relaxed">
                  {[...conditions, ...publishedTerms].map((c) => (
                    <li key={c}>— {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
        </div>

        <a href="#contacto" className="mono mt-8 inline-flex items-center gap-2 hover:underline">
          ¿Cuál va contigo? Lo definimos en la reunión <Icon name="arrow" className="size-3.5" />
        </a>
        <p className="sr-only">Planes disponibles: {plans.map((p) => p.name).join(", ")}.</p>
      </div>
    </section>
  );
}

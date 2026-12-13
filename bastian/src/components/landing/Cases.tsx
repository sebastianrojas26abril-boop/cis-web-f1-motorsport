import Image from "next/image";
import { agencies, brands, cases } from "@/data/site";
import { SectionHead } from "@/components/ui";

export function Cases() {
  return (
    <section id="casos" className="bg-ivory py-20 text-ink md:py-28">
      <div className="container-x">
        <SectionHead
          light
          kicker="Casos"
          title="Casos reales, resultados verificables."
          aside="Solo mostramos cifras publicadas. Donde no hay un dato verificable, no lo inventamos."
        />
        <div className="space-y-14 md:space-y-20">
          {cases.map((c, i) => {
            const rows: [string, string | undefined][] = [
              ["Contexto", c.context],
              ["Objetivo", c.goal],
              ["Solución", c.solution],
              ["Participación", c.role],
            ];
            return (
              <article key={c.brand} className="grid gap-6 border-t border-line-dark pt-8 md:grid-cols-12 md:gap-10" data-reveal>
                <div className={`grid grid-cols-2 gap-3 md:col-span-5 ${i % 2 ? "md:order-2" : ""}`}>
                  {c.images.map((src) => (
                    <div key={src} className="relative aspect-[9/16] overflow-hidden rounded-[4px] bg-graphite">
                      <Image src={src} alt={`${c.brand}: pieza publicada`} fill sizes="(min-width: 768px) 20vw, 45vw" className="object-cover" />
                    </div>
                  ))}
                </div>
                <div className="md:col-span-7">
                  <p className="label text-ink/50">
                    Caso 0{i + 1}
                    {c.program ? ` · ${c.program}` : ""}
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.035em] md:text-4xl">{c.brand}</h3>
                  <dl className="mt-6 divide-y divide-line-dark border-y border-line-dark">
                    {rows.map(([k, v]) => (
                      <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[150px_1fr] sm:gap-4">
                        <dt className="label pt-0.5 text-ink/50">{k}</dt>
                        <dd className="leading-relaxed text-ink/85">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {c.result && (
                    <p className="mt-6 rounded-[4px] bg-ink px-5 py-4 text-lg font-semibold tracking-tight text-ivory">
                      <span className="label mr-3 text-lime">Resultado</span>
                      {c.result}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <section id="marcas" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHead
          kicker="Marcas"
          title="Marcas y proyectos."
          aside="Trabajos directos y a través de agencias creativas, indicados por separado."
        />
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((b) => (
            <li key={b.name} className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[4px] bg-graphite p-3.5" data-reveal>
              {b.image && <Image src={b.image} alt="" fill sizes="(min-width: 1024px) 16vw, 45vw" className="object-cover opacity-30" />}
              <span className="label relative text-[10px] text-ivory/70">{b.sector}{b.via && <span className="text-lime"> · vía agencia</span>}</span>
              {b.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={b.logo} alt={b.name} className="relative h-8 w-auto self-start object-contain" />
              ) : (
                <span className="relative text-lg leading-tight font-semibold tracking-[-0.03em] md:text-xl">{b.name}</span>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-4 border-t border-line pt-8 md:grid-cols-12" data-reveal>
          <p className="label text-mute md:col-span-3">A través de agencias</p>
          <ul className="space-y-2 md:col-span-9">
            {agencies.map((a) => (
              <li key={a.name} className="text-xl md:text-2xl">
                <span className="font-semibold">{a.name}</span>
                {a.brands.length > 0 && <span className="text-mute"> — {a.brands.join(", ")}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

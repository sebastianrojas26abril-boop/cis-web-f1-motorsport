import { pillars, profile, stats, tools } from "@/data/site";
import { SectionHead } from "@/components/ui";

export function Value() {
  return (
    <section id="propuesta" className="bg-ivory py-20 text-ink md:py-28">
      <div className="container-x">
        <SectionHead
          light
          kicker="Propuesta de valor"
          title="Criterio de cine para cada scroll."
          aside="No es un video bonito: es una pieza pensada para que la vean, la entiendan y recuerden tu marca."
        />
        <ul className="grid gap-px overflow-hidden rounded-[4px] bg-line-dark sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <li key={p.title} className="bg-ivory p-6 md:p-8" data-reveal>
              <span className="label text-ink/45">0{i + 1}</span>
              <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/70">{p.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experiencia" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHead kicker="Experiencia" title="Volumen con criterio." aside={`Editando desde ${profile.since} para marcas, agencias y medios.`} />
        <dl className="grid border-t border-line sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="border-b border-line py-7 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0" data-reveal>
              <dd className="text-6xl font-semibold tracking-[-0.06em] md:text-8xl">{s.value}</dd>
              <dt className="mt-2 text-mute">{s.label}</dt>
            </div>
          ))}
        </dl>
        <p className="label mt-8 text-mute" data-reveal>
          Herramientas: {tools.join(" · ")}
        </p>
      </div>
    </section>
  );
}

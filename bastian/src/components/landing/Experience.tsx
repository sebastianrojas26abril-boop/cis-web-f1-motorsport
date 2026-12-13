import { highlights, profile, stats, tools } from "@/data/site";
import { SectionHead } from "@/components/ui";

export function Experience() {
  return (
    <section id="experiencia" className="container-x py-20 md:py-32">
      <SectionHead
        index="01"
        kicker="Experiencia"
        title={<>Volumen y criterio, en la misma mesa de edición.</>}
        aside={`Editando desde ${profile.since}. De la cocina de un restaurante al set de un programa en vivo.`}
      />
      <dl className="grid border-t border-line sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="border-b border-line py-8 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
            <dt className="label text-mute">{s.label}</dt>
            <dd className="mt-3 text-6xl font-semibold tracking-[-0.05em] md:text-7xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-14 grid gap-10 md:grid-cols-12">
        <ul className="grid gap-px overflow-hidden rounded-sm bg-line sm:grid-cols-2 md:col-span-9">
          {highlights.map((h) => (
            <li key={h.title} className="bg-ink p-6 md:bg-[#141414]">
              <p className="font-semibold tracking-tight">{h.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-mute">{h.detail}</p>
            </li>
          ))}
        </ul>
        <div className="md:col-span-3">
          <p className="label mb-4 text-mute">Herramientas</p>
          <ul className="space-y-2 text-lg">
            {tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

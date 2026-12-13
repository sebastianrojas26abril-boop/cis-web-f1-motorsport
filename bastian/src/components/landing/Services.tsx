import { method, services } from "@/data/site";
import { SectionHead } from "@/components/ui";
import { pad2 } from "@/lib/links";

export function Services() {
  return (
    <section id="servicios" className="border-t border-line py-20 md:py-32">
      <div className="container-x">
        <SectionHead
          index="04"
          kicker="Servicios"
          title="Lo que hago por tu marca."
          aside="Producciones especiales se cotizan aparte."
        />
        <ol className="border-t border-line">
          {services.map((s, i) => (
            <li key={s.title} className="grid gap-2 border-b border-line py-7 md:grid-cols-12 md:items-baseline md:gap-8">
              <span className="label text-lime md:col-span-1">{pad2(i + 1)}</span>
              <h3 className="text-2xl font-semibold tracking-[-0.03em] md:col-span-5 md:text-3xl">{s.title}</h3>
              <p className="leading-relaxed text-mute md:col-span-6">{s.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Method() {
  return (
    <section id="metodologia" className="bg-graphite py-20 md:py-32">
      <div className="container-x">
        <SectionHead index="05" kicker="Metodología" title="Seis pasos. Tú solo apruebas." />
        <ol className="grid gap-px overflow-hidden rounded-sm bg-line sm:grid-cols-2 lg:grid-cols-3">
          {method.map((m) => (
            <li key={m.step} className="flex min-h-48 flex-col justify-between bg-graphite p-7">
              <span className="label text-lime">{m.step}</span>
              <div className="mt-10">
                <h3 className="text-xl font-semibold tracking-tight">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{m.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

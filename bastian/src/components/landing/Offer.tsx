import Image from "next/image";
import { method, methodIntro, services } from "@/data/site";
import { SectionHead } from "@/components/ui";

export function Services() {
  return (
    <section id="servicios" className="bg-ivory py-20 text-ink md:py-28">
      <div className="container-x">
        <SectionHead
          light
          kicker="Soluciones"
          title="Soluciones audiovisuales para cada objetivo."
          aside="Producciones especiales se cotizan según alcance."
        />
        <ul className="border-t border-line-dark">
          {services.map((s) => (
            <li key={s.name} className="grid grid-cols-[64px_1fr] items-center gap-4 border-b border-line-dark py-5 md:grid-cols-[96px_1fr_1.2fr] md:gap-8" data-reveal>
              <div className="relative h-20 w-16 overflow-hidden rounded-[4px] bg-ink md:h-28 md:w-24">
                {s.image ? (
                  <Image src={s.image} alt="" fill sizes="96px" className="object-cover" />
                ) : (
                  <span className="label absolute inset-0 grid place-items-center text-lime">IA</span>
                )}
              </div>
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{s.name}</h3>
                <p className="label mt-1 text-ink/50">{s.es}</p>
              </div>
              <p className="col-span-2 leading-relaxed text-ink/75 md:col-span-1 md:text-lg">{s.benefit}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Method() {
  return (
    <section id="metodologia" className="bg-graphite py-20 md:py-28">
      <div className="container-x">
        <SectionHead kicker="Metodología" title="Del objetivo a la entrega." aside={methodIntro} />
        <ol className="grid gap-px overflow-hidden rounded-[4px] bg-line sm:grid-cols-2 lg:grid-cols-3">
          {method.map((m) => (
            <li key={m.step} className="flex min-h-44 flex-col justify-between bg-graphite p-6 md:p-7" data-reveal>
              <span className="label text-lime">{m.step}</span>
              <div className="mt-8">
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{m.name}</h3>
                <p className="mt-2 leading-relaxed text-mute">{m.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

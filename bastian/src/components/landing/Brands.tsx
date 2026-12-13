import { brandGroups } from "@/data/site";
import { SectionHead } from "@/components/ui";

export function Brands() {
  return (
    <section id="marcas" className="bg-ivory py-20 text-ink md:py-32">
      <div className="container-x">
        <SectionHead
          dark={false}
          index="02"
          kicker="Marcas"
          title="Marcas con las que he trabajado."
          aside="Directo y a través de agencias. A la mayoría llegué por referidos."
        />
        <div className="border-t border-line-dark">
          {brandGroups.map((g) => (
            <div key={g.sector} className="grid gap-3 border-b border-line-dark py-6 md:grid-cols-12 md:py-8">
              <p className="label pt-1.5 text-ink/55 md:col-span-3">{g.sector}</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-1 text-2xl font-semibold tracking-[-0.03em] md:col-span-9 md:text-4xl">
                {g.brands.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

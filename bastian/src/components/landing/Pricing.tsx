import { courtesy, currency, featuredLabel, included, plans, terms } from "@/data/site";
import { Icon, SectionHead, btn } from "@/components/ui";
import { mailto, perVideo, whatsappHref } from "@/lib/links";

export function Pricing() {
  return (
    <section id="tarifas" className="py-20 md:py-32">
      <div className="container-x">
        <SectionHead
          index="06"
          kicker={`Tarifario mensual · ${currency}`}
          title="Planes por volumen de videos al mes."
          aside="Todos los planes incluyen el proceso completo, de la idea a la entrega."
        />

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {plans.map((p) => (
            <li
              key={p.name}
              className={`flex flex-col rounded-sm border p-6 ${
                p.featured ? "border-lime bg-lime text-ink" : "border-line bg-[#141414]"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
                {p.featured && <span className="label text-ink/70">{featuredLabel}</span>}
              </div>
              <p className={`mt-1 text-sm ${p.featured ? "text-ink/70" : "text-mute"}`}>{p.videos} videos al mes</p>
              <p className="mt-8 text-5xl font-semibold tracking-[-0.05em]">
                <span className="align-top text-xl">$</span>
                {p.price}
              </p>
              <p className={`label mt-2 ${p.featured ? "text-ink/60" : "text-mute"}`}>
                {currency} / mes · ≈ ${perVideo(p.price, p.videos)} por video
              </p>
              <a
                href={mailto(`Plan ${p.name} — ${p.videos} videos al mes`, `Hola Sebastián, me interesa el plan ${p.name} (${p.videos} videos al mes).`)}
                className={`mt-8 ${p.featured ? btn.dark : btn.ghost}`}
              >
                Elegir {p.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-8 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="label mb-4 text-mute">Incluido en todos los planes</p>
            <ul className="flex flex-wrap gap-2">
              {included.map((i) => (
                <li key={i} className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm">
                  <Icon name="check" className="size-3.5 text-lime" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-mute md:col-span-5">
            <p>
              <span className="text-ivory">Aparte:</span> {terms.extras}
            </p>
            <p>
              <span className="text-ivory">Pago:</span> {terms.payment}
            </p>
          </div>
        </div>

        <Courtesy />
      </div>
    </section>
  );
}

function Courtesy() {
  const wa = whatsappHref(courtesy.message);
  return (
    <div id="cortesia" className="mt-20 grid gap-8 rounded-sm border border-line p-7 md:grid-cols-12 md:items-center md:p-12">
      <div className="md:col-span-8">
        <p className="label mb-4 flex items-center gap-3 text-mute">
          <span className="text-lime">07</span>
          <span className="h-px w-8 bg-line" /> Primer paso
        </p>
        <h3 className="text-3xl font-semibold tracking-[-0.04em] md:text-5xl">{courtesy.title}</h3>
        <p className="mt-4 max-w-xl leading-relaxed text-mute">{courtesy.detail}</p>
      </div>
      <div className="flex flex-col gap-3 md:col-span-4">
        <a href={mailto(courtesy.title, courtesy.message)} className={btn.primary}>
          {courtesy.cta} <Icon name="arrow" />
        </a>
        {wa && (
          <a href={wa} target="_blank" rel="noopener" className={btn.ghost}>
            <Icon name="wa" /> Por WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}

import Image from "next/image";
import { categories, featured, liveSessions, projects, type Project } from "@/data/site";
import { frameSrc, fullSrc, pad2, previewSrc, projectMeta, ytThumb } from "@/lib/links";
import { Icon, Kicker } from "@/components/ui";

/* Galería asimétrica: posición de cada destacado en la cuadrícula.
   Móvil: 2 columnas. Desde tablet: 12 columnas y 18 filas.
   focus = punto de encuadre del fotograma vertical. */
const layout = [
  { cls: "col-[1/3] row-[1/6] md:col-[1/9] md:row-[1/7]", focus: "50% 50%", sizes: "(min-width: 768px) 66vw, 100vw", shape: "Horizontal" },
  { cls: "col-[1/2] row-[6/14] md:col-[9/13] md:row-[1/11]", focus: "50% 40%", sizes: "(min-width: 768px) 33vw, 50vw", shape: "Vertical" },
  { cls: "col-[2/3] row-[6/10] md:col-[1/5] md:row-[7/12]", focus: "50% 62%", sizes: "(min-width: 768px) 33vw, 50vw", shape: "Cuadrado" },
  { cls: "col-[2/3] row-[10/17] md:col-[5/9] md:row-[7/14]", focus: "50% 58%", sizes: "(min-width: 768px) 33vw, 50vw", shape: "Vertical" },
  { cls: "col-[1/2] row-[14/18] md:col-[9/13] md:row-[11/15]", focus: "50% 62%", sizes: "(min-width: 768px) 33vw, 50vw", shape: "Horizontal" },
  { cls: "col-[1/2] row-[18/25] md:col-[1/5] md:row-[12/19]", focus: "50% 45%", sizes: "(min-width: 768px) 33vw, 50vw", shape: "Vertical" },
  { cls: "col-[2/3] row-[17/21] md:col-[5/9] md:row-[14/19]", focus: "50% 45%", sizes: "(min-width: 768px) 33vw, 50vw", shape: "Cuadrado" },
  { cls: "col-[2/3] row-[21/25] md:col-[9/13] md:row-[15/19]", focus: "50% 42%", sizes: "(min-width: 768px) 33vw, 50vw", shape: "Horizontal" },
];

/** Atributos que lee el reproductor (enhance.ts). */
const playAttrs = (p: Project) => ({
  "data-play": "",
  "data-video": fullSrc(p.id),
  "data-poster": frameSrc(p.id),
  "data-title": `${p.brand} — ${p.title}`,
  "data-meta": projectMeta(p),
});

function Tile({ p, i }: { p: Project; i: number }) {
  const l = layout[i];
  return (
    <a
      href={fullSrc(p.id)}
      {...playAttrs(p)}
      data-preview={previewSrc(p.id)}
      data-reveal="clip"
      style={{ ["--d" as string]: `${(i % 3) * 90}ms` }}
      className={`group relative block overflow-hidden bg-carbon ${l.cls}`}
      aria-label={`Reproducir ${p.brand}: ${p.title}`}
    >
      <div data-media className="absolute inset-0">
        <Image
          src={frameSrc(p.id)}
          alt={`${p.brand} — ${p.title}`}
          fill
          sizes={l.sizes}
          style={{ objectPosition: l.focus }}
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-obsidian/85 to-transparent" />
      <span className="mono absolute top-3 left-3 text-pearl/80 md:top-4 md:left-4">{pad2(i + 1)}</span>
      {p.via && (
        <span className="mono absolute top-3 right-3 rounded-full border border-pearl/30 px-2 py-0.5 text-[0.625rem] text-pearl/85 md:top-4 md:right-4">
          Vía agencia
        </span>
      )}
      <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 md:inset-x-5 md:bottom-5">
        <div className="min-w-0">
          <p className="font-display text-lg leading-tight font-medium tracking-[-0.03em] md:text-2xl">{p.brand}</p>
          <p className="mono mt-1 truncate text-[0.625rem] text-pearl/65 md:text-[0.6875rem]">
            {p.title} · {p.role || p.category}
          </p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-pearl text-obsidian transition-colors group-hover:bg-lime md:size-11">
          <Icon name="play" className="size-3.5" />
        </span>
      </div>
    </a>
  );
}

export function Work() {
  const used = categories.filter((c) => projects.some((p) => p.category === c));
  return (
    <section id="trabajo" aria-labelledby="work-title" className="bg-obsidian py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12 md:items-end" data-reveal>
          <div className="md:col-span-8">
            <Kicker index="02">Selected work</Kicker>
            <h2 id="work-title" className="mt-6 text-[2.75rem] leading-[0.92] font-medium tracking-[-0.05em] md:text-[5.5rem]">
              Proyectos reales,
              <br />
              <span className="text-pearl/50">en movimiento.</span>
            </h2>
          </div>
          <p className="max-w-xs leading-relaxed text-mute md:col-span-4 md:justify-self-end">
            {featured.length} piezas destacadas de {projects.length}. Toca cualquiera para verla completa.
          </p>
        </div>

        <div
          data-collection
          className="mt-14 grid auto-rows-[11vw] grid-cols-2 gap-2 md:mt-20 md:auto-rows-[4.6vw] md:grid-cols-12 md:gap-3 2xl:auto-rows-[4.4rem]"
        >
          {featured.map((p, i) => (
            <Tile key={p.id} p={p} i={i} />
          ))}
        </div>

        {/* Archivo completo */}
        <details data-archive className="group/arch mt-16 border-t border-line md:mt-24">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-7 md:py-9">
            <span>
              <span className="mono block text-mute">Archivo</span>
              <span className="mt-2 block font-display text-2xl font-medium tracking-[-0.03em] md:text-4xl">
                Explorar los {projects.length} proyectos
              </span>
            </span>
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong transition-transform duration-500 group-open/arch:rotate-45 md:size-14">
              <Icon name="plus" />
            </span>
          </summary>

          <div data-filters className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-6 md:mx-0 md:flex-wrap md:px-0" role="toolbar" aria-label="Filtrar por categoría">
            {[["all", "Todo", projects.length] as const, ...used.map((c) => [c, c, projects.filter((p) => p.category === c).length] as const)].map(
              ([key, label, n], i) => (
                <button
                  key={key}
                  type="button"
                  data-filter={key}
                  aria-pressed={i === 0}
                  className="mono h-9 shrink-0 rounded-full border border-line px-4 text-pearl/70 transition-colors hover:text-pearl aria-pressed:border-pearl aria-pressed:bg-pearl aria-pressed:text-obsidian"
                >
                  {label} <span className="opacity-50">{n}</span>
                </button>
              ),
            )}
          </div>

          <ol data-collection className="border-t border-line">
            {projects.map((p, i) => (
              <li key={p.id} data-cat={p.category} className="border-b border-line">
                <a
                  href={fullSrc(p.id)}
                  {...playAttrs(p)}
                  data-preview={previewSrc(p.id)}
                  className="group grid grid-cols-[3.25rem_1fr_auto] items-center gap-4 py-3 transition-colors hover:bg-carbon md:grid-cols-[3rem_4rem_1.3fr_1fr_1fr_auto] md:gap-6 md:px-3"
                >
                  <span data-media className="relative block aspect-[3/4] overflow-hidden bg-carbon md:order-2">
                    <Image src={frameSrc(p.id)} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="mono hidden text-dim md:order-1 md:block">{pad2(i + 1)}</span>
                  <span className="min-w-0 md:order-3">
                    <span className="block truncate font-display text-lg font-medium tracking-[-0.02em] md:text-xl">{p.brand}</span>
                    <span className="block truncate text-sm text-mute">{p.title}</span>
                  </span>
                  <span className="mono hidden text-pearl/60 md:order-4 md:block">{p.category}</span>
                  <span className="mono hidden text-pearl/60 md:order-5 md:block">
                    {p.role || "—"}
                    {p.via && <span className="ml-2 text-lime/80">vía agencia</span>}
                  </span>
                  <span className="grid size-9 place-items-center rounded-full border border-line text-pearl/70 transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-obsidian md:order-6">
                    <Icon name="play" className="size-3" />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </details>

        {/* Música y eventos en vivo */}
        <div className="mt-20 md:mt-28">
          <p className="mono text-mute">En vivo · música y eventos</p>
          <ul data-collection className="mt-6 grid gap-3 md:grid-cols-12">
            {liveSessions.map((v, i) => (
              <li key={v.yt} className={i === 0 ? "md:col-span-6" : "md:col-span-3"} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <a
                  href={`https://www.youtube.com/watch?v=${v.yt}`}
                  data-play
                  data-yt={v.yt}
                  data-title={v.title}
                  data-meta={`${v.brand} · YouTube`}
                  className="group block"
                >
                  <span className={`relative block overflow-hidden bg-carbon ${i === 0 ? "aspect-video" : "aspect-video md:aspect-[4/5]"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ytThumb(v.yt)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full scale-[1.34] object-cover opacity-80 transition-opacity group-hover:opacity-100"
                    />
                    <span className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-full bg-pearl text-obsidian group-hover:bg-lime">
                      <Icon name="play" className="size-3.5" />
                    </span>
                  </span>
                  <span className="mt-3 block font-display text-lg font-medium tracking-[-0.02em]">{v.title}</span>
                  <span className="mono mt-1 block text-mute">{v.brand}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

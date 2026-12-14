import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer, Nav, Player } from "@/components/landing/Chrome";
import { Enhance } from "@/components/landing/Enhance";
import { External, Icon, btn } from "@/components/ui";
import { liveSessions, projects, results, sectors, showreel, type Project, type Sector } from "@/data/site";
import { brandLabel, frameSrc, fullSrc, meetingHref, pad2, previewSrc, projectMeta, sectorHref, ytThumb } from "@/lib/links";

export const metadata: Metadata = {
  title: "Portafolio por sectores — Bastian.",
  description: "Proyectos audiovisuales de Sebastián Rojas por industria: automotriz, fitness y deportes, gastronomía, creadores y medios, producto, lifestyle y eventos.",
  alternates: { canonical: "/trabajos" },
};

/* Portafolio secundario: todos los proyectos, por sector.
   El sector va en la URL (/trabajos?sector=automotriz): el filtro se
   comparte, se guarda en favoritos y funciona sin JavaScript. */

const countOf = (s: Sector) => projects.filter((p) => p.category === s.name).length + (s.slug === "eventos-y-musica" ? liveSessions.length : 0);

function Tile({ p }: { p: Project }) {
  return (
    <li>
      <a
        href={fullSrc(p.id)}
        data-play
        data-video={fullSrc(p.id)}
        data-poster={frameSrc(p.id)}
        data-title={`${p.brand} — ${p.title}`}
        data-meta={projectMeta(p)}
        data-preview={previewSrc(p.id)}
        className="group block"
        aria-label={`Reproducir ${p.brand}: ${p.title}`}
      >
        <span data-media className="relative block aspect-[9/14] overflow-hidden bg-carbon">
          <Image
            src={frameSrc(p.id)}
            alt=""
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 768px) 25vw, 50vw"
            className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-[1.04]"
          />
          <span className="absolute bottom-3 left-3 grid size-9 place-items-center rounded-full bg-pearl text-obsidian transition-colors group-hover:bg-lime">
            <Icon name="play" className="size-3.5" />
          </span>
        </span>
        <span className="mt-3 block font-display text-lg leading-tight font-medium tracking-[-0.02em]">{p.brand}</span>
        <span className="block text-[0.9375rem] text-pearl/78 md:text-sm">{p.title}</span>
        <span className="mono mt-1 block text-[0.6875rem] text-mute">{projectMeta(p)}</span>
      </a>
    </li>
  );
}

function SectorSection({ s, i }: { s: Sector; i: number }) {
  const list = projects.filter((p) => p.category === s.name);
  const res = results.filter((r) => r.sector === s.slug);
  const live = s.slug === "eventos-y-musica" ? liveSessions : [];
  return (
    <section id={s.slug} aria-labelledby={`t-${s.slug}`} className="border-t border-line pt-10 md:pt-14">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div>
          <p className="mono text-lime">
            {pad2(i + 1)} <span className="text-dim">/ {pad2(sectors.length)}</span>
          </p>
          <h2 id={`t-${s.slug}`} className="mt-3 font-display text-[2.6rem] leading-[0.9] font-semibold tracking-[-0.055em] md:text-[4.4rem]">
            {s.name}
          </h2>
        </div>
        <p className="mono text-mute">{s.brands.map(brandLabel).join(" · ")}</p>
      </div>

      {res.map((r) => (
        <div key={r.brand} className="mt-10 grid items-center gap-6 bg-carbon p-5 md:grid-cols-12 md:gap-10 md:p-8">
          <div className="relative aspect-[4/5] w-40 overflow-hidden md:col-span-3 md:w-full">
            <Image src={r.image} alt={`Captura publicada de ${r.brand}`} fill sizes="(min-width: 768px) 22vw, 160px" className="object-cover" />
          </div>
          <div className="md:col-span-9">
            <p className="mono text-mute">
              Resultado verificable · {r.brand} — {r.program}
            </p>
            <p className="mt-3 font-display text-[3.2rem] leading-none font-semibold tracking-[-0.06em] text-lime md:text-[5.5rem]">{r.metric.value}</p>
            <p className="mono mt-2 text-pearl/78">{r.metric.label}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-pearl/80">{r.work}</p>
            <p className="mt-2 max-w-xl text-[0.9375rem] text-pearl/78 md:text-sm">{r.credit}</p>
            {r.link && (
              <External href={r.link} className="mono mt-4 inline-flex items-center gap-2 text-pearl hover:text-lime">
                Ver publicación original ↗
              </External>
            )}
          </div>
        </div>
      ))}

      {list.length > 0 && (
        <ul data-collection className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 lg:grid-cols-5">
          {list.map((p) => (
            <Tile key={p.id} p={p} />
          ))}
        </ul>
      )}

      {live.length > 0 && (
        <ul data-collection className="mt-10 grid gap-x-3 gap-y-8 md:grid-cols-3">
          {live.map((v) => (
            <li key={v.yt}>
              <a href={`https://www.youtube.com/watch?v=${v.yt}`} data-play data-yt={v.yt} data-title={v.title} data-meta={`${v.brand} · YouTube`} className="group block">
                <span className="relative block aspect-video overflow-hidden bg-carbon">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ytThumb(v.yt)} alt="" loading="lazy" className="h-full w-full scale-[1.34] object-cover opacity-85 transition-opacity group-hover:opacity-100" />
                  <span className="absolute bottom-3 left-3 grid size-9 place-items-center rounded-full bg-pearl text-obsidian group-hover:bg-lime">
                    <Icon name="play" className="size-3.5" />
                  </span>
                </span>
                <span className="mt-3 block font-display text-lg font-medium tracking-[-0.02em]">{v.title}</span>
                <span className="mono mt-1 block text-[0.6875rem] text-mute">{v.brand} · música en vivo</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default async function Trabajos({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const q = (await searchParams).sector;
  const active = sectors.find((s) => s.slug === (Array.isArray(q) ? q[0] : q));
  const shown = active ? [active] : [...sectors];
  const total = projects.length + liveSessions.length;

  return (
    <>
      <Nav />
      <main className="bg-obsidian pt-24 md:pt-32">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="mono text-mute">
                <Link href="/" className="hover:text-pearl">
                  Bastian.
                </Link>{" "}
                / Portafolio
              </p>
              <h1 className="mt-5 font-display text-[3.4rem] leading-[0.86] font-semibold tracking-[-0.065em] md:text-[7.5rem]">
                Trabajos<span className="text-lime">.</span>
              </h1>
            </div>
            <div className="md:col-span-4 md:justify-self-end">
              <button
                type="button"
                data-play
                data-video={showreel.src}
                data-poster={showreel.poster}
                data-title="Showreel"
                data-meta={`${showreel.seconds} s · proyectos reales`}
                className="group inline-flex items-center gap-3 font-medium transition-colors hover:text-lime"
              >
                <span className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors group-hover:border-lime">
                  <Icon name="play" className="size-3.5" />
                </span>
                Ver showreel · {showreel.seconds} s
              </button>
            </div>
          </div>
        </div>

        {/* Filtro por sector: enlaces reales, persistentes en la URL */}
        <nav aria-label="Sectores" className="sticky top-14 z-30 mt-10 bg-obsidian/95 py-3 md:top-16 md:mt-14">
          <ul className="container-x no-scrollbar flex gap-2 overflow-x-auto md:flex-wrap">
            <li className="shrink-0">
              <Link
                href={sectorHref()}
                aria-current={!active ? "page" : undefined}
                className="mono flex h-9 items-center rounded-full border border-line px-4 text-pearl/78 hover:text-pearl aria-[current]:border-pearl aria-[current]:bg-pearl aria-[current]:text-obsidian"
              >
                Todos <span className="ml-1.5 opacity-50">{total}</span>
              </Link>
            </li>
            {sectors.map((s) => (
              <li key={s.slug} className="shrink-0">
                <Link
                  href={sectorHref(s.slug)}
                  aria-current={active?.slug === s.slug ? "page" : undefined}
                  className="mono flex h-9 items-center rounded-full border border-line px-4 text-pearl/78 hover:text-pearl aria-[current]:border-lime aria-[current]:bg-lime aria-[current]:text-obsidian"
                >
                  {s.name} <span className="ml-1.5 opacity-50">{countOf(s)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-x space-y-20 pt-10 pb-24 md:space-y-28 md:pt-14 md:pb-32">
          {shown.map((s) => (
            <SectorSection key={s.slug} s={s} i={sectors.indexOf(s)} />
          ))}

          <div className="flex flex-col gap-6 border-t border-line pt-10 md:flex-row md:items-end md:justify-between">
            <p className="font-display text-3xl leading-tight font-medium tracking-[-0.04em] md:text-5xl">
              ¿Algo así para tu marca<span className="text-lime">?</span>
            </p>
            <div className="flex flex-wrap items-center gap-5">
              {active && (
                <Link href={sectorHref()} className="mono text-pearl/78 hover:text-pearl">
                  Ver todos los sectores
                </Link>
              )}
              <External href={meetingHref()} className={btn.lime}>
                Agendar una reunión <Icon name="arrow" />
              </External>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <Player />
      <Enhance />
    </>
  );
}

import { heroLoops, profile, showreel } from "@/data/site";
import { meetingHref } from "@/lib/links";
import { External, Icon, btn } from "@/components/ui";

const links = [
  ["Trabajo", "#trabajo"],
  ["Showreel", "#showreel"],
  ["Servicios", "#servicios"],
  ["Planes", "#planes"],
  ["Contacto", "#contacto"],
] as const;

export function Nav() {
  return (
    <header
      data-nav
      className="fixed inset-x-0 top-0 z-40 border-b border-transparent transition-colors duration-500 data-[scrolled]:border-line data-[scrolled]:bg-obsidian/92"
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <a href="#top" className="font-display text-xl font-semibold tracking-[-0.04em]" aria-label="Bastian, inicio">
          Bastian<span className="text-lime">.</span>
        </a>
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="mono text-pearl/70 transition-colors hover:text-pearl">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <External
          href={meetingHref()}
          className="group inline-flex h-9 items-center gap-2.5 rounded-full border border-line-strong px-4 text-[0.8125rem] font-medium transition-colors hover:border-lime hover:bg-lime hover:text-obsidian"
        >
          <span className="size-1.5 rounded-full bg-lime group-hover:bg-obsidian" />
          <span className="sm:hidden">Reunión</span>
          <span className="hidden sm:inline">Agendar reunión</span>
        </External>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-obsidian">
      {/* Fondo: loops de proyectos reales. 1 panel en móvil, 2 en tablet, 3 en escritorio. */}
      <div className="absolute inset-0 -z-10 grid grid-cols-1 gap-[2px] md:grid-cols-2 lg:grid-cols-3" aria-hidden>
        {heroLoops.map((l, i) => (
          <div key={l.src} className={`relative overflow-hidden bg-carbon ${i === 1 ? "hidden md:block" : i === 2 ? "hidden lg:block" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={l.poster} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority={i === 0 ? "high" : "auto"} />
            <video
              data-hero
              data-src={l.src}
              muted
              loop
              playsInline
              preload="none"
              poster={l.poster}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-1000 data-[on]:opacity-100"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-obsidian/55" />
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />
      </div>

      <div className="container-x flex flex-1 flex-col pt-24 pb-8 md:pt-28 md:pb-10">
        <div className="mono flex flex-wrap items-start justify-between gap-x-6 gap-y-1 text-pearl/75">
          <p className="rise">
            Bastian<span className="text-lime">.</span> — {profile.studio}
          </p>
          <p className="rise" style={{ ["--d" as string]: "80ms" }}>
            {profile.city.replace("Perú", "Perú.")}
          </p>
        </div>

        <div className="mt-auto pt-16">
          <h1 className="text-[2.6rem] leading-[0.9] font-medium tracking-[-0.055em] min-[400px]:text-[2.95rem] sm:text-[5.5rem] lg:text-[7.4rem] xl:text-[8.6rem]">
            <span className="rise block" style={{ ["--d" as string]: "120ms" }}>
              {profile.slogan[0]}
            </span>
            <span className="rise block text-pearl/55" style={{ ["--d" as string]: "220ms" }}>
              {profile.slogan[1].replace(/\.$/, "")}
              <span className="text-lime">.</span>
            </span>
          </h1>

          <div className="mt-8 grid gap-7 md:mt-10 md:grid-cols-12 md:items-end">
            <p className="rise max-w-md text-[1.0625rem] leading-relaxed text-pearl/80 md:col-span-5 md:text-lg" style={{ ["--d" as string]: "320ms" }}>
              {profile.heroLine}
            </p>
            <div className="rise flex flex-wrap items-center gap-3 md:col-span-7 md:justify-end" style={{ ["--d" as string]: "400ms" }}>
              <a href="#trabajo" className={btn.lime}>
                Explorar trabajos <Icon name="arrowDown" />
              </a>
              <button
                type="button"
                data-play
                data-video={showreel.src}
                data-poster={showreel.poster}
                data-title="Showreel"
                data-meta={`${showreel.seconds} s · proyectos reales`}
                className="inline-flex h-12 items-center gap-3 rounded-full pr-5 pl-1.5 text-[0.9375rem] font-medium text-pearl transition-colors hover:text-lime"
              >
                <span className="grid size-9 place-items-center rounded-full border border-line-strong">
                  <Icon name="play" className="size-3.5" />
                </span>
                Reproducir showreel
              </button>
            </div>
          </div>

          <p className="mono mt-10 hidden border-t border-line pt-4 text-dim md:block">
            En pantalla: F1 Motorsport · Sun Warriors · Timbó · Artseven · FUSO
          </p>
        </div>
      </div>
    </section>
  );
}

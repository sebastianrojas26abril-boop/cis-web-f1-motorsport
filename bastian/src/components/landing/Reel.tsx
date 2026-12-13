import { showreel } from "@/data/site";
import { Icon, Kicker } from "@/components/ui";

const reelBrands = ["F1 Motorsport", "Sun Warriors", "Mitsubishi", "FUSO", "Timbó", "Qchurros", "Decantorino", "Artseven", "Travex", "Costagas"];

/** Esquinas de visor de cámara alrededor del reproductor. */
function Corners() {
  const c = "absolute size-5 border-lime";
  return (
    <span aria-hidden className="pointer-events-none">
      <span className={`${c} -top-3 -left-3 border-t border-l`} />
      <span className={`${c} -top-3 -right-3 border-t border-r`} />
      <span className={`${c} -bottom-3 -left-3 border-b border-l`} />
      <span className={`${c} -right-3 -bottom-3 border-r border-b`} />
    </span>
  );
}

export function Reel() {
  return (
    <section id="showreel" aria-labelledby="reel-title" className="relative overflow-hidden bg-carbon py-24 md:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5" data-reveal>
          <Kicker index="01">Showreel</Kicker>
          <h2 id="reel-title" className="mt-6 text-[2.6rem] leading-[0.95] font-medium tracking-[-0.045em] md:text-7xl">
            {showreel.seconds} segundos
            <br />
            <span className="text-pearl/50">de trabajo real.</span>
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-mute">
            Automotriz, fitness, gastronomía, experiencias y eventos, en el ritmo con el que se consumen hoy.
          </p>
          <ul className="mono mt-10 flex max-w-md flex-wrap gap-x-3 gap-y-2 text-pearl/60">
            {reelBrands.map((b, i) => (
              <li key={b}>
                {b}
                {i < reelBrands.length - 1 && <span className="ml-3 text-dim">/</span>}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 lg:flex lg:justify-end" data-reveal style={{ ["--d" as string]: "120ms" }}>
          <div data-reel data-state="idle" className="group/reel relative mx-auto w-full max-w-[400px] lg:mx-0 lg:mr-10">
            <div className="relative">
              <Corners />
              <div className="relative aspect-[9/16] overflow-hidden bg-obsidian">
                <video
                  data-src={showreel.src}
                  poster={showreel.poster}
                  playsInline
                  muted
                  preload="none"
                  className="h-full w-full cursor-pointer object-cover"
                  aria-label="Showreel de Bastian con proyectos reales"
                />
                <button
                  type="button"
                  data-reel-toggle
                  aria-label="Reproducir o pausar el showreel"
                  className="absolute inset-0 grid place-items-center bg-obsidian/30 transition-opacity group-data-[state=playing]/reel:pointer-events-none group-data-[state=playing]/reel:opacity-0"
                >
                  <span className="flex items-center gap-3 rounded-full bg-lime px-6 py-3.5 font-medium text-obsidian">
                    <Icon name="play" /> Reproducir
                  </span>
                </button>
              </div>
            </div>
            <div className="mono mt-6 flex items-center gap-4 text-pearl/70">
              <button
                type="button"
                data-reel-toggle
                className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong hover:border-pearl"
                aria-label="Reproducir o pausar"
              >
                <span className="group-data-[state=playing]/reel:hidden">
                  <Icon name="play" className="size-3" />
                </span>
                <span className="hidden group-data-[state=playing]/reel:block">
                  <Icon name="pause" className="size-3" />
                </span>
              </button>
              <div data-reel-track className="relative h-6 flex-1 cursor-pointer" role="presentation">
                <span className="absolute inset-x-0 top-1/2 h-px bg-line-strong" />
                <span data-reel-bar className="absolute inset-x-0 top-1/2 h-px origin-left scale-x-0 bg-lime" />
              </div>
              <span className="tabular-nums">
                <span data-reel-time>00:00</span> / 00:{showreel.seconds}
              </span>
              <button
                type="button"
                data-reel-fs
                aria-label="Pantalla completa"
                className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong hover:border-pearl"
              >
                <Icon name="expand" className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { liveSessions, projects, sectors, type Sector } from "@/data/site";
import { brandLabel, pad2, sectorHref } from "@/lib/links";
import { Icon, Kicker } from "@/components/ui";

/* Composiciones de collage. Todos los fotogramas son verticales (9:16,
   de reels), así que cada pieza conserva ese formato y se muestra
   completa, sin recortes. Cada pieza se define por su posición (l, t) y
   su ancho (w), en % de la caja; la altura la da la proporción 9:16.
   Con la proporción de la caja (A = ancho/alto), la altura de una pieza
   en % del alto es w × 16/9 × A: los valores están elegidos para que
   todo quepa. A y B se alternan junto al texto; C es la fila ancha bajo
   el título (desde tablet; en el móvil usa A). */
type Piece = { l: number; t: number; w: number; r?: number; frame?: boolean; tape?: boolean };
type Composition = { box: string; sizes: [string, string]; pieces: Piece[] };
const compositions: Composition[] = [
  {
    box: "aspect-[5/4]",
    sizes: ["(min-width: 768px) 24vw, 42vw", "(min-width: 768px) 18vw, 32vw"],
    pieces: [
      { l: 2, t: 2, w: 40 },
      { l: 37, t: 14, w: 31, r: 4, frame: true, tape: true },
      { l: 70, t: 38, w: 26, r: -5, frame: true },
    ],
  },
  {
    box: "aspect-[5/4]",
    sizes: ["(min-width: 768px) 24vw, 42vw", "(min-width: 768px) 18vw, 32vw"],
    pieces: [
      { l: 31, t: 4, w: 40 },
      { l: 3, t: 32, w: 28, r: -4, frame: true },
      { l: 72, t: 2, w: 25, r: 5, frame: true, tape: true },
    ],
  },
  {
    box: "aspect-[2/1]",
    sizes: ["(min-width: 768px) 26vw, 40vw", "(min-width: 768px) 24vw, 36vw"],
    pieces: [
      { l: 6, t: 18, w: 22, r: -2 },
      { l: 36, t: 2, w: 25, frame: true, tape: true },
      { l: 69, t: 12, w: 22, r: 3, frame: true },
    ],
  },
];

function Collage({ s, c }: { s: Sector; c: Composition }) {
  return (
    <div className={`relative ${c.box}`}>
      {c.pieces.map((p, i) => (
        <div
          key={i}
          className={`absolute aspect-[9/16] transition-transform duration-[1.2s] ease-[var(--ease-cine)] ${i === 0 ? "group-hover:scale-[1.025]" : "group-hover:-translate-y-1.5"}`}
          style={{ left: `${p.l}%`, top: `${p.t}%`, width: `${p.w}%`, rotate: p.r ? `${p.r}deg` : undefined, zIndex: i }}
        >
          <div
            className={`relative h-full w-full overflow-hidden bg-graphite ${
              p.frame ? "border-[5px] border-pearl shadow-[0_24px_40px_-24px_rgb(8_9_11/0.6)] md:border-8" : "shadow-[0_30px_50px_-30px_rgb(8_9_11/0.55)]"
            }`}
          >
            <Image src={s.images[i]} alt="" fill sizes={c.sizes[i === 0 ? 0 : 1]} className="object-cover" style={{ objectPosition: "50% 30%" }} />
          </div>
          {p.tape && <span aria-hidden className="absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 rotate-[-8deg] bg-lime/90 md:h-6 md:w-20" />}
        </div>
      ))}
    </div>
  );
}

function SectorBlock({ s, i }: { s: Sector; i: number }) {
  const v = i % 3;
  const count = projects.filter((p) => p.category === s.name).length + (s.slug === "eventos-y-musica" ? liveSessions.length : 0);
  const head = (
    <div className="flex items-baseline gap-3">
      <span className="mono text-obsidian/62">
        {pad2(i + 1)} / {pad2(sectors.length)}
      </span>
      <span className="mono text-obsidian/62">· {count} {count === 1 ? "pieza" : "piezas"}</span>
    </div>
  );
  const brandsLine = <p className="mt-3 text-base text-obsidian/70 md:text-[0.95rem]">{s.brands.map(brandLabel).join(" · ")}</p>;
  const more = (
    <span className="mt-6 inline-flex items-center gap-3 font-medium">
      <span className="grid size-10 place-items-center rounded-full bg-obsidian text-pearl transition-colors group-hover:bg-lime group-hover:text-obsidian">
        <Icon name="arrow" className="size-4" />
      </span>
      Ver trabajos
    </span>
  );

  if (v === 2) {
    return (
      <Link href={sectorHref(s.slug)} className="group block" aria-label={`Ver trabajos de ${s.name}`} data-reveal>
        <h3 className="relative z-10 -mb-[0.12em] max-w-[62%] font-display text-[11vw] leading-[0.88] font-semibold tracking-[-0.06em] md:max-w-[44%] md:text-[5.6vw] 2xl:text-[5rem]">
          {s.name}
        </h3>
        <div className="md:hidden">
          <Collage s={s} c={compositions[0]} />
        </div>
        <div className="hidden md:block">
          <Collage s={s} c={compositions[2]} />
        </div>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <div>
            {head}
            {brandsLine}
          </div>
          {more}
        </div>
      </Link>
    );
  }

  return (
    <Link href={sectorHref(s.slug)} className="group grid items-center gap-7 md:grid-cols-12 md:gap-10" aria-label={`Ver trabajos de ${s.name}`} data-reveal>
      <div className={v === 0 ? "md:col-span-7" : "md:col-span-7 md:col-start-6 md:row-start-1"}>
        <Collage s={s} c={compositions[v]} />
      </div>
      <div className={v === 0 ? "md:col-span-4 md:col-start-9" : "md:col-span-4 md:col-start-1 md:row-start-1"}>
        {head}
        <h3 className="mt-3 font-display text-[2.7rem] leading-[0.9] font-semibold tracking-[-0.055em] md:text-[4.4vw] 2xl:text-[4.6rem]">{s.name}</h3>
        {brandsLine}
        {more}
      </div>
    </Link>
  );
}

export function Universe() {
  return (
    <section id="universo" aria-labelledby="universe-title" className="relative bg-pearl py-24 text-obsidian md:py-36">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-12 md:items-end" data-reveal>
          <div className="md:col-span-9">
            <Kicker index="02" dark>
              Mi universo creativo
            </Kicker>
            <h2 id="universe-title" className="mt-6 text-[2.9rem] leading-[0.9] font-semibold tracking-[-0.06em] md:text-[6.4rem]">
              Diferentes industrias.
              <br />
              <span className="text-obsidian/35">Una visión creativa.</span>
            </h2>
          </div>
          <p className="mono text-obsidian/62 md:col-span-3 md:justify-self-end md:text-right">
            {sectors.length} sectores · {projects.length + liveSessions.length} piezas
          </p>
        </div>

        <div className="mt-20 space-y-[5.1rem] md:mt-28 md:space-y-[7.65rem]">
          {sectors.map((s, i) => (
            <SectorBlock key={s.slug} s={s} i={i} />
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-obsidian/15 pt-6 md:mt-28 md:flex-row md:items-center md:justify-between">
          <p className="mono text-obsidian/62">* A través de Raw Creative Studio</p>
          <Link href={sectorHref()} className="mono inline-flex items-center gap-2 text-obsidian hover:underline">
            Ver portafolio completo <Icon name="arrow" className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

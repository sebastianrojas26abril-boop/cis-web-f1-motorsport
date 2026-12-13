import Image from "next/image";
import Link from "next/link";
import { liveSessions, projects, sectors, type Sector } from "@/data/site";
import { brandLabel, pad2, sectorHref } from "@/lib/links";
import { Icon, Kicker } from "@/components/ui";

/* Tres composiciones de collage que se alternan (A, B, C) para que
   ningún sector se vea igual al anterior. Cada pieza: posición y tamaño
   en % de la caja, giro y si lleva marco de papel. */
type Piece = { l: number; t: number; w: number; h: number; r?: number; frame?: boolean; tape?: boolean };
const compositions: { box: string; pieces: Piece[] }[] = [
  {
    box: "aspect-[4/3] md:aspect-[7/5]",
    pieces: [
      { l: 0, t: 0, w: 70, h: 86 },
      { l: 56, t: 30, w: 40, h: 66, r: 4, frame: true, tape: true },
      { l: 6, t: 66, w: 22, h: 32, r: -6, frame: true },
    ],
  },
  {
    box: "aspect-[4/3] md:aspect-[6/5]",
    pieces: [
      { l: 30, t: 0, w: 50, h: 100 },
      { l: 0, t: 44, w: 44, h: 50, r: -3, frame: true },
      { l: 72, t: 8, w: 26, h: 34, r: 6, frame: true, tape: true },
    ],
  },
  {
    box: "aspect-[16/10] md:aspect-[21/8]",
    pieces: [
      { l: 0, t: 22, w: 40, h: 78 },
      { l: 42, t: 12, w: 24, h: 88, frame: true },
      { l: 68, t: 0, w: 32, h: 100, r: 2 },
    ],
  },
];

function Collage({ s, v }: { s: Sector; v: number }) {
  const c = compositions[v];
  return (
    <div className={`relative ${c.box}`}>
      {c.pieces.map((p, i) => (
        <div
          key={i}
          className={`absolute transition-transform duration-[1.2s] ease-[var(--ease-cine)] ${i === 0 ? "group-hover:scale-[1.025]" : "group-hover:-translate-y-1.5"}`}
          style={{ left: `${p.l}%`, top: `${p.t}%`, width: `${p.w}%`, height: `${p.h}%`, rotate: p.r ? `${p.r}deg` : undefined, zIndex: i }}
        >
          <div className={`relative h-full w-full overflow-hidden bg-graphite ${p.frame ? "border-[5px] border-pearl shadow-[0_24px_40px_-24px_rgb(8_9_11/0.6)] md:border-8" : ""}`}>
            <Image
              src={s.images[i]}
              alt=""
              fill
              sizes={i === 0 ? "(min-width: 768px) 45vw, 70vw" : "(min-width: 768px) 22vw, 40vw"}
              className="object-cover"
              style={{ objectPosition: "50% 38%" }}
            />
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
      <span className="mono text-obsidian/45">
        {pad2(i + 1)} / {pad2(sectors.length)}
      </span>
      <span className="mono text-obsidian/45">· {count} {count === 1 ? "pieza" : "piezas"}</span>
    </div>
  );
  const brandsLine = <p className="mt-3 text-[0.95rem] text-obsidian/60">{s.brands.map(brandLabel).join(" · ")}</p>;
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
        <Collage s={s} v={v} />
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
        <Collage s={s} v={v} />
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
          <p className="mono text-obsidian/50 md:col-span-3 md:justify-self-end md:text-right">
            {sectors.length} sectores · {projects.length + liveSessions.length} piezas
          </p>
        </div>

        <div className="mt-20 space-y-24 md:mt-28 md:space-y-36">
          {sectors.map((s, i) => (
            <SectorBlock key={s.slug} s={s} i={i} />
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-obsidian/15 pt-6 md:mt-28 md:flex-row md:items-center md:justify-between">
          <p className="mono text-obsidian/50">* A través de Raw Creative Studio</p>
          <Link href={sectorHref()} className="mono inline-flex items-center gap-2 text-obsidian hover:underline">
            Ver portafolio completo <Icon name="arrow" className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

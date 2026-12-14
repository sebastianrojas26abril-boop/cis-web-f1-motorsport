import Image from "next/image";
import { profile, stats } from "@/data/site";
import { Icon, btn } from "@/components/ui";

/* Retrato del hero.
   Con profile.photo: la fotografía real, recortada y montada como collage.
   Sin foto: composición tipográfica (no se inventa ninguna fotografía) y
   el mismo espacio queda listo para el retrato. */
function Portrait() {
  return (
    <div className="relative aspect-square w-full rotate-[3deg] md:aspect-[4/5]">
      <div className="absolute inset-0 overflow-hidden bg-lime text-obsidian [container-type:inline-size]">
        {profile.photo ? (
          <Image src={profile.photo} alt={`Retrato de ${profile.name}`} fill priority sizes="(min-width: 768px) 28vw, 34vw" className="object-cover" />
        ) : (
          <>
            <span aria-hidden className="absolute -bottom-[16cqw] -left-[4cqw] font-display text-[118cqw] leading-none font-semibold tracking-[-0.08em]">
              B
            </span>
            <span aria-hidden className="absolute top-[7cqw] right-[8cqw] font-display text-[30cqw] leading-none font-semibold">
              .
            </span>
          </>
        )}
        <span className="mono absolute top-[7cqw] left-[7cqw] text-[max(0.5rem,5cqw)] text-obsidian/78">S.R. — 2026</span>
      </div>
      {/* Cinta adhesiva del collage */}
      <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-6 bg-pearl/85 md:-top-4 md:h-8 md:w-28" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-obsidian pt-20 md:pt-24">
      <div className="container-x">
        <div className="mono rise flex items-start justify-between gap-6 text-pearl/68">
          <p>Portafolio · 2026</p>
          <p className="text-right">
            Realizador audiovisual
            <br className="md:hidden" /> <span className="hidden md:inline">·</span> Editor de video
          </p>
        </div>

        <div className="relative mt-8 md:mt-12">
          <h1 className="relative z-10 font-display text-[17vw] leading-[0.84] font-semibold tracking-[-0.065em] uppercase md:text-[13.6vw] 2xl:text-[12.6rem]">
            <span className="rise block" style={{ ["--d" as string]: "60ms" }}>
              {profile.hello[0]}
            </span>
            <span className="rise block" style={{ ["--d" as string]: "140ms" }}>
              Soy
            </span>
            <span className="rise block" style={{ ["--d" as string]: "220ms" }}>
              Bastian<span className="text-lime">.</span>
            </span>
          </h1>

          <div className="rise absolute top-[1vw] right-0 w-[27vw] md:top-[1vw] md:right-[2%] md:w-[22vw] 2xl:w-[20rem]" style={{ ["--d" as string]: "320ms" }}>
            <Portrait />
          </div>
        </div>

        <div className="mt-10 grid gap-8 pb-14 md:mt-16 md:grid-cols-12 md:items-end md:pb-20">
          <p className="rise font-display text-[2rem] leading-[0.98] font-medium tracking-[-0.045em] md:col-span-6 md:text-[3.6rem]" style={{ ["--d" as string]: "360ms" }}>
            {profile.slogan[0]}
            <br />
            <span className="text-pearl/45">{profile.slogan[1]}</span>
          </p>
          <div className="rise md:col-span-5 md:col-start-8" style={{ ["--d" as string]: "440ms" }}>
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-pearl/80">{profile.intro}</p>
            <p className="mono mt-4 text-pearl/65">
              {profile.name} · {profile.city}.
            </p>
            <a href="#universo" className={`${btn.lime} mt-7`}>
              Conoce mi trabajo <Icon name="arrowDown" />
            </a>
          </div>
        </div>
      </div>

      {/* Métricas: banda lima */}
      <div className="bg-lime text-obsidian">
        <dl className="container-x grid grid-cols-3 divide-x divide-obsidian/15">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-6 md:py-10 ${i ? "pl-3 md:pl-8" : "pr-3"}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display text-[8.6vw] leading-none font-semibold tracking-[-0.06em] md:text-[6.2vw] 2xl:text-[5.5rem]">
                  {s.value}
                </span>
                <span className="mono mt-2 block text-[0.6875rem] leading-snug text-obsidian/78 md:mt-3 md:text-[0.6875rem]">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

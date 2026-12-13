import Image from "next/image";
import { contact, dossier, profile, projects } from "@/data/site";
import { meetingHref } from "@/lib/links";
import { Icon, btn } from "@/components/ui";
import { Reel } from "./Reel";

export function Hero() {
  const reels = projects.slice(0, 4);
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-x grid gap-10 pt-10 pb-14 md:grid-cols-12 md:gap-8 md:pt-20 md:pb-24">
        <div className="flex flex-col justify-between md:col-span-7">
          <div>
            <p className="label mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-mute">
              <span className="inline-block size-2 rounded-full bg-lime" aria-hidden />
              {profile.role} <span className="text-ivory/30">/</span> {profile.city}
            </p>
            <h1 className="text-[3.1rem] leading-[0.95] font-semibold tracking-[-0.05em] text-balance sm:text-7xl lg:text-[5.25rem] xl:text-[6rem]">
              Imagen de cine.
              <br />
              <span className="text-mute">Ritmo de redes.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/80">{profile.intro}</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={meetingHref()} className={btn.primary}>
              <Icon name="meet" /> Agendar reunión
            </a>
            <a href="#trabajos" className={btn.ghost}>
              Ver trabajos <Icon name="arrow" />
            </a>
            <a href={dossier.pdfWithPrices} download className={btn.ghost}>
              <Icon name="download" /> Descargar dossier
            </a>
          </div>
        </div>

        <figure className="relative md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-graphite">
            <Image
              src={profile.portrait}
              alt={`${profile.name}, ${profile.alias}`}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
            <Frame />
          </div>
          <figcaption className="label mt-3 flex justify-between text-mute">
            <span>
              {profile.name} · {profile.alias}
            </span>
            <a href={contact.instagramUrl} className="hover:text-ivory">
              {contact.instagramUser}
            </a>
          </figcaption>
        </figure>
      </div>

      {/* Tira de trabajos reales */}
      <div className="border-y border-line">
        <div className="container-x flex snap-x gap-3 overflow-x-auto py-6 [scrollbar-width:none] md:grid md:grid-cols-4 md:gap-4 md:overflow-visible">
          {reels.map((p) => (
            <a
              key={p.id}
              href="#trabajos"
              className="relative aspect-[9/16] w-[42vw] shrink-0 snap-start overflow-hidden rounded-sm bg-graphite md:w-auto"
            >
              <Reel id={p.id} alt={`${p.brand} — ${p.title}`} />
              <span className="label absolute bottom-3 left-3 text-ivory drop-shadow">{p.brand}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Esquinas de visor de cámara. */
export function Frame({ color = "border-ivory/70" }: { color?: string }) {
  const c = `absolute size-5 ${color}`;
  return (
    <div className="pointer-events-none absolute inset-4" aria-hidden>
      <span className={`${c} top-0 left-0 border-t border-l`} />
      <span className={`${c} top-0 right-0 border-t border-r`} />
      <span className={`${c} bottom-0 left-0 border-b border-l`} />
      <span className={`${c} right-0 bottom-0 border-r border-b`} />
    </div>
  );
}

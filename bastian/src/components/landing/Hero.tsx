import Image from "next/image";
import { contact, dossier, profile } from "@/data/site";
import { meetingHref } from "@/lib/links";
import { Icon, btn } from "@/components/ui";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-x grid gap-8 pt-6 pb-14 md:grid-cols-12 md:items-end md:gap-10 md:pt-16 md:pb-24">
        <figure className="relative md:order-2 md:col-span-5" data-reveal>
          <div className="relative aspect-square overflow-hidden rounded-[4px] bg-graphite md:aspect-[4/5]">
            <Image
              src={profile.portrait}
              alt={`Retrato de ${profile.name}, ${profile.alias}`}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[50%_40%]"
            />
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-lime" aria-hidden />
          </div>
          <figcaption className="label mt-3 flex justify-between gap-3 text-mute">
            <span>
              {profile.name} · {profile.city}
            </span>
            <a href={contact.instagramUrl} target="_blank" rel="noopener" className="hover:text-ivory">
              {contact.instagramUser}
            </a>
          </figcaption>
        </figure>

        <div className="md:order-1 md:col-span-7" data-reveal>
          <p className="label mb-6 text-mute">{profile.role}</p>
          <h1 className="text-[2.6rem] leading-[0.94] font-semibold tracking-[-0.055em] min-[400px]:text-[3rem] sm:text-7xl lg:text-[4.4rem] xl:text-[5.2rem]">
            {profile.slogan[0]}
            <br />
            <span className="text-mute">{profile.slogan[1]}</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ivory/85 md:text-xl">{profile.valueProp}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#showreel" className={btn.primary}>
              <Icon name="play" /> Reproducir showreel
            </a>
            <a href="#trabajo" className={btn.ghost}>
              Ver portafolio <Icon name="arrow" />
            </a>
            <a href={meetingHref()} target="_blank" rel="noopener" className={`${btn.ghost} hidden sm:inline-flex`}>
              Solicitar reunión
            </a>
          </div>
          <a href={dossier.pdf} download className="mt-6 inline-flex items-center gap-2 text-sm text-mute underline-offset-4 hover:text-ivory hover:underline">
            <Icon name="download" /> Descargar dossier PDF
          </a>
        </div>
      </div>
    </section>
  );
}

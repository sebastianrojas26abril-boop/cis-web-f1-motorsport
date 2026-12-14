import Link from "next/link";
import { closing, contact, courtesy, dossier } from "@/data/site";
import { mailtoHref, meetingHref, sectorHref, whatsappHref } from "@/lib/links";
import { External, Icon, Kicker, btn } from "@/components/ui";

/* ---------- 05 · Contacto ---------- */
export function Contact() {
  const row = "group flex items-center justify-between gap-4 border-b border-line py-4 transition-colors hover:text-lime";
  return (
    <section id="contacto" aria-labelledby="contact-title" className="relative overflow-hidden bg-obsidian pt-24 pb-20 md:pt-36 md:pb-28">
      <div className="container-x">
        <Kicker index="05">Contacto</Kicker>
        <h2
          id="contact-title"
          className="mt-6 font-display text-[16vw] leading-[0.84] font-semibold tracking-[-0.065em] md:text-[10vw] 2xl:text-[9rem]"
          data-reveal
        >
          ¿Qué vamos
          <br />a crear hoy<span className="text-lime">?</span>
        </h2>

        <div className="mt-12 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6" data-reveal>
            <p className="font-display text-2xl leading-snug tracking-[-0.03em] md:text-[2rem]">{closing.lead}</p>
            <p className="mt-4 max-w-md leading-relaxed text-pearl/75">{closing.meet}</p>
            <External href={meetingHref()} className={`${btn.lime} mt-8`}>
              {closing.cta} <Icon name="arrow" />
            </External>
            <p className="mt-10 flex max-w-md gap-3 text-[0.9375rem] leading-relaxed md:text-sm text-pearl/70">
              <span aria-hidden className="mt-1.5 size-2 shrink-0 rotate-45 bg-lime" />
              {courtesy.line}
            </p>
          </div>

          <ul className="text-base md:col-span-5 md:text-[0.95rem] md:col-start-8" data-reveal>
            <li>
              <External href={contact.instagramUrl} className={`${row} border-t`}>
                <span className="mono text-mute">Instagram</span>
                <span>{contact.instagramUser} ↗</span>
              </External>
            </li>
            <li>
              <External href={whatsappHref()} className={row}>
                <span className="mono text-mute">WhatsApp</span>
                <span>{contact.whatsapp} ↗</span>
              </External>
            </li>
            <li>
              <a href={mailtoHref} className={`${row} flex-wrap`}>
                <span className="mono text-mute">Correo</span>
                <span className="[overflow-wrap:anywhere]">{contact.email}</span>
              </a>
            </li>
            <li>
              <a href={dossier.pdf} download="bastian-dossier.pdf" className={row}>
                <span className="mono text-mute">Dossier</span>
                <span className="flex items-center gap-2">
                  Descargar PDF <Icon name="download" className="size-4" />
                </span>
              </a>
            </li>
            <li>
              <Link href={sectorHref()} className={row}>
                <span className="mono text-mute">Portafolio</span>
                <span className="flex items-center gap-2">
                  Explorar completo <Icon name="arrow" className="size-4" />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

import { closing, contact, courtesy, dossier, heroLoops, meeting, profile } from "@/data/site";
import { mailtoHref, meetingHref, whatsappHref } from "@/lib/links";
import { External, Icon, Kicker, btn } from "@/components/ui";

/* ---------- Video de cortesía ---------- */
export function Courtesy() {
  return (
    <section id="cortesia" aria-labelledby="court-title" className="relative overflow-hidden bg-obsidian py-24 md:py-36">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-end">
        <h2 id="court-title" className="text-[2.6rem] leading-[0.95] font-medium tracking-[-0.05em] text-balance md:text-[5rem] lg:col-span-7" data-reveal>
          {courtesy.title.replace(/\.$/, "")}
          <span className="text-lime">.</span>
        </h2>
        <div className="lg:col-span-4 lg:col-start-9" data-reveal style={{ ["--d" as string]: "120ms" }}>
          <p className="text-lg leading-relaxed text-pearl/85">{courtesy.lead}</p>
          <p className="mt-4 leading-relaxed text-mute">{courtesy.detail}</p>
          <p className="mono mt-6 text-dim">{courtesy.terms}</p>
          <External href={whatsappHref(courtesy.whatsappMessage)} className={`${btn.line} mt-8`}>
            {courtesy.cta} <Icon name="arrow" />
          </External>
        </div>
      </div>
    </section>
  );
}

/* ---------- Contacto ---------- */
export function Contact() {
  const rows = [
    { k: "Instagram", v: contact.instagramUser, href: contact.instagramUrl },
    { k: "Correo", v: contact.email, href: mailtoHref },
    { k: "WhatsApp", v: contact.whatsapp, href: whatsappHref() },
  ];
  return (
    <section id="contacto" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line bg-obsidian pt-24 pb-16 md:pt-36">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={heroLoops[2].poster} alt="" aria-hidden loading="lazy" className="absolute top-0 right-0 -z-10 hidden h-full w-[38%] object-cover opacity-25 lg:block" />
      <div aria-hidden className="absolute top-0 right-0 -z-10 hidden h-full w-[38%] bg-gradient-to-r from-obsidian to-transparent lg:block" />
      <div className="container-x">
        <Kicker index="09">Contacto</Kicker>
        <h2 id="contact-title" className="mt-6 text-[3rem] leading-[0.9] font-medium tracking-[-0.055em] md:text-[7.5rem]" data-reveal>
          {closing.title[0]}
          <br />
          <span className="text-pearl/50">{closing.title[1].replace(/\.$/, "")}</span>
          <span className="text-lime">.</span>
        </h2>
        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="max-w-md text-lg leading-relaxed text-pearl/80">{closing.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <External href={meetingHref()} className={btn.lime}>
                Agendar por WhatsApp <Icon name="arrow" />
              </External>
              <a href={dossier.pdf} download className="mono inline-flex h-12 items-center gap-2 px-2 text-pearl/70 hover:text-pearl">
                <Icon name="download" className="size-3.5" /> Dossier PDF
              </a>
            </div>
            <p className="mono mt-5 text-dim">
              {meeting.platform} · {meeting.durationMin} min · se coordina por WhatsApp
            </p>
          </div>
          <ul className="min-w-0 lg:col-span-6 lg:col-start-7" data-reveal style={{ ["--d" as string]: "120ms" }}>
            {rows.map((r) => (
              <li key={r.k} className="border-t border-line last:border-b">
                <External href={r.href} className="group flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-5 sm:flex-nowrap">
                  <span className="mono w-full shrink-0 text-dim sm:w-24">{r.k}</span>
                  <span className="min-w-0 flex-1 text-lg font-medium tracking-[-0.01em] [overflow-wrap:anywhere] transition-colors group-hover:text-lime sm:truncate sm:text-right md:text-2xl">
                    {r.v}
                  </span>
                  <Icon name="arrow" className="size-4 shrink-0 text-pearl/50 transition-transform group-hover:translate-x-1" />
                </External>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-obsidian py-8">
      <div className="container-x mono flex flex-col gap-3 text-dim md:flex-row md:items-center md:justify-between">
        <p>
          <span className="font-display text-base font-semibold tracking-[-0.04em] text-pearl normal-case">
            Bastian<span className="text-lime">.</span>
          </span>{" "}
          — {profile.name} · {profile.city}
        </p>
        <p>{profile.slogan.join(" ")}</p>
      </div>
    </footer>
  );
}

/* ---------- Reproductor inmersivo (lo controla enhance.ts) ---------- */
export function Player() {
  return (
    <dialog
      id="player"
      aria-label="Reproductor de video"
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 text-pearl"
    >
      <div data-p-backdrop className="flex h-full flex-col">
        <div className="container-x flex h-16 shrink-0 items-center justify-between gap-4">
          <span data-p-count className="mono text-pearl/60" />
          <button type="button" data-p-close className="grid size-11 place-items-center rounded-full bg-pearl text-obsidian hover:bg-lime" aria-label="Cerrar">
            <Icon name="close" />
          </button>
        </div>
        <div data-p-backdrop className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
          <video controls playsInline className="max-h-full max-w-full bg-black object-contain" />
          <div data-yt-frame hidden className="aspect-video w-full max-w-5xl bg-black" />
          <button
            type="button"
            data-p-prev
            aria-label="Anterior"
            className="absolute top-1/2 left-2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-line-strong hover:border-pearl md:left-6 md:grid"
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            data-p-next
            aria-label="Siguiente"
            className="absolute top-1/2 right-2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-line-strong hover:border-pearl md:right-6 md:grid"
          >
            <Icon name="right" />
          </button>
        </div>
        <div className="container-x flex shrink-0 items-end justify-between gap-6 py-5">
          <div className="min-w-0">
            <p data-p-title className="truncate font-display text-lg font-medium tracking-[-0.02em] md:text-2xl" />
            <p data-p-meta className="mono mt-1 text-pearl/60" />
          </div>
          <p className="mono hidden shrink-0 text-dim md:block">← → para navegar · Esc para cerrar</p>
          <p className="mono shrink-0 text-dim md:hidden">Desliza para ver más</p>
        </div>
      </div>
    </dialog>
  );
}

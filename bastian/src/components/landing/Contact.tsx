import Link from "next/link";
import { contact, dossier, meeting, profile } from "@/data/site";
import { Icon, btn } from "@/components/ui";
import { mailtoHref, meetingHref, whatsappHref } from "@/lib/links";

export function Contact() {
  const rows = [
    { icon: "wa" as const, label: "WhatsApp", value: contact.whatsapp, href: whatsappHref("Hola Sebastián, vi tu web y quiero conversar sobre contenido para mi marca.") },
    { icon: "ig" as const, label: "Instagram", value: contact.instagramUser, href: contact.instagramUrl },
    { icon: "mail" as const, label: "Correo", value: contact.email, href: mailtoHref },
  ];

  return (
    <section id="contacto" className="py-20 md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="min-w-0 md:col-span-7" data-reveal>
          <p className="label mb-4 flex items-center gap-3 text-mute">
            <span className="h-[2px] w-6 bg-lime" /> Contacto
          </p>
          <h2 className="text-[2.55rem] leading-[0.95] font-semibold tracking-[-0.055em] min-[400px]:text-[3rem] md:text-8xl">
            Hagamos algo
            <br />
            diferente<span className="text-lime">.</span>
          </h2>
          <ul className="mt-10 border-t border-line">
            {rows.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  target={r.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener"
                  className="group flex items-center justify-between gap-4 border-b border-line py-5"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <Icon name={r.icon} className="size-5 shrink-0 text-mute group-hover:text-lime" />
                    <span className="label hidden w-24 text-mute sm:inline">{r.label}</span>
                    <span className="truncate text-lg font-medium md:text-xl">{r.value}</span>
                  </span>
                  <Icon name="arrow" className="size-5 shrink-0 text-mute transition-transform group-hover:translate-x-1 group-hover:text-ivory" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col gap-4 md:col-span-5" data-reveal>
          <div className="rounded-[4px] bg-ivory p-7 text-ink md:p-9">
            <p className="label flex items-center gap-2 text-ink/60">
              <Icon name="meet" /> {meeting.platform} · {meeting.durationMin} min
            </p>
            <h3 className="mt-6 text-3xl font-semibold tracking-[-0.04em]">Una conversación de {meeting.durationMin} minutos</h3>
            <p className="mt-3 leading-relaxed text-ink/70">
              Conozco tu marca, entiendo lo que necesitas y te presento ideas pensadas para ti. Sin compromiso.
            </p>
            <a href={meetingHref()} target="_blank" rel="noopener" className={`mt-8 w-full ${btn.dark}`}>
              Solicitar reunión <Icon name="arrow" />
            </a>
            {!meeting.meetingUrl && <p className="mt-3 text-xs text-ink/55">Se abre WhatsApp con el mensaje listo. Coordinamos el horario y te envío el enlace de Meet.</p>}
          </div>
          <div className="rounded-[4px] border border-line p-7">
            <p className="label text-mute">Dossier</p>
            <p className="mt-3 leading-relaxed text-ivory/80">La propuesta completa de {profile.alias} en PDF (9 páginas) y en piezas para Instagram.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <a href={dossier.pdf} download className={btn.primary}>
                <Icon name="download" /> Descargar dossier PDF
              </a>
              <Link href="/dossier" className={btn.ghost}>
                Piezas PNG <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line pt-10 pb-28 md:pb-10">
      <div className="container-x label flex flex-col gap-3 text-mute sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.alias}
        </span>
        <span>
          {profile.role} · {profile.city}
        </span>
      </div>
    </footer>
  );
}

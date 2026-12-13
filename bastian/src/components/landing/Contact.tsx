import Link from "next/link";
import { contact, dossier, meeting, profile } from "@/data/site";
import { Icon, btn } from "@/components/ui";
import { meetingHref, whatsappHref } from "@/lib/links";

export function Contact() {
  const wa = whatsappHref("Hola Sebastián, vi tu propuesta audiovisual.");
  const rows = [
    { icon: "ig" as const, label: "Instagram", value: contact.instagramUser, href: contact.instagramUrl },
    { icon: "mail" as const, label: "Correo", value: contact.email, href: `mailto:${contact.email}` },
    ...(wa ? [{ icon: "wa" as const, label: "WhatsApp", value: contact.whatsapp, href: wa }] : []),
  ];

  return (
    <section id="contacto" className="border-t border-line py-20 md:py-32">
      <div className="container-x grid gap-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="label mb-5 flex items-center gap-3 text-mute">
            <span className="text-lime">08</span>
            <span className="h-px w-8 bg-line" /> Contacto
          </p>
          <h2 className="text-[3rem] leading-[0.95] font-semibold tracking-[-0.05em] md:text-8xl">
            Hablemos
            <br />
            de tu marca<span className="text-lime">.</span>
          </h2>
          <ul className="mt-12 border-t border-line">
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

        <div className="flex flex-col gap-4 md:col-span-5">
          <div id="reunion" className="rounded-sm bg-ivory p-7 text-ink md:p-9">
            <p className="label flex items-center gap-2 text-ink/60">
              <Icon name="meet" /> {meeting.platform} · {meeting.durationMin} min
            </p>
            <h3 className="mt-6 text-3xl font-semibold tracking-[-0.04em]">Reunión de diagnóstico</h3>
            <p className="mt-3 leading-relaxed text-ink/70">
              Conversamos sobre tu marca, tus redes y qué necesitas publicar. Sales con una propuesta clara, sin compromiso.
            </p>
            <a href={meetingHref()} className={`mt-8 w-full ${btn.dark}`}>
              Agendar por {meeting.platform} <Icon name="arrow" />
            </a>
            {!meeting.meetingUrl && (
              <p className="mt-3 text-xs text-ink/55">Te escribo para coordinar día y hora y te envío el enlace de Meet.</p>
            )}
          </div>

          <div className="rounded-sm border border-line p-7">
            <p className="label text-mute">Dossier · 6 páginas</p>
            <p className="mt-3 leading-relaxed text-ivory/80">
              La propuesta de {profile.alias} en formato para Instagram (1080 × 1350) y PDF.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <a href={dossier.pdfWithPrices} download className={btn.primary}>
                <Icon name="download" /> Descargar PDF
              </a>
              <Link href="/dossier" className={btn.ghost}>
                PNG para Instagram <Icon name="arrow" />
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
    <footer className="border-t border-line py-10">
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

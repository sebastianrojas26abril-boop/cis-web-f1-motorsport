import { contact, profile } from "@/data/site";
import { meetingHref, whatsappHref } from "@/lib/links";
import { Icon } from "@/components/ui";

const links = [
  ["Trabajo", "#trabajo"],
  ["Casos", "#casos"],
  ["Servicios", "#servicios"],
  ["Planes", "#planes"],
  ["Contacto", "#contacto"],
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-baseline gap-3" aria-label={`${profile.alias}, inicio`}>
          <span className="text-xl font-bold tracking-[-0.04em]">
            {profile.alias}
            <span className="text-lime">.</span>
          </span>
          <span className="label hidden text-mute lg:inline">{profile.name}</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Secciones">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="text-sm text-mute transition-colors hover:text-ivory">
              {t}
            </a>
          ))}
        </nav>
        <a
          href={meetingHref()}
          target="_blank"
          rel="noopener"
          className="hidden h-10 items-center rounded-full bg-lime px-4 text-sm font-semibold text-ink transition-colors hover:bg-ivory sm:inline-flex"
        >
          Solicitar reunión
        </a>
        <a href={contact.instagramUrl} className="text-sm text-mute sm:hidden" target="_blank" rel="noopener">
          {contact.instagramUser}
        </a>
      </div>
    </header>
  );
}

/** Barra fija inferior en celulares: las dos acciones clave siempre visibles. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={whatsappHref("Hola Sebastián, vi tu web y quiero conversar sobre contenido para mi marca.")}
          target="_blank"
          rel="noopener"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold"
        >
          <Icon name="wa" /> WhatsApp
        </a>
        <a
          href={meetingHref()}
          target="_blank"
          rel="noopener"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime text-sm font-semibold text-ink"
        >
          <Icon name="meet" /> Solicitar reunión
        </a>
      </div>
    </div>
  );
}

import Link from "next/link";
import { contact, profile } from "@/data/site";
import { Icon } from "@/components/ui";

const landingLinks = [
  ["Universo", "/#universo"],
  ["Servicios", "/#servicios"],
  ["Planes", "/#planes"],
  ["Portafolio", "/trabajos"],
] as const;

/** Barra superior mínima: logo, secciones (escritorio) y contacto. */
export function Nav() {
  return (
    <header
      data-nav
      className="fixed inset-x-0 top-0 z-40 transition-colors duration-500 data-[scrolled]:bg-obsidian/90 data-[scrolled]:backdrop-blur-sm"
    >
      <div className="container-x flex h-14 items-center justify-between gap-4 md:h-16">
        <Link href="/" className="font-display text-lg font-semibold tracking-[-0.04em] md:text-xl" aria-label="Bastian, inicio">
          Bastian<span className="text-lime">.</span>
        </Link>
        <nav aria-label="Secciones" className="flex items-center gap-6 md:gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {landingLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="mono text-pearl/65 transition-colors hover:text-pearl">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#contacto" className="mono flex items-center gap-2 text-pearl transition-colors hover:text-lime">
            <span className="size-1.5 rounded-full bg-lime" />
            Contacto
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-obsidian pb-8">
      <div className="container-x mono flex flex-col gap-2 border-t border-line pt-6 text-dim md:flex-row md:items-center md:justify-between">
        <p>
          Bastian<span className="text-lime">.</span> — {profile.name} · {profile.city}
        </p>
        <p>{profile.slogan.join(" ")}</p>
        <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-pearl">
          {contact.instagramUser}
        </a>
      </div>
    </footer>
  );
}

/* ---------- Reproductor (lo controla enhance.ts; nada arranca solo) ---------- */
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

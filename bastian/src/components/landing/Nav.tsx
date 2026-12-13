import { profile } from "@/data/site";
import { meetingHref } from "@/lib/links";

const links = [
  ["Trabajos", "#trabajos"],
  ["Servicios", "#servicios"],
  ["Tarifas", "#tarifas"],
  ["Contacto", "#contacto"],
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-baseline gap-3" aria-label={`${profile.alias}, inicio`}>
          <span className="text-lg font-bold tracking-[-0.04em]">
            {profile.alias}
            <span className="text-lime">.</span>
          </span>
          <span className="label hidden text-mute sm:inline">{profile.name}</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Secciones">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="text-sm text-mute transition-colors hover:text-ivory">
              {t}
            </a>
          ))}
        </nav>
        <a
          href={meetingHref()}
          className="inline-flex h-10 items-center rounded-full bg-lime px-4 text-sm font-semibold text-ink transition-colors hover:bg-ivory"
        >
          Agendar reunión
        </a>
      </div>
    </header>
  );
}

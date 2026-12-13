import type { ReactNode } from "react";

type IconName = "arrow" | "arrowDown" | "download" | "play" | "pause" | "close" | "plus" | "left" | "right" | "expand";

const paths: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowDown: <path d="M12 5v14M6 13l6 6 6-6" />,
  download: <path d="M12 4v11m0 0 5-5m-5 5-5-5M5 20h14" />,
  play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" />,
  pause: <path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor" stroke="none" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  left: <path d="M15 5l-7 7 7 7" />,
  right: <path d="M9 5l7 7-7 7" />,
  expand: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
};

export function Icon({ name, className = "size-4" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
}

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full h-12 px-6 text-[0.9375rem] font-medium tracking-tight transition-colors duration-300 whitespace-nowrap";

export const btn = {
  lime: `${base} bg-lime text-obsidian hover:bg-pearl`,
  pearl: `${base} bg-pearl text-obsidian hover:bg-lime`,
  dark: `${base} bg-obsidian text-pearl hover:bg-graphite`,
  line: `${base} border border-line-strong text-pearl hover:border-pearl`,
  lineDark: `${base} border border-obsidian/25 text-obsidian hover:border-obsidian`,
};

/** Encabezado de sección: índice en monoespaciada + título editorial. */
export function Kicker({ index, children, dark = false }: { index: string; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mono flex items-center gap-3 ${dark ? "text-obsidian/55" : "text-mute"}`}>
      <span className={dark ? "text-obsidian" : "text-lime"}>{index}</span>
      <span className={`h-px w-8 ${dark ? "bg-obsidian/30" : "bg-line-strong"}`} />
      {children}
    </p>
  );
}

export function External({ href, className, children, label }: { href: string; className?: string; children: ReactNode; label?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {children}
    </a>
  );
}

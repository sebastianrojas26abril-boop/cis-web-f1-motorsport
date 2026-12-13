import type { ReactNode } from "react";

type IconName = "arrow" | "download" | "play" | "check" | "mail" | "ig" | "wa" | "meet" | "close" | "plus";

const paths: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  download: <path d="M12 4v11m0 0 5-5m-5 5-5-5M5 20h14" />,
  play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  ig: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  wa: <path d="M4 20l1.3-4A8 8 0 1 1 8.4 19zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 0 1-2.8-2.8l.9-1-1-2z" />,
  meet: (
    <>
      <rect x="3" y="6" width="12" height="12" rx="1.5" />
      <path d="m15 10.5 6-3.5v10l-6-3.5" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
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
  "inline-flex items-center justify-center gap-2 rounded-full px-5 h-12 text-sm font-semibold tracking-tight transition-colors duration-200 whitespace-nowrap";

export const btn = {
  primary: `${base} bg-lime text-ink hover:bg-ivory`,
  ghost: `${base} border border-line text-ivory hover:border-ivory`,
  dark: `${base} bg-ink text-ivory hover:bg-graphite`,
  ghostDark: `${base} border border-line-dark text-ink hover:border-ink`,
  light: `${base} bg-ivory text-ink hover:bg-lime`,
};

export function SectionHead({
  kicker,
  title,
  aside,
  light = false,
  id,
}: {
  kicker: string;
  title: ReactNode;
  aside?: ReactNode;
  light?: boolean;
  id?: string;
}) {
  return (
    <div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-12 md:items-end" data-reveal>
      <div className="md:col-span-8">
        <p className={`label mb-4 flex items-center gap-3 ${light ? "text-ink/60" : "text-mute"}`}>
          <span className={`h-[2px] w-6 ${light ? "bg-ink" : "bg-lime"}`} />
          {kicker}
        </p>
        <h2 id={id} className="text-[2.15rem] leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </div>
      {aside && <div className={`text-base leading-relaxed md:col-span-4 ${light ? "text-ink/70" : "text-mute"}`}>{aside}</div>}
    </div>
  );
}

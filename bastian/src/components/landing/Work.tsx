"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { categories, contact, liveSessions, projects, type Category, type Project } from "@/data/site";
import { frameSrc, fullSrc, previewSrc } from "@/lib/links";
import { Icon, SectionHead } from "@/components/ui";

const ALL = "Todo" as const;
const STEP = 9;

export function Work() {
  const [filter, setFilter] = useState<Category | typeof ALL>(ALL);
  const [limit, setLimit] = useState(STEP);
  const [open, setOpen] = useState<Project | null>(null);
  const list = filter === ALL ? projects : projects.filter((p) => p.category === filter);
  const shown = list.slice(0, limit);
  const used = categories.filter((c) => projects.some((p) => p.category === c));

  return (
    <section id="trabajo" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHead
          kicker="Selected Work"
          title="Trabajo real. Toca para reproducir."
          aside={
            <>
              Participación indicada en cada pieza.{" "}
              <a href={contact.portfolioUrl} target="_blank" rel="noopener" className="text-ivory underline-offset-4 hover:underline">
                Portafolio completo
              </a>
            </>
          }
        />

        <div
          className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
          role="toolbar"
          aria-label="Filtrar proyectos por categoría"
        >
          {([ALL, ...used] as (Category | typeof ALL)[]).map((c) => (
            <button
              key={c}
              aria-pressed={filter === c}
              onClick={() => {
                setFilter(c);
                setLimit(STEP);
              }}
              className={`h-10 shrink-0 rounded-full border px-4 text-sm transition-colors ${
                filter === c ? "border-ivory bg-ivory text-ink" : "border-line text-mute hover:text-ivory"
              }`}
            >
              {c}
              <span className="ml-1.5 opacity-50">{c === ALL ? projects.length : projects.filter((p) => p.category === c).length}</span>
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 md:gap-x-4">
          {shown.map((p, i) => (
            <li key={p.id} className={i === 0 && filter === ALL ? "col-span-2 sm:col-span-1" : ""}>
              <Card p={p} wide={i === 0 && filter === ALL} onOpen={() => setOpen(p)} />
            </li>
          ))}
        </ul>

        {list.length > limit && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setLimit((l) => l + STEP)}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-semibold hover:border-ivory"
            >
              <Icon name="plus" /> Explorar más proyectos ({list.length - limit})
            </button>
          </div>
        )}

        <div className="mt-16 border-t border-line pt-10">
          <p className="label mb-5 text-mute">En vivo · conciertos y sesiones (YouTube)</p>
          <ul className="grid gap-5 sm:grid-cols-3">
            {liveSessions.map((v) => (
              <li key={v.yt}>
                <a href={`https://www.youtube.com/watch?v=${v.yt}`} target="_blank" rel="noopener" className="group block">
                  <div className="relative aspect-video overflow-hidden rounded-[4px] bg-graphite">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
                    />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid size-12 place-items-center rounded-full bg-ink/85">
                        <Icon name="play" />
                      </span>
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-semibold">{v.title}</p>
                  <p className="label mt-1 text-mute">{v.brand}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {open && <Player p={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Card({ p, wide, onOpen }: { p: Project; wide: boolean; onOpen: () => void }) {
  const v = useRef<HTMLVideoElement>(null);
  const [hover, setHover] = useState(false);

  // Vista previa al pasar el mouse (solo escritorio)
  const start = () => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setHover(true);
    requestAnimationFrame(() => v.current?.play().catch(() => {}));
  };

  return (
    <button
      onClick={onOpen}
      onMouseEnter={start}
      onMouseLeave={() => {
        v.current?.pause();
        setHover(false);
      }}
      className="group block w-full text-left"
      aria-label={`Reproducir ${p.brand}: ${p.title}`}
    >
      <div className={`relative overflow-hidden rounded-[4px] bg-graphite ${wide ? "aspect-[4/3] sm:aspect-[9/16]" : "aspect-[9/16]"}`}>
        <Image
          src={frameSrc(p.id)}
          alt={`${p.brand} — ${p.title}`}
          fill
          sizes="(min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {hover && <video ref={v} src={previewSrc(p.id)} muted loop playsInline className="absolute inset-0 h-full w-full object-cover" />}
        <span className="absolute top-3 left-3 grid size-10 place-items-center rounded-full bg-ink/85 text-ivory transition-colors group-hover:bg-lime group-hover:text-ink">
          <Icon name="play" className="size-3.5" />
        </span>
        {p.via && <span className="label absolute top-4 right-3 rounded-full bg-ink/85 px-2.5 py-1 text-[10px] text-ivory">vía agencia</span>}
      </div>
      <p className="mt-3 font-semibold tracking-tight">{p.brand}</p>
      <p className="text-sm text-mute">{p.title}</p>
      <p className="label mt-1.5 text-[10px] text-ivory/45">
        {p.category} · {p.role}
        {p.via ? ` · vía ${p.via}` : ""}
      </p>
    </button>
  );
}

function Player({ p, onClose }: { p: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto max-h-[94dvh] w-[min(92vw,420px)] bg-transparent p-0 text-ivory backdrop:bg-ink/95"
      aria-label={`${p.brand}: ${p.title}`}
    >
      <video
        src={fullSrc(p.id)}
        poster={frameSrc(p.id)}
        controls
        autoPlay
        playsInline
        className="aspect-[9/16] max-h-[80dvh] w-full rounded-[4px] bg-ink object-contain"
      />
      <div className="mt-3 flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold">{p.brand}</p>
          <p className="text-sm text-mute">
            {p.title} · {p.role}
            {p.via ? ` · vía ${p.via}` : ""}
          </p>
        </div>
        <button
          onClick={() => ref.current?.close()}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-line hover:border-ivory"
          aria-label="Cerrar video"
        >
          <Icon name="close" />
        </button>
      </div>
    </dialog>
  );
}

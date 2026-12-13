"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { contact, liveSessions, projects, type Project } from "@/data/site";
import { fullSrc, posterSrc, previewSrc } from "@/lib/links";
import { Icon, SectionHead } from "@/components/ui";

const ALL = "Todo";

export function Portfolio() {
  const sectors = useMemo(() => [ALL, ...Array.from(new Set(projects.map((p) => p.sector)))], []);
  const [filter, setFilter] = useState(ALL);
  const [open, setOpen] = useState<Project | null>(null);
  const list = filter === ALL ? projects : projects.filter((p) => p.sector === filter);

  return (
    <section id="trabajos" className="container-x py-20 md:py-32">
      <SectionHead
        index="03"
        kicker="Portafolio"
        title="Trabajos reales. Toca uno para verlo completo."
        aside={
          <a href={contact.portfolioUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-ivory hover:text-lime">
            Portafolio completo <Icon name="arrow" />
          </a>
        }
      />

      <div className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0" role="tablist">
        {sectors.map((s) => (
          <button
            key={s}
            role="tab"
            aria-selected={filter === s}
            onClick={() => setFilter(s)}
            className={`h-10 shrink-0 rounded-full border px-4 text-sm transition-colors ${
              filter === s ? "border-lime bg-lime text-ink" : "border-line text-mute hover:text-ivory"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {list.map((p) => (
          <li key={p.id}>
            <Card p={p} onOpen={() => setOpen(p)} />
          </li>
        ))}
      </ul>

      {liveSessions.length > 0 && (
        <div className="mt-16">
          <p className="label mb-5 text-mute">En vivo · conciertos y sesiones</p>
          <ul className="grid gap-4 sm:grid-cols-3">
            {liveSessions.map((v) => (
              <li key={v.yt}>
                <a
                  href={`https://www.youtube.com/watch?v=${v.yt}`}
                  target="_blank"
                  rel="noopener"
                  className="group block"
                >
                  <div className="relative aspect-video overflow-hidden rounded-sm bg-graphite">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
                    />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid size-12 place-items-center rounded-full bg-ink/80 text-ivory">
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
      )}

      {open && <Player p={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Card({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const v = useRef<HTMLVideoElement>(null);
  const hoverable = useRef(false);
  useEffect(() => {
    hoverable.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  const start = () => {
    const el = v.current;
    if (!el || !hoverable.current) return;
    if (!el.src) el.src = previewSrc(p.id);
    el.play().catch(() => {});
  };
  const stop = () => v.current?.pause();

  return (
    <button
      onClick={onOpen}
      onMouseEnter={start}
      onMouseLeave={stop}
      className="group block w-full text-left"
      aria-label={`Ver ${p.brand}: ${p.title}`}
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-sm bg-graphite">
        <video
          ref={v}
          muted
          loop
          playsInline
          preload="none"
          poster={posterSrc(p.id)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-ink/80 text-ivory opacity-90 transition-colors group-hover:bg-lime group-hover:text-ink">
          <Icon name="play" className="size-3.5" />
        </span>
      </div>
      <p className="mt-3 text-sm font-semibold tracking-tight">{p.brand}</p>
      <p className="mt-0.5 text-sm text-mute">{p.title}</p>
    </button>
  );
}

function Player({ p, onClose }: { p: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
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
      className="m-auto max-h-[92dvh] w-[min(92vw,440px)] bg-transparent p-0 backdrop:bg-ink/95"
      aria-label={`${p.brand}: ${p.title}`}
    >
      <div className="relative">
        <video
          src={fullSrc(p.id)}
          poster={posterSrc(p.id)}
          controls
          autoPlay
          playsInline
          className="aspect-[9/16] max-h-[82dvh] w-full rounded-sm bg-ink object-contain"
        />
        <div className="mt-3 flex items-center justify-between text-ivory">
          <div>
            <p className="text-sm font-semibold">{p.brand}</p>
            <p className="text-sm text-mute">{p.title}</p>
          </div>
          <button
            onClick={() => ref.current?.close()}
            className="grid size-11 place-items-center rounded-full border border-line hover:border-ivory"
            aria-label="Cerrar"
          >
            <Icon name="close" />
          </button>
        </div>
      </div>
    </dialog>
  );
}

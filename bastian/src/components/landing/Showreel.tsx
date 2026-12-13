"use client";

import { useEffect, useRef, useState } from "react";
import { profile, projects, showreel } from "@/data/site";
import { Icon } from "@/components/ui";

/** Showreel bajo demanda: no descarga el video hasta que se pide. */
export function Showreel() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    if (!v.src) v.src = showreel.src;
    v.play().then(() => setPlaying(true)).catch(() => {});
  };

  // Desde el botón del hero (#showreel)
  useEffect(() => {
    const onHash = () => window.location.hash === "#showreel" && play();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const brands = Array.from(new Set(projects.map((p) => p.brand))).slice(0, 10);

  return (
    <section id="showreel" aria-labelledby="showreel-title" className="border-y border-line bg-[#0b0b0b] py-16 md:py-24">
      <div className="container-x grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-5" data-reveal>
          <p className="label mb-4 flex items-center gap-3 text-mute">
            <span className="h-[2px] w-6 bg-lime" /> Showreel · {showreel.seconds} s
          </p>
          <h2 id="showreel-title" className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
            {profile.slogan.join(" ")}
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-mute">
            Un recorrido por proyectos reales de automotriz, gastronomía, lifestyle, producto y eventos.
          </p>
          <p className="label mt-6 leading-relaxed text-ivory/50">{brands.join(" · ")}</p>
        </div>
        <div className="md:col-span-7 md:flex md:justify-end" data-reveal>
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[380px] overflow-hidden rounded-[4px] bg-graphite md:mx-0">
            <video
              ref={ref}
              poster={showreel.poster}
              playsInline
              muted
              loop
              controls={playing}
              preload="none"
              className="h-full w-full object-cover"
              aria-label="Showreel de Bastian con proyectos reales"
              onPause={() => setPlaying(false)}
              onPlay={() => setPlaying(true)}
            />
            {!playing && (
              <button
                onClick={play}
                className="group absolute inset-0 grid place-items-center bg-ink/25"
                aria-label="Reproducir showreel"
              >
                <span className="flex items-center gap-3 rounded-full bg-lime px-6 py-4 font-semibold text-ink transition-transform group-hover:scale-105">
                  <Icon name="play" /> Reproducir showreel
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

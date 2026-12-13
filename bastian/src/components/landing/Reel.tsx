"use client";

import { useEffect, useRef } from "react";
import { posterSrc, previewSrc } from "@/lib/links";

/** Video vertical que solo se carga y reproduce cuando está en pantalla. */
export function Reel({ id, alt, className = "" }: { id: string; alt: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = previewSrc(id);
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "120px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [id]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={posterSrc(id)}
      aria-label={alt}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

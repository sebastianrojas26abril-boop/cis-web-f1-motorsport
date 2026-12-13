/* ============================================================
   enhance.ts — toda la interacción de la landing, en DOM puro.

   La página se renderiza completa en el servidor (funciona sin JS);
   este script solo añade movimiento, video y reproductor. No importa
   nada: el mismo código se incrusta en la versión HTML de un archivo.

   Contrato (atributos data-*):
   [data-reveal] [data-line]   entrada al hacer scroll (clase .in)
   [data-nav]                  barra superior (data-scrolled)
   video[data-hero][data-src]  loops del hero (solo los visibles)
   [data-play]                 abre el reproductor: data-video | data-yt,
                               data-poster, data-title, data-meta
   [data-collection]           grupo para anterior / siguiente
   [data-preview]              vista previa al pasar el cursor
   [data-filters] [data-cat]   filtros del archivo
   [data-reel]                 reproductor del showreel
   ============================================================ */

export function enhance(): () => void {
  const d = document;
  const root = d.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const saveData = !!(conn && conn.saveData);
  const offs: Array<() => void> = [];
  const on = (el: EventTarget, ev: string, fn: (e: Event) => void, opts?: AddEventListenerOptions) => {
    el.addEventListener(ev, fn, opts);
    offs.push(() => el.removeEventListener(ev, fn, opts));
  };
  const all = <T extends Element = HTMLElement>(sel: string, scope: ParentNode = d) =>
    Array.prototype.slice.call(scope.querySelectorAll(sel)) as T[];
  const visible = (el: Element) => el.getClientRects().length > 0;
  const pad = (n: number) => (n < 10 ? "0" : "") + n;

  /* ---------- Entradas al hacer scroll ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    root.classList.add("motion");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    all("[data-reveal],[data-line]").forEach((el) => io.observe(el));
    offs.push(() => io.disconnect());
  }

  /* ---------- Barra superior ---------- */
  const nav = d.querySelector("[data-nav]");
  if (nav) {
    const f = () => nav.toggleAttribute("data-scrolled", window.scrollY > 24);
    f();
    on(window, "scroll", f, { passive: true });
  }

  /* ---------- Loops del hero ---------- */
  const heroVideos = all<HTMLVideoElement>("video[data-hero]");
  if (!reduce && !saveData && heroVideos.length) {
    const active = heroVideos.filter(visible);
    active.forEach((v) => {
      v.muted = true;
      v.src = v.dataset.src || "";
      v.addEventListener("playing", () => v.setAttribute("data-on", ""), { once: true });
      v.play().catch(() => {});
    });
    const hero = heroVideos[0].closest("section");
    if (hero && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(([e]) =>
        active.forEach((v) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause())),
      );
      io.observe(hero);
      offs.push(() => io.disconnect());
    }
  }

  /* ---------- Reproductor inmersivo ---------- */
  const dlg = d.getElementById("player") as HTMLDialogElement | null;
  if (dlg && typeof dlg.showModal === "function") {
    const vid = dlg.querySelector("video") as HTMLVideoElement;
    const frame = dlg.querySelector("[data-yt-frame]") as HTMLElement;
    const title = dlg.querySelector("[data-p-title]") as HTMLElement;
    const meta = dlg.querySelector("[data-p-meta]") as HTMLElement;
    const count = dlg.querySelector("[data-p-count]") as HTMLElement;
    const prev = dlg.querySelector("[data-p-prev]") as HTMLButtonElement;
    const next = dlg.querySelector("[data-p-next]") as HTMLButtonElement;
    let list: HTMLElement[] = [];
    let idx = 0;

    const stop = () => {
      vid.pause();
      vid.removeAttribute("src");
      vid.load();
      frame.innerHTML = "";
    };
    const show = (i: number) => {
      idx = (i + list.length) % list.length;
      const t = list[idx];
      const yt = t.dataset.yt;
      stop();
      if (yt) {
        vid.hidden = true;
        frame.hidden = false;
        frame.innerHTML =
          '<iframe class="h-full w-full" src="https://www.youtube-nocookie.com/embed/' +
          yt +
          '?autoplay=1&playsinline=1&rel=0" title="' +
          (t.dataset.title || "Video") +
          '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>';
      } else {
        frame.hidden = true;
        vid.hidden = false;
        vid.poster = t.dataset.poster || "";
        vid.src = t.dataset.video || "";
        vid.play().catch(() => {});
      }
      dlg.dataset.kind = yt ? "yt" : "video";
      title.textContent = t.dataset.title || "";
      meta.textContent = t.dataset.meta || "";
      count.textContent = list.length > 1 ? pad(idx + 1) + " / " + pad(list.length) : "";
      prev.hidden = next.hidden = list.length < 2;
    };

    on(d, "click", (e) => {
      const target = e.target as Element | null;
      const t = target && (target.closest("[data-play]") as HTMLElement | null);
      if (!t) return;
      e.preventDefault();
      const col = t.closest("[data-collection]");
      list = col ? all("[data-play]", col).filter(visible) : [t];
      if (list.indexOf(t) < 0) list = [t];
      if (!dlg.open) dlg.showModal();
      show(list.indexOf(t));
    });
    on(dlg, "close", stop);
    on(dlg, "click", (e) => {
      if (e.target === dlg || (e.target as Element).hasAttribute("data-p-backdrop")) dlg.close();
    });
    all("[data-p-close]", dlg).forEach((b) => on(b, "click", () => dlg.close()));
    on(prev, "click", () => show(idx - 1));
    on(next, "click", () => show(idx + 1));
    on(dlg, "keydown", (e) => {
      const k = (e as KeyboardEvent).key;
      if (k === "ArrowRight") show(idx + 1);
      if (k === "ArrowLeft") show(idx - 1);
    });
    // Deslizar para pasar de pieza en el celular
    let sx = 0;
    let sy = 0;
    on(dlg, "touchstart", (e) => {
      const t = (e as TouchEvent).touches[0];
      sx = t.clientX;
      sy = t.clientY;
    }, { passive: true });
    on(dlg, "touchend", (e) => {
      const t = (e as TouchEvent).changedTouches[0];
      const dx = t.clientX - sx;
      if (list.length > 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(t.clientY - sy) * 1.5) show(idx + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* ---------- Vista previa al pasar el cursor (solo escritorio) ---------- */
  if (fine && !reduce) {
    all("[data-preview]").forEach((el) => {
      let v: HTMLVideoElement | null = null;
      on(el, "mouseenter", () => {
        const box = el.querySelector("[data-media]") || el;
        v = d.createElement("video");
        v.src = el.dataset.preview || "";
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.setAttribute("aria-hidden", "true");
        v.className = "pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500";
        v.addEventListener("playing", () => v && v.classList.remove("opacity-0"), { once: true });
        box.appendChild(v);
        v.play().catch(() => {});
      });
      on(el, "mouseleave", () => {
        if (v) v.remove();
        v = null;
      });
    });
  }

  /* ---------- Filtros del archivo ---------- */
  all("[data-filters]").forEach((bar) => {
    const scope = bar.closest("[data-archive]") || d;
    const items = all("[data-cat]", scope);
    const btns = all<HTMLButtonElement>("button[data-filter]", bar);
    btns.forEach((b) =>
      on(b, "click", () => {
        const f = b.dataset.filter;
        btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        items.forEach((it) => (it.hidden = f !== "all" && it.dataset.cat !== f));
      }),
    );
  });

  /* ---------- Reproductor del showreel ---------- */
  all("[data-reel]").forEach((box) => {
    const v = box.querySelector("video") as HTMLVideoElement;
    const bar = box.querySelector("[data-reel-bar]") as HTMLElement;
    const track = box.querySelector("[data-reel-track]") as HTMLElement;
    const time = box.querySelector("[data-reel-time]") as HTMLElement;
    const fs = box.querySelector("[data-reel-fs]");
    const load = () => {
      if (!v.getAttribute("src")) v.src = v.dataset.src || "";
    };
    const fmt = (s: number) => "00:" + pad(Math.floor(s || 0));
    const flip = () => {
      load();
      if (v.paused) v.play().catch(() => {});
      else v.pause();
    };
    all("[data-reel-toggle]", box).forEach((t) => on(t, "click", flip));
    on(v, "click", flip);
    on(v, "play", () => box.setAttribute("data-state", "playing"));
    on(v, "pause", () => box.setAttribute("data-state", "paused"));
    on(v, "timeupdate", () => {
      bar.style.transform = "scaleX(" + v.currentTime / (v.duration || 1) + ")";
      time.textContent = fmt(v.currentTime);
    });
    on(track, "click", (e) => {
      load();
      const r = track.getBoundingClientRect();
      const go = () => (v.currentTime = (((e as MouseEvent).clientX - r.left) / r.width) * (v.duration || 0));
      if (v.readyState > 0) go();
      else v.addEventListener("loadedmetadata", go, { once: true });
      if (v.paused) v.play().catch(() => {});
    });
    if (fs)
      on(fs, "click", () => {
        load();
        const w = v as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
        if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
        else if (w.webkitEnterFullscreen) w.webkitEnterFullscreen();
        if (v.paused) v.play().catch(() => {});
      });
  });

  return () => offs.forEach((f) => f());
}

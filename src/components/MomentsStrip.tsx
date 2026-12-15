"use client";

import { useEffect, useRef } from "react";
import Img from "./Img";

/**
 * A strip of photos bent into a shallow curve: tiles near the edges turn towards the centre.
 * It drifts slowly on its own, pauses on hover or focus, and can be dragged sideways.
 * Everything moves inside the section's clipped box. With reduced motion it stays still
 * and scrolls sideways like a normal row.
 */
export default function MomentsStrip({
  photos,
}: {
  photos: { name: string; alt: string }[];
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const t = track.current;
    if (!w || !t) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const tiles = [...t.querySelectorAll<HTMLElement>("[data-tile]")];

    const bend = () => {
      const r = w.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      for (const tile of tiles) {
        const b = tile.parentElement!.getBoundingClientRect();
        const d = Math.max(
          -1.5,
          Math.min(1.5, (b.left + b.width / 2 - cx) / (r.width / 2)),
        );
        tile.style.transform = `rotateY(${(-d * 16).toFixed(2)}deg) translateZ(${(Math.abs(d) * 34).toFixed(1)}px)`;
      }
    };

    if (reduce) {
      bend();
      const onScroll = () => bend();
      w.addEventListener("scroll", onScroll, { passive: true });
      return () => w.removeEventListener("scroll", onScroll);
    }

    let x = 0;
    let last = performance.now();
    let raf = 0;
    let visible = false;
    let hover = false;
    let drag: { start: number; x0: number } | null = null;
    const half = () => t.scrollWidth / 2;
    const wrapX = () => {
      const h = half();
      if (h <= 0) return;
      while (-x >= h) x += h;
      while (x > 0) x -= h;
    };

    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (!hover && !drag) x -= dt * 0.035;
      wrapX();
      t.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      bend();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(w);

    const enter = () => (hover = true);
    const leave = () => (hover = false);
    const down = (e: PointerEvent) => {
      drag = { start: e.clientX, x0: x };
      w.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (drag) x = drag.x0 + (e.clientX - drag.start);
    };
    const up = () => (drag = null);
    w.addEventListener("pointerenter", enter);
    w.addEventListener("pointerleave", leave);
    w.addEventListener("focusin", enter);
    w.addEventListener("focusout", leave);
    w.addEventListener("pointerdown", down);
    w.addEventListener("pointermove", move);
    w.addEventListener("pointerup", up);
    w.addEventListener("pointercancel", up);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      w.removeEventListener("pointerenter", enter);
      w.removeEventListener("pointerleave", leave);
      w.removeEventListener("focusin", enter);
      w.removeEventListener("focusout", leave);
      w.removeEventListener("pointerdown", down);
      w.removeEventListener("pointermove", move);
      w.removeEventListener("pointerup", up);
      w.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="relative min-h-0 flex-1 cursor-grab touch-pan-y select-none overflow-hidden [perspective:1100px] active:cursor-grabbing motion-reduce:overflow-x-auto"
    >
      <ul
        ref={track}
        className="flex h-full w-max gap-3 py-2 [transform-style:preserve-3d]"
        aria-label="Photos of the resort"
      >
        {[0, 1].map((copy) =>
          photos.map((p) => (
            <li
              key={`${copy}-${p.name}`}
              aria-hidden={copy === 1 || undefined}
              className="h-[min(56svh,420px)] w-[clamp(200px,20vw,300px)] shrink-0 [transform-style:preserve-3d] lg:h-full"
            >
              <div
                data-tile
                className="ph h-full w-full rounded-[18px] !bg-white/5 will-change-transform"
              >
                <Img name={p.name} alt={copy === 1 ? "" : p.alt} />
              </div>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

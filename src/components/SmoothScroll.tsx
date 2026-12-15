"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/** Eased scrolling, tied to GSAP's ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      prevent: (node) => node.closest("[data-lenis-prevent]") !== null,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page links (#rooms…): stop the browser's own jump and let Lenis ease there alone.
    // Lenis subtracts the html scroll-padding (the sticky header), so the section lands right under it.
    // Two frames' wait lets the mobile menu close and unlock the page first.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      if (!a || id === undefined) return;
      const target = id === "" || id === "top" ? 0 : document.getElementById(id);
      if (target === null) return;
      e.preventDefault();
      history.pushState(null, "", id && id !== "top" ? `#${id}` : location.pathname);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => lenis?.scrollTo(target, { duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) })),
      );
    };
    document.addEventListener("click", onClick);

    // Refresh triggers once fonts and images have settled.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      window.removeEventListener("load", refresh);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}

"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])';

/**
 * Modal behaviour for overlays (menu, lightbox, offer sheet): while open, the rest of the
 * page is inert so Tab stays inside, focus moves into the overlay, and on close it returns
 * to whatever opened it.
 */
export function useModal(open: boolean, ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    let release = () => {};
    const raf = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      let top: HTMLElement = el;
      while (top.parentElement && top.parentElement !== document.body) top = top.parentElement;
      const others = [...document.body.children].filter(
        (c): c is HTMLElement => c instanceof HTMLElement && c !== top && !c.inert,
      );
      others.forEach((c) => (c.inert = true));
      release = () => others.forEach((c) => (c.inert = false));
      const first = el.querySelector<HTMLElement>("[data-autofocus]") ?? el.querySelector<HTMLElement>(FOCUSABLE);
      first?.focus({ preventScroll: true });
    });
    return () => {
      cancelAnimationFrame(raf);
      release();
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, [open, ref]);
}

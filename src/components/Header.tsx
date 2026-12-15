"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, bookingUrl } from "@/data/site";
import { useModal } from "./useModal";

/** Which section is in the middle of the screen right now. */
function useCurrentSection() {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // Above the first section (the hero) nothing is marked.
    const hero = document.getElementById("top");
    const heroIo = new IntersectionObserver(([e]) => e.isIntersecting && setCurrent(null), { rootMargin: "-50% 0px -50% 0px" });
    if (hero) heroIo.observe(hero);
    return () => {
      io.disconnect();
      heroIo.disconnect();
    };
  }, []);
  return current;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const current = useCurrentSection();
  useModal(open, menu);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // The menu only exists below xl; widening the window closes it so the page never stays locked.
    const wide = window.matchMedia("(min-width: 1280px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 h-[var(--header-h)] bg-navy-deep text-white">
      <div className="wrap flex h-full items-center justify-between gap-6">
        <a href="#top" aria-label="Ramayana Suites & Resort, back to top" className="flex h-full shrink-0 items-center">
          <Image src="/logo-white.png" alt="Ramayana Suites & Resort" width={480} height={223} priority className="h-[58px] w-auto" />
        </a>

        <nav aria-label="Main" className="hidden h-full items-center gap-2 xl:flex">
          <ul className="flex h-full items-center">
            {NAV.map((n) => {
              const on = current === n.id;
              return (
                <li key={n.id} className="h-full">
                  <a
                    href={`#${n.id}`}
                    aria-current={on ? "location" : undefined}
                    className={`relative flex h-full items-center px-3 text-[length:var(--nav-size)] transition-colors duration-300 hover:text-gold ${
                      on ? "text-gold" : "text-white/90"
                    }`}
                  >
                    {n.label}
                    <span
                      aria-hidden="true"
                      className={`dot absolute bottom-[16px] left-1/2 -ml-[3px] !h-[6px] !w-[6px] transition-transform duration-500 ${on ? "scale-100" : "scale-0"}`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
          <a href={bookingUrl()} target="_blank" rel="noopener" className="btn btn-gold ml-3">
            Book now
          </a>
        </nav>

        <div className="flex items-center gap-3 xl:hidden">
          <a href={bookingUrl()} target="_blank" rel="noopener" className="btn btn-gold hidden sm:inline-flex">
            Book now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex h-12 w-12 items-center justify-center"
          >
            <span className={`absolute h-px w-7 bg-white transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[5px]"}`} />
            <span className={`absolute h-px w-7 bg-white transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[5px]"}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            ref={menu}
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto overscroll-contain bg-navy-deep xl:hidden"
            data-lenis-prevent
          >
            <ul className="wrap flex flex-col py-4">
              {NAV.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.35 }}
                  className="border-b border-white/10"
                >
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[56px] items-center gap-3 text-[26px] ${current === n.id ? "text-gold" : "text-white"}`}
                  >
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="wrap pb-8">
              <a href={bookingUrl()} target="_blank" rel="noopener" className="btn btn-gold w-full">
                Book now
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

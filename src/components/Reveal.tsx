"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll-triggered motion for one section, all of it kept inside the section:
 * - heading lines (.line > span) rise inside their own masked line box;
 * - [data-reveal] elements fade up with a stagger;
 * - [data-disc] shapes grow from their centre (the mid-century sun);
 * - [data-parallax] images drift a little inside their clipped frame.
 * Layout is reserved from the start, so nothing shifts or overlaps.
 */
export default function Reveal({
  children,
  className,
  id,
  style,
  "aria-label": ariaLabel,
  "aria-labelledby": labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // A section already on screen while the opening intro plays waits for it to finish.
        const waitIntro =
          document.documentElement.classList.contains("intro-on") &&
          el.getBoundingClientRect().top < window.innerHeight;
        const tl = gsap.timeline({
          scrollTrigger: waitIntro
            ? undefined
            : { trigger: el, start: "top 80%", once: true },
          paused: waitIntro,
          defaults: { ease: "power3.out" },
        });
        const play = () => tl.play();
        if (waitIntro)
          window.addEventListener("intro-done", play, { once: true });

        const lines = el.querySelectorAll(".line > span");
        if (lines.length)
          tl.from(
            lines,
            {
              yPercent: 110,
              duration: 1,
              stagger: 0.09,
              clearProps: "transform",
            },
            0,
          );

        const items = el.querySelectorAll("[data-reveal]");
        if (items.length)
          tl.from(
            items,
            {
              y: 16,
              opacity: 0,
              duration: 0.8,
              ease: "power2.out",
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            0.15,
          );

        const discs = el.querySelectorAll("[data-disc]");
        if (discs.length)
          tl.from(
            discs,
            {
              scale: 0,
              duration: 1.4,
              ease: "expo.out",
              clearProps: "transform",
            },
            0.2,
          );

        // Photos open out of their rounded corner: data-unveil="100% 0%" is the circle's origin.
        el.querySelectorAll<HTMLElement>("[data-unveil]").forEach((box) => {
          const at = box.dataset.unveil || "50% 50%";
          tl.fromTo(
            box,
            { clipPath: `circle(0% at ${at})` },
            {
              clipPath: `circle(150% at ${at})`,
              duration: 1.6,
              ease: "power2.inOut",
              clearProps: "clipPath",
            },
            0,
          );
        });

        // Numbers count up from zero; the real value is in the HTML for no-JS and reduced motion.
        el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
          const end = Number(n.dataset.count);
          const v = { x: 0 };
          n.textContent = "0";
          tl.to(
            v,
            {
              x: end,
              duration: 1.6,
              ease: "power2.out",
              onUpdate: () => (n.textContent = String(Math.round(v.x))),
            },
            0.3,
          );
        });

        el.querySelectorAll<HTMLElement>("[data-parallax]").forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.12, yPercent: -4 },
            {
              scale: 1.12,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        });
        return () => window.removeEventListener("intro-done", play);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className={className}
      id={id}
      style={style}
      aria-label={ariaLabel}
      aria-labelledby={labelledBy}
    >
      {children}
    </section>
  );
}

/**
 * A heading split into masked lines. Words between asterisks take the accent colour:
 * <Lines lines={["Rooms *& suites*"]} />
 */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="line">
          <span>
            {l
              .split("*")
              .map((part, k) => (k % 2 ? <em key={k}>{part}</em> : part))}
          </span>
        </span>
      ))}
    </>
  );
}

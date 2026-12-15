"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Opening intro on every page load: the logo rises on navy and a gold line draws
 * under it, then the navy screen shrinks into the gold sun at the hero photo's corner and
 * the hero animates in. A click or any key skips it. The inline script in the layout
 * decides whether it plays (not for reduced motion or automated browsers) and removes it
 * after 6 seconds if scripts never run. With a section link (#rooms) the page stays there.
 */
export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!el || !root.classList.contains("intro-on")) {
      setDone(true);
      return;
    }
    if (!location.hash) window.scrollTo(0, 0);
    const logo = el.querySelector("[data-intro-logo]");
    const line = el.querySelector("[data-intro-line]");

    // The gold sun sits at the top-left corner of the hero photo; off screen, use the centre.
    const sun = () => {
      const r = document.querySelector("#top .c-tl")?.getBoundingClientRect();
      return r && r.top >= 0 && r.top < innerHeight
        ? `${Math.round(r.left)}px ${Math.round(r.top)}px`
        : "50% 50%";
    };

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      root.classList.remove("intro-on");
      window.dispatchEvent(new Event("intro-done"));
      setDone(true);
    };

    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(
      logo,
      { yPercent: 25, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
      0.15,
    )
      .fromTo(
        line,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: "power2.inOut" },
        0.55,
      )
      .to(
        [logo, line],
        { opacity: 0, y: -8, duration: 0.35, ease: "power2.in" },
        1.5,
      )
      .fromTo(
        el,
        { clipPath: () => `circle(150% at ${sun()})` },
        {
          clipPath: () => `circle(0% at ${sun()})`,
          duration: 1.05,
          ease: "power3.inOut",
        },
        1.6,
      );

    const skip = () => tl.progress(1);
    el.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      el.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      tl.kill();
    };
  }, []);

  if (done) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-lenis-prevent
      className="intro fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center gap-6 bg-navy-deep"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        data-intro-logo
        src="/logo-white.png"
        alt=""
        width={480}
        height={223}
        className="w-[min(64vw,300px)] opacity-0"
      />
      <span
        data-intro-line
        // An inline transform, not Tailwind's scale-x-0 (the CSS scale property), so GSAP can grow it.
        style={{ transform: "scaleX(0)" }}
        className="h-px w-[160px] origin-center bg-gold"
      />
    </div>
  );
}

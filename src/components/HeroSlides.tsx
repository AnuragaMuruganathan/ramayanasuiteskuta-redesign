"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Img from "./Img";

const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Hero photos. Each new photo spreads out from the top-left corner, where the gold sun sits,
 * over the one before it, then drifts in a slow zoom. No counters, no play or pause controls.
 */
export default function HeroSlides({
  images,
  alts,
  interval = 6500,
}: {
  images: string[];
  alts: string[];
  interval?: number;
}) {
  const reduce = useReducedMotion();
  // n only ever grows, so every new photo stacks above the previous one.
  const [n, setN] = useState(0);
  const i = n % images.length;

  useEffect(() => {
    if (reduce || images.length < 2) return;
    const t = window.setInterval(() => setN((v) => v + 1), interval);
    return () => window.clearInterval(t);
  }, [images.length, interval, reduce]);

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={n}
        className="ph absolute inset-0"
        style={{ zIndex: n + 1 }}
        initial={{ clipPath: "circle(0% at 0% 0%)" }}
        animate={{ clipPath: "circle(150% at 0% 0%)" }}
        // The old photo stays put underneath until the new one has covered it.
        exit={{ opacity: 0, transition: { delay: 1.7, duration: 0 } }}
        transition={{ duration: 1.7, ease: EASE }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: reduce ? 1 : 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: interval / 1000 + 2, ease: "linear" }}
        >
          <Img name={images[i]} alt={alts[i]} priority={n === 0} />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

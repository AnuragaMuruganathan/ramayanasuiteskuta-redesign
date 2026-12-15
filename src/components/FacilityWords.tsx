"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FACILITIES } from "@/data/site";
import { panelProps, tabProps } from "./tabs";
import Img from "./Img";

const CORNERS = ["c-bl", "", "c-tr"];

/**
 * Facilities as a run of large words. The chosen word turns navy with a gold
 * underline; its three photos and one-line description sit underneath.
 */
export default function FacilityWords({
  heading,
}: {
  heading: React.ReactNode;
}) {
  const [active, setActive] = useState(0);
  const f = FACILITIES[active];

  return (
    <div className="flex h-full flex-col gap-5 p-[var(--pad)] lg:gap-6">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        {heading}
        <p
          aria-live="polite"
          data-reveal
          className="lede max-w-[40ch] text-muted lg:text-right"
        >
          {f.text}
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Facilities"
        data-reveal
        className="flex flex-wrap items-center gap-x-[0.65em] gap-y-0 text-[clamp(26px,3vw,46px)]"
      >
        {FACILITIES.map((x, k) => {
          const on = k === active;
          return (
            <button
              key={x.id}
              type="button"
              {...tabProps("facility", k, active, FACILITIES.length, setActive)}
              onClick={() => setActive(k)}
              className={`min-h-[44px] leading-[1.15] decoration-2 underline-offset-[0.2em] transition-colors duration-300 ${
                on ? "text-navy-deep underline decoration-gold" : "text-navy/60 hover:text-navy-deep"
              }`}
            >
              {x.name}
            </button>
          );
        })}
      </div>

      <div
        {...panelProps("facility", active)}
        className="morph grid min-h-0 flex-1 grid-cols-3 gap-[var(--gap)]"
      >
        {f.images.map((img, k) => (
          <div
            key={k}
            className={`ph min-h-[150px] sm:min-h-[220px] lg:min-h-0 ${CORNERS[k]}`}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={img}
                className="absolute inset-0"
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.3 } }}
                transition={{
                  duration: 0.8,
                  delay: k * 0.08,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                <Img
                  name={img}
                  alt={k === 0 ? `${f.name} at Ramayana Suites & Resort` : ""}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

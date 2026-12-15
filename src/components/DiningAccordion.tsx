"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { VENUES } from "@/data/site";
import Img from "./Img";

/**
 * Four venues as photo columns. The chosen column widens and its top corner rounds
 * into a quarter circle; its details fade in underneath. On phones every venue is shown open.
 */
export default function DiningAccordion() {
  const [active, setActive] = useState(0);

  return (
    <ul className="flex min-h-0 flex-1 flex-col gap-8 lg:flex-row lg:gap-[var(--gap)]">
      {VENUES.map((v, k) => {
        const on = k === active;
        return (
          <li
            key={v.id}
            data-open={on}
            data-reveal
            className="acc-item flex min-h-0 min-w-0 flex-col"
          >
            <button
              type="button"
              onClick={() => setActive(k)}
              aria-expanded={on}
              aria-controls={`venue-${v.id}`}
              className="group flex min-h-0 flex-1 flex-col text-left lg:min-w-0"
            >
              <span
                className={`ph zoom block aspect-[16/10] w-full transition-[border-radius] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:aspect-auto lg:min-h-0 lg:flex-1 ${
                  on ? "rounded-tr-[var(--corner)]" : "rounded-tr-none"
                }`}
              >
                <Img
                  name={v.images[0]}
                  alt={`${v.name} at Ramayana Suites & Resort`}
                />
              </span>
              <span
                className={`mt-4 block text-[20px] leading-[1.15] transition-colors duration-300 lg:h-[2.3em] lg:text-[clamp(18px,1.5vw,22px)] ${
                  on ? "text-gold" : "text-white group-hover:text-gold"
                }`}
              >
                {v.name}
              </span>
            </button>
            {/* Fixed height on desktop keeps every photo the same height; closed venues show nothing here. */}
            <div
              id={`venue-${v.id}`}
              className="lg:h-[100px] lg:overflow-hidden"
            >
              <motion.div
                key={on ? "open" : "closed"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: on ? 0.3 : 0 }}
                className={`flex flex-col gap-1 text-[15px] leading-[1.55] text-white/85 ${on ? "" : "lg:hidden"}`}
              >
                <p className="text-white/70">{v.cuisine}</p>
                <p className="max-w-[46ch]">{v.text}</p>
                <p className="text-gold">
                  Open {v.hours} ·{" "}
                  <a
                    href={`tel:${v.phone.replace(/\s/g, "")}`}
                    className="underline decoration-gold/50 underline-offset-4 hover:decoration-gold"
                  >
                    {v.phone}
                  </a>
                </p>
              </motion.div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

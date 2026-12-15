"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ROOMS, bookingUrl } from "@/data/site";
import { panelProps, tabProps } from "./tabs";
import Img from "./Img";

/**
 * Room index: a ruled two-column list of every room and suite. Choosing a name
 * swaps the quarter-corner photo and the short description beside it.
 */
export default function RoomIndex({ heading }: { heading: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const r = ROOMS[active];

  return (
    <div className="grid h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="morph relative min-h-[300px] lg:min-h-0">
        <div data-unveil="100% 0%" className="ph c-tr h-full min-h-[300px] lg:min-h-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={r.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <Img
                name={r.images[0]}
                alt={`${r.name} at Ramayana Suites & Resort`}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex min-h-0 flex-col justify-center gap-5 p-[var(--pad)] lg:gap-6">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          {heading}
          <p data-reveal className="lede text-muted">
            11 ways to stay, 35 to 100 sqm.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Rooms and suites"
          aria-orientation="vertical"
          data-reveal
          className="grid gap-x-8 sm:grid-cols-2"
        >
          {ROOMS.map((room, k) => {
            const on = k === active;
            return (
              <button
                key={room.slug}
                type="button"
                {...tabProps("room", k, active, ROOMS.length, setActive)}
                onClick={() => setActive(k)}
                className={`flex min-h-[44px] items-center justify-between gap-4 border-b text-left text-[17px] transition-colors duration-300 ${
                  on
                    ? "border-gold text-navy-deep"
                    : "border-navy/15 text-ink/70 hover:text-navy-deep"
                }`}
              >
                <span>{room.name}</span>
                <span className="shrink-0 whitespace-nowrap font-serif text-[14px] text-muted">
                  {room.size}
                </span>
              </button>
            );
          })}
        </div>

        <div {...panelProps("room", active)} className="min-h-[118px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={r.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-3"
            >
              <p className="text-[16px] leading-[1.6]">{r.short}</p>
              <p className="flex flex-wrap items-center gap-x-3 text-[15px] text-muted">
                <span>{r.guests}</span>
                <span aria-hidden="true" className="dot" />
                <span>{r.beds}</span>
                <span aria-hidden="true" className="dot" />
                <span>{r.view} view</span>
              </p>
              <a
                href={bookingUrl()}
                target="_blank"
                rel="noopener"
                className="btn btn-navy self-start"
              >
                Book this {r.suite ? "suite" : "room"}
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

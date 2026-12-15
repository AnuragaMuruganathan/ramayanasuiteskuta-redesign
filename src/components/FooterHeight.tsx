"use client";

import { useEffect } from "react";

/** Writes the footer's real height into --footer-h so the last section + footer fill exactly one screen. */
export default function FooterHeight() {
  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);
  return null;
}

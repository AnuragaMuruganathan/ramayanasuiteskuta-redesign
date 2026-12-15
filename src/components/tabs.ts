import type { KeyboardEvent } from "react";

const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const tabId = (id: string, k: number, ids?: string[]) => ids?.[k] ?? `${id}-tab-${k}`;

/**
 * ARIA tab props with roving tabindex and Arrow/Home/End keys. Pair with panelProps(id, active).
 * Pass `ids` to give the tabs their own element ids (used as deep-link anchors).
 */
export function tabProps(id: string, k: number, active: number, count: number, select: (k: number) => void, ids?: string[]) {
  return {
    id: tabId(id, k, ids),
    role: "tab" as const,
    "aria-selected": k === active,
    "aria-controls": `${id}-panel`,
    tabIndex: k === active ? 0 : -1,
    onKeyDown: (e: KeyboardEvent) => {
      let n: number | null = null;
      if (e.key in STEP) n = (active + STEP[e.key] + count) % count;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = count - 1;
      if (n === null) return;
      e.preventDefault();
      select(n);
      document.getElementById(tabId(id, n, ids))?.focus();
    },
  };
}

export function panelProps(id: string, active: number, ids?: string[]) {
  return { id: `${id}-panel`, role: "tabpanel" as const, "aria-labelledby": tabId(id, active, ids) };
}

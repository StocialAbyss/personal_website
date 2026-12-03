"use client";

import { useEffect } from "react";

// Timeline popups open downward unless there isn't room below the entry and
// there is more room above; then the entry gets data-flip and the popup
// opens upward instead (styles in app/globals.css).
export default function PopupFlip() {
  useEffect(() => {
    const place = (e: Event) => {
      const entry = (e.target as HTMLElement).closest<HTMLElement>(".period");
      const pop = entry?.querySelector<HTMLElement>(".period-pop");
      const anchor = pop?.parentElement;
      if (!entry || !pop || !anchor) return;
      const box = anchor.getBoundingClientRect();
      const below = window.innerHeight - box.bottom;
      const above = box.top;
      const need = pop.offsetHeight;
      if (need > below && above > below) entry.dataset.flip = "";
      else delete entry.dataset.flip;
    };
    document.addEventListener("mouseover", place, { passive: true });
    document.addEventListener("focusin", place);
    return () => {
      document.removeEventListener("mouseover", place);
      document.removeEventListener("focusin", place);
    };
  }, []);
  return null;
}

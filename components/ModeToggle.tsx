"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { HINT_STORAGE_KEY, MODES, MODE_HOME, MODE_LABEL, modeFromPath, type Mode } from "@/lib/mode";
import { runModeTransition } from "@/lib/modeTransition";

const HINT_DELAY_MS = 1200;
const HINT_VISIBLE_MS = 9000;

export default function ModeToggle() {
  const pathname = usePathname();
  const router = useRouter();
  const mode = modeFromPath(pathname);
  const [hint, setHint] = useState(false);

  // Make the other mode instant to switch to.
  useEffect(() => {
    router.prefetch(MODE_HOME[mode === "work" ? "lens" : "work"]);
  }, [mode, router]);

  // First visit to Work: show the Lens hint once.
  useEffect(() => {
    if (mode !== "work") {
      setHint(false);
      return;
    }
    let seen = true;
    try {
      seen = localStorage.getItem(HINT_STORAGE_KEY) === "1";
    } catch {
      /* storage blocked: skip the hint rather than show it every visit */
    }
    if (seen) return;
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(HINT_STORAGE_KEY, "1");
      } catch {}
      setHint(true);
    }, HINT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [mode]);

  useEffect(() => {
    if (!hint) return;
    const timer = window.setTimeout(() => setHint(false), HINT_VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [hint]);

  function switchTo(next: Mode, event: MouseEvent<HTMLButtonElement>) {
    setHint(false);
    if (next === mode) return;
    const rect = event.currentTarget.getBoundingClientRect();
    runModeTransition(() => router.push(MODE_HOME[next]), {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  }

  return (
    <div className="relative">
      <div role="group" aria-label="Site mode" className="relative grid grid-cols-2 rounded-full border border-line p-1">
        <span
          aria-hidden
          className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-fg transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)]"
          style={{ transform: mode === "lens" ? "translateX(100%)" : "none" }}
        />
        {MODES.map((m) => {
          const active = m === mode;
          return (
            <button
              key={m}
              type="button"
              aria-pressed={active}
              aria-describedby={m === "lens" && hint ? "lens-hint" : undefined}
              onClick={(event) => switchTo(m, event)}
              className={`relative z-10 h-9 rounded-full px-4 text-sm font-semibold transition-colors duration-300 ${
                active ? "text-canvas" : "text-fg hover:opacity-70"
              }`}
            >
              {MODE_LABEL[m]}
            </button>
          );
        })}
      </div>

      {hint && (
        <div
          id="lens-hint"
          role="status"
          className="hint-in absolute inset-x-0 top-full mx-auto mt-3 flex w-max max-w-[min(17rem,calc(100vw-2rem))] items-start gap-3 rounded-2xl bg-fg py-3 pl-4 pr-3 text-sm leading-snug text-canvas shadow-[0_10px_30px_rgba(0,0,0,.18)]"
        >
          <span>Switch to Play to see my photography</span>
          <button
            type="button"
            onClick={() => setHint(false)}
            aria-label="Dismiss hint"
            className="-m-1 grid h-6 w-6 shrink-0 place-items-center rounded-full opacity-70 hover:opacity-100"
          >
            <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M1 1l8 8M9 1L1 9" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

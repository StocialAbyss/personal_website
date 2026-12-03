// Wraps a mode switch in a View Transition so the new mode opens like an
// aperture from the toggle. Falls back to an instant switch when the browser
// lacks View Transitions or the visitor prefers reduced motion.

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => Promise<void> | void) => unknown;
};

let pending: (() => void) | null = null;

/** Called by ModeSync once the new route has rendered. */
export function finishModeTransition() {
  if (pending) {
    const resolve = pending;
    pending = null;
    resolve();
  }
}

export function runModeTransition(navigate: () => void, origin?: { x: number; y: number }) {
  const doc = document as ViewTransitionDocument;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!doc.startViewTransition || reduceMotion) {
    navigate();
    return;
  }

  if (origin) {
    const root = document.documentElement;
    root.style.setProperty("--aperture-x", `${Math.round(origin.x)}px`);
    root.style.setProperty("--aperture-y", `${Math.round(origin.y)}px`);
  }

  doc.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        finishModeTransition();
        pending = resolve;
        // Never hold the page frozen if the route is slow to arrive.
        window.setTimeout(() => {
          if (pending === resolve) finishModeTransition();
        }, 1500);
        navigate();
      }),
  );
}

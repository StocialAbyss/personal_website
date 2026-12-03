// Wraps a mode switch in a View Transition so the page flips over like a card:
// Work turns away and Play turns in (and back the other way). With reduced
// motion on, it's a gentler version: a slight tilt that cross-fades, about a
// third of a second. Browsers without View Transitions
// switch instantly.

type ViewTransition = { finished: Promise<void> };
type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => Promise<void> | void) => ViewTransition;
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

/** `to` is the mode being switched to; it sets which way the page flips. */
export function runModeTransition(navigate: () => void, to: "work" | "lens") {
  const doc = document as ViewTransitionDocument;
  if (!doc.startViewTransition) {
    navigate();
    return;
  }

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Reduced motion gets a short, slight tilt instead of the full turn.
  root.dataset.modeSwitch = `${reduceMotion ? "soft" : "flip"}-${to === "lens" ? "left" : "right"}`;

  const transition = doc.startViewTransition(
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
  transition.finished.finally(() => {
    delete root.dataset.modeSwitch;
  });
}

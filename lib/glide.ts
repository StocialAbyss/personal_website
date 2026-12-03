// Smoothly scroll to an in-page target, animated in JS so the glide happens
// even where CSS scroll-behavior is off (e.g. with reduced motion on).
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function glideTo(hash: string, duration = 900) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return false;
  const from = window.scrollY;
  const to = target.getBoundingClientRect().top + from;
  const start = performance.now();
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  const step = (now: number) => {
    const t = Math.min((now - start) / duration, 1);
    window.scrollTo(0, from + (to - from) * easeInOutCubic(t));
    if (t < 1) requestAnimationFrame(step);
    else {
      root.style.scrollBehavior = previous;
      history.replaceState(null, "", hash);
      target.focus({ preventScroll: true });
    }
  };
  requestAnimationFrame(step);
  return true;
}

export type Mode = "work" | "lens";

export const MODES: Mode[] = ["work", "lens"];

export const MODE_LABEL: Record<Mode, string> = { work: "Work", lens: "Lens" };

/** Where each mode's home page lives. */
export const MODE_HOME: Record<Mode, string> = { work: "/", lens: "/lens" };

/** localStorage key for the last mode the visitor viewed. */
export const MODE_STORAGE_KEY = "dl-mode";

/** localStorage key set once the "Switch to Lens" hint has been shown. */
export const HINT_STORAGE_KEY = "dl-lens-hint-seen";

export function modeFromPath(pathname: string | null): Mode {
  if (!pathname) return "work";
  return pathname === "/lens" || pathname.startsWith("/lens/") ? "lens" : "work";
}

/**
 * Runs in <head> before first paint, so the page never flashes the wrong mode.
 * 1. Sets <html data-mode> from the URL, so shared links always open their own mode.
 * 2. Remembered mode: a visitor who last used Lens and opens the bare site root
 *    directly (typed or bookmarked, so no referrer) is sent to /lens. Anyone
 *    arriving from a link (LinkedIn, GitHub, another page) gets the URL's mode.
 */
export const modeBootScript = `(function(){try{
var p=location.pathname,d=document.documentElement;
var m=(p==="/lens"||p.indexOf("/lens/")===0)?"lens":"work";
if(p==="/"&&!location.hash&&!location.search&&!document.referrer&&localStorage.getItem(${JSON.stringify(
  MODE_STORAGE_KEY,
)})==="lens"){location.replace("/lens");m="lens";}
d.setAttribute("data-mode",m);
}catch(e){}})();`;

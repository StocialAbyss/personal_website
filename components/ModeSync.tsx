"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { MODE_STORAGE_KEY, modeFromPath } from "@/lib/mode";
import { finishModeTransition } from "@/lib/modeTransition";

/** Keeps <html data-mode> and the remembered mode in step with the URL. */
export default function ModeSync() {
  const pathname = usePathname();
  const mode = modeFromPath(pathname);

  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    try {
      localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch {
      /* storage blocked: memory is a convenience only */
    }
    finishModeTransition();
  }, [mode, pathname]);

  return null;
}

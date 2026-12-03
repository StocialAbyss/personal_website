"use client";

import { useState } from "react";

export const EMAIL = "daryllai28@gmail.com";

// The address as plain, selectable text plus a copy button, so it works on
// machines with no mail app set up.
export default function CopyEmail({ className = "" }: { className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2400);
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-3 ${className}`}>
      <a href={`mailto:${EMAIL}`} className="break-all text-2xl font-extrabold tracking-[-.03em] underline decoration-2 underline-offset-[6px] md:text-4xl">
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-ink bg-white px-4 text-sm font-bold hover:bg-lime transition-colors"
      >
        <svg aria-hidden width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {state === "copied" ? <path d="M3 8.5l3.2 3L13 4.5" /> : <><rect x="5" y="5" width="8" height="9" rx="1.5" /><path d="M3 11V3.5A1.5 1.5 0 0 1 4.5 2H10" /></>}
        </svg>
        {state === "copied" ? "Copied" : "Copy address"}
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Email address copied" : state === "failed" ? "Couldn't copy. Select the address to copy it." : ""}
      </span>
      {state === "failed" && <span className="text-sm font-semibold">Couldn&apos;t copy. Select the address instead.</span>}
    </div>
  );
}

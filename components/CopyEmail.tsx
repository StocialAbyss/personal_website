"use client";

import { useState } from "react";

export const EMAIL = "daryllai28@gmail.com";

// The email address as a button-sized link, plus a copy button, so it works
// on machines with no mail app set up.
export default function CopyEmail() {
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
    <div className="inline-flex items-stretch overflow-hidden rounded-lg border border-line bg-surface">
      <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 px-4 py-3 font-medium hover:text-accent transition-colors">
        <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1.5" y="3" width="13" height="10" rx="1.5" />
          <path d="M2 4l6 5 6-5" />
        </svg>
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={state === "copied" ? "Copied" : "Copy email address"}
        title={state === "copied" ? "Copied" : "Copy email address"}
        className="grid w-11 place-items-center border-l border-line hover:bg-canvas transition-colors"
      >
        <svg aria-hidden width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {state === "copied" ? <path d="M3 8.5l3.2 3L13 4.5" /> : <><rect x="5" y="5" width="8" height="9" rx="1.5" /><path d="M3 11V3.5A1.5 1.5 0 0 1 4.5 2H10" /></>}
        </svg>
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Email address copied" : state === "failed" ? "Couldn't copy. Select the address to copy it." : ""}
      </span>
    </div>
  );
}

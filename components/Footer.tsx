"use client";

import { usePathname } from "next/navigation";
import { modeFromPath } from "@/lib/mode";

const instagram = { label: "Instagram", href: "https://www.instagram.com/dryl.jpeg/" };

export default function Footer() {
  const mode = modeFromPath(usePathname());
  // LinkedIn and GitHub live in the hero; Play keeps a link to the photo account.
  const items = mode === "lens" ? [instagram] : [];

  return (
    <footer className="border-t border-line py-8">
      <div className="shell flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm font-semibold">
        <p>© {new Date().getFullYear()} Daryl Lai</p>
        {items.length > 0 && (
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {items.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-[6px] decoration-2 hover:underline"
              >
                {item.label}
                {item === instagram && <span className="muted font-normal"> @dryl.jpeg</span>}
              </a>
            </li>
          ))}
        </ul>
        )}
      </div>
    </footer>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { modeFromPath } from "@/lib/mode";

const contactLinks = [
  { label: "Email", href: "mailto:daryllai28@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/daryllaiwhlyk/" },
  { label: "GitHub", href: "https://github.com/StocialAbyss" },
];

const instagram = { label: "Instagram", href: "https://www.instagram.com/dryl.jpeg/" };

export default function Footer() {
  const mode = modeFromPath(usePathname());
  const items = mode === "lens" ? [instagram, ...contactLinks] : contactLinks;

  return (
    <footer className="border-t border-line py-8">
      <div className="shell flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm font-semibold">
        <p>© {new Date().getFullYear()} Daryl Lai</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {items.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="underline-offset-[6px] decoration-2 hover:underline"
              >
                {item.label}
                {item === instagram && <span className="muted font-normal"> @dryl.jpeg</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

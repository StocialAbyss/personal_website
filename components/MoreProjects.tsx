"use client";

import { useId, useState } from "react";
import Arrow from "@/components/Arrow";
import ProjectMedia from "@/components/ProjectMedia";
import type { Project } from "@/content/projects";

function SmallCard({ project }: { project: Project }) {
  const thumb = project.images[0];
  return (
    <article className="flex flex-col overflow-hidden rounded-[22px] border border-white/15 bg-white/[.04]">
      {thumb && (
        <div className="bg-white/[.06] p-4">
          <ProjectMedia image={thumb} sizes="(max-width: 768px) 92vw, 360px" className="aspect-[16/10] shadow-none" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-xl font-extrabold tracking-[-.03em]">{project.title}</h3>
        <p className="mt-1 text-sm text-white/55">{project.context}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-white/75">{project.outcome}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((item) => (
            <li key={item} className="rounded-full border border-white/20 px-2.5 py-1 text-xs font-semibold text-white/80">
              {item}
            </li>
          ))}
        </ul>
        {!project.links.repo && !project.links.live && (
          <p className="mt-auto pt-5 text-sm font-semibold text-white/55">Company code, not public</p>
        )}
        {(project.links.repo || project.links.live) && (
          <div className="mt-auto flex gap-5 pt-5 text-sm font-bold">
            {project.links.repo && (
              <a href={project.links.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-lime transition-colors">
                GitHub <Arrow dir="up-right" />
                <span className="sr-only"> repository for {project.title}</span>
              </a>
            )}
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-lime transition-colors">
                Live site <Arrow dir="up-right" />
                <span className="sr-only"> for {project.title}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function MoreProjects({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState(false);
  const gridId = useId();

  return (
    <div className="mt-12">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={gridId}
        className="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 font-bold hover:bg-white hover:text-ink transition-colors"
      >
        {open ? "Hide more projects" : `Show ${projects.length} more projects`}
        <svg
          aria-hidden
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 4.5l4 4 4-4" />
        </svg>
      </button>

      {/* Tailwind's `grid` would override the hidden attribute, so toggle the class. */}
      <div id={gridId} className={open ? "mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" : "hidden"}>
        {projects.map((project) => (
          <SmallCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}

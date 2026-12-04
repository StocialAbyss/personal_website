import type { CSSProperties } from "react";
import { RepoLink } from "@/components/Timeline";
import { getProject, type Project } from "@/content/projects";

// The three strongest projects, readable at a glance before the timeline.
// The timeline still lists every project in its period; this is the summary.
const FEATURED = ["fraud-review-platform", "quant-kings", "rooflens-sg"];

const featured: Project[] = FEATURED.map((slug) => {
  const p = getProject(slug);
  if (!p) throw new Error(`Selected work lists unknown project "${slug}".`);
  return p;
});

export default function SelectedWork() {
  return (
    <section aria-labelledby="selected-work" className="border-t border-line py-16 md:py-24">
      <div className="shell">
        <h2 id="selected-work" data-scroll="" className="mono text-xs tracking-[.14em] text-fg-muted">
          SELECTED WORK
        </h2>
        <ul className="mt-6 grid gap-4 md:mt-8 md:grid-cols-3 md:gap-5">
          {featured.map((p, i) => (
            <li
              key={p.slug}
              data-scroll=""
              style={{ transitionDelay: `${i * 80}ms` } as CSSProperties}
              className="flex flex-col rounded-[14px] border border-line bg-surface p-5 shadow-[inset_0_3px_0_var(--accent),0_1px_2px_rgba(13,17,23,.05)] md:p-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-semibold tracking-[-.015em]">{p.title}</h3>
                <RepoLink project={p} />
              </div>
              <p className="mt-1 text-sm text-fg-muted">{p.context}</p>
              <p className="mt-4 flex-1 leading-relaxed">{p.outcome}</p>
              <p className="mono mt-5 text-xs leading-relaxed text-fg-muted">
                <span className="sr-only">Built with </span>
                {p.stack.join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

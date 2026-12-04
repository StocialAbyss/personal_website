import { projects, type Project } from "@/content/projects";

// "Things I've built": every project, the strongest three first, each readable
// at a glance. Copy lives in content/projects.ts.
const LEAD = ["fraud-review-platform", "quant-kings", "rooflens-sg"];

const ordered: Project[] = [
  ...LEAD.map((slug) => {
    const p = projects.find((x) => x.slug === slug);
    if (!p) throw new Error(`"Things I've built" lists unknown project "${slug}".`);
    return p;
  }),
  ...projects.filter((p) => !LEAD.includes(p.slug)),
];

/** The project's GitHub pill, or "Private" when the code isn't public. */
function RepoLink({ project }: { project: Project }) {
  return project.links.repo ? (
    <a
      href={project.links.repo}
      target="_blank"
      rel="noreferrer"
      className="mono shrink-0 rounded-full border border-line px-2.5 py-0.5 text-xs transition-colors hover:border-fg hover:bg-fg hover:text-canvas"
    >
      GitHub
      <span className="sr-only"> repository for {project.title}</span>
    </a>
  ) : (
    <span className="mono shrink-0 text-xs text-fg-muted">Private</span>
  );
}

export default function Built() {
  return (
    <section aria-labelledby="built-title" className="border-t border-line py-16 md:py-24">
      <div className="shell">
        <h2 id="built-title" data-scroll="" className="mono text-xs tracking-[.14em] text-fg-muted">
          THINGS I&apos;VE BUILT
        </h2>
        <ul className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {ordered.map((p) => (
            <li
              key={p.slug}
              data-scroll=""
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
              {p.links.live && (
                <a
                  href={p.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 self-start text-sm font-semibold underline decoration-[var(--line)] underline-offset-4 hover:decoration-current"
                >
                  Try it live<span className="sr-only">: {p.title}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

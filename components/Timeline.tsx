import Arrow from "@/components/Arrow";
import { credentials } from "@/content/profile";
import type { Project } from "@/content/projects";
import { KIND_LABEL, formatRange, timeline, type PeriodKind, type TimelineEntry } from "@/content/timeline";

const KIND_COLOR: Record<PeriodKind, string> = {
  study: "bg-accent",
  work: "bg-[#0f8b7a]",
  service: "bg-[#6b7280]",
  side: "bg-[#b7791f]",
};

// ---- Project cards inside a period ---------------------------------------

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="flex flex-col rounded-xl border border-line bg-surface p-4">
      <h4 className="font-semibold tracking-[-.01em]">{project.title}</h4>
      <p className="mt-0.5 text-sm text-fg-muted">{project.context}</p>
      <p className="mt-2 text-[15px] leading-relaxed">{project.outcome}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.stack.map((item) => (
          <li key={item} className="pill">{item}</li>
        ))}
      </ul>
      <div className="mt-auto pt-4 text-sm font-medium">
        {project.links.repo ? (
          <a href={project.links.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent transition-colors">
            GitHub <Arrow dir="up-right" />
            <span className="sr-only"> repository for {project.title}</span>
          </a>
        ) : (
          <span className="text-fg-muted">Company code, not public</span>
        )}
      </div>
    </li>
  );
}

// ---- One period ------------------------------------------------------------

// Education sits right of the centre line; work, service and side projects left.
const isEducation = (period: TimelineEntry) => period.kind === "study";

function PeriodItem({ period }: { period: TimelineEntry }) {
  const projects = period.projectList;
  const right = isEducation(period);
  const hasMore = Boolean(period.detail) || projects.length > 0;
  const hint = projects.length > 0 ? `${projects.length} project${projects.length > 1 ? "s" : ""}` : "More";

  return (
    <li
      id={`period-${period.id}`}
      className={`period relative min-w-0 scroll-mt-24 pb-12 pl-8 md:pb-14 ${
        right ? "md:col-start-2 md:pl-12" : "md:col-start-1 md:pl-0 md:pr-12 md:text-right"
      }`}
    >
      {/* Node on the line, with a short tick reaching toward the entry */}
      <span
        aria-hidden
        className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full ring-4 ring-canvas ${KIND_COLOR[period.kind]} ${
          right ? "md:-left-[5.5px]" : "md:left-auto md:-right-[5.5px]"
        }`}
      />
      <span aria-hidden className={`absolute top-[11px] hidden h-px w-7 bg-line md:block ${right ? "left-3" : "right-3"}`} />

      {/* Header; the popup hangs off its bottom edge. */}
      <div className="relative">
      <p className="mono text-sm">
        {formatRange(period.start, period.end)}
        <span className="text-fg-muted"> · {KIND_LABEL[period.kind]}</span>
      </p>
      <h3 className="mt-2 text-xl font-semibold tracking-[-.015em] md:text-2xl">{period.title}</h3>
      <p className="mt-1 text-fg-muted">{period.org}</p>

      {hasMore && (
        <>
          {/* Shown only where hover exists; focusing it opens the details for keyboard users. */}
          <button type="button" className="period-hint mono mt-3 items-center gap-1.5 rounded text-xs text-fg-muted">
            {hint}
            <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className="period-chevron" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 3.5 5 6.5 8 3.5" />
            </svg>
          </button>
          <div className={`period-pop ${right ? "period-pop-right" : "period-pop-left"}`}>
            <div className="period-pop-card">
              {period.detail && <p className="max-w-[60ch] leading-relaxed">{period.detail}</p>}
              {projects.length > 0 && (
                <ul
                  className={`grid grid-cols-1 gap-3 ${period.detail ? "mt-4" : ""} ${projects.length > 1 ? "md:grid-cols-2" : ""}`}
                  aria-label={`Projects during ${period.title}`}
                >
                  {projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
      </div>
    </li>
  );
}

export default function Timeline() {
  return (
    <section id="timeline" className="section border-t border-line" aria-labelledby="timeline-title">
      <div className="shell">
        <h2 id="timeline-title" className="sr-only">Timeline</h2>

        {/* Column headings, desktop only: the line runs down the middle. */}
        <div aria-hidden className="mono hidden grid-cols-2 text-sm uppercase tracking-[.08em] text-fg-muted md:grid">
          <p className="pr-12 text-right">Work</p>
          <p className="pl-12">Education</p>
        </div>

        <ol className="relative grid grid-cols-1 md:mt-8 md:grid-cols-2">
          <span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-px bg-line md:left-1/2" />
          {timeline.map((period) => (
            <PeriodItem key={period.id} period={period} />
          ))}
        </ol>

        <div className="grid gap-4 border-t border-line pt-8 md:grid-cols-2 md:gap-0">
          <h3 className="mono text-sm text-fg-muted md:pr-12 md:text-right">Credentials</h3>
          <ul className="flex flex-col gap-2 md:pl-12">
            {credentials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

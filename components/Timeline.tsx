import type { CSSProperties } from "react";
import PopupFlip from "@/components/PopupFlip";
import type { Project } from "@/content/projects";
import { KIND_LABEL, formatRange, timeline, type PeriodKind, type TimelineEntry } from "@/content/timeline";

const KIND_COLOR: Record<PeriodKind, string> = {
  study: "bg-accent",
  work: "bg-[#0f8b7a]",
  service: "bg-[#6b7280]",
  side: "bg-[#b7791f]",
};

/** Raw kind colours, for the popup's accent edge. */
const KIND_HEX: Record<PeriodKind, string> = {
  study: "#1f4fe0",
  work: "#0f8b7a",
  service: "#6b7280",
  side: "#b7791f",
};

// ---- Projects inside a popup: a divided list, not cards in a card ----------

/** The project's GitHub pill, or "Private" when the code isn't public. */
export function RepoLink({ project }: { project: Project }) {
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

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="pop-row py-4 first:pt-0 last:pb-0">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="font-semibold tracking-[-.01em]">{project.title}</h4>
        <RepoLink project={project} />
      </div>
      <p className="mt-0.5 text-sm text-fg-muted">{project.context}</p>
      <p className="mt-2 text-[15px] leading-relaxed">{project.outcome}</p>
      <p className="mono mt-2.5 text-xs leading-relaxed text-fg-muted">
        <span className="sr-only">Built with </span>
        {project.stack.join(" · ")}
      </p>
    </li>
  );
}

// ---- One period ------------------------------------------------------------

// Education sits right of the centre line; work, service and side projects on the left.
const isEducation = (period: TimelineEntry) => period.kind === "study";

function PeriodItem({ period }: { period: TimelineEntry }) {
  const projects = period.projectList;
  const right = isEducation(period);
  const hasMore = Boolean(period.detail) || projects.length > 0;
  const hint = projects.length > 0 ? `${projects.length} project${projects.length > 1 ? "s" : ""}` : null;

  return (
    <li
      id={`period-${period.id}`}
      data-scroll=""
      className={`period relative min-w-0 scroll-mt-24 pb-12 pl-8 md:pb-14 ${
        right ? "md:col-start-2 md:pl-12" : "md:col-start-1 md:pl-0 md:pr-12 md:text-right"
      }`}
    >
      {/* Node on the line, with a short tick reaching toward the entry */}
      <span
        aria-hidden
        className={`period-dot absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full ring-4 ring-canvas ${KIND_COLOR[period.kind]} ${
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
      <h3 className="period-title mt-2 text-xl font-semibold tracking-[-.015em] md:text-2xl">{period.title}</h3>
      <p className="mt-1 text-fg-muted">{period.org}</p>

      {hasMore && (
        <>
          {/* The hint shows only where hover exists. Focusing it (or the hidden
              button on entries without projects) opens the popup for keyboard users. */}
          {hint ? (
            <button type="button" className="period-hint mono mt-3 rounded text-xs text-fg-muted">
              {hint}
            </button>
          ) : (
            <button type="button" className="sr-only">
              Details for {period.title}
            </button>
          )}
          <div className={`period-pop ${right ? "period-pop-right" : "period-pop-left"}`}>
            <span aria-hidden className="period-pop-caret" />
            <div
              className="period-pop-card"
              style={{ "--kind": KIND_HEX[period.kind] } as CSSProperties}
            >
              {period.detail && <p className="leading-relaxed">{period.detail}</p>}
              {projects.length > 0 && (
                <>
                  <p className={`mono flex items-center ${period.detail ? "mt-5" : ""} gap-3 text-[11px] uppercase tracking-[.1em] text-fg-muted`}>
                    Projects
                    <span aria-hidden className="h-px flex-1 bg-line" />
                  </p>
                  <ul className="mt-4 divide-y divide-line" aria-label={`Projects during ${period.title}`}>
                    {projects.map((project) => (
                      <ProjectRow key={project.slug} project={project} />
                    ))}
                  </ul>
                </>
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
        <p data-scroll="" className="hover-note mb-8 text-center text-fg-muted">
          Hover over each section to find out more.
        </p>
        <div aria-hidden data-scroll="" className="mono hidden grid-cols-2 text-sm uppercase tracking-[.08em] text-fg-muted md:grid">
          <p className="pr-12 text-right">Work</p>
          <p className="pl-12">Education</p>
        </div>

        <ol className="relative grid grid-cols-1 md:mt-8 md:grid-cols-2">
          <span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-px bg-line md:left-1/2" />
          {timeline.map((period) => (
            <PeriodItem key={period.id} period={period} />
          ))}
        </ol>
        <PopupFlip />

      </div>
    </section>
  );
}

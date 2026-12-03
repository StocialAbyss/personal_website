import Link from "next/link";
import Arrow from "@/components/Arrow";
import ProjectMedia from "@/components/ProjectMedia";
import { credentials } from "@/content/profile";
import type { Project } from "@/content/projects";
import { KIND_LABEL, formatRange, monthIndex, timeline, type PeriodKind, type TimelineEntry } from "@/content/timeline";

const KIND_COLOR: Record<PeriodKind, string> = {
  study: "bg-accent",
  work: "bg-[#0f8b7a]",
  service: "bg-[#6b7280]",
  side: "bg-[#b7791f]",
};

// ---- Overview: every period as a bar on one time axis ----------------------

function Overview() {
  const now = new Date();
  const nowYm = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const firstYear = Math.min(...timeline.map((p) => Number(p.start.slice(0, 4))));
  const lastYear = now.getFullYear() + 1;
  const from = monthIndex(`${firstYear}-01`);
  const span = monthIndex(`${lastYear}-01`) - from;
  const pct = (ym: string) => ((monthIndex(ym) - from) / span) * 100;
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

  const lanes: { label: string; kinds: PeriodKind[] }[] = [
    { label: "Study", kinds: ["study"] },
    { label: "Work", kinds: ["work", "service"] },
    { label: "Side", kinds: ["side"] },
  ];

  return (
    <div className="hidden rounded-2xl border border-line bg-surface p-6 md:block" aria-hidden>
      <div className="grid grid-cols-[64px_1fr] gap-y-3">
        {lanes.map((lane) => (
          <div key={lane.label} className="contents">
            <p className="mono self-center text-xs text-fg-muted">{lane.label}</p>
            <div className="relative h-7 rounded-md bg-canvas">
              {timeline
                .filter((p) => lane.kinds.includes(p.kind))
                .map((p) => {
                  const left = pct(p.start);
                  // Bars run to the end of their last month.
                  const right = p.end ? pct(p.end) + 100 / span : pct(nowYm) + 100 / span;
                  return (
                    <a
                      key={p.id}
                      href={`#period-${p.id}`}
                      tabIndex={-1}
                      title={`${p.title}, ${formatRange(p.start, p.end)}`}
                      className={`absolute inset-y-1 rounded ${KIND_COLOR[p.kind]} opacity-85 transition-opacity hover:opacity-100`}
                      style={{ left: `${left}%`, width: `max(${right - left}%, 6px)` }}
                    />
                  );
                })}
            </div>
          </div>
        ))}
        <div />
        <div className="relative h-5">
          {years.map((y) => (
            <span key={y} className="mono absolute -translate-x-1/2 text-[11px] text-fg-muted" style={{ left: `${pct(`${y}-01`)}%` }}>
              {y}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---- Project cards inside a period ---------------------------------------

function ProjectCard({ project }: { project: Project }) {
  const featured = project.tier === "featured";
  const cover = project.images[0];
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-fg/40">
      {featured && cover && (
        <div className="border-b border-line bg-canvas p-3">
          <ProjectMedia image={cover} sizes="(max-width: 768px) 90vw, 400px" className="aspect-[16/9] shadow-none" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h4 className="text-lg font-semibold tracking-[-.01em]">
          {featured ? (
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h4>
        <p className="mt-1 text-sm text-fg-muted">{project.context}</p>
        <p className="mt-3 text-[15px] leading-relaxed">{project.outcome}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((item) => (
            <li key={item} className="pill">{item}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-sm font-medium">
          {featured && (
            <span className="inline-flex items-center gap-1.5 text-accent" aria-hidden>
              Case study <Arrow />
            </span>
          )}
          {project.links.repo && (
            <a href={project.links.repo} target="_blank" rel="noreferrer" className="relative z-10 inline-flex items-center gap-1.5 hover:text-accent transition-colors">
              GitHub <Arrow dir="up-right" />
              <span className="sr-only"> repository for {project.title}</span>
            </a>
          )}
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer" className="relative z-10 inline-flex items-center gap-1.5 hover:text-accent transition-colors">
              Live site <Arrow dir="up-right" />
              <span className="sr-only"> for {project.title}</span>
            </a>
          )}
          {!project.links.repo && !project.links.live && <span className="text-fg-muted">Company code, not public</span>}
        </div>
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
  return (
    <li
      id={`period-${period.id}`}
      className={`relative min-w-0 scroll-mt-24 pb-14 pl-8 md:pb-16 ${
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

      <p className="mono text-sm">
        {formatRange(period.start, period.end)}
        <span className="text-fg-muted"> · {KIND_LABEL[period.kind]}</span>
      </p>
      <h3 className="mt-2 text-xl font-semibold tracking-[-.015em] md:text-2xl">{period.title}</h3>
      <p className="mt-1 text-fg-muted">{period.org}</p>
      {period.detail && (
        <p className={`mt-4 max-w-[60ch] leading-relaxed ${right ? "" : "md:ml-auto"}`}>{period.detail}</p>
      )}
      {projects.length > 0 && (
        <ul className={`mt-6 grid grid-cols-1 gap-4 text-left ${projects.length > 1 ? "xl:grid-cols-2" : ""}`} aria-label={`Projects during ${period.title}`}>
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Timeline() {
  return (
    <section id="timeline" className="section border-t border-line" aria-labelledby="timeline-title">
      <div className="shell">
        <h2 id="timeline-title" className="sr-only">Timeline</h2>

        <Overview />

        {/* Column headings, desktop only: the line runs down the middle. */}
        <div aria-hidden className="mono mt-14 hidden grid-cols-2 text-sm uppercase tracking-[.08em] text-fg-muted md:mt-20 md:grid">
          <p className="pr-12 text-right">Work</p>
          <p className="pl-12">Education</p>
        </div>

        <ol className="relative mt-10 grid grid-cols-1 md:mt-8 md:grid-cols-2">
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

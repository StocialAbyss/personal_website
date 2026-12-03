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

function PeriodItem({ period }: { period: TimelineEntry }) {
  const projects = period.projectList;
  return (
    <li id={`period-${period.id}`} className="relative scroll-mt-24 pb-14 pl-8 md:grid md:grid-cols-[200px_1fr] md:gap-10 md:pl-0">
      {/* Rail and node */}
      <span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-px bg-line md:left-[205px]" />
      <span aria-hidden className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full ring-4 ring-canvas ${KIND_COLOR[period.kind]} md:left-[200px]`} />

      <div className="md:pr-6 md:text-right">
        <p className="mono text-sm">{formatRange(period.start, period.end)}</p>
        <p className="mt-1 text-sm text-fg-muted">{KIND_LABEL[period.kind]}</p>
      </div>

      <div className="mt-3 min-w-0 md:mt-0 md:pl-6">
        <h3 className="text-xl font-semibold tracking-[-.015em] md:text-2xl">{period.title}</h3>
        <p className="mt-1 text-fg-muted">{period.org}</p>
        {period.detail && <p className="mt-4 max-w-[65ch] leading-relaxed">{period.detail}</p>}
        {projects.length > 0 && (
          <ul className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2" aria-label={`Projects during ${period.title}`}>
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function Timeline() {
  return (
    <section id="timeline" className="section border-t border-line" aria-labelledby="timeline-title">
      <div className="shell">
        <div className="grid gap-4 md:grid-cols-[1fr_1fr] md:items-end md:gap-16">
          <h2 id="timeline-title" className="section-title">Timeline</h2>
          <p className="max-w-[52ch] leading-relaxed text-fg-muted md:text-lg">
            Study and work, newest first, with the projects I built during each period. Projects with a case study open
            into the full write-up.
          </p>
        </div>

        <div className="mt-12 md:mt-16">
          <Overview />
        </div>

        <ol className="mt-14 md:mt-20">
          {timeline.map((period) => (
            <PeriodItem key={period.id} period={period} />
          ))}
        </ol>

        <div className="grid gap-4 border-t border-line pt-8 md:grid-cols-[200px_1fr] md:gap-10">
          <h3 className="mono text-sm text-fg-muted md:pr-6 md:text-right">Credentials</h3>
          <ul className="flex flex-col gap-2 md:pl-6">
            {credentials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

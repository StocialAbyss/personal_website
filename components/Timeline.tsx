import { KIND_LABEL, formatRange, timeline, type PeriodKind, type Period } from "@/content/timeline";

// Work and education, newest first, on a line down the middle: work on the
// left, education on the right. Everything is shown; nothing needs hovering.
const KIND_COLOR: Record<PeriodKind, string> = {
  study: "bg-accent",
  work: "bg-[#0f8b7a]",
  service: "bg-[#6b7280]",
};

const isEducation = (period: Period) => period.kind === "study";

function PeriodItem({ period }: { period: Period }) {
  const right = isEducation(period);

  return (
    <li
      id={`period-${period.id}`}
      data-scroll=""
      className={`relative min-w-0 scroll-mt-24 pb-12 pl-8 md:pb-14 ${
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
        <p className={`mt-3 max-w-[46ch] text-[15px] leading-relaxed text-fg/80 ${right ? "" : "md:ml-auto"}`}>{period.detail}</p>
      )}
    </li>
  );
}

export default function Timeline() {
  return (
    <section id="timeline" className="section border-t border-line" aria-labelledby="timeline-title">
      <div className="shell">
        <h2 id="timeline-title" className="sr-only">Experience and education</h2>

        {/* Column headings, desktop only: the line runs down the middle. */}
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
      </div>
    </section>
  );
}

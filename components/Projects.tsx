import Link from "next/link";
import Arrow from "@/components/Arrow";
import ProjectMedia from "@/components/ProjectMedia";
import MoreProjects from "@/components/MoreProjects";
import { featuredProjects, moreProjects, type Project } from "@/content/projects";

// Frame colours cycle through the brand palette. Four cards in a 2x2 grid:
// the repeat sits on the diagonal, so neighbours never match.
const frames = ["bg-blue", "bg-pink", "bg-lime", "bg-blue"];

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const cover = project.images[0];
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[28px] bg-white text-ink transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1">
      <div className={`${frames[index % frames.length]} p-5 md:p-7`}>
        {cover && (
          <ProjectMedia
            image={cover}
            sizes="(max-width: 768px) 92vw, 560px"
            className="aspect-[16/10] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.015]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <h3 className="text-3xl font-extrabold leading-[1] tracking-[-.04em] md:text-[2.5rem]">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm font-semibold text-ink/60">{project.context}</p>
        <p className="mt-4 leading-relaxed text-ink/75">{project.outcome}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((item) => (
            <li key={item} className="pill">{item}</li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
          <span className="inline-flex items-center gap-2 font-bold text-blue" aria-hidden>
            See the project <Arrow />
          </span>
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-4 py-2 text-sm font-bold hover:bg-lime transition-colors"
            >
              GitHub <Arrow dir="up-right" />
              <span className="sr-only"> repository for {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section bg-ink text-white">
      <div className="shell">
        <div className="mb-14 grid grid-cols-1 items-end gap-6 md:grid-cols-[1fr_360px]">
          <h2 className="section-title">Things I&apos;ve built.</h2>
          <p className="leading-relaxed text-white/65">
            Big data pipelines, machine learning, databases and web apps: university and personal projects, each with its code on GitHub.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <MoreProjects projects={moreProjects} />
      </div>
    </section>
  );
}

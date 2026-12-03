import Link from "next/link";
import ProjectMedia from "@/components/ProjectMedia";
import MoreProjects from "@/components/MoreProjects";
import { featuredProjects, moreProjects, type Project } from "@/content/projects";

// Frame colours cycle through the brand palette, one per featured card.
const frames = ["bg-[#3157ff]", "bg-[#ffb6d6]", "bg-[#d9ff62]", "bg-[#f7f5ef]"];

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const cover = project.images[0];
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[28px] bg-white text-[#141414] transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1">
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
        <p className="text-sm font-semibold text-black/55">{project.context}</p>
        <h3 className="mt-2 text-3xl md:text-[2.5rem] font-extrabold leading-[1] tracking-[-.04em]">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 leading-relaxed text-black/70">{project.outcome}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((item) => (
            <li key={item} className="pill">{item}</li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
          <span className="font-bold text-[#3157ff]" aria-hidden>
            See the project <span className="arrow inline-block">→</span>
          </span>
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 rounded-full border border-black/20 px-4 py-2 text-sm font-bold hover:bg-[#d9ff62] transition-colors"
            >
              GitHub <span className="arrow inline-block">↗</span>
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
    <section id="projects" className="section bg-[#141414] text-white">
      <div className="shell">
        <div className="mb-14 grid grid-cols-1 items-end gap-6 md:grid-cols-[1fr_360px]">
          <h2 className="section-title">Things I&apos;ve built.</h2>
          <p className="leading-relaxed text-white/65">
            Big data pipelines, databases, web apps and a game: recent university and personal projects, each with its code on GitHub.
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

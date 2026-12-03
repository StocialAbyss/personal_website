import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectMedia from "@/components/ProjectMedia";
import { featuredProjects, getProject } from "@/content/projects";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.title} — Daryl Lai`;
  return {
    title,
    description: project.outcome,
    openGraph: {
      title,
      description: project.outcome,
      type: "article",
      images: [{ url: `/work/${project.slug}/og.jpg`, width: 1200, height: 630, alt: project.images[0]?.alt }],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const project = getProject((await params).slug);
  if (!project || project.tier !== "featured") notFound();

  const [cover, ...more] = project.images;
  const index = featuredProjects.findIndex((p) => p.slug === project.slug);
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  return (
    <main className="pt-28 pb-24 md:pt-36">
      <article className="shell">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-bold text-black/60 hover:text-[#3157ff] transition-colors">
          <span aria-hidden>←</span> All projects
        </Link>

        <header className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-semibold text-black/55">{project.context}</p>
            <h1 className="section-title mt-3">{project.title}</h1>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-black/75 md:text-xl">{project.outcome}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.repo && (
                <a href={project.links.repo} target="_blank" rel="noreferrer" className="rounded-full bg-[#141414] px-6 py-3.5 font-bold text-white hover:bg-[#3157ff] transition-colors">
                  View on GitHub <span className="arrow inline-block">↗</span>
                </a>
              )}
              {project.links.live && (
                <a href={project.links.live} target="_blank" rel="noreferrer" className="rounded-full border border-black/25 px-6 py-3.5 font-bold hover:bg-white transition-colors">
                  Live site <span className="arrow inline-block">↗</span>
                </a>
              )}
            </div>
          </div>
        </header>

        {cover && (
          <div className="mt-12 rounded-[28px] bg-[#141414] p-4 md:p-8">
            <ProjectMedia image={cover} priority sizes="(max-width: 1180px) 92vw, 1100px" className="aspect-[16/9]" />
          </div>
        )}

        <div className="mt-16 grid gap-12 md:mt-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <section>
            <h2 className="text-2xl font-extrabold tracking-[-.03em]">The problem</h2>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-black/75">{project.problem}</p>

            <h2 className="mt-12 text-2xl font-extrabold tracking-[-.03em]">Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="pill bg-white">{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold tracking-[-.03em]">What we built</h2>
            <ul className="mt-4 border-t-2 border-black">
              {project.built?.map((item) => (
                <li key={item} className="max-w-[65ch] border-b border-black/15 py-5 leading-relaxed text-black/80">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {more.length > 0 && (
          <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-2">
            {more.map((image) => (
              <figure key={image.src}>
                <div className="rounded-[22px] bg-white p-3 md:p-4 border border-black/10">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 768px) 92vw, 560px"
                    className="mx-auto h-auto max-h-[560px] w-auto rounded-lg"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-black/60">{image.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <nav aria-label="Next project" className="mt-20 border-t-2 border-black pt-8">
          <Link href={`/work/${next.slug}`} className="group flex flex-wrap items-baseline justify-between gap-4">
            <span className="text-sm font-bold text-black/55">Next project</span>
            <span className="text-3xl font-extrabold tracking-[-.04em] group-hover:text-[#3157ff] transition-colors md:text-5xl">
              {next.title} <span className="arrow inline-block" aria-hidden>→</span>
            </span>
          </Link>
        </nav>
      </article>
    </main>
  );
}

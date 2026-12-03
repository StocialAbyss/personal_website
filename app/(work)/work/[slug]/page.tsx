import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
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
        <Link href="/#timeline" className="inline-flex items-center gap-2 text-sm font-medium text-fg-muted hover:text-accent transition-colors">
          <Arrow dir="left" /> Back to timeline
        </Link>

        <header className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h1 className="section-title">{project.title}</h1>
            <p className="mt-4 text-fg-muted">{project.context}</p>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-fg-muted md:text-xl">{project.outcome}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.repo && (
                <a href={project.links.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-fg px-5 py-3 font-medium text-canvas hover:bg-accent transition-colors">
                  View on GitHub <Arrow dir="up-right" />
                </a>
              )}
              {project.links.live && (
                <a href={project.links.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 font-medium hover:border-fg transition-colors">
                  Live site <Arrow dir="up-right" />
                </a>
              )}
            </div>
          </div>
        </header>

        {cover && (
          <a href={cover.src} target="_blank" rel="noreferrer" className="mt-12 block cursor-zoom-in rounded-2xl border border-line bg-surface p-4 md:p-8">
            <ProjectMedia image={cover} priority sizes="(max-width: 1180px) 92vw, 1100px" className="aspect-[16/9]" />
            <span className="sr-only">Open full size (opens in a new tab)</span>
          </a>
        )}

        <div className="mt-16 grid gap-12 md:mt-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <section>
            <h2 className="text-xl font-semibold tracking-[-.015em]">The problem</h2>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-fg-muted">{project.problem}</p>

            <h2 className="mt-12 text-xl font-semibold tracking-[-.015em]">Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="pill bg-surface">{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold tracking-[-.015em]">What we built</h2>
            <ul className="mt-4 border-t border-line">
              {project.built?.map((item) => (
                <li key={item} className="max-w-[65ch] border-b border-line py-5 leading-relaxed text-fg">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {more.length > 0 && (
          <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-2">
            {more.map((image) => (
              <figure key={image.src} className={image.height > image.width ? "md:col-span-2" : undefined}>
                <a href={image.src} target="_blank" rel="noreferrer" className="block cursor-zoom-in rounded-2xl border border-line bg-surface p-3 transition-colors hover:border-fg/40 md:p-4">
                  <span className="sr-only">Open full size (opens in a new tab)</span>
                  <Image
                    src={image.src}
                    alt=""
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 768px) 92vw, 560px"
                    className="mx-auto h-auto max-h-[720px] w-auto rounded-lg"
                  />
                </a>
                <figcaption className="mt-3 text-sm leading-relaxed text-fg-muted">{image.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <nav aria-label="Next project" className="mt-20 border-t border-line pt-8">
          <Link href={`/work/${next.slug}`} className="group flex flex-wrap items-baseline justify-between gap-4">
            <span className="text-sm font-medium text-fg-muted">Next project</span>
            <span className="inline-flex items-center gap-3 text-3xl font-semibold tracking-[-.03em] group-hover:text-accent transition-colors md:text-5xl">
              {next.title} <Arrow />
            </span>
          </Link>
        </nav>
      </article>
    </main>
  );
}

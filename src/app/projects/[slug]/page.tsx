import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { ProjectLinks } from "@/components/projects/project-links";
import { ProjectVisual } from "@/components/projects/project-visual";
import { projects } from "@/data/portfolio";
import { projectThemes } from "@/lib/project-theme";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const { title, summary: description } = project;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { type: "article", title, description, url: `/projects/${slug}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

const visualWidth = {
  split: "max-w-[62rem]",
  cinematic: "max-w-none",
  portrait: "max-w-[26rem]",
  panel: "max-w-[46rem]",
};

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const next = projects[(index + 1) % projects.length];
  const theme = projectThemes[project.theme];

  return (
    <article>
      <header className={cn("overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24", theme.surface)}>
        <div className="container-page">
          <Link href="/#projects" className={cn("inline-flex min-h-11 items-center gap-2 font-medium", theme.muted)}>
            <ArrowLeft aria-hidden className="size-4" />
            <span className="link-underline">All projects</span>
          </Link>
          <div className="mt-6 max-w-4xl animate-rise">
            <p className={cn("text-lg font-medium", theme.dark ? "text-accent-bright" : "text-accent-deep")}>
              {project.category}
            </p>
            <h1 className="type-section mt-3">{project.title}</h1>
            <p className={cn("type-lead mt-6 max-w-2xl", theme.muted)}>{project.summary}</p>
            <ProjectLinks project={project} className="mt-5" />
          </div>
          <div className={cn("@container mx-auto mt-12 animate-stage md:mt-16", visualWidth[project.layout])}>
            <ProjectVisual project={project} sizes="(width >= 80rem) 1160px, 100vw" />
          </div>
        </div>
      </header>

      <div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <dl className="grid content-start gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <dt className="text-muted">My role</dt>
            <dd className="mt-1 text-lg font-medium">{project.role}</dd>
          </div>
          <div>
            <dt className="text-muted">Technology</dt>
            <dd className="mt-1 text-lg font-medium">{project.stack.join(", ")}</dd>
          </div>
        </dl>
        <div className="grid gap-12">
          {[
            ["The challenge", project.challenge],
            ["The approach", project.approach],
          ].map(([title, body]) => (
            <Reveal key={title}>
              <h2 className="type-title">{title}</h2>
              <p className="type-lead mt-4 max-w-2xl text-muted">{body}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <section aria-labelledby="flow-title" className="bg-surface py-20 md:py-28">
        <div className="container-page">
          <h2 id="flow-title" className="type-section">
            How it works.
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {project.flow.map((step, position) => (
              <li key={step.title}>
                <Reveal delay={position * 0.07} className="border-t-2 border-accent pt-5">
                  <p className="text-muted">Step {position + 1}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="features-title" className="py-20 md:py-28">
        <div className="container-page">
          <h2 id="features-title" className="type-section">
            Key features.
          </h2>
          <ul className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
            {project.features.map((feature, position) => (
              <li key={feature.title}>
                <Reveal delay={(position % 2) * 0.07} className="h-full">
                  <div className="h-full rounded-card bg-surface p-7 shadow-soft md:p-9">
                    <h3 className="text-[1.375rem] font-semibold tracking-[-0.025em]">{feature.title}</h3>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted">{feature.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav aria-label="Next project" className="bg-surface">
        <Link href={`/projects/${next.slug}`} className="group block">
          <span className="container-page flex items-center justify-between gap-6 py-14 md:py-20">
            <span>
              <span className="block text-lg text-muted">Next project</span>
              <span className="type-title mt-2 block">{next.title}</span>
            </span>
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-white transition-transform duration-500 ease-premium group-hover:translate-x-1.5">
              <ArrowRight aria-hidden className="size-6" />
            </span>
          </span>
        </Link>
      </nav>
    </article>
  );
}

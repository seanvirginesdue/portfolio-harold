import { ArrowRight, Check } from "lucide-react";
import { ProjectLinks } from "@/components/projects/project-links";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ButtonLink } from "@/components/ui/button-link";
import { projectThemes } from "@/lib/project-theme";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

const VISUAL_MOTION = "transition-transform duration-1000 ease-premium group-hover:scale-[1.02]";

export function ProjectCard({ project }: { project: Project }) {
  const { layout } = project;
  const theme = projectThemes[project.theme];
  const shell = cn("group card-lift relative h-full overflow-hidden rounded-feature shadow-soft", theme.surface);

  if (layout === "split") {
    return (
      <article className={cn(shell, "grid lg:min-h-[42rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")}>
        <div className="flex flex-col justify-center p-7 md:p-12 lg:pr-4">
          <ProjectCopy project={project} />
        </div>
        <div className="flex items-center pb-10 pl-7 md:pl-12 lg:py-14 lg:pl-6">
          <div className={cn("w-full origin-left lg:w-[128%] lg:shrink-0", VISUAL_MOTION)}>
            <ProjectVisual project={project} sizes="(width >= 64rem) 60vw, 100vw" />
          </div>
        </div>
      </article>
    );
  }

  if (layout === "cinematic") {
    return (
      <article className={shell}>
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(ellipse_at_50%_100%,rgb(10_88_224/0.42),transparent_65%)]"
        />
        <div className="relative p-7 md:p-12 lg:p-16">
          <ProjectCopy project={project} wide />
          <div className={cn("mt-12 lg:mt-16", VISUAL_MOTION)}>
            <ProjectVisual project={project} sizes="(width >= 80rem) 1100px, 100vw" />
          </div>
        </div>
      </article>
    );
  }

  const visual = (
    <div className={cn("px-7 md:px-10", layout === "portrait" ? "-mb-24 pt-4" : "pt-10 pb-2", VISUAL_MOTION)}>
      <ProjectVisual project={project} sizes="(width >= 64rem) 50vw, 100vw" />
    </div>
  );

  return (
    <article className={cn(shell, "flex flex-col justify-between")}>
      {layout === "panel" && visual}
      <div className="p-7 md:p-10">
        <ProjectCopy project={project} />
      </div>
      {layout === "portrait" && visual}
    </article>
  );
}

function ProjectCopy({ project, wide }: { project: Project; wide?: boolean }) {
  const { title, category, summary, role, stack, highlights, slug } = project;
  const theme = projectThemes[project.theme];

  return (
    <div className={cn(wide && "grid gap-x-16 lg:grid-cols-[1.25fr_1fr] lg:items-end")}>
      <div>
        <p className={cn("font-medium", theme.dark ? "text-accent-bright" : "text-accent-deep")}>{category}</p>
        <h3 className="type-title mt-2">{title}</h3>
        <p className={cn("type-lead mt-4", theme.muted)}>{summary}</p>
      </div>
      <div>
        <ul className="mt-6 grid gap-2">
          {highlights.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <Check aria-hidden className={cn("size-4 shrink-0", theme.dark ? "text-accent-bright" : "text-accent")} />
              {item}
            </li>
          ))}
        </ul>
        <dl className={cn("mt-6 grid gap-3 border-t pt-5 text-[0.9375rem]", theme.line)}>
          {[
            ["Role", role],
            ["Built with", stack.join(", ")],
          ].map(([term, value]) => (
            <div key={term} className="grid grid-cols-[5.5rem_1fr]">
              <dt className={theme.muted}>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <ButtonLink href={`/projects/${slug}`} variant={theme.dark ? "light" : "dark"}>
            View project
            <span className="sr-only">: {title}</span>
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-500 ease-premium group-hover/button:translate-x-0.5"
            />
          </ButtonLink>
          <ProjectLinks project={project} />
        </div>
      </div>
    </div>
  );
}

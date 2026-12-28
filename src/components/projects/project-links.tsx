import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { projectThemes } from "@/lib/project-theme";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

/** Demo and repository links. Missing URLs are labelled instead of linking nowhere. */
export function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  const { muted } = projectThemes[project.theme];
  const items = [
    { label: "Live demo", href: project.links.demo, icon: ArrowUpRight },
    { label: "GitHub", href: project.links.repository, icon: GitHubIcon },
  ];

  return (
    <ul className={cn("flex flex-wrap gap-x-6 text-[0.9375rem]", className)}>
      {items.map(({ label, href, icon: Icon }) => (
        <li key={label} className="flex min-h-11 items-center">
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-medium">
              <Icon className="size-4" />
              <span className="link-underline">{label}</span>
              <span className="sr-only"> for {project.title} (opens in a new tab)</span>
            </a>
          ) : (
            <span className={cn("inline-flex items-center gap-1.5", muted)}>
              <Icon className="size-4" />
              {label} coming soon
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

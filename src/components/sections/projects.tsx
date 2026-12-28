import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { Section } from "@/components/ui/section";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <Section
      id="projects"
      navId="projects"
      surface="white"
      title="Work with a purpose."
      lead="Four projects, each shaped around a real everyday problem."
    >
      <div className="grid gap-5 md:gap-6 lg:grid-cols-2">
        {projects.map((project) => {
          const full = project.layout === "split" || project.layout === "cinematic";
          return (
            <Reveal key={project.slug} className={cn("min-w-0", full && "lg:col-span-2")}>
              <ProjectCard project={project} />
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { skillGroups } from "@/data/portfolio";
import { cn } from "@/lib/utils";

// Column spans on a six-column grid: two cards, then three.
const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function Skills() {
  return (
    <Section
      id="skills"
      navId="skills"
      surface="white"
      title="The tools behind the work."
      lead="A practical stack for building, connecting, and automating."
    >
      <div className="grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-6">
        {skillGroups.map(({ title, description, icon: GroupIcon, skills }, index) => (
          <Reveal
            key={title}
            delay={(index % 3) * 0.07}
            className={cn(index === 0 && "sm:col-span-2", spans[index % spans.length])}
          >
            <div className="card-lift h-full rounded-card bg-canvas p-7 md:p-8">
              <GroupIcon aria-hidden strokeWidth={1.5} className="size-8 text-accent" />
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
              <p className="mt-1.5 text-muted">{description}</p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {skills.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="group/skill flex items-center gap-2 rounded-full bg-surface px-4 py-2.5 text-[0.9375rem] font-medium ring-1 ring-line"
                  >
                    <Icon
                      aria-hidden
                      strokeWidth={1.75}
                      className="size-4 text-muted transition duration-500 ease-premium group-hover/skill:-rotate-6 group-hover/skill:scale-115 group-hover/skill:text-accent"
                    />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

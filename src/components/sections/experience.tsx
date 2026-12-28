import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <Section id="experience" navId="experience" title="Experience, one step at a time.">
      <ol className="relative grid gap-6 before:absolute before:inset-y-2 before:left-[5px] before:w-px before:bg-black/15 md:gap-8">
        {experience.map((job, index) => (
          <li key={`${job.position}-${index}`} className="relative pl-8 md:pl-12">
            <span aria-hidden className="absolute top-9 left-0 size-[11px] rounded-full bg-accent ring-4 ring-canvas" />
            <Reveal>
              <article className="grid gap-8 rounded-feature bg-surface p-7 shadow-soft md:p-10 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
                <header>
                  <p className="text-muted">{job.dates}</p>
                  <h3 className="mt-2 text-[1.625rem] leading-tight font-semibold tracking-[-0.03em]">{job.position}</h3>
                  <p className="mt-1.5 text-lg font-medium">{job.company}</p>
                  <p className="mt-3 text-muted">
                    {job.employmentType}, {job.location}
                  </p>
                </header>
                <div className="grid gap-6">
                  <DetailList title="Responsibilities" items={job.responsibilities} />
                  <DetailList title="Key accomplishments" items={job.accomplishments} />
                  <div>
                    <h4 className="font-semibold">Technologies</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {job.technologies.map((technology) => (
                        <li key={technology} className="rounded-full bg-canvas px-3.5 py-1.5 text-[0.9375rem]">
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-black/30">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

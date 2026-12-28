import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { certifications, courses, education } from "@/data/portfolio";
import type { Credential } from "@/types/portfolio";

export function Education() {
  return (
    <Section id="education" navId="experience" surface="white" title="Always learning.">
      <div className="grid gap-5 md:gap-6 lg:grid-cols-2">
        <div className="grid gap-5 md:gap-6">
          {education.map((entry, index) => (
            <Reveal key={`${entry.degree}-${index}`}>
              <article className="flex h-full flex-col justify-between gap-12 rounded-feature bg-linear-to-br from-[#eaf2ff] to-[#cbdffb] p-7 md:p-10">
                <GraduationCap aria-hidden strokeWidth={1.4} className="size-12 text-accent" />
                <div>
                  <p className="text-[#4d5564]">{entry.graduationYear}</p>
                  <h3 className="type-title mt-2">{entry.degree}</h3>
                  <p className="mt-2 text-lg font-medium">{entry.institution}</p>
                  <p className="mt-4 max-w-md leading-relaxed text-[#4d5564]">{entry.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="grid gap-5 md:gap-6">
          <CredentialList title="Certifications" items={certifications} />
          <CredentialList title="Professional courses" items={courses} />
        </div>
      </div>
    </Section>
  );
}

function CredentialList({ title, items }: { title: string; items: Credential[] }) {
  return (
    <Reveal>
      <div className="h-full rounded-card bg-canvas p-7 md:p-8">
        <h3 className="text-[1.375rem] font-semibold tracking-[-0.025em]">{title}</h3>
        <ul className="mt-4">
          {items.map((item, index) => (
            <li
              key={`${item.title}-${index}`}
              className="flex items-baseline justify-between gap-6 border-t border-line py-4 last:pb-0"
            >
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-muted">{item.issuer}</p>
              </div>
              <p className="shrink-0 text-muted">{item.year}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

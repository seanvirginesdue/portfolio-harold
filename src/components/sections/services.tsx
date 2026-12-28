import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { services } from "@/data/portfolio";

export function Services() {
  return (
    <Section id="services" title="What I can do for you." lead="From a single interface to a complete system.">
      <ul className="grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {services.map(({ title, description, icon: Icon }, index) => (
          <li key={title}>
            <Reveal className="h-full" delay={(index % 3) * 0.07}>
              <div className="group card-lift h-full rounded-card bg-surface p-7 shadow-soft md:p-8">
                <Icon
                  aria-hidden
                  strokeWidth={1.5}
                  className="size-9 text-accent transition-transform duration-500 ease-premium group-hover:-translate-y-1"
                />
                <h3 className="mt-10 text-[1.375rem] leading-tight font-semibold tracking-[-0.025em]">{title}</h3>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted">{description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

import { MapPin } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { Portrait } from "@/components/ui/portrait";
import { Section } from "@/components/ui/section";
import { profile } from "@/data/portfolio";

export function About() {
  const [intro, ...rest] = profile.bio;

  return (
    <Section id="about" navId="about" title="Engineering, with an eye for the details.">
      <div className="grid gap-5 md:gap-6 lg:grid-cols-12">
        <ImageReveal className="lg:col-span-5">
          <Portrait
            sizes="(width >= 64rem) 480px, 100vw"
            className="aspect-[4/5] h-full w-full rounded-feature sm:aspect-[4/3] lg:aspect-auto"
          />
        </ImageReveal>

        <Reveal className="lg:col-span-7">
          <div className="h-full rounded-feature bg-surface p-7 shadow-soft md:p-12">
            <p className="text-[clamp(1.375rem,2.2vw,1.875rem)] leading-[1.3] font-medium tracking-[-0.025em]">{intro}</p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="type-lead mt-6 text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7">
          <div className="flex h-full flex-col justify-between gap-10 rounded-feature bg-night p-7 text-white md:p-12">
            <h3 className="type-title max-w-lg">{profile.philosophy.title}</h3>
            <p className="type-lead max-w-lg text-night-muted">{profile.philosophy.body}</p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 md:gap-6 lg:col-span-5">
          <Reveal>
            <div className="h-full rounded-card bg-surface p-7 shadow-soft">
              <p className="text-5xl font-semibold tracking-tighter text-accent">{profile.yearsOfExperience}</p>
              <p className="mt-2 text-muted">Years of experience</p>
            </div>
          </Reveal>
          <Reveal delay={0.07}>
            <div className="h-full rounded-card bg-surface p-7 shadow-soft">
              <MapPin aria-hidden className="size-7 text-accent" />
              <p className="mt-4 text-lg font-semibold tracking-tight">{profile.location}</p>
              <p className="text-muted">Based in</p>
            </div>
          </Reveal>
          <Reveal className="sm:col-span-2" delay={0.14}>
            <div className="h-full rounded-card bg-surface p-7 shadow-soft">
              <h3 className="font-semibold tracking-tight">Personal interests</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <li key={interest} className="rounded-full bg-canvas px-4 py-2 text-[0.9375rem]">
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

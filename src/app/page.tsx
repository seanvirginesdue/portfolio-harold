import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { GitHubActivity } from "@/components/sections/github-activity";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { githubUrl, profile, skillGroups } from "@/data/portfolio";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.jobTitle,
  description: site.description,
  url: site.url,
  email: `mailto:${profile.email}`,
  sameAs: [githubUrl, profile.linkedin],
  knowsAbout: [...new Set(skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)))],
  ...(profile.image.src && { image: new URL(profile.image.src, site.url).href }),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Services />
      <Education />
      <Experience />
      <GitHubActivity />
      <Contact />
    </>
  );
}

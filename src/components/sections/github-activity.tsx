import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { github, githubUrl } from "@/data/portfolio";
import { getRepositories } from "@/lib/github";
import type { Repository } from "@/types/portfolio";

const WEEKS = 26;

export async function GitHubActivity() {
  const repositories = await getRepositories();

  return (
    <Section id="github" title="Built in the open." lead="Code, experiments, and works in progress.">
      <div className="grid gap-5 md:gap-6 lg:grid-cols-[1.35fr_1fr]">
        <Reveal className="min-w-0">
          <div className="on-dark flex h-full flex-col justify-between gap-12 rounded-feature bg-night p-7 text-white md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <GitHubIcon className="size-11" />
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">GitHub</h3>
                  <p className="text-night-muted">@{github.username}</p>
                </div>
              </div>
              <ButtonLink href={githubUrl} external variant="light">
                View profile
                <ArrowUpRight aria-hidden className="size-4" />
              </ButtonLink>
            </div>
            <div>
              {/* Empty on purpose: no invented activity. See lib/github.ts to connect real data. */}
              <div
                aria-hidden
                className="grid grid-flow-col grid-rows-7 gap-[3px] sm:gap-1.5"
                style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: WEEKS * 7 }, (_, day) => (
                  <span key={day} className="aspect-square rounded-[25%] bg-white/10" />
                ))}
              </div>
              <p className="mt-5 text-night-muted">
                Contribution activity will appear here once GitHub is connected.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.07}>
          <div className="h-full rounded-feature bg-surface p-7 shadow-soft md:p-10">
            <h3 className="text-xl font-semibold tracking-tight">Exploring and building with</h3>
            <ul className="mt-5">
              {github.interests.map((interest) => (
                <li key={interest} className="border-t border-line py-3.5 text-lg font-medium tracking-tight last:pb-0">
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <h3 className="sr-only">Repositories</h3>
      <ul className="mt-5 grid gap-5 sm:grid-cols-2 md:mt-6 md:gap-6 lg:grid-cols-4">
        {repositories.map((repository, index) => (
          <li key={repository.name}>
            <Reveal className="h-full" delay={index * 0.07}>
              <RepositoryCard repository={repository} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function RepositoryCard({ repository }: { repository: Repository }) {
  const { name, description, language, url } = repository;
  const content = (
    <>
      <FolderGit2 aria-hidden strokeWidth={1.5} className="size-6 text-accent" />
      <h4 className="mt-5 font-semibold tracking-tight break-words">{name}</h4>
      <p className="mt-2 grow leading-relaxed text-muted">{description}</p>
      <p className="mt-6 text-[0.9375rem] text-muted">{url ? language : `${language}, link coming soon`}</p>
    </>
  );
  const className = "flex h-full flex-col rounded-card bg-surface p-6 shadow-soft";

  if (!url) return <div className={className}>{content}</div>;
  return (
    <a href={url} target="_blank" rel="noreferrer" className={`card-lift ${className}`}>
      {content}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

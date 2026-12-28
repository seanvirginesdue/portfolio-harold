import { github } from "@/data/portfolio";
import type { Repository } from "@/types/portfolio";

interface GitHubRepoResponse {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  fork: boolean;
}

const ONE_DAY = 60 * 60 * 24;

/**
 * Returns the repositories shown in the GitHub section.
 *
 * Uses the curated list in the portfolio data by default. When
 * `github.liveRepositories` is true, the four most recently updated public
 * repositories are fetched instead (no token needed) and cached for a day.
 *
 * Contribution data is not public over REST. To add it, query
 * `contributionsCollection` from GitHub's GraphQL API here, using a token stored
 * in a server-only environment variable.
 */
export async function getRepositories(): Promise<Repository[]> {
  if (!github.liveRepositories) return github.repositories;

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(github.username)}/repos?sort=updated&per_page=20`,
      { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: ONE_DAY } },
    );
    if (!response.ok) return github.repositories;

    const repos = (await response.json()) as GitHubRepoResponse[];
    const own = repos.filter((repo) => !repo.fork).slice(0, 4);
    if (own.length === 0) return github.repositories;

    return own.map((repo) => ({
      name: repo.name,
      description: repo.description ?? "No description yet.",
      language: repo.language ?? "Repository",
      url: repo.html_url,
    }));
  } catch {
    return github.repositories;
  }
}

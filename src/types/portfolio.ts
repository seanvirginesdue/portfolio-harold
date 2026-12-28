import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  /** Matches the `id` of a section on the home page. */
  id: string;
}

export interface Profile {
  name: string;
  monogram: string;
  jobTitle: string;
  tagline: string;
  availability: string;
  headline: string;
  heroDescription: string;
  /** Set `src` to a file in /public. `null` renders the built-in placeholder portrait. */
  image: { src: string | null; alt: string };
  bio: string[];
  philosophy: { title: string; body: string };
  interests: string[];
  yearsOfExperience: string;
  location: string;
  email: string;
  linkedin: string;
  resume: string;
}

export type MockupId = "barangay" | "gym" | "seo" | "assistant";

export type ProjectVisual =
  | { type: "mockup"; id: MockupId }
  | { type: "image"; src: string; alt: string };

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  stack: string[];
  /** Three short phrases shown on the home page card. */
  highlights: string[];
  features: { title: string; description: string }[];
  challenge: string;
  approach: string;
  /** Main steps of the system, shown as a flow on the project page. */
  flow: { title: string; description: string }[];
  /** `null` shows a "coming soon" label instead of a broken link. */
  links: { demo: string | null; repository: string | null };
  visual: ProjectVisual;
  /** `split` and `cinematic` span the full width; `portrait` and `panel` take half. */
  layout: "split" | "portrait" | "panel" | "cinematic";
  theme: "mist" | "night" | "sky" | "white";
}

export interface SkillGroup {
  title: string;
  description: string;
  icon: LucideIcon;
  skills: { name: string; icon: LucideIcon }[];
}

export interface Experience {
  position: string;
  company: string;
  employmentType: string;
  dates: string;
  location: string;
  responsibilities: string[];
  accomplishments: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  graduationYear: string;
  description: string;
}

export interface Credential {
  title: string;
  issuer: string;
  year: string;
}

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Repository {
  name: string;
  description: string;
  language: string;
  url: string | null;
}

export interface GitHubConfig {
  username: string;
  /** When true, public repositories are fetched from GitHub and refreshed daily. */
  liveRepositories: boolean;
  repositories: Repository[];
  interests: string[];
}

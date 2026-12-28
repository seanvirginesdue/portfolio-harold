import { profile } from "@/data/portfolio";

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  // Provided automatically by Vercel, including custom production domains.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const site = {
  url: resolveSiteUrl(),
  title: `${profile.name} | ${profile.jobTitle}`,
  description: `${profile.name} is a ${profile.jobTitle.toLowerCase()} building modern web applications, intelligent systems, and carefully designed digital experiences.`,
};

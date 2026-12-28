import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { githubUrl, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const links = [
  { label: "GitHub", href: githubUrl, icon: GitHubIcon, external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: LinkedInIcon, external: true },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail, external: false },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {links.map(({ label, href, icon: Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external && { target: "_blank", rel: "noreferrer" })}
            className="group grid size-11 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-black/5 hover:text-ink"
          >
            <Icon className="size-5 transition-transform duration-500 ease-premium group-hover:scale-110" />
            <span className="sr-only">{external ? `${label} (opens in a new tab)` : label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

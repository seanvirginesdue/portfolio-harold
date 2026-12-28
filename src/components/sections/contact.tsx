import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal, TextReveal } from "@/components/motion/reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { github, githubUrl, profile } from "@/data/portfolio";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail, external: false },
  { label: "LinkedIn", value: "Connect with me", href: profile.linkedin, icon: LinkedInIcon, external: true },
  { label: "GitHub", value: `@${github.username}`, href: githubUrl, icon: GitHubIcon, external: true },
];

export function Contact() {
  return (
    <section
      id="contact"
      data-nav-section="contact"
      aria-labelledby="contact-title"
      className="bg-surface px-3 py-3 md:px-5 md:py-5"
    >
      <div className="on-dark relative overflow-hidden rounded-[36px] bg-night py-16 text-white md:py-24 lg:py-28">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_10%_100%,rgb(10_88_224/0.45),transparent)]"
        />
        <div className="container-page relative grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col justify-between gap-12">
            <h2 id="contact-title" className="type-section">
              <TextReveal text="Have an idea? Let's build something great." />
            </h2>
            <ul>
              {channels.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label} className="border-t border-night-line">
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noreferrer" })}
                    className="group flex items-center gap-4 py-5"
                  >
                    <Icon className="size-6 shrink-0 text-accent-bright" />
                    <span className="min-w-0 grow">
                      <span className="block text-night-muted">{label}</span>
                      <span className="block text-lg font-medium break-words">{value}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 shrink-0 text-night-muted transition duration-500 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    />
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Reveal>
            <ContactForm email={profile.email} accessKey={process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? ""} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

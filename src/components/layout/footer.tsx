import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { Monogram } from "@/components/ui/monogram";
import { SocialLinks } from "@/components/ui/social-links";
import { navigation, profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="container-page py-12 md:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Monogram text={profile.monogram} className="size-12 text-lg" />
            <div>
              <p className="font-semibold tracking-tight">{profile.name}</p>
              <p className="text-muted">{profile.tagline}</p>
            </div>
          </div>
          <a
            href="#top"
            className="group inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-surface px-5 text-[0.9375rem] font-medium shadow-soft ring-1 ring-line md:self-auto"
          >
            Back to top
            <ArrowUp aria-hidden className="size-4 transition-transform duration-500 ease-premium group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <Link href={`/#${id}`} className="inline-flex min-h-11 items-center text-[0.9375rem] text-muted hover:text-ink">
                    <span className="link-underline">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks className="-ml-3 lg:ml-0" />
        </div>
        <p className="mt-4 text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

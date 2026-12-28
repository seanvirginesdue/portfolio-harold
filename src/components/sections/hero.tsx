import { ArrowRight, Code, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Portrait } from "@/components/ui/portrait";
import { SocialLinks } from "@/components/ui/social-links";
import { profile } from "@/data/portfolio";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  return (
    <section
      id="home"
      data-nav-section="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 lg:flex lg:min-h-svh lg:items-center lg:py-28"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_65%_at_78%_45%,rgb(150_190_250/0.42),transparent),radial-gradient(ellipse_45%_50%_at_15%_0%,#fff,transparent)]"
      />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <p
            className="inline-flex animate-rise items-center gap-2.5 rounded-full bg-white/80 px-4 py-2 text-[0.9375rem] font-medium shadow-soft ring-1 ring-line"
          >
            <span aria-hidden className="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
            {profile.availability}
          </p>
          <h1 id="hero-title" className="type-hero mt-7 animate-rise" style={delay(90)}>
            {profile.headline}
          </h1>
          <p className="type-lead mt-7 max-w-xl animate-rise text-muted" style={delay(180)}>
            {profile.heroDescription}
          </p>
          <div className="mt-9 flex animate-rise flex-wrap items-center gap-3" style={delay(270)}>
            <ButtonLink href="/#projects">
              Explore My Work
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-500 ease-premium group-hover/button:translate-x-0.5"
              />
            </ButtonLink>
            <ButtonLink href="/#contact" variant="secondary">
              Let&apos;s Talk
            </ButtonLink>
            <SocialLinks className="sm:ml-2" />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[26rem] animate-stage lg:max-w-none">
          <Portrait
            priority
            sizes="(width >= 64rem) 480px, (width >= 28rem) 416px, 90vw"
            className="aspect-[4/5] rounded-[36px] shadow-lift"
          />
          <div className="absolute top-10 -right-2 flex animate-drift items-center gap-3 rounded-2xl bg-white/90 py-3 pr-5 pl-3 shadow-lift ring-1 ring-line md:-right-6">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-white">
              <Code aria-hidden className="size-5" />
            </span>
            <span className="font-medium tracking-tight">Web applications</span>
          </div>
          <div
            className="absolute bottom-12 -left-2 flex animate-drift items-center gap-3 rounded-2xl bg-night/95 py-3 pr-5 pl-3 text-white shadow-lift md:-left-8"
            style={delay(-3500)}
          >
            <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-accent-bright">
              <Sparkles aria-hidden className="size-5" />
            </span>
            <span className="font-medium tracking-tight">Intelligent systems</span>
          </div>
        </div>
      </div>
    </section>
  );
}

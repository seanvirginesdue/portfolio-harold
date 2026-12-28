import type { ReactNode } from "react";
import { Reveal, TextReveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title: string;
  lead?: string;
  /** Navigation item to highlight while this section is on screen. */
  navId?: string;
  surface?: "canvas" | "white";
  children: ReactNode;
}

export function Section({ id, title, lead, navId = "", surface = "canvas", children }: SectionProps) {
  return (
    <section
      id={id}
      data-nav-section={navId}
      aria-labelledby={`${id}-title`}
      className={cn("py-20 md:py-28 lg:py-36", surface === "white" && "bg-surface")}
    >
      <div className="container-page">
        <header className="mb-10 max-w-3xl md:mb-16">
          <h2 id={`${id}-title`} className="type-section">
            <TextReveal text={title} />
          </h2>
          {lead && (
            <Reveal delay={0.1}>
              <p className="type-lead mt-5 max-w-2xl text-muted">{lead}</p>
            </Reveal>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}

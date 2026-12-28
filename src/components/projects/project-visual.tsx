import Image from "next/image";
import type { ComponentType } from "react";
import { AssistantMockup } from "@/components/mockups/assistant-mockup";
import { BarangayMockup } from "@/components/mockups/barangay-mockup";
import { GymMockup } from "@/components/mockups/gym-mockup";
import { SeoMockup } from "@/components/mockups/seo-mockup";
import type { MockupId, Project } from "@/types/portfolio";

const mockups: Record<MockupId, ComponentType> = {
  barangay: BarangayMockup,
  gym: GymMockup,
  seo: SeoMockup,
  assistant: AssistantMockup,
};

/** Renders a project's screenshot, or its illustrated interface. */
export function ProjectVisual({ project, sizes }: { project: Project; sizes: string }) {
  const { visual, title } = project;

  if (visual.type === "image") {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-float">
        <Image src={visual.src} alt={visual.alt} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }

  const Mockup = mockups[visual.id];
  return (
    <div role="img" aria-label={`Illustrated interface of the ${title}`} className="@container">
      <div aria-hidden className="select-none">
        <Mockup />
      </div>
    </div>
  );
}

import type { Project } from "@/types/portfolio";

interface ProjectTheme {
  dark: boolean;
  surface: string;
  muted: string;
  line: string;
}

const light = { dark: false, muted: "text-[#5b5b60]", line: "border-black/10" };

export const projectThemes: Record<Project["theme"], ProjectTheme> = {
  mist: { ...light, surface: "bg-linear-to-br from-white to-[#dfe6f1]" },
  sky: { ...light, surface: "bg-linear-to-b from-[#e8f1ff] to-[#bcd6fb]" },
  white: { ...light, surface: "bg-surface" },
  night: {
    dark: true,
    surface: "on-dark bg-night text-white",
    muted: "text-night-muted",
    line: "border-night-line",
  },
};

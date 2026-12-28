"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which navigation item matches the section in the middle of the screen.
 * Sections opt in with `data-nav-section="<nav id>"`; an empty value clears it.
 */
export function useActiveSection(pathname: string): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-nav-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive((entry.target as HTMLElement).dataset.navSection ?? "");
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      setActive("");
    };
  }, [pathname]);

  return active;
}

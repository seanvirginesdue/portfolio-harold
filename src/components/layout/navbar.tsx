"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Monogram } from "@/components/ui/monogram";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/portfolio";

interface NavbarProps {
  items: NavItem[];
  name: string;
  monogram: string;
  resume: string;
}

export function Navbar({ items, name, monogram, resume }: NavbarProps) {
  const active = useActiveSection(usePathname());
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Slide the indicator to the active link.
  useEffect(() => {
    const place = () => {
      const pill = pillRef.current;
      const link = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      if (!pill) return;
      pill.style.opacity = link ? "1" : "0";
      if (!link) return;
      pill.style.width = `${link.offsetWidth}px`;
      pill.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia("(width >= 64rem)");
    const close = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto max-w-5xl rounded-[28px] transition-[background-color,box-shadow] duration-500",
          solid ? "bg-white/80 shadow-soft ring-1 ring-line backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <div className="flex h-14 items-center justify-between pr-2 pl-2.5">
          <Link href="/#home" onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2.5 rounded-full pr-3">
            <Monogram text={monogram} />
            <span className="font-semibold tracking-tight">{name}</span>
          </Link>

          <ul ref={listRef} className="relative hidden items-center lg:flex">
            <span
              ref={pillRef}
              aria-hidden
              className="absolute inset-y-0 left-0 rounded-full bg-black/[0.06] opacity-0 transition-[transform,width,opacity] duration-500 ease-premium"
            />
            {items.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  data-id={id}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "relative flex h-9 items-center rounded-full px-4 text-[0.9375rem] transition-colors duration-300 hover:text-ink",
                    active === id ? "text-ink" : "text-muted",
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center rounded-full bg-ink px-5 text-[0.9375rem] font-medium text-white transition duration-300 ease-premium hover:bg-black active:scale-[0.97]"
            >
              Resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="relative grid size-11 place-items-center rounded-full lg:hidden"
            >
              {[0, 1].map((line) => (
                <span
                  key={line}
                  className={cn(
                    "absolute h-[1.5px] w-5 rounded-full bg-ink transition-transform duration-500 ease-premium",
                    line === 0 && (open ? "rotate-45" : "-translate-y-[3.5px]"),
                    line === 1 && (open ? "-rotate-45" : "translate-y-[3.5px]"),
                  )}
                />
              ))}
            </button>
          </div>
        </div>

        <div id="mobile-menu" className="lg:hidden">
          <AnimatePresence initial={false}>
            {open && (
              <m.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <ul className="max-h-[calc(100dvh-6rem)] overflow-y-auto px-4 pt-1 pb-5">
                  {items.map(({ id, label }) => (
                    <li key={id} className="border-b border-line last:border-0">
                      <Link
                        href={`/#${id}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === id ? "location" : undefined}
                        className={cn(
                          "flex min-h-13 items-center text-xl font-semibold tracking-tight",
                          active === id ? "text-accent" : "text-ink",
                        )}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
}

"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds. Use `index * 0.07` to stagger siblings. */
  delay?: number;
}

/** Fades and slides content up the first time it enters the screen. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </m.div>
  );
}

/** Uncovers an image from the bottom while it settles into place. */
export function ImageReveal({ children, className }: Omit<RevealProps, "delay">) {
  return (
    <m.div className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <m.div
        data-reveal
        className="h-full"
        variants={{
          hidden: { clipPath: "inset(16% 6% 0% 6% round 32px)", scale: 1.05, opacity: 0 },
          shown: { clipPath: "inset(0% 0% 0% 0% round 32px)", scale: 1, opacity: 1 },
        }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

/** Raises each word of a heading from behind a mask. */
export function TextReveal({ text }: { text: string }) {
  return (
    <m.span
      className="inline"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.045 }}
    >
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`}>
          {index > 0 && " "}
          <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-top">
            <m.span
              data-reveal
              className="inline-block"
              variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              {word}
            </m.span>
          </span>
        </span>
      ))}
    </m.span>
  );
}

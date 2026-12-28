import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-deep",
  secondary: "bg-surface text-ink shadow-soft ring-1 ring-line hover:bg-white/60",
  dark: "bg-ink text-white hover:bg-black",
  light: "bg-white text-ink hover:bg-white/85",
  ghost: "bg-white/10 text-white ring-1 ring-night-line hover:bg-white/20",
};

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant, className?: string) =>
  cn(
    "group/button inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[1.0625rem] font-medium tracking-[-0.012em] transition duration-300 ease-premium active:scale-[0.97]",
    variants[variant],
    className,
  );

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  /** Opens in a new tab. Also use this for files in /public. */
  external?: boolean;
  className?: string;
}

export function ButtonLink({ href, children, variant = "primary", external, className }: ButtonLinkProps) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={buttonClass(variant, className)}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

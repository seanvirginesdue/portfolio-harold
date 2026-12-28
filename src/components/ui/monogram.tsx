import { cn } from "@/lib/utils";

export function Monogram({ text, className }: { text: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full bg-ink text-[0.9375rem] font-semibold tracking-tight text-white",
        className,
      )}
    >
      {text}
    </span>
  );
}

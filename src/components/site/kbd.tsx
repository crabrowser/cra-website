import { cn } from "cn";
import type { ComponentProps } from "react";

/** A single keycap. */
export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      className={cn(
        "inline-flex h-7 min-w-7 items-center justify-center rounded-md border border-border bg-card px-1.5 font-sans text-xs font-medium text-foreground shadow-[inset_0_-1.5px_0_var(--border)]",
        className,
      )}
      {...props}
    />
  );
}

/** A chord of keycaps, e.g. ⌘ ⇧ T. */
export function KeyCombo({ keys, className }: { keys: readonly string[]; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      {keys.map((k, i) => (
        <Kbd key={`${k}-${i}`}>{k}</Kbd>
      ))}
    </span>
  );
}

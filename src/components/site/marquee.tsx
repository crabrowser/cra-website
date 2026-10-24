import { cn } from "cn";
import type { ReactNode } from "react";

/**
 * Infinite horizontal scroller. Children are rendered twice so the strip can
 * translate by half its width and loop without a seam.
 */
export function Marquee({
  children,
  className,
  gap = "gap-[20px]",
}: {
  children: ReactNode;
  className?: string;
  gap?: string;
}) {
  return (
    <div className={cn("flex w-full overflow-hidden", className)}>
      <div className={cn("flex w-max shrink-0 animate-marquee motion-reduce:animate-none", gap)}>
        <div className={cn("flex shrink-0", gap)}>{children}</div>
        <div className={cn("flex shrink-0", gap)} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

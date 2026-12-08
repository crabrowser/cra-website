import { cn } from "cn";
import type { ReactNode } from "react";
import { marqueeLayout } from "@/lib/marquee";

/**
 * Infinite horizontal scroller. Children are rendered twice so the strip can
 * translate by half its width and loop without a seam: the two copies touch,
 * each ending in its own gap (see marqueeLayout). Both copies must stay the
 * same width, so children that can drop out (a badge whose image fails) must
 * be dropped from both at once.
 */
export function Marquee({
  children,
  className,
  gap = 20,
  seconds,
}: {
  children: ReactNode;
  className?: string;
  /** Space between items in px, after the last one included. */
  gap?: number;
  /** One loop's duration; leave out for the theme's `animate-marquee`. */
  seconds?: number;
}) {
  const layout = marqueeLayout(gap, seconds);
  return (
    <div className={cn("flex w-full overflow-hidden", className)}>
      <div className="flex w-max shrink-0 animate-marquee motion-reduce:animate-none" style={layout.strip}>
        <div className="flex shrink-0" style={layout.copy}>
          {children}
        </div>
        <div className="flex shrink-0" style={layout.copy} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

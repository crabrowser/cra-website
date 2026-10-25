import { cn } from "cn";
import type { ComponentProps } from "react";

/**
 * The reference grid: a 1440px frame with 10px gutters, content on the
 * middle ten of twelve columns (1200px). `Section` adds the 56/120px rhythm.
 */
export function Section({ className, children, ...props }: ComponentProps<"section">) {
  return (
    <section className={cn("mx-auto my-[56px] w-full max-w-[1440px] px-[16px] md:my-[120px] md:px-[10px]", className)} {...props}>
      <div className="mx-auto w-full max-w-[1200px]">{children}</div>
    </section>
  );
}

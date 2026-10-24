import { cn } from "cn";
import type { ComponentProps } from "react";

/** Centered max-width wrapper with the page gutter. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}
      {...props}
    />
  );
}

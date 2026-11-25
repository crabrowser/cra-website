"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

/**
 * The logo's link home. On the home page itself a link to "/" does nothing, so a
 * click there scrolls back to the top instead (smoothly, unless Reduce Motion is
 * on) and drops any #anchor from the address. ⌘/Ctrl/Shift-clicks still open "/".
 */
export function HomeLink({ onClick, ...props }: Omit<ComponentProps<typeof Link>, "href">) {
  const pathname = usePathname();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || pathname !== "/") return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (window.location.hash) history.replaceState(history.state, "", window.location.pathname + window.location.search);
  }

  return <Link href="/" onClick={handleClick} {...props} />;
}

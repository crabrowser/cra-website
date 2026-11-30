"use client";

import { useEffect } from "react";
import { trackOnce } from "@/lib/track";

/**
 * How far down the home page people get: one `section_view` { section: <id> } per section per page load, when the
 * section's top reaches the middle of the viewport. With the download event's `at`
 * (lib/download.ts), Phantom then says which sections people reach and where they were when they downloaded.
 */
export function SectionReach() {
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = (entry.target as HTMLElement).id;
          trackOnce(`section:${location.pathname}:${id}`, "section_view", { section: id });
          observer.unobserve(entry.target);
        }
      },
      // The upper half of the viewport: a section counts once its top is above the middle.
      { rootMargin: "0px 0px -50% 0px" },
    );
    for (const s of sections) observer.observe(s);
    return () => observer.disconnect();
  }, []);
  return null;
}

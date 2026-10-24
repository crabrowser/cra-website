"use client";

import { useEffect, useRef } from "react";
import { DownloadButton } from "@/components/site/download-button";
import { hero } from "@/content/site";

/*
 * Dock height is 140px on desktop and 190px on phones. The hero's negative
 * bottom margin and the closing arc's offset use the same numbers.
 */

/**
 * The download pill and the white curve it rides on. Placed right after the
 * hero and made sticky (desktop), it stays at the bottom of the viewport the
 * whole way down and settles above the footer, on the closing arc. While it
 * floats over content the curve folds away and the pill gains a shadow.
 */
export function DownloadDock() {
  const dock = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dock.current;
    if (!el) return;
    const container = el.parentElement;
    const heroEl = document.getElementById("hero");
    if (!container || !heroEl) return;
    const desktop = window.matchMedia("(min-width: 768px)");

    const update = () => {
      if (!desktop.matches) {
        el.style.setProperty("--arc", "1");
        el.style.setProperty("--note", "1");
        el.style.setProperty("--float", "0");
        return;
      }
      const vh = window.innerHeight;
      const heroBottom = heroEl.getBoundingClientRect().bottom;
      const containerBottom = container.getBoundingClientRect().bottom;
      // 0 while the hero still reaches the viewport bottom, 1 once it has scrolled 260px past.
      const leaving = clamp((vh - heroBottom) / 260, 0, 1);
      // 0 far from the end, 1 when the dock has settled into its resting place.
      const landing = clamp(1 - (containerBottom - vh) / 420, 0, 1);
      el.style.setProperty("--arc", String(1 - leaving));
      el.style.setProperty("--note", String(Math.max(1 - leaving, landing)));
      el.style.setProperty("--float", String(leaving * (1 - landing)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    desktop.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      desktop.removeEventListener("change", update);
    };
  }, []);

  return (
    <div
      ref={dock}
      className="pointer-events-none relative z-[3] h-[190px] overflow-x-clip md:sticky md:top-[calc(100svh-140px)] md:h-[140px]"
      style={{ ["--arc" as string]: 1, ["--note" as string]: 1, ["--float" as string]: 0 }}
    >
      {/* The white curve. Scales to nothing (from its top edge) while the dock floats mid-page. */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 aspect-[2034/978] w-[220vw] origin-top rounded-[50%] bg-background shadow-[0_-1px_0_rgba(0,0,0,0.04)] md:w-[max(154vw,1980px)] lg:w-[max(141vw,1400px)]"
        style={{ transform: "translateX(-50%) scaleY(var(--arc))", opacity: "calc(0.2 + 0.8 * var(--arc))" }}
      />
      <div className="pointer-events-auto absolute inset-x-0 top-[56px] flex justify-center md:top-[33px]">
        <DownloadButton
          label={hero.cta}
          withNote
          className="shadow-[0_8px_30px_-6px_rgba(0,0,0,calc(0.45*var(--float)))] transition-shadow"
          noteClassName="transition-opacity duration-300"
          noteStyle={{ opacity: "var(--note)" }}
        />
      </div>
    </div>
  );
}

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

"use client";

import { useEffect, useRef } from "react";
import { DownloadButton } from "@/components/site/download-button";
import { hero } from "@/content/site";

/*
 * Dock height is 140px on desktop (lg), where the hero's negative bottom margin and the closing arc's
 * offset use the same number. On phones and tablets it is 160px, the hero's margin there. A narrow window
 * with a mouse gets 40px more, for the Intel link's own line on a Mac; the pointer is known before hydration.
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
    const desktop = window.matchMedia("(min-width: 1024px)");

    const update = () => {
      if (!desktop.matches) {
        el.style.setProperty("--arc", "1");
        el.style.setProperty("--note", "1");
        el.style.setProperty("--float", "0");
        el.removeAttribute("data-note-hidden");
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
      const note = Math.max(1 - leaving, landing);
      el.style.setProperty("--note", String(note));
      // A faded-out note must not catch clicks: it holds the Intel link.
      el.toggleAttribute("data-note-hidden", note < 0.1);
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
      className="group/dock pointer-events-none relative z-40 h-[200px] overflow-clip max-lg:pointer-coarse:h-[160px] lg:sticky lg:top-[calc(100svh-140px)] lg:h-[140px] lg:overflow-y-visible"
      style={{ ["--arc" as string]: 1, ["--note" as string]: 1, ["--float" as string]: 0 }}
    >
      {/* The white curve. Clipped to the dock below lg so it cannot cover the next section. Scales to nothing (from its top edge) while the dock floats mid-page. */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 aspect-[2034/978] w-[220vw] origin-top rounded-[50%] bg-background shadow-[0_-1px_0_rgba(0,0,0,0.04)] md:w-[max(154vw,1980px)] lg:w-[max(141vw,1400px)]"
        style={{ transform: "translateX(-50%) scaleY(var(--arc))", opacity: "calc(0.2 + 0.8 * var(--arc))" }}
      />
      <div className="pointer-events-auto absolute inset-x-0 top-[56px] flex justify-center lg:top-[33px]">
        <DownloadButton
          place="dock"
          label={hero.cta}
          trustLine
          intelLink
          withNote
          className="shadow-[0_8px_30px_-6px_rgba(0,0,0,calc(0.45*var(--float)))] transition-shadow"
          noteClassName="transition-opacity duration-300 group-data-[note-hidden]/dock:invisible"
          noteStyle={{ opacity: "var(--note)" }}
        />
      </div>
    </div>
  );
}

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

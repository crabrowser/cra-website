"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { arcVariantScript, assignArcVariant, markArcSectionSeen, type ArcVariant } from "@/lib/arc-variant";

/*
 * The Arc section A/B test (home page, id="arc").
 *
 *   a: "Coming from Arc", the Arc → Cra table with key caps (arc-parity.tsx, copy `arc` in site.ts)
 *   b: "Everything Arc does", the checklist (arc-checklist.tsx, copy in content/arc-checklist.ts)
 *
 * Who sees which: on a visitor's first load an inline script flips a coin and keeps the result in
 * localStorage under "cra-arc-section" (no cookie), before the page paints. Both variants are in
 * the HTML and CSS shows the one on the wrapper's data-arc-variant, so nothing jumps; without
 * JavaScript A shows. `?arc=a` or `?arc=b` forces one (and keeps it) for review.
 *
 * What Phantom gets:
 *   - "arc_section_seen" { variant } once per page view, when the section scrolls into view;
 *   - "download_dmg" { from, arcVariant } on every download click (button and guide), with
 *     arcVariant only once the visitor has had the section in view (kept as "cra-arc-section-seen"
 *     in localStorage; lib/arc-variant.ts withArcVariant). A download from the hero before
 *     scrolling carries none, since the section can't have swayed it.
 *
 * Reading the result: in Phantom, open the site's Events. "arc_section_seen" broken down by
 * `variant` gives the exposures, "download_dmg" broken down by `arcVariant` the downloads.
 * Conversion per variant = downloads(variant) / seen(variant). Downloads are only counted on Macs
 * (other devices go to /download), which is the same for both sides, so the ratio still compares.
 * Wait for a few hundred downloads per side before calling it; a gap of a point or two on less is noise.
 *
 * Ending the test: keep the winner as the plain section in src/app/page.tsx (<ArcParity /> or
 * <ArcChecklist />, given back id="arc"), delete the loser's component and copy, this file,
 * lib/arc-variant.ts and its test, take withArcVariant out of lib/download.ts and
 * components/site/download-notice.tsx, and drop the A/B sentence from the privacy page. The
 * "cra-arc-section" and "cra-arc-section-seen" keys left in visitors' browsers are harmless and
 * no longer read.
 */

const wrapperId = "arc";

/** React warns about rendered <script>s; the client renders this one inert (Next's InlineScript pattern). */
function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Sends a Phantom event, waiting up to ten seconds for the script if it hasn't loaded yet. */
function track(name: string, data: Record<string, string>) {
  let tries = 0;
  const send = () => {
    if (window.phantomAnalytics) window.phantomAnalytics.track(name, data);
    else if (++tries < 20) setTimeout(send, 500);
  };
  send();
}

export function ArcSection({ a, b }: { a: ReactNode; b: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  // After a client-side navigation the inline script hasn't run: pick before the paint instead.
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && !el.dataset.arcVariant) el.dataset.arcVariant = assignArcVariant();
  }, []);

  // One "seen" per page view, once the section's top is well inside the window.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const variant = el.dataset.arcVariant as ArcVariant | undefined;
        if (!variant) return;
        markArcSectionSeen();
        track("arc_section_seen", { variant });
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div id={wrapperId} ref={ref} className="group/arc" suppressHydrationWarning>
      <InlineScript html={arcVariantScript(wrapperId)} />
      <div className="group-data-[arc-variant=b]/arc:hidden">{a}</div>
      <div className="hidden group-data-[arc-variant=b]/arc:block">{b}</div>
    </div>
  );
}

"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { arcVariantScript, assignArcVariant, type ArcVariant } from "@/lib/arc-variant";

/*
 * The Arc section A/B test (home page, id="arc"): does "Coming from Arc" help, or would the page do
 * better without it? (Victor, 22 Nov 2026.)
 *
 *   a: the section is there (arc-parity.tsx, copy `arc` in site.ts)
 *   b: the section is left out
 *
 * Who sees which: on a visitor's first load an inline script flips a coin and keeps the result in
 * localStorage under "cra-arc-section" (no cookie), before the page paints, so nothing jumps; without
 * JavaScript the section shows. `?arc=a` or `?arc=b` forces one (and keeps it) for review.
 *
 * What Phantom gets:
 *   - "arc_test_view" { variant } once per home page view, for everyone assigned (a and b alike);
 *   - "download_dmg" { from, arcVariant } on every download click (button and guide), with arcVariant
 *     for any visitor the home page assigned one (lib/arc-variant.ts withArcVariant).
 *
 * Reading the result: in Phantom, open the site's Events. "arc_test_view" broken down by `variant`
 * gives the visitors on each side, "download_dmg" by `arcVariant` the downloads. Conversion per side =
 * downloaders(variant) / visitors(variant). Downloads only happen on Macs (other devices go to
 * /download), the same for both sides, so the ratio still compares. At about 180 Mac visitors a day,
 * a 25 % difference shows in roughly 9 days; wait for a few hundred downloads per side before calling it.
 *
 * Ending the test: keep the winner in src/app/page.tsx (<ArcParity /> given back id="arc", or nothing),
 * delete this file, lib/arc-variant.ts and its test, take withArcVariant out of lib/download.ts and
 * components/site/download-notice.tsx, and drop the A/B sentence from the privacy page. The
 * "cra-arc-section" key left in visitors' browsers is harmless and no longer read.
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

export function ArcSection({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  // After a client-side navigation the inline script hasn't run: pick before the paint instead.
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && !el.dataset.arcVariant) el.dataset.arcVariant = assignArcVariant();
  }, []);

  // One view per home page load, on either side.
  useEffect(() => {
    const variant = ref.current?.dataset.arcVariant as ArcVariant | undefined;
    if (variant) track("arc_test_view", { variant });
  }, []);

  return (
    <div id={wrapperId} ref={ref} className="group/arc" suppressHydrationWarning>
      <InlineScript html={arcVariantScript(wrapperId)} />
      <div className="group-data-[arc-variant=b]/arc:hidden">{children}</div>
    </div>
  );
}

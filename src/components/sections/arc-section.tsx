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
 * Reading the result: only with scripts/ab-result.mjs, which applies rules fixed before the start
 * (lib/ab-stats.ts): at least 14 days, enough visitors per side to see a 25 % difference, a two-sided
 * test at 5 %, and a 50/50 split check that flags a broken setup. Its four numbers come from Phantom
 * with the range from the test's start and OS = macOS (only Macs download): in the event properties
 * card, `variant` a/b = visitors per side, `arcVariant` a/b = those who then downloaded (distinct
 * visitors both). Before the rules are met the answer is "keep running", whatever the numbers look like.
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

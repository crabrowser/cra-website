/**
 * The home page's Arc section A/B test (Victor, 22 Nov 2026: whether the section should be there at all):
 * "a" shows "Coming from Arc", the Arc → Cra table; "b" leaves it out. See
 * src/components/sections/arc-section.tsx for how the result is read in Phantom and how the test ends.
 *
 * This file imports nothing, so `node --test` runs it as it is and `pickArcVariant` can be
 * written into the page's inline script by its source text.
 */

export type ArcVariant = "a" | "b";

/** Where a visitor's variant is kept, in localStorage. No cookie: the site sets none. */
export const arcVariantKey = "cra-arc-section";

/**
 * The variant to show: `?arc=a` or `?arc=b` wins (for review), then a stored "a" or "b", then a
 * coin flip on `random` (0 ≤ random < 1). Self-contained on purpose: its source runs in the
 * inline script before the page paints.
 */
export function pickArcVariant(search: string, stored: string | null, random: number): ArcVariant {
  const forced = /[?&]arc=([ab])(?:&|#|$)/.exec(search);
  if (forced) return forced[1] === "b" ? "b" : "a";
  if (stored === "a" || stored === "b") return stored;
  return random < 0.5 ? "a" : "b";
}

/**
 * The inline script that picks the variant before the first paint: it reads and writes
 * localStorage (a blocked storage still gets a variant, just a fresh one each visit) and puts it
 * on the section's wrapper as `data-arc-variant`, which the CSS uses to show one of the two.
 */
export function arcVariantScript(wrapperId: string) {
  return `(function(){try{var el=document.getElementById(${JSON.stringify(wrapperId)});if(!el)return;var k=${JSON.stringify(arcVariantKey)},s=null;try{s=localStorage.getItem(k)}catch(e){}var v=(${pickArcVariant.toString()})(location.search,s,Math.random());el.setAttribute("data-arc-variant",v);if(v!==s)try{localStorage.setItem(k,v)}catch(e){}}catch(e){}})()`;
}

/** The same choice from the browser, for a client-side navigation, where the inline script doesn't run. */
export function assignArcVariant(): ArcVariant {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(arcVariantKey);
  } catch {
    // Storage blocked: a fresh draw, not kept.
  }
  const variant = pickArcVariant(window.location.search, stored, Math.random());
  if (variant !== stored) {
    try {
      localStorage.setItem(arcVariantKey, variant);
    } catch {
      // Storage blocked.
    }
  }
  return variant;
}

/**
 * The visitor's variant: the stored one, or the one on the page when storage is blocked. Undefined
 * before the home page has assigned one (a visitor who came straight to /download).
 */
export function currentArcVariant(): ArcVariant | undefined {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(arcVariantKey);
  } catch {
    // Storage blocked: fall back to the page.
  }
  if (stored === "a" || stored === "b") return stored;
  const shown = typeof document === "undefined" ? null : document.querySelector("[data-arc-variant]")?.getAttribute("data-arc-variant");
  return shown === "a" || shown === "b" ? shown : undefined;
}

/** An event's data with `arcVariant` added when the visitor has one, for the download events. */
export function withArcVariant(data: Record<string, string>): Record<string, string> {
  const arcVariant = currentArcVariant();
  return arcVariant ? { ...data, arcVariant } : data;
}

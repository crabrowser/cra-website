/**
 * The home page's Arc section A/B test: "a" is the Arc → Cra table with key caps, "b" the
 * "Everything Arc does" checklist. See src/components/sections/arc-section.tsx for how the
 * result is read in Phantom and how the test ends.
 *
 * This file imports nothing, so `node --test` runs it as it is and `pickArcVariant` can be
 * written into the page's inline script by its source text.
 */

export type ArcVariant = "a" | "b";

/** Where a visitor's variant is kept, in localStorage. No cookie: the site sets none. */
export const arcVariantKey = "cra-arc-section";

/** Set once the visitor has had the section in view, so only their downloads carry a variant. */
export const arcSeenKey = "cra-arc-section-seen";

/** The section was seen in this page load; stands in for arcSeenKey when storage is blocked. */
let seenHere = false;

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

/** Remembers that the visitor has seen the section (called with the "seen" event). */
export function markArcSectionSeen() {
  seenHere = true;
  try {
    localStorage.setItem(arcSeenKey, "1");
  } catch {
    // Storage blocked: seenHere covers this page load.
  }
}

/**
 * The variant of a visitor who has seen the section: the stored one, or the one on the page when
 * storage is blocked. Undefined for anyone who never had it in view, such as a download from the
 * hero before scrolling, so downloads(variant) / seen(variant) is a real conversion rate.
 */
export function currentArcVariant(): ArcVariant | undefined {
  let stored: string | null = null;
  let seen = seenHere;
  try {
    stored = localStorage.getItem(arcVariantKey);
    seen ||= localStorage.getItem(arcSeenKey) === "1";
  } catch {
    // Storage blocked: fall back to the page.
  }
  if (!seen) return undefined;
  if (stored === "a" || stored === "b") return stored;
  const shown = typeof document === "undefined" ? null : document.querySelector("[data-arc-variant]")?.getAttribute("data-arc-variant");
  return shown === "a" || shown === "b" ? shown : undefined;
}

/** An event's data with `arcVariant` added when the visitor has one, for the download events. */
export function withArcVariant(data: Record<string, string>): Record<string, string> {
  const arcVariant = currentArcVariant();
  return arcVariant ? { ...data, arcVariant } : data;
}

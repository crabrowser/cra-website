/**
 * The site's A/B tests. Each one splits home page visitors 50/50 on its own coin, so several can run
 * at once without disturbing each other (they must change different parts of the page).
 *
 * Who sees which: on a visitor's first home page load an inline script (<AbTest>, components/site/ab-test.tsx)
 * flips the test's coin before the page paints, so nothing jumps, and keeps the result in localStorage
 * under the test's `key` (no cookie). Without JavaScript, side a shows. `?<param>=a` or `?<param>=b`
 * forces a side (and keeps it) for review.
 *
 * What Phantom gets, per test:
 *   - `viewEvent` { [viewProp]: "a" | "b" } once per home page load;
 *   - "download_dmg" { from, [downloadProp]: "a" | "b", …one per test } on every download click.
 * Field names must differ between tests: Phantom's event properties card counts distinct visitors per
 * (field, value) across all events, so two tests sharing a field would merge.
 *
 * Reading a result: only with `node --experimental-strip-types scripts/ab-result.mjs <test> …`, whose
 * rules are fixed in advance (lib/ab-stats.ts): a look from day 7 that calls only a clear winner
 * (p < 0.005), a final look once each side has the visitors to see a 25 % difference (p < 0.048), and a
 * 50/50 split check. Its four numbers come from Phantom's "Cra" site
 * with the range from the test's `start` and OS = macOS (only Macs download): in the event properties
 * card, `viewProp` a/b = visitors per side, `downloadProp` a/b = those who then downloaded.
 *
 * Starting a test: its entry here and a sentence on the privacy page (content/privacy.ts) saying what is
 * compared. Ending one: keep the winner in the page (drop the <AbTest> around it), delete its entry here and
 * its sentence on the privacy page. The key left in visitors' browsers is harmless and no longer read.
 *
 * Imports nothing, so `node --test` and the script run it as it is, and `pickVariant` can be written
 * into the inline script by its source text.
 */

export type Variant = "a" | "b";

export type AbTestSpec = {
  /** Query parameter that forces a side. */
  param: string;
  /** localStorage key holding the visitor's side. */
  key: string;
  viewEvent: string;
  viewProp: string;
  downloadProp: string;
  /** When the test went live, for ab-result.mjs: its days count from here. */
  start: string;
  /**
   * Phantom's filter for reading it (the URL's `f=`), "os:macOS" when left out: only Macs download. Empty for a
   * test whose view event already picks its visitors.
   */
  phantomFilter?: string;
  /** The smallest lift worth acting on, which sets the visitors needed (lib/ab-stats.ts); 25 % when left out. */
  minLift?: number;
  a: string;
  b: string;
};

/**
 * The tests running now. Ended: "arc" and "headline" (22–30 Nov 2026, both no difference: the Arc section went,
 * today's headline stayed). Their fields (variant, arcVariant, headline, headlineVariant) and keys (cra-arc-section,
 * cra-ab-headline) hold their data: a new test takes other names (`retired` below, checked by the tests).
 */
export const abTests: Record<string, AbTestSpec> = {
  /**
   * Victor, 30 Nov 2026: the hero's window as drawn (a), or a real recording of Cra (b: ⌘T, Peek, Split View, cut
   * from the 12 Nov one-take). Mac downloads decide it.
   */
  hero: {
    param: "hero",
    key: "cra-ab-hero",
    viewEvent: "hero_test_view",
    viewProp: "hero",
    downloadProp: "heroVariant",
    start: "2026-11-30T14:15+01:00",
    a: "Drawn window",
    b: "Recording of Cra",
  },
  /**
   * Victor, 30 Nov 2026: on an iPhone or iPad, the App Store as the pill with "Or send Cra to your Mac" under it
   * (a), or "Send Cra to my Mac" as the pill with "Or get Cra for iPhone" under it (b). Counts every iPhone and
   * iPad visitor shown the button, on any page; a tap on either (App Store, finished share, copied link) converts.
   * Phones are few and tap rarely, so it is sized for a 50 % lift.
   */
  phone: {
    param: "phone",
    key: "cra-ab-phone",
    viewEvent: "phone_test_view",
    viewProp: "phone",
    downloadProp: "phoneVariant",
    start: "2026-11-30T14:15+01:00",
    a: "App Store first",
    b: "Send to my Mac first",
    phantomFilter: "",
    minLift: 0.5,
  },
};

/** Fields and keys of ended tests, never to be used again. */
export const retired = {
  fields: ["variant", "arcVariant", "headline", "headlineVariant"],
  keys: ["cra-arc-section", "cra-ab-headline"],
  params: ["arc", "headline"],
} as const;

export type AbTestName = string;

/**
 * The side to show: `?<param>=a|b` wins (for review), then a stored "a" or "b", then a coin flip on
 * `random` (0 ≤ random < 1). Self-contained on purpose: its source runs in the inline script.
 */
export function pickVariant(param: string, search: string, stored: string | null, random: number): Variant {
  const forced = new RegExp("[?&]" + param + "=([ab])(?:&|#|$)").exec(search);
  if (forced) return forced[1] === "b" ? "b" : "a";
  if (stored === "a" || stored === "b") return stored;
  return random < 0.5 ? "a" : "b";
}

/**
 * The inline script that picks the side before the first paint and puts it on the wrapper as `data-ab`,
 * which the CSS uses to show one side. A blocked storage still gets a side, just a fresh one each visit.
 */
export function variantScript(name: AbTestName, wrapperId: string) {
  const { param, key } = abTests[name];
  return `(function(){try{var el=document.getElementById(${JSON.stringify(wrapperId)});if(!el)return;var k=${JSON.stringify(key)},s=null;try{s=localStorage.getItem(k)}catch(e){}var v=(${pickVariant.toString()})(${JSON.stringify(param)},location.search,s,Math.random());el.setAttribute("data-ab",v);if(v!==s)try{localStorage.setItem(k,v)}catch(e){}}catch(e){}})()`;
}

/** The same choice from the browser, for a client-side navigation, where the inline script doesn't run. */
export function assignVariant(name: AbTestName): Variant {
  const { param, key } = abTests[name];
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(key);
  } catch {
    // Storage blocked: a fresh draw, not kept.
  }
  const variant = pickVariant(param, window.location.search, stored, Math.random());
  if (variant !== stored) {
    try {
      localStorage.setItem(key, variant);
    } catch {
      // Storage blocked.
    }
  }
  return variant;
}

/**
 * The visitor's side: the stored one, or the one on the page when storage is blocked. Undefined before
 * the home page has assigned one (a visitor who came straight to /download).
 */
export function currentVariant(name: AbTestName): Variant | undefined {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(abTests[name].key);
  } catch {
    // Storage blocked: fall back to the page.
  }
  if (stored === "a" || stored === "b") return stored;
  const shown = typeof document === "undefined" ? null : document.querySelector(`[data-ab-test="${name}"]`)?.getAttribute("data-ab");
  return shown === "a" || shown === "b" ? shown : undefined;
}

/** An event's data with each test's side added where the visitor has one, for the download events. */
export function withVariants(data: Record<string, string>): Record<string, string> {
  const out = { ...data };
  for (const name of Object.keys(abTests) as AbTestName[]) {
    const v = currentVariant(name);
    if (v) out[abTests[name].downloadProp] = v;
  }
  return out;
}

/**
 * crabrowser.app/go/<link>: the app's buttons that open GitHub (the "Cra updated!" card's Sponsor Cra and Star on
 * GitHub, Help ▸ Star Cra on GitHub) come here first, so each click can be counted, then go on to GitHub. A tab the
 * app opens sends no referrer, and GitHub's own traffic page can't tell them from any other visit.
 *
 * The count is one Phantom event in the "Cra app" site, "App link", with the link and the button
 * (`utm_campaign`, CraCore's SiteLinks.Origin) and a new random visitor each time: nothing about the person.
 *
 * Imports nothing, so `node --test` runs what sits here as it is.
 */

export const appLinks = {
  star: "https://github.com/VictorKildahl/cra",
  sponsor: "https://github.com/sponsors/VictorKildahl",
} as const;

export type AppLink = keyof typeof appLinks;

/** Where /go/<link> goes, or undefined for a link the app doesn't have. */
export function appLinkTarget(link: string): string | undefined {
  return Object.hasOwn(appLinks, link) ? appLinks[link as AppLink] : undefined;
}

/**
 * The event's fields, or null when the visit isn't the app's (no `utm_source=cra-app`: a typed or shared address).
 * `link` and `button` are names no other Phantom event uses (lib/track.ts says why that matters).
 */
export function appLinkEvent(link: AppLink, params: URLSearchParams): { link: AppLink; button: string } | null {
  if (params.get("utm_source") !== "cra-app") return null;
  const campaign = params.get("utm_campaign") ?? "";
  return { link, button: /^[a-z][a-z-]{0,39}$/.test(campaign) ? campaign : "unknown" };
}

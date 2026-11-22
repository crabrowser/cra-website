/**
 * Pure helpers for the project numbers on the trust section. Kept apart from the fetching in
 * project-stats.ts so they run under `node --test` without Next.
 */

/**
 * How many items a GitHub list holds, from a request for one item per page: the `rel="last"`
 * page number in its Link header, or the length of the page itself when there is only one page.
 */
export function countFromLinkHeader(link: string | null, pageLength: number): number {
  const last = link?.split(",").find((part) => /rel="last"/.test(part));
  const page = last?.match(/[?&]page=(\d+)/)?.[1];
  return page ? Number(page) : pageLength;
}

/** A count that is safe to show: a whole number above zero, or nothing. */
export function shownCount(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value > 0 ? value : null;
}

/** "25 October 2026" for an ISO date, in the site's British style. */
export function longDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** "25 October" for an ISO date. */
export function dayAndMonth(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
}

/** How many releases there are and when the first one shipped, from the release list (newest first). */
export function releaseSummary(releases: readonly { version: string; date: string }[]) {
  if (!releases.length) return null;
  const first = releases[releases.length - 1];
  return { count: releases.length, firstDate: first.date, latestVersion: releases[0].version, latestDate: releases[0].date };
}

/**
 * Phantom events from the site's own code. Field names must differ from every other event's: Phantom's event
 * properties card counts distinct visitors per (field, value) across all events, so two events sharing a
 * field would merge. In use: from, place, at (download_dmg), section (section_view), action, platform
 * (other_device), and each A/B test's own two (lib/ab-tests.ts).
 *
 * Imports nothing, so `node --test` runs what sits here as it is.
 */

declare global {
  interface Window {
    phantomAnalytics?: { track(name: string, data?: Record<string, string>): void };
  }
}

/** Sends a Phantom event, waiting up to ten seconds for the script if it hasn't loaded yet. */
export function track(name: string, data: Record<string, string>) {
  let tries = 0;
  const send = () => {
    if (window.phantomAnalytics) window.phantomAnalytics.track(name, data);
    else if (++tries < 20) setTimeout(send, 500);
  };
  send();
}

const sent = new Set<string>();

/** `track`, at most once per page load for each `once` key. */
export function trackOnce(once: string, name: string, data: Record<string, string>) {
  if (sent.has(once)) return;
  sent.add(once);
  track(name, data);
}

/**
 * The section across the middle of the viewport, by id, for the `at` field of a download: with the sticky
 * dock, where on the page someone was when they pressed it. Undefined between sections or off the home page's.
 */
export function sectionAt(sections: readonly { id: string; top: number; bottom: number }[], viewportHeight: number) {
  const middle = viewportHeight / 2;
  return sections.find((s) => s.id && s.top <= middle && s.bottom > middle)?.id;
}

/** `sectionAt` for the page as it is now: the <main>'s sections that have an id. */
export function sectionOnScreen(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")].map((el) => {
    const r = el.getBoundingClientRect();
    return { id: el.id, top: r.top, bottom: r.bottom };
  });
  return sectionAt(sections, window.innerHeight);
}

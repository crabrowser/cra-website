import type { Row, Site } from "./primitives";

/*
 * The demo profile every picture shows: the same spaces, favorites and tabs
 * that were loaded into a test copy of Cra to capture the reference windows.
 */

export const favorites: Site[] = ["github", "figma", "linear", "notion", "vercel", "spotify", "wikipedia", "apple"];

/** Favorites belong to a space, so the other demo spaces keep their own. */
export const personalFavorites: Site[] = ["spotify", "notion", "wikipedia", "x"];
export const weekendFavorites: Site[] = ["notion", "hackernews", "spotify"];

export const studioPinned: Row[] = [
  { kind: "tab", title: "Cra - Free, open-source Arc replacement for macOS", site: "cra", selected: true },
  { kind: "folder", title: "Launch", open: true },
  { kind: "tab", title: "VictorKildahl/cra", site: "github", depth: 1 },
  { kind: "tab", title: "SwiftUI | Apple Developer Documentation", site: "apple", depth: 1 },
  { kind: "tab", title: "Release checklist", site: "notion", depth: 1 },
  { kind: "tab", title: "Hacker News", site: "hackernews" },
  { kind: "tab", title: "Are.na", site: "arena" },
  { kind: "folder", title: "Reading list" },
];

export const studioToday: Row[] = [
  {
    kind: "split",
    panes: [
      { title: "Web browser", site: "wikipedia" },
      { title: "Cra on Linear", site: "linear" },
    ],
  },
  { kind: "tab", title: "Instrument Serif – Google Fonts", site: "globe" },
  { kind: "tab", title: "OKLCH Color Picker & Converter", site: "globe" },
];

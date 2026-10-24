/**
 * Release history. The newest release comes first. `highlights` feed the
 * release notes page; `changes` feed the terse changelog.
 */

export type Release = {
  version: string;
  date: string;
  title: string;
  summary: string;
  highlights: readonly { title: string; body: string }[];
  changes: { added: readonly string[]; changed: readonly string[]; fixed: readonly string[] };
};

export const releases: readonly Release[] = [
  {
    version: "0.1.0",
    date: "2026-10-24",
    title: "Early access",
    summary:
      "The first build of Cra: a native sidebar around a Chromium engine, with the parts of Arc worth keeping and nothing else.",
    highlights: [
      {
        title: "Spaces, pinned tabs and Today",
        body: "Every space has its own pinned tabs, a Today list for the tabs you open along the way, a colour theme and an emoji. Favorites sit in a grid at the top and follow you across spaces.",
      },
      {
        title: "A command bar that learns",
        body: "⌘T searches open tabs, the archive, history, a bundled list of popular domains and every action in the app. It remembers what you pick for each query, so your choice climbs to the top next time.",
      },
      {
        title: "Tabs that clean up after themselves",
        body: "Today tabs archive after 12 hours by default, or 24 hours, 7 days or 30 days. Closed tabs land in a searchable archive with the reason they left. ⌘Y opens it.",
      },
      {
        title: "Import from Arc or Dia",
        body: "Cra reads Arc's sidebar and archive files and Dia's profile containers and bookmarks. Spaces with the same name merge, and tabs you already have are skipped.",
      },
      {
        title: "Optional account",
        body: "Sign in with email or Google to sync settings and keep a backup of your sidebar. Everything works signed out.",
      },
      {
        title: "Built for scripting",
        body: "The cra:// scheme runs any action, opens the command bar with text, opens URLs in the background and imports headlessly, so the app can be driven from a shell.",
      },
    ],
    changes: {
      added: [
        "Sidebar with favorites grid, pinned tabs, Today list, folders and a space dock",
        "Spaces with colour themes, emoji, per-space pinned and Today containers",
        "Command bar (⌘T, ⌘L) over tabs, archive, history, popular domains and actions, with learned ranking",
        "Archive with auto-archive thresholds of 12 hours, 24 hours, 7 days and 30 days",
        "Library (⇧⌘L), history (⌘Y) and downloads (⇧⌘J)",
        "Toolbar above the page with URL, copy link and DevTools, toggled with ⇧⌘D",
        "Chrome DevTools, inspect element, JavaScript console and view source",
        "Import from Arc and Dia, from the menu, Settings or cra://import",
        "Account with email or Google sign-in, settings sync and sidebar backups",
        "Rebindable shortcuts in keybindings.json, Arc's defaults out of the box",
        "cra:// URL scheme for actions, the command bar, opening URLs and dismissing overlays",
        "Search with Google, DuckDuckGo, Bing or Kagi",
      ],
      changed: [],
      fixed: [],
    },
  },
];

export const latest = releases[0];

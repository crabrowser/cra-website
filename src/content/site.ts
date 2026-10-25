/**
 * All marketing copy for the Cra website lives here so sections stay
 * presentational and the words are easy to change in one place.
 */

export const site = {
  name: "Cra",
  tagline: "A calmer way to browse",
  description:
    "Cra is a native macOS browser with a sidebar instead of a tab strip. Spaces, pinned tabs, a command bar that learns, and an archive that tidies up after you.",
  /** Public origin, used for canonical URLs, the sitemap and social cards. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://crabrowser.app",
  /** The download pill goes to the download page; the page links to the releases. */
  downloadUrl: "/download",
  githubUrl: "https://github.com/VictorKildahl/cra",
  releasesUrl: "https://github.com/VictorKildahl/cra/releases/latest",
  /** Release assets carry no version in their names, so this always fetches the newest build. */
  dmgUrl: "https://github.com/VictorKildahl/cra/releases/latest/download/Cra.dmg",
  installScriptUrl: "https://github.com/VictorKildahl/cra/blob/main/scripts/install.sh",
  issuesUrl: "https://github.com/VictorKildahl/cra/issues",
  discussionsUrl: "https://github.com/VictorKildahl/cra/discussions",
  /* Set before launch: the address shown on the help and privacy pages. */
  contactEmail: "you@example.com",
  version: "0.1.0",
  requirements: "Available for macOS 14 and later",
  year: 2026,
} as const;

export const nav = [
  { label: "What's New", href: "/release-notes" },
  { label: "Features", href: "/#features" },
  { label: "Privacy", href: "/privacy" },
] as const;

/**
 * How to install. Builds are not notarized yet, so a browser download needs one
 * Gatekeeper approval; curl downloads are never quarantined, so the Terminal line
 * skips it. Shared by the download page, the help centre and structured data.
 */
export const install = {
  command: "curl -fsSL https://raw.githubusercontent.com/VictorKildahl/cra/main/scripts/install.sh | bash",
  terminal: {
    title: "Easiest: one line in Terminal",
    body: "Open Terminal (Applications → Utilities → Terminal), paste this and press Return. Cra lands in your Applications folder and opens, with no security prompts. Run the same line again any time to update.",
  },
  dmg: {
    title: "Or install from the download",
    steps: [
      "Open Cra.dmg and drag Cra to your Applications folder.",
      "Open Cra. macOS says it could not verify the app. Click Done.",
      "Open System Settings → Privacy & Security, scroll down, and click Open Anyway next to “Cra was blocked”.",
      "Confirm with Touch ID or your password, then click Open Anyway once more. You only do this once.",
    ],
  },
  why: "Cra is an early, independent open-source project, so builds are not notarized by Apple yet. That is why macOS asks. Every line of the app is on GitHub, and the installer is a short script you can read first.",
} as const;

export const hero = {
  headline: "More than tabs. A calmer way to browse.",
  cta: "Download Cra for free",
  wordmark: "Cra",
} as const;

export const steps = {
  heading: "Cra keeps your tabs in their place",
  items: [
    {
      number: "01",
      title: "Give every project its own space",
      body: "Work, side project, weekend plans. Each space has its own pinned tabs, its own Today list and its own colour. Switch with ⌃1 to ⌃9 or glide across the dock at the bottom of the sidebar.",
      illustration: "spaces",
    },
    {
      number: "02",
      title: "Type where you want to go",
      body: "Press ⌘T and the command bar searches your open tabs, your archive, your history and every action in the app at once. It remembers what you pick, so the right result climbs to the top.",
      illustration: "commandBar",
    },
    {
      number: "03",
      title: "Tabs that clean up after themselves",
      body: "Today tabs archive on their own after a window you choose, from 12 hours to 30 days. Nothing is lost. Press ⌘Y and every closed tab is still there, searchable, one click from coming back.",
      illustration: "archive",
    },
  ],
} as const;

export type Illustration = (typeof steps.items)[number]["illustration"];

export const features = {
  heading: "Built for how you actually browse",
  /** Rows of cards; `span` is out of 10 columns, like the reference layout. */
  rows: [
    [
      {
        tag: "Spaces",
        body: "Create clean lines between work, side projects and life, each with its own pinned tabs, Today list and colour. Switch between them in a swipe.",
        art: "spaces",
        span: 6,
      },
      {
        tag: "Pinned tabs",
        body: "Pinned tabs remember where they started. Wander off following links, then reset back home with one click.",
        art: "pinned",
        span: 4,
      },
    ],
    [
      {
        tag: "Favorites",
        body: "Your top apps live in a grid at the top of the sidebar and follow you across every space.",
        art: "favorites",
        span: 4,
      },
      {
        tag: "Folders",
        body: "Nest tabs under folders, rename anything, move whole folders between spaces, and archive the lot in one go.",
        art: "folders",
        span: 6,
      },
    ],
    [
      {
        tag: "Archive",
        body: "Closed tabs land in a searchable archive with the reason they left. Reopen one, or clear it all when you are ready.",
        art: "archive",
        span: 6,
      },
      {
        tag: "Command bar",
        body: "Every action has a shortcut and a name the command bar understands. Rebind anything in keybindings.json.",
        art: "keyboard",
        span: 4,
      },
    ],
  ],
} as const;

export type FeatureArt = (typeof features.rows)[number][number]["art"];

export const privacy = {
  headingTop: "Yours alone",
  headingBottom: "on your Mac",
  toggles: [
    { label: "Telemetry", on: false },
    { label: "Ads", on: false },
    { label: "Account required", on: false },
    { label: "Local JSON storage", on: true },
    { label: "Settings sync when signed in", on: true },
    { label: "Open source", on: true },
  ],
  body: [
    "Cra works fully signed out. Your spaces, tabs and archive are plain JSON files in Application Support that you can read, back up or delete, and the command bar's suggestions are computed on your Mac.",
    "Sign in only if you want your settings to follow you and a backup of your sidebar. Both go to Cra's own backend in the EU and nowhere else. No ads, no analytics, nothing sold.",
  ],
  linkLabel: "Read the privacy page",
  linkHref: "/privacy",
} as const;

export const closing = {
  heading: "Ready for a calmer tab bar?",
  cta: "Download Cra for free",
} as const;

export const footer = {
  columns: [
    {
      title: "Product",
      links: [
        { label: "Download", href: "/download" },
        { label: "Release notes", href: "/release-notes" },
        { label: "Changelog", href: "/changelog" },
        { label: "Shortcuts", href: "/shortcuts" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Help", href: "/help" },
        { label: "Build from source", href: "/build" },
        { label: "Privacy", href: "/privacy" },
        { label: "Design notes", href: "/design-notes" },
        { label: "Brand assets", href: "/brand" },
      ],
    },
    {
      title: "Project",
      links: [
        { label: "Roadmap", href: "/roadmap" },
        { label: "GitHub", href: site.githubUrl },
        { label: "Issues", href: site.issuesUrl },
        { label: "Discussions", href: site.discussionsUrl },
      ],
    },
  ],
  credit: ["Designed and built", "in Copenhagen"],
} as const;

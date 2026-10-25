/**
 * All marketing copy for the Cra website lives here so sections stay
 * presentational and the words are easy to change in one place.
 */

export const site = {
  name: "Cra",
  tagline: "A calmer way to browse",
  description:
    "Cra is a one-to-one replacement for Arc: a native macOS browser with a sidebar instead of a tab strip. Spaces, pinned tabs, split view, Little Windows, Arc's shortcuts, and your Arc sidebar imported in one go.",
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
  /** Optional public address for the help page and structured data; GitHub is the contact point when unset. */
  contactEmail: undefined as string | undefined,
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
  /** The page open in the hero window: the post Cra started from, quoted with its source, and Cra's answer. */
  story: {
    quote: "We've decided to sunset Arc on December 22, 2026.",
    source: "@arcinternet on X",
    date: "Oct 22, 2026",
    tabTitle: "Arc on X: \"We've decided to sunset Arc on December 22, 2026.\"",
    title: "Arc is ending. Your spaces don't have to.",
    body: "Cra is an independent, open-source browser built around the sidebar you know. Import from Arc and keep your spaces, pinned tabs, favorites and archive.",
  },
} as const;

/**
 * The Arc section on the landing page: Arc's name for each feature on the left,
 * Cra's on the right. Every row is something the app does today; `notYet` keeps
 * the claim honest about what is still missing.
 */
export const arc = {
  eyebrow: "Coming from Arc",
  heading: "A one-to-one replacement for Arc",
  lede: "Same sidebar, same shortcuts, same muscle memory. Bring your Arc spaces over in one go and keep browsing the way you already do.",
  rows: [
    { arc: "Spaces, pinned tabs and Today", cra: "The same sidebar, with a colour and emoji per space", keys: ["⌃", "1–9"] },
    { arc: "Favorites", cra: "The grid at the top, shared by every space", keys: [] },
    { arc: "Command bar", cra: "Tabs, archive, history and actions, ranked by what you pick", keys: ["⌘", "T"] },
    { arc: "Auto-archive", cra: "Today tabs tidy themselves after 12 hours to 30 days", keys: ["⌘", "Y"] },
    { arc: "Little Arc", cra: "Little Windows, promoted into a space with ⌘O", keys: ["⌥", "⌘", "N"] },
    { arc: "Split View", cra: "Up to four panes, side by side or stacked", keys: ["⌃", "⇧", "="] },
    { arc: "Picture in Picture", cra: "Pops out on its own when you leave a playing tab", keys: [] },
    { arc: "Developer Mode", cra: "The full URL and Chrome DevTools, per site", keys: ["⌃", "D"] },
    { arc: "Arc’s keyboard shortcuts", cra: "The same defaults, rebindable in Settings", keys: [] },
    { arc: "Your Arc sidebar", cra: "Spaces, pinned tabs, folders, favorites and archive, imported", keys: [] },
  ],
  notYet: "Not in Cra yet: Easels, Boosts, Peek and Notes. Arc Max will not be, because Cra has no built-in AI.",
  disclaimer: "Arc is a trademark of The Browser Company. Cra is an independent project and is not affiliated with it.",
  linkLabel: "How importing from Arc works",
  linkHref: "/help#import",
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
        tag: "Little Windows",
        body: "Links from other apps open in a small window that stays out of your sidebar. Read and close it, or press ⌘O to keep it in a space.",
        art: "little",
        span: 4,
      },
      {
        tag: "Split view",
        body: "Put up to four tabs side by side in one window. Drag the gaps to resize, flip to a vertical stack, and find the split waiting in your sidebar tomorrow.",
        art: "split",
        span: 6,
      },
    ],
    [
      {
        tag: "Favorites and folders",
        body: "Your top sites sit in a grid at the top of every space. Below them, nest tabs into folders, move whole folders between spaces, and archive the lot in one go.",
        art: "folders",
        span: 6,
      },
      {
        tag: "Picture in Picture",
        body: "Leave a tab while a video plays and it pops out into a small floating window. Come back and it slides home.",
        art: "pip",
        span: 4,
      },
    ],
    [
      {
        tag: "Extensions",
        body: "Chrome extensions run as they do in Chrome. Install from the Chrome Web Store, load an unpacked folder, or bring yours over on import.",
        art: "extensions",
        span: 4,
      },
      {
        tag: "Import",
        body: "Move in from Arc, Dia, Chrome, Brave, Edge, Firefox, Safari and more. Your spaces, tabs, favorites, passwords and sign-ins come along, so you start where you left off.",
        art: "import",
        span: 6,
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
    { label: "Ad and tracker blocking", on: true },
    { label: "Local JSON storage", on: true },
    { label: "Open source", on: true },
  ],
  body: [
    "Cra has no account and no server. Your spaces, tabs and archive are plain JSON files in Application Support that you can read, back up or delete, and the command bar's suggestions are computed on your Mac.",
    "A built-in blocker cancels requests to more than 22,000 known ad and tracker domains, unless they belong to the site you are on. No ads, no analytics, nothing sold.",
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

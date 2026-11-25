import { latest } from "@/content/releases";

/**
 * All marketing copy for the Cra website lives here so sections stay
 * presentational and the words are easy to change in one place.
 */

export const site = {
  name: "Cra",
  /** Homepage title; keep it under 60 characters so search results show it whole. */
  title: "Cra - Free, open-source Arc replacement for macOS",
  description:
    "The free, open-source Arc replacement for macOS. Spaces, pinned tabs, split view and Arc's shortcuts, with your Arc sidebar imported in one go.",
  /** Public origin, used for canonical URLs, the sitemap and social cards. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://crabrowser.app",
  githubUrl: "https://github.com/VictorKildahl/cra",
  releasesUrl: "https://github.com/VictorKildahl/cra/releases/latest",
  /** Release assets carry no version in their names, so this always fetches the newest build. */
  dmgUrl: "https://github.com/VictorKildahl/cra/releases/latest/download/Cra.dmg",
  /** The Intel build, from 0.1.36 on; browsers can’t tell an Intel Mac apart, so the download page links it. */
  dmgIntelUrl: "https://github.com/VictorKildahl/cra/releases/latest/download/Cra-Intel.dmg",
  installScriptUrl: "https://github.com/VictorKildahl/cra/blob/main/scripts/install.sh",
  issuesUrl: "https://github.com/VictorKildahl/cra/issues",
  discussionsUrl: "https://github.com/VictorKildahl/cra/discussions",
  /** The community subreddit, run by u/CraBrowser. */
  redditUrl: "https://www.reddit.com/r/CraBrowser/",
  discordUrl: "https://discord.gg/nQMSBTgFRy",
  /** GitHub Sponsors takes monthly and one-time sponsorships, with no fee on a personal account. */
  sponsorUrl: "https://github.com/sponsors/VictorKildahl",
  /** Optional public address for the help page and structured data; GitHub is the contact point when unset. */
  contactEmail: "victor.petersen2@gmail.com" as string | undefined,
  /** The newest entry in releases.ts, so adding a release updates it. */
  version: latest.version,
  requirements: "Available for Apple silicon and Intel Macs on macOS 14 and later",
  year: 2026,
} as const;

export const nav = [
  { label: "What's New", href: "/release-notes" },
  { label: "Features", href: "/features" },
  { label: "iPhone", href: "/iphone" },
  { label: "Move from Arc", href: "/move-from-arc" },
] as const;

/**
 * How to install, for the help centre and structured data. Builds are signed
 * with a Developer ID and notarized by Apple, so the DMG opens like any other app.
 */
export const install = {
  command: "curl -fsSL https://raw.githubusercontent.com/VictorKildahl/cra/main/scripts/install.sh | bash",
  dmg: {
    steps: [
      "Open Cra.dmg and drag Cra to your Applications folder.",
      "Open Cra from Applications. It is signed and notarized by Apple, so it opens like any other app.",
    ],
  },
} as const;

/**
 * /iphone: the iPhone app on the App Store (0.1.0 released 23 Nov 2026), with the public
 * TestFlight beta kept for people who want builds first. Claims here are checked against the
 * iOS source: iOS 17 and later; Browse for Me and Summarize only on Apple Intelligence's
 * on-device model (iOS 26), shown on phones that can run it and asking to switch it on when it is off.
 */
export const iphone = {
  appStoreUrl: "https://apps.apple.com/app/id6834101298",
  testflightUrl: "https://testflight.apple.com/join/e7SdnNEr",
  titleLineOne: "Cra for iPhone,",
  titleLineTwo: "now on the App Store",
  intro:
    "The open-source take on Arc Search: a search sheet that’s ready to type, Browse for Me and Summarize on your iPhone’s own Apple Intelligence, and ads and trackers blocked from the first page.",
  cta: "Download on the App Store",
  qrCaption: "On a computer? Scan with your iPhone’s camera.",
  requirements:
    "Free. Needs iOS 17 or later, on iPhone and iPad. Browse for Me and Summarize need an iPhone with Apple Intelligence on iOS 26.",
  betaLead: "Want fixes first?",
  betaLink: "Join the beta on TestFlight",
  feedbackLead: "Found a bug or missing something?",
  feedbackLink: "Open an issue on GitHub",
  /** The band on the home page, after the feature cards. */
  home: {
    eyebrow: "Cra for iPhone",
    heading: "Your browser, in your pocket too",
    lede: "Cra for iPhone is free on the App Store: a search sheet that’s ready to type, Browse for Me and Summarize on your iPhone’s own Apple Intelligence, ads and trackers blocked, and your Mac’s spaces from iCloud.",
    more: "More about Cra for iPhone",
  },
  /** Screens from the app itself (the simulator, light mode). */
  shots: [
    { src: "/iphone/search.png", alt: "The search sheet with Arc Search’s starter questions and Browse for Me" },
    { src: "/iphone/menu.png", alt: "The page menu: Find on Page, Summarize, Pin, Share and Display Options" },
    { src: "/iphone/welcome.png", alt: "The welcome screen on Cra’s vivid gradient" },
  ],
} as const;

/**
 * What the download buttons say on a device that can't install Cra (src/lib/platform.ts). A Mac,
 * and anything the site can't tell apart, keeps the Download button. The server always renders
 * the Mac button; these swap in once the page runs in the visitor's browser.
 */
export const otherDevices = {
  /** What "Send to my Mac" shares: always the public download page, even from a preview build. */
  shareUrl: "https://crabrowser.app/download",
  shareTitle: "Cra for Mac",
  shareText: "Cra, the free, open-source Arc replacement for macOS. Download it on your Mac:",
  sendToMac: "Send Cra to my Mac",
  orSendToMac: "Or send Cra to your Mac",
  copyLink: "Copy the link for your Mac",
  copied: "Link copied",
  /** Shown in place of the label when the browser won't copy, so the address can be typed. */
  copyFallback: "crabrowser.app/download",
  iphoneCta: "Get Cra for iPhone",
  /** The iOS app runs on iPad too (the Xcode target's device family is iPhone and iPad). */
  ipadCta: "Get Cra for iPad",
  phoneNote: "Cra is for Mac and iPhone: macOS 14 and later, or iOS 17 and later.",
  desktopNote: "Cra is for Mac and iPhone for now: macOS 14 and later, on Apple silicon or Intel.",
  /** The longer lines on /download. */
  page: {
    iphone: "Cra for iPhone is on the App Store. Cra for Mac needs macOS 14 or later: send yourself the link and install it there.",
    android: "Cra is for Mac and iPhone, not Android yet. The Mac app needs macOS 14 or later: send yourself the link and download it on your Mac.",
    desktop: "Cra is for Mac and iPhone for now. The Mac app runs on macOS 14 and later, on Apple silicon and Intel Macs. Copy the link and open it on a Mac.",
    iphoneLink: "What’s in Cra for iPhone",
  },
} as const;

/** /download, modelled on diabrowser.com/download: one headline and one button. */
export const download = {
  titleLineOne: "Meet Cra,",
  titleLineTwo: "a calmer way to browse",
  cta: "Download Cra",
  note: "Available on macOS 14 and later, for Apple silicon and Intel Macs. Free and open source.",
  intel: "On an Intel Mac? Download Cra for Intel",
  iphone: "On iPhone? Get Cra on the App Store",
} as const;

/** One run of an install step: plain text, or a word set in black like Dia's guide. */
export type RichText = readonly (string | { strong: string })[];

/**
 * The install guide at /download/thanks, after the download starts. Modelled
 * on diabrowser.com/download/thanks: three numbered steps, then questions.
 * `art` picks the illustration in install-art.tsx.
 */
export const thanks = {
  notice: { started: "Your download will start automatically. If it doesn’t, click", direct: "Haven’t downloaded Cra yet?" },
  titleLineOne: "Installing Cra",
  titleLineTwo: "is as easy as",
  steps: [
    {
      art: "dmg",
      body: ["Open Cra.dmg and drag ", { strong: "Cra" }, " to ", { strong: "Applications" }, ". It’s signed and notarized by Apple, so it opens like any other app."],
    },
    {
      art: "import",
      body: [
        "Import from your old browser. It’s optional, but bringing over your ",
        { strong: "spaces, pinned tabs, passwords and extensions" },
        " will make you feel right at home.",
      ],
    },
    {
      art: "commandBar",
      body: ["Press ", { strong: "⌘T" }, " and type where you want to go. The command bar searches your tabs, your archive and every action in the app at once."],
    },
  ],
  faqTitle: "FAQs",
  faq: [
    {
      q: "What is Cra?",
      a: "Cra is a native macOS browser with a sidebar instead of a tab strip: spaces, pinned tabs, split view, Little Windows and Arc’s shortcuts, on the same engine family as Chrome. It is free, open source and built to replace Arc one to one.",
    },
    {
      q: "Is there an iPhone app?",
      a: "Yes. Cra for iPhone is free on the App Store, for iOS 17 and later on iPhone and iPad. It takes the place of Arc Search, with Browse for Me and Summarize on your iPhone’s own Apple Intelligence, and shows your Mac’s spaces when they sync through iCloud.",
      link: { label: "Cra for iPhone", href: "/iphone" },
    },
    {
      q: "Can I bring my tabs over from Arc?",
      a: "Yes. On first launch Cra offers to import your spaces, pinned tabs and favorites from Arc, and your tabs, passwords and sign-ins from Dia, Chrome, Brave, Edge, Opera, Vivaldi, Helium, Firefox, Zen and Safari, with extensions from the Chromium ones. Every step can be skipped.",
    },
    {
      q: "What are the most important things to try after I install?",
      a: "Press ⌘T and type where you want to go. Make a space for each project with the + at the bottom of the sidebar and switch with ⌃1 to ⌃9. Press ⌃⇧= for split view, and ⌘Y to find any tab you closed.",
      link: { label: "All shortcuts", href: "/shortcuts" },
    },
    {
      q: "What does Cra cost?",
      a: "Nothing. Cra is free and open source under the MIT licence, with no account, no subscription and no usage caps. If it earns a place on your Mac, you can sponsor its development.",
      link: { label: "Support Cra", href: "/support" },
    },
    {
      q: "Is my data private?",
      a: "Cra has no account, and it shares nothing about how you use it unless you turn on anonymous usage stats. Your tabs, history and passwords stay on your Mac.",
      link: { label: "How Cra handles privacy", href: "/privacy" },
    },
    {
      q: "Is Cra secure, and how fast does it get Chromium fixes?",
      a: "An automated check looks for a new Chromium release every day, and Cra ships it as a signed, notarized update that installs on its own. Sites are isolated from each other and web pages run in Chromium’s sandbox, as in Chrome. The security page says what is and isn’t covered.",
      link: { label: "How Cra handles security", href: "/security" },
    },
    {
      q: "I have another question. Where can I find answers?",
      a: "The help centre has a short guide to every part of the app. Something missing? Ask on GitHub.",
      link: { label: "Help centre", href: "/help" },
    },
  ],
} as const satisfies {
  steps: readonly { art: string; body: RichText }[];
  faq: readonly { q: string; a: string; link?: { label: string; href: string } }[];
  [key: string]: unknown;
};

export const hero = {
  headline: "More than tabs. A calmer way to browse.",
  /** Side b of the headline A/B test (lib/ab-tests.ts). */
  headlineB: "The Arc replacement. Free and open source.",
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
    { arc: "Favorites", cra: "The grid at the top, a different set in each space", keys: [] },
    { arc: "Command bar", cra: "Tabs, archive, history and actions, ranked by what you pick", keys: ["⌘", "T"] },
    { arc: "Site Search", cra: "Type YouTube, GitHub or another site and press Tab to search it", keys: ["Tab"] },
    { arc: "Auto-archive", cra: "Today tabs tidy themselves after 12 hours to 30 days", keys: ["⌘", "Y"] },
    { arc: "Library", cra: "Media, downloads, easels, boosts and archived tabs, in the sidebar", keys: ["⇧", "⌘", "L"] },
    { arc: "Tab switcher", cra: "Your five most recent tabs in the space, with previews", keys: ["⌃", "Tab"] },
    { arc: "Little Arc", cra: "Little Windows, promoted into a space with ⌘O", keys: ["⌥", "⌘", "N"] },
    { arc: "Peek", cra: "Links to other sites open over the page; Shift-click any link", keys: [] },
    { arc: "Split View", cra: "Up to four panes, side by side or stacked", keys: ["⌃", "⇧", "="] },
    { arc: "Picture in Picture", cra: "Pops out on its own when you leave a playing tab", keys: [] },
    { arc: "Air Traffic Control", cra: "Links from other apps go to the space you choose", keys: [] },
    { arc: "Site Control Center", cra: "Quick actions, your extensions and the site’s settings", keys: [] },
    { arc: "Live Folders", cra: "Your GitHub pull requests and reviews, kept up to date", keys: [] },
    { arc: "Profiles", cra: "A profile per space keeps sign-ins and cookies apart", keys: [] },
    { arc: "Developer Mode", cra: "The full URL and Chrome DevTools, per site", keys: ["⌃", "D"] },
    { arc: "Arc’s keyboard shortcuts", cra: "The same defaults, rebindable in Settings", keys: [] },
    { arc: "Your Arc sidebar", cra: "Spaces, pinned tabs, folders, favorites and archive, imported", keys: [] },
  ],
  notYet: "Not in Cra: Notes, which Arc stopped making; Easels hold text, pictures and drawings instead. Of Arc Max, Tidy Tabs, Tidy Tab Titles and Tidy Downloads run on your Mac’s own Apple Intelligence; nothing goes to an AI server.",
  disclaimer: "Arc is a trademark of The Browser Company. Cra is an independent project and is not affiliated with it.",
  linkLabel: "How to move from Arc",
  linkHref: "/move-from-arc",
} as const;

export const steps = {
  heading: "Cra keeps your tabs in their place",
  items: [
    {
      number: "01",
      title: "Give every project its own space",
      body: "Work, side project, weekend plans. Each space has its own favorites, its own pinned tabs, its own Today list and its own colour. Switch with ⌃1 to ⌃9 or glide across the dock at the bottom of the sidebar.",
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
      body: "Today tabs archive on their own after a window you choose, from 12 hours to 30 days. Nothing is lost. Press ⌘Y and the Library opens in your sidebar with every closed tab, searchable and one click from coming back.",
      illustration: "archive",
    },
  ],
} as const;

export type Illustration = (typeof steps.items)[number]["illustration"];

export const features = {
  heading: "Built for how you actually browse",
  wallLink: "See everything Cra can do",
  /** Rows of cards; `span` is out of 10 columns, like the reference layout. */
  rows: [
    [
      {
        tag: "Spaces",
        body: "Create clean lines between work, side projects and life, each with its own favorites, pinned tabs, Today list and colour. Switch between them in a swipe.",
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
        body: "Each space keeps its own top sites in a grid at the top. Below them, nest tabs into folders, move whole folders between spaces, and archive the lot in one go.",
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
        body: "Chrome extensions run as they do in Chrome. Install from the Chrome Web Store or bring yours over on import, then pin the ones you use from the Site Control Center.",
        art: "extensions",
        span: 4,
      },
      {
        tag: "Import",
        body: "Move in from Arc, Dia, Chrome, Brave, Edge, Helium, Firefox, Safari and more. Your spaces, tabs, favorites, passwords and sign-ins come along, so you start where you left off.",
        art: "import",
        span: 6,
      },
    ],
    [
      {
        tag: "Air Traffic Control",
        body: "Choose where links from other apps land. Send Google Meet to your work space and everything else to a Little Window. Your Arc routes come along when you import.",
        art: "routes",
        span: 6,
      },
      {
        tag: "App icon",
        body: "Pick Segments, Midnight, Mono or Violet for your Dock, or drop in any image you like. Cra sizes it to sit with your other icons.",
        art: "appIcon",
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
    { label: "Sharing without asking", on: false },
    { label: "Ads", on: false },
    { label: "Account required", on: false },
    { label: "Ad and tracker blocking", on: true },
    { label: "Passwords in your Keychain", on: true },
    { label: "Sandboxed web pages", on: true },
    { label: "Local JSON storage", on: true },
    { label: "Open source", on: true },
  ],
  body: [
    "Cra has no account, and shares nothing unless you choose to. Your spaces, tabs and archive are plain JSON files in Application Support that you can read, back up or delete, and the command bar's suggestions are computed on your Mac.",
    "A built-in blocker cancels requests to more than 22,000 known ad and tracker domains, unless they belong to the site you are on. No ads, no analytics, nothing sold.",
  ],
  linkLabel: "Read the privacy page",
  linkHref: "/privacy",
} as const;

/**
 * The support band on the landing page and the /support page. Sponsoring buys
 * nothing in the app: everything Cra does stays free for everyone.
 */
export const support = {
  eyebrow: "Support Cra",
  heading: "Free for everyone, paid for by the people who use it",
  body: [
    "Cra has no investors, no ads and no data to sell, so the only thing keeping it going is the people who use it. Arc ended because the company behind it moved on. Cra is open source so that can’t happen to your browser again.",
    "Sponsoring pays for the Chromium updates, the Apple signing that lets Cra open like any other app, and the time it takes to keep up with a browser engine. Every feature stays free, whether you sponsor or not.",
  ],
  /**
   * The amount picker (after ardia.dev's donate block): each amount links straight to its
   * GitHub Sponsors tier, the custom field to GitHub's own amount form. `tierId` is the
   * tier's number in GitHub's checkout links (the `tier_id` on github.com/sponsors/VictorKildahl);
   * perks are the tiers' own text, shortened, so change both together.
   */
  picker: {
    kicker: "Support Cra",
    heading: "Chip in for the next release.",
    body: "No investors, no ads, no data to sell. Cra is paid for by the people who use it, and every feature stays free whether you sponsor or not.",
    frequencies: { monthly: "Monthly", once: "One-time" },
    // `pace` is the stamp on the release-notes card; `place` says where the thank-you shows.
    monthly: [
      { amount: 3, tierId: 674523, name: "Thank you", pace: "when you join", place: "notes", perk: "Your name in the release notes when you join." },
      { amount: 5, tierId: 674524, name: "Supporter", pace: "once a year", place: "notes", perk: "Your name in the release notes once a year, and a Sponsor badge on GitHub." },
      { amount: 15, tierId: 674525, name: "Backer", pace: "twice a year", place: "notes", perk: "Your name in the release notes twice a year, and a Sponsor badge on GitHub." },
      { amount: 30, tierId: 683975, name: "Insider", pace: "every quarter", place: "notes", perk: "Your name in the release notes every quarter, and a Sponsor badge on GitHub." },
      { amount: 60, tierId: 683976, name: "Patron", pace: "every release", place: "notes", perk: "Your name in the notes of every release while you sponsor." },
      { amount: 100, tierId: 674526, name: "Company", pace: "while you sponsor", place: "wall", perk: "Your logo on the support page, and bugs that block your team go first." },
    ],
    once: [
      { amount: 10, tierId: 674527, name: "Coffee", pace: "next release", place: "notes", perk: "Your name in the next release notes, and your avatar on the support page for a year." },
      { amount: 25, tierId: 674528, name: "Lunch", pace: "next release", place: "notes", perk: "Your name in the next release notes, and your avatar on the support page for a year." },
      { amount: 50, tierId: 683980, name: "Dinner", pace: "next release", place: "notes", perk: "Everything in Lunch, and a real push toward making Cra full-time work." },
    ],
    /** The amount shown filled in: what most sponsors pick. */
    suggested: { monthly: 15, once: 25 },
    custom: "Custom",
    customPerk: "Any amount. GitHub gives it the perks of the closest tier below it.",
    fine: {
      monthly: "Checkout on GitHub Sponsors. Cancel any time from your GitHub settings.",
      once: "Checkout on GitHub Sponsors, charged once.",
    },
    /** The release-notes card beside the picker: what a sponsor's thank-you looks like. */
    card: { notes: "Release notes", wall: "Sponsored by", you: "you", logo: "Your logo" },
  },
  linkLabel: "Where the money goes",
  linkHref: "/support",
  /** The progress bar from GitHub Sponsors; it stays hidden below `minPercent`. */
  goal: {
    minPercent: 20,
    label: (percent: number, target: string) => `${percent}% of the way to ${target}`,
    caption: "Sponsor goal",
  },
  /**
   * Public GitHub sponsors on /support. Private sponsorships are never fetched.
   * Monthly sponsors stay while they sponsor, one-time sponsors for `oneTimeDays`;
   * monthly sponsors at `companyMonthly` or more get the Company tier's logo row.
   */
  sponsors: {
    title: "Sponsored by",
    body: "The people keeping Cra going. Monthly sponsors are here for as long as they sponsor, one-time sponsors for a year. Sponsors who choose to be private on GitHub never appear.",
    companyMonthly: 100,
    oneTimeDays: 365,
    join: "Join them on GitHub Sponsors",
  },
  page: {
    title: "Keep Cra independent",
    lede: "Cra is free and open source, built by one person in Denmark. Here is what it costs to keep a browser going and how you can help.",
    costs: [
      { item: "Chromium updates", body: "Every Chromium release is rebuilt with Cra’s patches and video codecs, tested, signed and shipped, often within days, because browser security fixes can’t wait." },
      { item: "Apple Developer Program", body: "The membership that signs and notarizes Cra, so it opens without warnings and updates itself. Renewed every year." },
      { item: "Build machines and hosting", body: "Chromium is a large build. Releases, this website and the update feed run on paid services." },
      { item: "Time", body: "Arc parity, bug reports, new macOS versions and the engine underneath all of it. Sponsorships are what could make Cra a full-time job instead of an evening one." },
    ],
    ways: [
      { title: "Sponsor monthly", body: "A few dollars a month on GitHub Sponsors is the most useful kind of help, because it is steady. You can cancel any time." },
      { title: "Give once", body: "GitHub Sponsors takes one-time amounts too." },
      { title: "Help without money", body: "Report bugs with the steps to repeat them, vote on issues, star the repository and tell the people who are leaving Arc." },
    ],
    promise: [
      "Everything Cra does today stays free and open source under the MIT licence.",
      "No ads, no tracking and no selling of data, sponsored or not.",
      "Sponsoring doesn’t unlock anything in the app. It keeps the app going.",
    ],
    business: {
      title: "Using Cra at work?",
      body: "If your company runs Cra on managed Macs, sponsoring as a company keeps the browser your team depends on maintained. Priority fixes and help rolling Cra out across your team can be part of that. Get in touch to talk about it.",
    },
  },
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
        { label: "Cra for iPhone", href: "/iphone" },
        { label: "Release notes", href: "/release-notes" },
        { label: "Changelog", href: "/changelog" },
        { label: "Shortcuts", href: "/shortcuts" },
        { label: "Boosts", href: "/boosts" },
        { label: "Agents", href: "/agents" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Help", href: "/help" },
        { label: "Blog", href: "/blog" },
        { label: "Arc alternative", href: "/arc-alternative" },
        { label: "Move from Arc", href: "/move-from-arc" },
        { label: "Build from source", href: "/build" },
        { label: "Privacy", href: "/privacy" },
        { label: "Security", href: "/security" },
        { label: "Design notes", href: "/design-notes" },
        { label: "Brand assets", href: "/brand" },
      ],
    },
    {
      title: "Project",
      links: [
        { label: "Roadmap", href: "/roadmap" },
        { label: "What people say", href: "/love" },
        { label: "Support Cra", href: "/support" },
        { label: "GitHub", href: site.githubUrl },
        { label: "Issues", href: site.issuesUrl },
        { label: "Discussions", href: site.discussionsUrl },
        { label: "Reddit", href: site.redditUrl },
        { label: "Discord", href: site.discordUrl },
      ],
    },
  ],
  credit: ["Designed and built", "in Denmark"],
} as const;

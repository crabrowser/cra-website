/**
 * /arc-alternative and /move-from-arc: the two pages written for people searching for what to
 * use after Arc. Every claim is checked against the app's source (crabrowser/cra): the parity
 * table in docs/arc-parity.md, the importer in Sources/Cra/Services/Import/Importers.swift
 * (ArcImporter) and ImportFlowViews.swift, Settings in Sources/Cra/UI/Settings, and the update
 * channels in docs/release.md ("Channels"). Strings may hold `code` in backticks.
 */

import { site } from "@/content/site";

export type GuideLink = { label: string; href: string };

export type GuideSection = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  /** Paragraphs after the list. */
  after?: readonly string[];
  links?: readonly GuideLink[];
};

/**
 * /arc-alternative, built as a visual page: headline facts, pictured cards for what carries
 * over, icon cards for what's different, an Arc-and-Cra table for what's missing or new, and
 * why open source matters. `icon` and `art` name things the page maps to lucide icons and
 * mockups. In the table, `true` is a tick, `false` a dash and a string a short word in its place.
 */
export const arcAlternative = {
  metaTitle: "Arc browser alternative for Mac, free and open source",
  description:
    "Looking for an Arc browser alternative? Arc shut down on 22 December 2026. Cra is a free, open-source Mac browser with Arc’s sidebar, spaces and shortcuts, still imports your Arc spaces, and says plainly what’s missing.",
  eyebrow: "Arc alternative",
  title: "An open-source alternative to the Arc browser",
  lede: "Arc shut down on 22 December 2026. Cra keeps the sidebar, spaces and shortcuts you already know, still brings your Arc sidebar over in one go, and is open source, so it doesn’t depend on one company deciding to keep it going.",
  stats: [
    { value: "1:1", label: "Arc’s features, working the same way" },
    { value: "Free", label: "Open source under the MIT licence" },
    { value: "14+", label: "macOS Sonoma or later, Apple silicon and Intel" },
    { value: "17+", label: "iOS, for Cra on iPhone and iPad" },
  ],
  carries: {
    title: "What carries over from Arc",
    lede: "Cra is built to replace Arc one to one: where Arc had a feature, Cra’s version works the same way and uses the same shortcut.",
    /** Pictured cards, two to a row; `span` is out of 10 columns, like the home page's features. */
    cards: [
      {
        tag: "The sidebar",
        body: "Spaces with their own colours and icons, favorites, pinned tabs and a Today list that archives itself after 12 hours to 30 days.",
        art: "spaces",
        span: 6,
      },
      {
        tag: "Shortcuts",
        body: "Arc’s keyboard shortcuts are the defaults, from ⌘T for the command bar to ⌃1–⌃9 for spaces, each rebindable in Settings.",
        art: "commandBar",
        span: 4,
      },
      {
        tag: "Windows",
        body: "Little Arc as Little Windows, Peek, Split View with up to four panes, Picture in Picture and Air Traffic Control.",
        art: "little",
        span: 4,
      },
      {
        tag: "Boosts, Easels and Live Folders",
        body: "Boosts with Zap, Easels, the Library and Live Folders for your GitHub, GitLab or Azure DevOps pull requests.",
        art: "liveFolder",
        span: 6,
      },
    ],
    more: [
      { icon: "profiles", title: "A profile per space", body: "Work and personal sign-ins stay apart. Developer Mode brings Chrome’s DevTools." },
      {
        icon: "max",
        title: "Arc Max, on your Mac",
        body: "Tidy Tabs, Tidy Tab Titles, Tidy Downloads, Ask on Page, Instant Links and 5-Second Previews run on your Mac’s own Apple Intelligence, and stay hidden when it’s off.",
      },
      { icon: "script", title: "AppleScript", body: "Arc’s dictionary, so scripts and Shortcuts written for Arc keep working." },
      {
        icon: "iphone",
        title: "Arc Search on your iPhone",
        body: "Cra for iPhone is free on the App Store: the search sheet, Browse for Me and Summarize on the phone’s own Apple Intelligence, and your Mac’s spaces when they sync through iCloud.",
      },
    ],
    links: [
      { label: "How to move from Arc", href: "/move-from-arc" },
      { label: "What happened to Arc", href: "/arc-shutting-down" },
      { label: "Everything Cra can do", href: "/features" },
      { label: "Cra for iPhone", href: "/iphone" },
    ],
  },
  different: {
    title: "What’s different",
    lede: "Same sidebar, different foundations.",
    items: [
      { icon: "engine", title: "Chrome’s engine, kept current", body: "Cra runs on Chrome’s own framework at the version Chrome ships. A check every morning opens a public issue on GitHub when Chrome is ahead." },
      { icon: "shield", title: "Ads and trackers blocked", body: "Built in and on by default, from a list of more than 22,000 domains." },
      { icon: "extensions", title: "Manifest V2 still runs", body: "uBlock Origin and other Manifest V2 extensions keep working." },
      { icon: "sync", title: "Sync through iCloud or a folder", body: "Your Macs sync through iCloud or a folder you pick. Logins, cookies and history stay on each Mac." },
      { icon: "updates", title: "Two update channels", body: "New gets each version the day it ships, Stable once it has held up on New." },
      {
        icon: "streaming",
        title: "Streaming in Safari’s engine",
        body: "Netflix, Spotify, Disney+ and other DRM services refuse Chromium browsers without Google’s paid certificate, so they play in Safari’s engine inside Cra. Extensions don’t run on those pages.",
      },
    ],
    links: [{ label: "How Cra handles security", href: "/security" }],
  },
  missing: {
    title: "What’s missing, and what’s new",
    lede: "Cra isn’t Arc, and some of Arc won’t come back. Plainly:",
    groups: [
      {
        title: "What only Arc had",
        rows: [
          { feature: "Notes", note: "Arc had stopped making new notes before it shut down. Easels hold text, pictures and drawings instead.", arc: "Stopped", cra: false },
          { feature: "Sharing a whole space", note: "It ran on Arc’s servers. Cra shares a folder or an easel as a link that carries everything in it.", arc: true, cra: false },
          { feature: "Arc’s own sync", note: "It ran on Arc’s servers. Cra’s sync is its own and goes through iCloud or a folder.", arc: true, cra: false },
          { feature: "Windows and Android", note: "Cra runs on Macs with macOS 14 and later, and on iPhone and iPad with iOS 17 and later.", arc: true, cra: false },
        ],
      },
      {
        title: "Things Arc never had",
        rows: [
          { feature: "The sidebar on the right", arc: false, cra: true },
          { feature: "Your own block lists", arc: false, cra: true },
          { feature: "A local server for your AI agents", note: "Lets the AI agents you already use drive your tabs. Off until you turn it on.", arc: false, cra: true },
        ],
      },
    ],
    links: [{ label: "The roadmap", href: "/roadmap" }],
  },
  openSource: {
    title: "Why open source matters now",
    paragraphs: [
      "Arc ended because the company behind it moved on. However good a browser is, if only one company can keep it going, it ends when that company stops.",
      "Your spaces, tabs and archive are plain files on your Mac, not rows on someone’s server.",
    ],
    items: [
      { icon: "code", title: "MIT licence", body: "Cra’s code is on GitHub. If Cra stopped tomorrow, anyone could build it, fix it and keep shipping it." },
      { icon: "eye", title: "Nothing taken on trust", body: "What Cra sends, how it updates and every change in every release are public, and anyone can report a bug or send a fix." },
      { icon: "independent", title: "Independent", body: "Not affiliated with The Browser Company. Free, with no investors, and paid for by the people who sponsor it." },
    ],
    links: [
      { label: "What leaves your Mac", href: "/privacy" },
      { label: "Build Cra from source", href: "/build" },
      { label: "Support Cra", href: "/support" },
    ],
  },
  faqTitle: "Questions",
  faq: [
    {
      q: "What can I use instead of Arc?",
      a: "If you want Arc’s sidebar, spaces and shortcuts to stay as they are, Cra is a free, open-source replacement for macOS that imports them from Arc in one go.",
    },
    {
      q: "Is Cra free?",
      a: "Yes. Cra is free and open source under the MIT licence, with no subscription. Sponsoring unlocks nothing; every feature is free for everyone.",
    },
    {
      q: "Can I bring my Arc spaces over?",
      a: "Yes. On first launch Cra offers to import from Arc: your spaces, pinned tabs, folders, favorites, archive, history, Boosts, passwords, sign-ins and extensions. It reads Arc’s files on your Mac, so Arc doesn’t need to open, and uploads nothing.",
    },
    {
      q: "Do Chrome extensions work?",
      a: "Yes. Install them from the Chrome Web Store or bring them over from Arc. Manifest V2 extensions like uBlock Origin still run.",
    },
    {
      q: "Is Cra made by The Browser Company?",
      a: "No. Cra is an independent, open-source project and is not affiliated with The Browser Company. Arc is their trademark.",
    },
    {
      q: "Which Macs does Cra run on?",
      a: "macOS 14 Sonoma or later, on Apple silicon and Intel Macs.",
    },
    {
      q: "Does Cra work now that Arc has shut down?",
      a: "Yes. Cra doesn’t depend on Arc or on The Browser Company’s servers, and it can still import your Arc spaces as long as Arc’s data is on your Mac.",
    },
  ],
  cta: {
    heading: "Try it with your own Arc sidebar",
    body: "Import your spaces on first launch. Arc doesn’t need to open, and nothing in its files changes.",
    guideLink: { label: "Move from Arc, step by step", href: "/move-from-arc" },
  },
} as const;

export const moveFromArc = {
  metaTitle: "How to switch from Arc and import your Arc spaces",
  description:
    "Step by step: download Cra, import your Arc spaces, pinned tabs, folders, favorites, passwords and extensions, make it your default browser and pick an update channel. Works now that Arc has shut down.",
  eyebrow: "Move from Arc",
  title: "Moving from Arc, spaces and all",
  lede: "Five steps. Cra reads Arc’s files on your Mac, so it works even though Arc no longer does, and nothing is uploaded.",
  steps: [
    {
      id: "download",
      title: "Download and install Cra",
      paragraphs: [
        "Cra needs macOS 14 or later. Download it, open the file and drag Cra to Applications. It is signed and notarized by Apple, so it opens like any other app.",
        "On an Intel Mac, use the Intel download on the download page. With Homebrew, `brew install --cask cra` installs the right one for your Mac.",
      ],
      links: [{ label: "Download Cra", href: "/download" }],
    },
    {
      id: "import",
      title: "Import from Arc",
      paragraphs: [
        "The first time Cra opens it offers to import. Pick Arc, choose which spaces to bring, and tick what else should come along. Later, choose Import… under Your data on Settings’ first tab.",
      ],
      after: [
        "Importing again is safe: spaces with the same name merge and tabs you already have are skipped. If macOS keeps Arc’s data from Cra, the import says so and asks you to turn Cra on in Full Disk Access.",
      ],
      links: [{ label: "Importing from other browsers", href: "/help#import" }],
    },
    {
      id: "default-browser",
      title: "Make Cra your default browser",
      paragraphs: [
        "The first launch offers this too. Later, open Settings ▸ General ▸ Default browser, click Make Default and confirm in the macOS dialog. Links from other apps then open in Cra, routed by the Air Traffic Control rules you imported.",
      ],
      links: [{ label: "Default browser, Dock and login", href: "/help#default-browser" }],
    },
    {
      id: "update-channel",
      title: "Pick an update channel",
      paragraphs: [
        "Cra checks for updates every 8 hours and installs them when you quit. Settings ▸ System ▸ About ▸ Update channel decides which:",
      ],
      items: [
        "New, where every Mac starts, gets each version the day it comes out.",
        "Stable gets a version once it has held up on New, so a release that breaks something can be left behind.",
      ],
      links: [{ label: "Release notes", href: "/release-notes" }],
    },
    {
      id: "help",
      title: "Find your way around, and ask when you’re stuck",
      paragraphs: [
        "The shortcuts are Arc’s: ⌘T for the command bar, ⌃1–⌃9 for spaces, ⌃⇧= for split view. The help centre has a short guide to every part of the app.",
        "Something broken, or missing from Arc? Open an issue on GitHub, or choose Help ▸ Report an Issue… in Cra. Questions and ideas go to the Discord, GitHub Discussions or r/CraBrowser on Reddit.",
      ],
      links: [
        { label: "Help centre", href: "/help" },
        { label: "All shortcuts", href: "/shortcuts" },
        { label: "GitHub issues", href: site.issuesUrl },
        { label: "Discord", href: site.discordUrl },
        { label: "Discussions", href: site.discussionsUrl },
        { label: "r/CraBrowser", href: site.redditUrl },
      ],
    },
  ] satisfies readonly GuideSection[],
  /** What an Arc import brings, one card each on /move-from-arc. `icon` names a lucide icon the page maps. */
  brings: {
    title: "What comes over from Arc",
    items: [
      { icon: "spaces", title: "Spaces", body: "With their names, colours and icons." },
      { icon: "pinned", title: "Pinned tabs and folders", body: "GitHub live folders and split views included, and each space’s Today tabs." },
      { icon: "favorites", title: "Favorites", body: "The grid at the top of every space." },
      { icon: "archive", title: "Archive", body: "Up to the 10,000 most recently archived tabs." },
      { icon: "settings", title: "Settings", body: "When tabs archive, the sidebar’s width, the toolbar, and your Air Traffic Control rules." },
      { icon: "profiles", title: "Profiles", body: "A space on its own Arc profile gets its own Cra profile, so its sign-ins stay apart." },
      { icon: "passwords", title: "Passwords and sign-ins", body: "macOS asks once for your password to unlock Arc’s saved data, and Cra restarts once." },
      { icon: "extensions", title: "Extensions", body: "The ones you pick, with their settings." },
      { icon: "history", title: "Browsing history", body: "All of it, so ⌘T finds the pages you visited in Arc." },
      { icon: "boosts", title: "Boosts", body: "Those with JavaScript arrive switched off, for you to turn on." },
    ],
    staysTitle: "What stays in Arc",
    stays: [
      { icon: "easels", title: "Easels", body: "Cra has its own, and starts them empty." },
    ],
  },
  /** The shortcuts step's keycaps. */
  keys: [
    { keys: ["⌘", "T"], label: "Command bar" },
    { keys: ["⌃", "1–9"], label: "Switch space" },
    { keys: ["⌃", "⇧", "="], label: "Split view" },
  ],
  faqTitle: "Questions",
  faq: [
    {
      q: "Does Arc need to be open to import my spaces?",
      a: "No. Cra reads Arc’s files on your Mac directly, so it works now that Arc no longer does. Nothing is uploaded, and nothing in Arc is changed.",
    },
    {
      q: "I already deleted Arc. Can I still import my spaces?",
      a: "Often, yes. Dragging an app to the Trash leaves its data behind, and that is what Cra reads. If the folder ~/Library/Application Support/Arc is still on your Mac, or in a Time Machine backup you can restore it from, Cra can import it. An uninstaller app may have removed it.",
    },
    {
      q: "Can I import some spaces now and more later?",
      a: "Yes. Pick the spaces you want each time. Importing again is safe: spaces with the same name merge and tabs you already have are skipped.",
    },
    {
      q: "Does my browsing history come over?",
      a: "Yes, all of it. Boosts and split views come over too. Easels don’t.",
    },
    {
      q: "What does Cra cost?",
      a: "Nothing. Cra is free and open source under the MIT licence, for macOS 14 or later on Apple silicon and Intel Macs.",
    },
  ],
  cta: {
    heading: "Ready when you are",
    body: "Arc is gone. Your spaces don’t have to be.",
    otherLink: { label: "How Cra compares to Arc", href: "/arc-alternative" },
  },
} as const;

/**
 * /arc-shutting-down: for people searching what happened to Arc, which stopped on 22 December 2026. The dates and
 * what happened are The Browser Company's own words (resources.arc.net, "Arc Sunset: Key Dates and What to
 * Expect", read 7 Dec 2026, and the questions on arc.net, read 1 Jan 2027); check them there before changing a line.
 */
export const arcShutdown = {
  metaTitle: "Arc has shut down: what happened and how to get your tabs back",
  description:
    "Arc for Mac stopped working on 22 December 2026. What happened to your spaces, tabs and passwords, how to get them back, and how to keep your Arc sidebar in a free, open-source replacement.",
  eyebrow: "What happened to Arc",
  title: "Arc has shut down. You can still get your tabs.",
  lede: "The Browser Company ended Arc on 22 December 2026. Here is what happened, where your spaces and tabs are now, and how to get them back.",
  source: {
    label: "The Browser Company’s sunset page",
    href: "https://resources.arc.net/hc/en-us/articles/44412972248471-Arc-Sunset-Key-Dates-and-What-to-Expect",
  },
  dates: {
    title: "What happened, and when",
    lede: "As The Browser Company gives them.",
    rows: [
      { date: "22 October 2026", body: "The sunset was announced, and Arc stopped taking new accounts." },
      { date: "23 November 2026", body: "Arc Search on iPhone and Android lost its AI features and its sign-in and sync." },
      { date: "15 December 2026", body: "The last day to ask The Browser Company for a copy of your Arc account data, or to delete it." },
      {
        date: "22 December 2026",
        body: "Arc for macOS and Windows and Arc Search for Android stopped. Accounts were deactivated, and their data is deleted within 30 days.",
      },
    ],
  },
  data: {
    title: "Where your spaces and tabs are now",
    paragraphs: [
      "Your spaces, tabs, history and passwords were kept on your Mac, not on Arc’s servers. Arc stopping didn’t delete them.",
      "They are in `~/Library/Application Support/Arc`, and a browser that reads Arc’s files can still bring them over. Keep that folder until you’ve moved, even if you delete the app.",
      "What Arc’s servers held is gone: your account, Arc’s sync between Macs, and shared spaces and easels.",
    ],
  },
  choices: {
    title: "Your choices",
    lede: "Two ways to get your tabs out of Arc.",
    items: [
      {
        icon: "export",
        title: "Save your tabs as links",
        body: "If Arc is still installed on your Mac, open it and choose Arc ▸ Export Data… in the menu bar. You get your tabs as a list of links, for any browser.",
      },
      {
        icon: "cra",
        title: "Keep Arc’s sidebar in Cra",
        body: "Cra is a free, open-source Arc replacement. It imports your Arc sidebar as it is: spaces, pinned tabs, folders and favorites.",
      },
    ],
  },
  cra: {
    title: "Keep your Arc sidebar in Cra",
    paragraphs: [
      "Cra is built to work like Arc, one to one: the sidebar, spaces, Little Arc, Peek, Split View, Boosts and Arc’s keyboard shortcuts.",
      "On first launch it offers to import from Arc: your spaces, pinned tabs, folders, favorites, archive, history, Boosts, passwords, sign-ins and extensions. It reads Arc’s files on your Mac, so Arc doesn’t need to open, and uploads nothing.",
      "It is open source under the MIT licence, so it doesn’t end when one company moves on.",
    ],
    links: [
      { label: "How Cra compares to Arc", href: "/arc-alternative" },
      { label: "Move from Arc, step by step", href: "/move-from-arc" },
    ],
  },
  faqTitle: "Questions",
  faq: [
    {
      q: "Does Arc still work?",
      a: "No. Arc for macOS and Windows stopped working on 22 December 2026. It gets no more updates, and you can no longer sign in.",
    },
    {
      q: "Can I still open Arc to get my tabs?",
      a: "Yes, but not to browse. If Arc is still installed on your Mac, it opens to a goodbye window. Choose Arc ▸ Export Data… in the menu bar to save your tabs as a list of links.",
    },
    {
      q: "Is my Arc data deleted?",
      a: "Your Arc account was deactivated on 22 December and its personal data is deleted within 30 days of that. Your browsing data, such as history and passwords, is on your Mac, not in your account, and stays there.",
    },
    {
      q: "Can I still import my Arc spaces?",
      a: "Into Cra, yes, as long as Arc’s data is still on your Mac: Cra reads Arc’s files directly and doesn’t need Arc to open, or even to be installed.",
    },
    {
      q: "I already deleted Arc. Are my tabs gone?",
      a: "Often not. Dragging an app to the Trash leaves its data behind. Look for the folder ~/Library/Application Support/Arc, on your Mac or in a Time Machine backup. An uninstaller app may have removed it.",
    },
    {
      q: "What happened to Arc Search?",
      a: "On iPhone it still works as a simple browser, without its AI features, sign-in or sync. On Android it ended on 22 December. Cra for iPhone is a free alternative that works like Arc Search.",
    },
    {
      q: "Is Cra made by The Browser Company?",
      a: "No. Cra is an independent, open-source project and is not affiliated with The Browser Company. Arc is their trademark.",
    },
    {
      q: "Is Cra free?",
      a: "Yes. Cra is free and open source under the MIT licence, for macOS 14 or later on Apple silicon and Intel Macs.",
    },
  ],
  cta: {
    heading: "Get your Arc sidebar back",
    body: "Import your spaces on first launch. Arc doesn’t need to open.",
    guideLink: { label: "Move from Arc, step by step", href: "/move-from-arc" },
  },
} as const;

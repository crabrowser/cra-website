/**
 * /arc-alternative and /move-from-arc: the two pages written for people searching for what to
 * use after Arc. Every claim is checked against the app's source (VictorKildahl/cra): the parity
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

export const arcAlternative = {
  metaTitle: "Open-source Arc alternative for Mac",
  description:
    "Arc ends on 22 December 2026. Cra is a free, open-source Arc replacement for macOS: Arc’s sidebar, spaces and shortcuts, your Arc sidebar imported, and an honest list of what’s missing.",
  eyebrow: "Arc alternative",
  title: "An open-source Arc replacement",
  lede: "Arc is ending on 22 December 2026. Cra keeps the sidebar, spaces and shortcuts you already know, brings your Arc sidebar over in one go, and is open source, so it doesn’t depend on one company deciding to keep it going.",
  sections: [
    {
      id: "carries-over",
      title: "What carries over from Arc",
      paragraphs: [
        "Cra is built to replace Arc one to one: where Arc has a feature, Cra’s version works the same way and uses the same shortcut. The things people use every day:",
      ],
      items: [
        "The sidebar: spaces with their own colours and icons, favorites, pinned tabs and a Today list that archives itself after 12 hours to 30 days.",
        "Arc’s keyboard shortcuts as the defaults, from ⌘T for the command bar to ⌃1–⌃9 for spaces, each rebindable in Settings.",
        "Little Arc as Little Windows, Peek, Split View with up to four panes, Picture in Picture and Air Traffic Control.",
        "Boosts with Zap, Easels, the Library and Live Folders for your GitHub, GitLab or Azure DevOps pull requests.",
        "A profile per space, so work and personal sign-ins stay apart, and Developer Mode with Chrome’s DevTools.",
        "Arc Max’s Tidy Tabs, Tidy Tab Titles, Tidy Downloads, Ask on Page, Instant Links and 5-Second Previews, run on your Mac’s own Apple Intelligence. They stay hidden when Apple Intelligence is off.",
        "Arc’s AppleScript dictionary, so scripts and Shortcuts written for Arc keep working.",
        "Arc Search on your iPhone: Cra for iPhone, free on the App Store, has the search sheet, Browse for Me and Summarize on the phone’s own Apple Intelligence, and shows your Mac’s spaces when they sync through iCloud.",
      ],
      links: [
        { label: "Arc and Cra side by side", href: "/#arc" },
        { label: "Everything Cra can do", href: "/features" },
        { label: "Cra for iPhone", href: "/iphone" },
      ],
    },
    {
      id: "different",
      title: "What’s different",
      items: [
        "The engine. Cra runs on Chrome’s own framework at the version Chrome ships. A check every morning opens a public issue on GitHub when Chrome is ahead.",
        "Ad and tracker blocking is built in and on by default, from a list of more than 22,000 domains. uBlock Origin and other Manifest V2 extensions still run.",
        "There is no account. Sync between your Macs goes through iCloud or a folder you pick, and logins, cookies and history stay on each Mac.",
        "Two update channels: New gets each version the day it ships, Stable once it has held up on New.",
        "Streaming services that use DRM, like Netflix, Spotify and Disney+, play in Safari’s engine inside Cra, because they refuse Chromium browsers without Google’s paid certificate. Extensions don’t run on those pages.",
        "A few things Arc never had: the sidebar on the right, your own block lists, and a local server that lets the AI agents you already use drive your tabs, off until you turn it on.",
      ],
      links: [{ label: "How Cra handles security", href: "/security" }],
    },
    {
      id: "missing",
      title: "What’s missing",
      paragraphs: ["Cra isn’t Arc, and some of Arc won’t come back. Plainly:"],
      items: [
        "Notes. Arc itself no longer makes new notes; Easels hold text, pictures and drawings instead.",
        "Anything that ran on Arc’s servers: sharing a space or an easel, and Arc’s own sync. Cra’s sync is its own and goes through iCloud or a folder.",
        "ChatGPT in the command bar. Cra has no AI of its own beyond what runs on your Mac’s Apple Intelligence.",
        "Passkeys saved in iCloud Keychain. That needs a permission Apple grants to each browser, and Cra is still waiting for it. Passkeys on your Mac with Touch ID, on your phone or on a security key work today.",
        "Windows and Android. Cra runs on Macs with macOS 14 and later, and on iPhone and iPad with iOS 17 and later.",
      ],
      links: [{ label: "The roadmap", href: "/roadmap" }],
    },
    {
      id: "open-source",
      title: "Why open source matters now",
      paragraphs: [
        "Arc is ending because the company behind it moved on. However good a browser is, if only one company can keep it going, it ends when that company stops.",
        "Cra’s code is on GitHub under the MIT licence. If Cra stopped tomorrow, anyone could build it, fix it and keep shipping it, and your spaces, tabs and archive are plain files on your Mac, not rows on someone’s server.",
        "It also means you don’t have to take anyone’s word for it. What Cra sends, how it updates and every change in every release are public, and anyone can report a bug or send a fix.",
        "Cra is an independent project, not affiliated with The Browser Company. It is free, has no investors and is paid for by the people who sponsor it.",
      ],
      links: [
        { label: "What leaves your Mac", href: "/privacy" },
        { label: "Build Cra from source", href: "/build" },
        { label: "Support Cra", href: "/support" },
      ],
    },
  ] satisfies readonly GuideSection[],
  faqTitle: "Questions",
  faq: [
    {
      q: "Is Cra free?",
      a: "Yes. Cra is free and open source under the MIT licence, with no account and no subscription. Sponsoring unlocks nothing; every feature is free for everyone.",
    },
    {
      q: "Can I bring my Arc spaces over?",
      a: "Yes. On first launch Cra offers to import from Arc: your spaces, pinned tabs, folders, favorites, archive, passwords, sign-ins and extensions. It reads Arc’s files on your Mac and uploads nothing.",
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
  ],
  cta: {
    heading: "Try it with your own Arc sidebar",
    body: "Import your spaces on first launch and keep Arc installed while you decide.",
    guideLink: { label: "Move from Arc, step by step", href: "/move-from-arc" },
  },
} as const;

export const moveFromArc = {
  metaTitle: "How to switch from Arc",
  description:
    "Step by step: download Cra, import your Arc spaces, pinned tabs, folders, favorites, passwords and extensions, make it your default browser and pick an update channel.",
  eyebrow: "Move from Arc",
  title: "Moving from Arc to Cra",
  lede: "Five steps. Cra reads Arc’s files on your Mac and uploads nothing, so Arc can stay installed while you settle in.",
  steps: [
    {
      id: "download",
      title: "Download and install Cra",
      paragraphs: [
        "Cra needs macOS 14 or later. Download it, open Cra.dmg and drag Cra to Applications. It is signed and notarized by Apple, so it opens like any other app.",
        "On an Intel Mac, use the Intel download on the download page. With Homebrew, `brew install --cask victorkildahl/tap/cra` installs the right one for your Mac.",
      ],
      links: [{ label: "Download Cra", href: "/download" }],
    },
    {
      id: "import",
      title: "Import from Arc",
      paragraphs: [
        "The first time Cra opens it offers to import. Pick Arc, choose which spaces to bring, and tick what else should come along. Later, choose Cra ▸ Import from Arc or Dia…, or Settings ▸ Advanced ▸ Import from another browser.",
        "What comes over from Arc:",
      ],
      items: [
        "Your spaces, with their names, colours and icons.",
        "Each space’s pinned tabs and folders, GitHub live folders included, and its Today tabs.",
        "Your favorites.",
        "Your archive, up to the 1,500 most recently archived tabs.",
        "Settings: when tabs archive, the sidebar’s width, the toolbar, and your Air Traffic Control rules for links from other apps.",
        "Profiles: a space on its own Arc profile gets its own Cra profile, so its sign-ins stay apart.",
        "Passwords and sign-ins. macOS asks once for your password to unlock Arc’s saved data, and Cra restarts once to bring them in.",
        "Extensions, the ones you pick. Cra restarts once to load them. Their own settings and sign-ins stay in Arc, so sign in to them again.",
      ],
      after: [
        "Arc’s browsing history, Boosts and Easels stay in Arc, and a split view arrives as a folder holding its tabs.",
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
        "Cra checks for updates every 8 hours and installs them when you quit. Settings ▸ Advanced ▸ Update channel decides which:",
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
        "Something broken, or missing from Arc? Open an issue on GitHub, or choose Help ▸ Report an Issue… in Cra. Questions and ideas go to GitHub Discussions or r/CraBrowser on Reddit.",
      ],
      links: [
        { label: "Help centre", href: "/help" },
        { label: "All shortcuts", href: "/shortcuts" },
        { label: "GitHub issues", href: site.issuesUrl },
        { label: "Discussions", href: site.discussionsUrl },
        { label: "r/CraBrowser", href: site.redditUrl },
      ],
    },
  ] satisfies readonly GuideSection[],
  cta: {
    heading: "Ready when you are",
    body: "Arc ends on 22 December 2026. Your spaces don’t have to.",
    otherLink: { label: "How Cra compares to Arc", href: "/arc-alternative" },
  },
} as const;

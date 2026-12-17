/**
 * The security page. Every line was checked against the shipped release named in
 * `checkedOn`, not against unreleased code. Text in `backticks` renders as code and
 * [label](href) as a link.
 */

export type SecurityStatus = "on" | "partial" | "off";

export const securityStatuses: Record<SecurityStatus, { label: string; dot: string }> = {
  on: { label: "On", dot: "bg-[#4fbe7e]" },
  partial: { label: "Partly", dot: "bg-[#f6c34a]" },
  off: { label: "Not yet", dot: "bg-black/25" },
};

export const checkedOn = { version: "0.1.44", chromium: "158.0.8127.37", date: "16 November 2026" };

export const securityPage = {
  eyebrow: "Security",
  title: "What protects you, and what doesn’t yet",
  lede: "Privacy is half of it. Here is how Cra keeps up with Chromium’s security fixes, what it does to keep sites apart, and where it still falls short of Chrome.",
  description:
    "How Cra gets Chromium security fixes, what it protects and what it does not do yet: updates, signing, site isolation, the sandbox, downloads, passwords and profiles.",
} as const;

export const glance: readonly { label: string; status: SecurityStatus; note: string; href: string; icon: string }[] = [
  { label: "Chromium security updates", status: "on", note: "Watched every hour, shipped as a new engine build", href: "#updates", icon: "engine" },
  { label: "Automatic updates", status: "on", note: "Signed by Cra, checked every 8 hours", href: "#updates", icon: "refresh" },
  { label: "Signed and notarized", status: "on", note: "Developer ID, notarized by Apple", href: "#signing", icon: "badge" },
  { label: "Site isolation", status: "on", note: "Each site in its own process, as in Chrome", href: "#isolation", icon: "split" },
  { label: "Sandbox for web pages", status: "on", note: "Chromium’s macOS sandbox, since 0.1.14", href: "#sandbox", icon: "box" },
  { label: "Downloads marked for Gatekeeper", status: "on", note: "macOS checks downloaded apps before they open", href: "#downloads", icon: "download" },
  { label: "Phishing and malware warnings", status: "on", note: "Google Safe Browsing, since 0.1.44", href: "#downloads", icon: "warning" },
  { label: "Passwords and cookies encrypted", status: "on", note: "Key in your macOS Keychain", href: "#passwords", icon: "key" },
  { label: "Separate profiles and incognito", status: "on", note: "Per space, and in incognito windows", href: "#profiles", icon: "users" },
];

export const sections = {
  updates: {
    id: "updates",
    eyebrow: "Chromium security fixes",
    title: "How Chromium security fixes reach you",
    body: [
      "Cra renders pages with Chromium, the engine inside Chrome: it runs on Chrome’s own framework, built from the same source and version Chrome ships, with a thin layer of Cra’s code and H.264 and AAC video. A Chromium fix reaches you when Cra ships a new engine, not when Chrome updates.",
      "Every morning an automated check compares the engine in Cra with Chrome’s newest stable version for the Mac. When Cra is behind, it opens a public issue on GitHub saying so. The engine is then built from Chrome’s new version, for Apple silicon and Intel, and the app is signed, notarized and released.",
      "Chrome’s source for a version is public the day Chrome ships it, so Cra follows Chrome without waiting for anyone else to package it first. Cra is made by one person, so there is no guaranteed turnaround.",
    ],
    install: {
      title: "How an update installs",
      items: [
        { icon: "clock", title: "Every 8 hours", body: "Cra checks for a new version and downloads it in the background. Choose Cra ▸ Check for Updates… to check now." },
        { icon: "power", title: "When you’re not using it", body: "It installs when you quit Cra, or restarts into it while you’re away from your Mac." },
        { icon: "badge", title: "Signed with Cra’s own key", body: "Every update is signed with Cra’s own key, and Cra refuses one whose signature does not match." },
      ],
    },
  },
  version: {
    id: "version",
    title: "Which Chromium you are running",
    lede: "Three places show it. Each release note says when the engine moved.",
    items: [
      { icon: "settings", title: "Settings ▸ System ▸ About", body: "Under Cra’s version." },
      { icon: "help", title: "The Help menu", body: "Its first line." },
      { icon: "info", title: "Cra ▸ About Cra", body: "The About window." },
    ],
    link: { label: "Release notes", href: "/release-notes" },
  },
  updatePrivacy: {
    id: "update-privacy",
    eyebrow: "What checking sends",
    title: "What checking for updates sends",
    lede: "There is no account. Each request, where it goes and what it carries:",
    rows: [
      {
        term: "Updates, from GitHub",
        body: "Cra downloads a short list of releases (`appcast.xml`) from Cra’s GitHub releases, and the update itself from there too. GitHub sees your IP address and the Cra version in the request. Sparkle, the updater Cra uses, can also send a profile of your Mac; Cra turns that off.",
      },
      {
        term: "User count, to crabrowser.app",
        body: "Apart from updates, Cra sends crabrowser.app a random install ID once a day with its version and chip, to count its users, unless you turn off Settings → Privacy → Send anonymous data to Cra; the [privacy page](/privacy#user-count) says exactly what it holds.",
      },
      {
        term: "Engine parts, from Google",
        body: "Separately, Chromium keeps a few parts of itself up to date from Google’s servers, as Chrome does: the list of revoked certificates, the Widevine module for protected video, and similar data files. Those requests name the engine version and your macOS version, not the pages you visit.",
      },
    ],
    link: { label: "Everything that leaves your Mac", href: "/privacy" },
  },
  signing: {
    id: "signing",
    eyebrow: "Checked by macOS",
    title: "Signed and notarized",
    body: [
      "Cra is signed with an Apple Developer ID and notarized by Apple, so macOS checks it for known malware before it first opens, and the hardened runtime is on. It keeps a few exceptions to the hardened runtime, because Chromium’s JavaScript engine compiles code as it runs.",
      "Cra is open source under the MIT licence. Anyone can read the code and build the same app.",
    ],
    link: { label: "Build from source", href: "/build" },
  },
  isolation: {
    id: "isolation",
    eyebrow: "As in Chrome",
    title: "Site isolation",
    body: [
      "Cra runs Chromium’s site isolation unchanged: pages from different sites load in different processes, so a page cannot read another site’s data out of shared memory. Cra adds no switch that weakens it.",
      "Type `chrome://process-internals` in the command bar to see it say “Site Per Process”.",
    ],
  },
  sandbox: {
    id: "sandbox",
    eyebrow: "Since 0.1.14",
    title: "Sandbox for web pages",
    body: [
      "Since 0.1.14, Cra runs web pages inside Chromium’s macOS sandbox, as Chrome does, so a page that exploits a bug in the engine still cannot read your files or start programs.",
      "The processes for pages, the GPU, the network, storage and audio are all sandboxed; video capture is not, which is Chrome’s choice too. Cra 0.1.13 and earlier ran them with the sandbox off, so update if you haven’t.",
    ],
  },
  downloads: {
    id: "downloads",
    eyebrow: "Downloads and dangerous sites",
    title: "Downloads",
    body: [
      "Files you download are marked as downloaded from the internet, with the site they came from. When you open a downloaded app, macOS Gatekeeper checks its signature first and asks before running it, as it does for Safari and Chrome downloads.",
      "Cra has Google Safe Browsing, the list Chrome uses to warn about phishing pages, malware sites and dangerous downloads: a matching page shows Chrome’s warning instead of loading.",
    ],
    more: {
      summary: "How Safe Browsing checks an address",
      body: [
        "Cra downloads Google’s lists a few minutes after it starts and then once a day, and checks addresses against them on your Mac. Only when an address matches does Cra ask Google about it, and then it sends the first bytes of the address’s hash, never the address.",
        "Cra’s ad and tracker blocking stops many malicious ad networks before that.",
      ],
    },
  },
  passwords: {
    id: "passwords",
    eyebrow: "Encrypted, as in Chrome",
    title: "Passwords and cookies",
    body: [
      "Saved passwords, cookies and card numbers are encrypted, as in Chrome, with a key stored in your login Keychain under “Cra Safe Storage”, a key of Cra’s own rather than one shared with other Chromium apps.",
    ],
  },
  links: {
    id: "links",
    title: "Links from other apps",
    lede: "Who can use Cra’s `cra://` links, and how far.",
    command: "defaults write dk.kildahl.cra scriptingURLs -bool YES",
    items: [
      { icon: "terminal", title: "Terminal", body: "Cra’s `cra://` links let you script Cra from Terminal." },
      { icon: "globe", title: "Web pages", body: "Cannot use them at all.", muted: true },
      {
        icon: "app",
        title: "Other apps",
        body: "Can only open a web address or the command bar. To script Cra from another app, allow it once with the command below.",
      },
    ],
    link: { label: "Scripting with cra://", href: "/help#scripting" },
  },
  profiles: {
    id: "profiles",
    eyebrow: "Kept apart",
    title: "Separate profiles and incognito windows",
    body: [
      "A profile keeps its own cookies, sign-ins, site storage and cache. Create one in Settings ▸ Profiles, then choose it for a space in Edit Space.",
      "The space’s tabs are then signed in separately from your other spaces, so work and personal accounts stay apart, like Firefox containers. Each profile adds some memory while its tabs are open.",
    ],
    incognito: {
      title: "An incognito window",
      keys: ["⇧", "⌘", "N"],
      items: [
        {
          icon: "memory",
          title: "Kept in memory",
          body: "Cookies, site storage and cache stay in memory and are thrown away when the last incognito window closes.",
        },
        { icon: "history", title: "Not in history", body: "Its pages are not added to history, and its tabs are never saved." },
        { icon: "search", title: "A private command bar", body: "The command bar in it does not show your other tabs or history." },
        { icon: "download", title: "Downloads stay", body: "Files you download stay in your Downloads folder.", muted: true },
      ],
    },
  },
  report: {
    id: "report",
    title: "Reporting a security problem",
    body: [
      "Report it privately through GitHub’s private vulnerability reporting, not in a public issue, so the details stay between you and Cra until a fix ships. Include the Cra version and the steps or a page that shows the problem. Reports are read within a few days, and reporters are credited in the release notes, as in Cra 0.1.11.",
      "Bugs in Chromium itself belong with the Chromium project. If Cra is still on a Chromium version with a known, fixed vulnerability after a few days, an ordinary issue is the right place.",
    ],
    link: { label: "Report a vulnerability privately", href: "https://github.com/VictorKildahl/cra/security/advisories/new" },
  },
} as const;

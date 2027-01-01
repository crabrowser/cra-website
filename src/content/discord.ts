/**
 * The Cra bot on Discord: what its slash commands say. The handlers live in src/lib/discord/commands.ts.
 *
 * Imports nothing, so `node --test` and scripts/discord-commands.mjs read it as it is. The links repeat site.ts's
 * (which imports releases.ts through `@/`); discord.test.ts checks they still match.
 */

export const discordLinks = {
  site: "https://crabrowser.app",
  download: "https://crabrowser.app/download",
  releaseNotes: "https://crabrowser.app/release-notes",
  help: "https://crabrowser.app/help",
  moveFromArc: "https://crabrowser.app/move-from-arc",
  roadmap: "https://crabrowser.app/roadmap",
  support: "https://crabrowser.app/support",
  sponsor: "https://github.com/sponsors/VictorKildahl",
  github: "https://github.com/crabrowser/cra",
  newIssue: "https://github.com/crabrowser/cra/issues/new/choose",
  dmg: "https://github.com/crabrowser/cra/releases/latest/download/Cra.dmg",
  dmgIntel: "https://github.com/crabrowser/cra/releases/latest/download/Cra-Intel.dmg",
  invite: "https://discord.gg/nQMSBTgFRy",
  appStore: "https://apps.apple.com/app/id6834101298",
} as const;

/** Cra's cobalt, the hero colour, as Discord's embed colour. */
export const discordColor = 0x2f55f0;

export const discordCopy = {
  release: {
    footer: "Cra updates by itself, or choose Cra ▸ Check for Updates…",
    notesLabel: "Release notes",
    downloadLabel: "Download",
    unavailable: "I couldn’t reach GitHub just now. The latest release is always on crabrowser.app/release-notes.",
  },
  issue: {
    unavailable: (n: number) => `I couldn’t find #${n} on GitHub. It may not exist yet, or GitHub didn’t answer in time.`,
    open: "Open",
    closed: "Closed",
    merged: "Merged",
  },
  download: {
    title: "Download Cra",
    body: "Free and open source, for macOS 14 and later.",
    lines: [
      { name: "Apple silicon", value: `[Cra.dmg](${discordLinks.dmg})` },
      { name: "Intel", value: `[Cra-Intel.dmg](${discordLinks.dmgIntel})` },
      { name: "Homebrew", value: "`brew install --cask cra`" },
    ],
    iphone: `On iPhone, Cra is on the [App Store](${discordLinks.appStore}).`,
  },
  help: {
    nothing: (q: string) =>
      `Nothing in the help pages matches “${q}”. Ask in #help, or open an issue on GitHub if something is broken.`,
    title: (q: string) => `Help for “${q}”`,
    more: "All guides and answers",
  },
  arc: {
    title: "Moving from Arc",
    body:
      "Arc shut down on 22 December 2026. Cra is a one-to-one replacement: Arc’s sidebar, spaces, Little Arc, Split View, Boosts and Easels, rebuilt natively. On first launch Cra imports your Arc spaces, pinned tabs and folders, passwords and sign-ins in one go, and Arc doesn’t need to open for it.",
    guide: "The moving guide",
  },
  roadmap: {
    title: "What’s next for Cra",
    shipped: (n: number) => `${n} things on the roadmap have shipped so far.`,
    nothingNext: "Nothing is queued right now: the next things come from #ideas and GitHub.",
    link: "The whole roadmap",
  },
  sponsor: {
    title: "Sponsor Cra",
    body:
      "No investors, no ads, no data to sell. Cra is paid for by the people who use it, and every feature stays free whether you sponsor or not.",
    link: "Sponsor on GitHub",
    more: "What sponsoring pays for",
    /** How a sponsor gets the Sponsor role (src/lib/discord/linked-role.ts). */
    role: "Already a sponsor? Open the server menu ▸ Linked Roles ▸ Sponsor to get the Sponsor role here.",
  },
  /** The page the Sponsor role's link ends on (src/app/api/discord/linked-role/callback/route.ts). */
  linkedRole: {
    sponsor: (login: string) =>
      `Thank you for sponsoring Cra, ${login}. The Sponsor role is yours: go back to Discord and it shows on your name.`,
    notSponsor: (login: string) =>
      `GitHub doesn’t show a sponsorship from ${login} yet. Once you sponsor Cra, pick the Sponsor role again and it will find you.`,
    noGitHub:
      "Discord doesn’t show a verified GitHub account on your profile. Add it in Discord’s Settings ▸ Connections, then pick the Sponsor role again.",
    failed: "That didn’t go through. Go back to Discord and pick the Sponsor role again in a minute.",
    expired: "That link has expired. Go back to Discord and pick the Sponsor role again.",
    back: "Back to Discord",
    sponsorLink: "Sponsor Cra on GitHub",
  },
  unknown: "I don’t know that command yet.",
  /** The line under every release-notes page (src/components/site/release-article.tsx). */
  releaseLine: { lead: "Questions about this release, or something that broke?", link: "Talk to us on Discord" },
} as const;

/**
 * The slash commands, as Discord registers them (application command objects). Type 1 is a slash command;
 * option types: 3 string, 4 integer. `contexts: [0]` keeps them to servers.
 */
export const discordCommands = [
  { name: "release", description: "The latest Cra release and what’s in it", type: 1, contexts: [0] },
  {
    name: "issue",
    description: "Look up a Cra issue or pull request on GitHub",
    type: 1,
    contexts: [0],
    options: [{ type: 4, name: "number", description: "The issue or pull request number", required: true, min_value: 1 }],
  },
  { name: "download", description: "Where to get Cra for Mac", type: 1, contexts: [0] },
  {
    name: "help",
    description: "Search Cra’s help pages",
    type: 1,
    contexts: [0],
    options: [{ type: 3, name: "query", description: "What you’re looking for", required: true, max_length: 100 }],
  },
  { name: "arc", description: "Moving from Arc to Cra", type: 1, contexts: [0] },
  { name: "roadmap", description: "What’s next for Cra", type: 1, contexts: [0] },
  { name: "sponsor", description: "How to support Cra", type: 1, contexts: [0] },
] as const;

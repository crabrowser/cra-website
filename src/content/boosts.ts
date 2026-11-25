import data from "./boosts.json";
import { site } from "./site";
import type { SharedBoost } from "@/lib/boost-link";

/**
 * The Boosts gallery. The listings come from boosts/ in the app repo (cra), brought in by
 * `node scripts/boosts.mjs`, which checks each one on its preview page and takes the pictures.
 * Run it after a boost pull request is merged there, then commit boosts.json and public/boosts.
 */
export type BoostListing = SharedBoost & {
  slug: string;
  added: string;
  updated: string;
  commit: string | null;
  /** The boost packed for a link, as the app's SharedBoost writes it. */
  payload: string;
  check: { on: string; works: boolean; note: string | null } | null;
  pictures: boolean;
  icon: string | null;
};

/** The name a site goes by, for pills and titles. */
const siteNames: Record<string, string> = {
  "youtube.com": "YouTube",
  "reddit.com": "Reddit",
  "news.ycombinator.com": "Hacker News",
  "wikipedia.org": "Wikipedia",
  "github.com": "GitHub",
  "x.com": "X",
  "stackoverflow.com": "Stack Overflow",
  "google.com": "Google",
  "amazon.com": "Amazon",
  "developer.mozilla.org": "MDN",
};

export const siteName = (host: string) => siteNames[host] ?? host;

const all = data as BoostListing[];
const perSite = all.reduce<Record<string, number>>((n, b) => ({ ...n, [b.host]: (n[b.host] ?? 0) + 1 }), {});
const bySite = (a: string, b: string) => (perSite[b] ?? 0) - (perSite[a] ?? 0) || siteName(a).localeCompare(siteName(b));

/** Every listing, the sites with the most Boosts first, as the pills are. */
export const boostList = [...all].sort((a, b) => bySite(a.host, b.host) || a.name.localeCompare(b.name));

/** Sites by how many boosts they have, then by name. */
export const boostSites = Object.keys(perSite)
  .sort(bySite)
  .map((host) => ({ host, count: perSite[host], icon: all.find((b) => b.host === host)?.icon ?? null }));

export const boostLinks = {
  folder: `${site.githubUrl}/tree/main/boosts`,
  guide: `${site.githubUrl}/blob/main/boosts/README.md`,
  requests: `${site.discussionsUrl}/categories/boost-requests`,
  source: (slug: string) => `${site.githubUrl}/tree/main/boosts/${slug}`,
  commit: (commit: string) => `${site.githubUrl}/commit/${commit}`,
  profile: (user: string) => `https://github.com/${user}`,
  /** An issue about one boost, its name in the title. */
  change: (b: BoostListing) =>
    `${site.githubUrl}/issues/new?${new URLSearchParams({ title: `Boost: ${siteName(b.host)} ${b.name}: `, body: `Boost: boosts/${b.slug}\n\nWhat should change:\n` })}`,
};

/** The first Cra that knows Open in Cra (cra-boost:). */
export const boostsMinVersion = "0.1.41";
/** The first Cra whose Share Easel… and Open in Cra (cra-easel:) exist. */
export const easelsMinVersion = "0.1.57";

export const boostsPage = {
  eyebrow: "Boosts",
  title: "Make the web yours",
  lede: "Small changes to the sites you use every day: hide Shorts, widen GitHub, read Hacker News at night. Open one in Cra, see what it changes, and keep it.",
  send: "Send yours",
  ask: "Ask for one",
  galleryHeading: "The gallery",
  all: "All sites",
  rules: {
    heading: "Look only, every time",
    lede: "A Boost from the gallery or from a link changes how a site looks. It can’t do anything else.",
    points: [
      { title: "No code runs", body: "Gallery Boosts are colours, fonts, text size, hidden parts and CSS. A shared Boost’s JavaScript never leaves the Mac it was made on." },
      { title: "Nothing loads", body: "CSS that would fetch from the web, like url() or @import, is refused. A Boost can’t send what you type anywhere." },
      { title: "Cra asks first", body: "Open in Cra shows what the Boost changes and on which site. Nothing is added until you say Add Boost." },
      { title: "A person reads each one", body: "Every gallery Boost is a pull request to Cra’s open-source repo, tried on its site before it’s listed." },
    ],
  },
  steps: [
    { title: "Make it in Cra", body: "On any site, type New Boost in the command bar. Recolour it, change the font, Zap what you don’t want." },
    { title: "Share Boost…", body: "Right-click it in Library ▸ Boosts. The link carries the whole Boost, so anyone with Cra can add it from there." },
    { title: "Send it to the gallery", body: "The link’s page has Send to the Gallery: GitHub opens with your Boost filled in, ready for a pull request." },
  ],
  sendHeading: "Made one worth sharing?",
} as const;

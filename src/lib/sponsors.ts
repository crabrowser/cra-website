import { cacheLife } from "next/cache";
import { support } from "@/content/site";
import { avatarPath } from "./avatar";

export type SponsorGoal = { percent: number; target: number; kind: "amount" | "sponsors" };

export type Sponsor = { login: string; name: string; avatar: string; company: boolean };

const query = `query { user(login: "VictorKildahl") { sponsorsListing { activeGoal { kind percentComplete targetValue } } } }`;

// No includePrivate: private sponsorships never leave GitHub. Organization fields need read:org,
// which the site's token lacks, so the login comes through Actor and only users bring a name.
const sponsorsQuery = `query { user(login: "VictorKildahl") {
  sponsorshipsAsMaintainer(first: 100, activeOnly: false, orderBy: { field: CREATED_AT, direction: ASC }) {
    nodes { createdAt isActive isOneTimePayment privacyLevel tier { monthlyPriceInDollars }
      sponsorEntity { ... on Actor { login } ... on User { name } } } } } }`;

type SponsorshipNode = {
  createdAt: string;
  isActive: boolean;
  isOneTimePayment: boolean;
  privacyLevel: "PUBLIC" | "PRIVATE";
  tier: { monthlyPriceInDollars: number } | null;
  sponsorEntity: { login: string; name?: string | null; } | null;
};

/**
 * Who sponsors Cra right now, oldest first, read on the server once an hour like
 * the goal. Monthly sponsors count while active, one-time sponsors for
 * `support.sponsors.oneTimeDays`. Empty without GITHUB_TOKEN or when GitHub fails.
 */
export async function getSponsors(): Promise<Sponsor[]> {
  "use cache";
  cacheLife("hours");

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.error("sponsors: no GITHUB_TOKEN");
    return [];
  }
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: sponsorsQuery }),
    });
    if (!res.ok) {
      console.error(`sponsors: GitHub answered ${res.status} ${(await res.text()).slice(0, 300)}`);
      return [];
    }
    const json = await res.json();
    if (json?.errors) console.error(`sponsors: ${JSON.stringify(json.errors).slice(0, 500)}`);
    const nodes: SponsorshipNode[] = json?.data?.user?.sponsorshipsAsMaintainer?.nodes ?? [];
    const oneTimeSince = Date.now() - support.sponsors.oneTimeDays * 86_400_000;
    const seen = new Set<string>();
    return nodes.flatMap((n) => {
      const e = n.sponsorEntity;
      if (!e || n.privacyLevel !== "PUBLIC" || seen.has(e.login)) return [];
      const current = n.isOneTimePayment ? Date.parse(n.createdAt) >= oneTimeSince : n.isActive;
      if (!current) return [];
      seen.add(e.login);
      const company = !n.isOneTimePayment && (n.tier?.monthlyPriceInDollars ?? 0) >= support.sponsors.companyMonthly;
      return [{ login: e.login, name: e.name || e.login, avatar: avatarPath(e.login, company ? 192 : 112), company }];
    });
  } catch (error) {
    console.error("sponsors:", error);
    return [];
  }
}

/**
 * The GitHub Sponsors goal, read on the server once an hour so visitors never
 * load anything from GitHub. GitHub's API needs a token even for public data:
 * GITHUB_TOKEN can be a fine-grained token with no permissions. Without it, or
 * when GitHub fails, there is no goal and the bar stays hidden.
 */
export async function getSponsorGoal(): Promise<SponsorGoal | null> {
  "use cache";
  cacheLife("hours");

  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) return null;
    const json = await res.json();
    const goal = json?.data?.user?.sponsorsListing?.activeGoal;
    if (!goal) return null;
    return {
      percent: goal.percentComplete,
      target: goal.targetValue,
      kind: goal.kind === "TOTAL_SPONSORS_COUNT" ? "sponsors" : "amount",
    };
  } catch {
    return null;
  }
}

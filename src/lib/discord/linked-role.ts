/**
 * The Sponsor role on Cra's Discord, through Discord's Linked Roles. A member picks the role's "Cra" link,
 * Discord sends them to /api/discord/linked-role, they agree to share their connected accounts, and the
 * callback reads the GitHub account Discord verified for them, asks GitHub whether that account sponsors
 * Cra, and tells Discord. Discord gives the role to anyone whose record says sponsor = 1.
 *
 * GitHub Sponsors has no Discord integration of its own, and a bot can't see who sponsors whom; this needs no
 * bot gateway, no database and no GitHub sign-in, only the GitHub account the member already shows on Discord.
 *
 * A private sponsorship counts too: the member asks for the role, so they choose to show it. Only "sponsor"
 * and the monthly dollars go to Discord, never who else sponsors.
 *
 * Imports nothing, so `node --test` reads it as it is; the route files pass in fetch and the environment.
 */

export type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;

const API = "https://discord.com/api/v10";
const MAINTAINER = "VictorKildahl";

/** The records Discord shows in the role's settings ("Links"). scripts/discord-commands.mjs registers them. */
export const linkedRoleMetadata = [
  { key: "sponsor", name: "Sponsors Cra", description: "Sponsors Cra on GitHub", type: 7 },
  { key: "monthly", name: "Dollars a month", description: "Dollars a month sponsored on GitHub", type: 2 },
] as const;

export const linkedRolePlatform = "GitHub Sponsors";

export const linkedRolePaths = {
  start: "/api/discord/linked-role",
  callback: "/api/discord/linked-role/callback",
} as const;

/** Holds the OAuth state between the two routes; its path covers both. */
export const linkedRoleStateCookie = "cra_discord_state";

export const linkedRoleScopes = "identify connections role_connections.write";

/** Discord's consent page, asking for the scopes the callback needs. */
export function authorizeUrl(appId: string, redirectUri: string, state: string): string {
  const query = new URLSearchParams({
    client_id: appId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: linkedRoleScopes,
    state,
    prompt: "consent",
  });
  return `https://discord.com/oauth2/authorize?${query}`;
}

type Connection = { type?: string; name?: string; verified?: boolean; revoked?: boolean };

/** The GitHub login Discord verified for the member, or null. */
export function githubLogin(connections: unknown): string | null {
  if (!Array.isArray(connections)) return null;
  const github = (connections as Connection[]).find(
    (c) => c?.type === "github" && c.verified === true && c.revoked !== true && typeof c.name === "string" && c.name,
  );
  return github?.name ?? null;
}

export type SponsorshipNode = {
  createdAt: string;
  isActive: boolean;
  isOneTimePayment: boolean;
  tier: { monthlyPriceInDollars: number } | null;
  sponsorEntity: { login?: string } | null;
};

export type Metadata = { sponsor: 0 | 1; monthly: number };

/**
 * What Discord should know about `login`: a sponsor while a monthly sponsorship is active, or for
 * `oneTimeDays` after a one-time one (the site's sponsor wall counts the same way). `monthly` is the
 * largest active monthly tier, 0 for one-time sponsors and everyone else.
 */
export function sponsorMetadata(nodes: SponsorshipNode[], login: string | null, now: number, oneTimeDays: number): Metadata {
  if (!login) return { sponsor: 0, monthly: 0 };
  const mine = nodes.filter((n) => n.sponsorEntity?.login?.toLowerCase() === login.toLowerCase());
  const since = now - oneTimeDays * 86_400_000;
  const monthly = mine.filter((n) => !n.isOneTimePayment && n.isActive);
  const recentOneTime = mine.some((n) => n.isOneTimePayment && Date.parse(n.createdAt) >= since);
  const dollars = Math.max(0, ...monthly.map((n) => n.tier?.monthlyPriceInDollars ?? 0));
  return { sponsor: monthly.length > 0 || recentOneTime ? 1 : 0, monthly: dollars };
}

const sponsorshipsQuery = `query($after: String) { user(login: "${MAINTAINER}") {
  sponsorshipsAsMaintainer(first: 100, after: $after, activeOnly: false, includePrivate: true) {
    pageInfo { hasNextPage endCursor }
    nodes { createdAt isActive isOneTimePayment tier { monthlyPriceInDollars } sponsorEntity { ... on Actor { login } } } } } }`;

/** Every sponsorship of Cra's maintainer, private ones included, or null when GitHub doesn't answer. */
export async function fetchSponsorships(fetcher: Fetcher, token: string): Promise<SponsorshipNode[] | null> {
  const nodes: SponsorshipNode[] = [];
  let after: string | null = null;
  for (let page = 0; page < 20; page++) {
    const res = await fetcher("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "Cra-Discord-Bot" },
      body: JSON.stringify({ query: sponsorshipsQuery, variables: { after } }),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: { user?: { sponsorshipsAsMaintainer?: { pageInfo: { hasNextPage: boolean; endCursor: string | null }; nodes: SponsorshipNode[] } } };
    };
    const list = json.data?.user?.sponsorshipsAsMaintainer;
    if (!list) return null;
    nodes.push(...list.nodes);
    if (!list.pageInfo.hasNextPage) return nodes;
    after = list.pageInfo.endCursor;
  }
  return nodes;
}

export type LinkEnv = {
  appId: string;
  clientSecret: string;
  githubToken: string;
  redirectUri: string;
  oneTimeDays: number;
  now?: number;
};

export type LinkResult =
  | { kind: "sponsor"; login: string; metadata: Metadata }
  | { kind: "notSponsor"; login: string; metadata: Metadata }
  | { kind: "noGitHub"; metadata: Metadata }
  | { kind: "failed"; step: string; status?: number };

/** Turns Discord's code into the member's record on Discord: token, connections, GitHub, role connection. */
export async function linkRole(code: string, env: LinkEnv, fetcher: Fetcher): Promise<LinkResult> {
  const tokenRes = await fetcher(`${API}/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: env.appId,
      client_secret: env.clientSecret,
      grant_type: "authorization_code",
      code,
      redirect_uri: env.redirectUri,
    }).toString(),
  });
  if (!tokenRes.ok) return { kind: "failed", step: "token", status: tokenRes.status };
  const { access_token: accessToken } = (await tokenRes.json()) as { access_token?: string };
  if (!accessToken) return { kind: "failed", step: "token" };
  const auth = { Authorization: `Bearer ${accessToken}` };

  const connectionsRes = await fetcher(`${API}/users/@me/connections`, { headers: auth });
  if (!connectionsRes.ok) return { kind: "failed", step: "connections", status: connectionsRes.status };
  const login = githubLogin(await connectionsRes.json());

  let nodes: SponsorshipNode[] = [];
  if (login) {
    const fetched = await fetchSponsorships(fetcher, env.githubToken);
    if (!fetched) return { kind: "failed", step: "github" };
    nodes = fetched;
  }
  const metadata = sponsorMetadata(nodes, login, env.now ?? Date.now(), env.oneTimeDays);

  const put = await fetcher(`${API}/users/@me/applications/${env.appId}/role-connection`, {
    method: "PUT",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({
      platform_name: linkedRolePlatform,
      ...(login ? { platform_username: login } : {}),
      metadata,
    }),
  });
  if (!put.ok) return { kind: "failed", step: "role-connection", status: put.status };

  if (!login) return { kind: "noGitHub", metadata };
  return metadata.sponsor ? { kind: "sponsor", login, metadata } : { kind: "notSponsor", login, metadata };
}

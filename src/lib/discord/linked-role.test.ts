import assert from "node:assert/strict";
import { test } from "node:test";
import {
  authorizeUrl,
  githubLogin,
  linkRole,
  linkedRoleMetadata,
  linkedRolePaths,
  linkedRoleStateCookie,
  sponsorMetadata,
  type Fetcher,
  type SponsorshipNode,
} from "./linked-role.ts";

const now = Date.parse("2026-12-05T12:00:00Z");
const day = 86_400_000;
const node = (login: string, over: Partial<SponsorshipNode> = {}): SponsorshipNode => ({
  createdAt: "2026-11-01T00:00:00Z",
  isActive: true,
  isOneTimePayment: false,
  tier: { monthlyPriceInDollars: 5 },
  sponsorEntity: { login },
  ...over,
});

test("the consent page asks for exactly the scopes the callback uses, with the state", () => {
  const url = new URL(authorizeUrl("123", "https://crabrowser.app/api/discord/linked-role/callback", "s-1"));
  assert.equal(url.origin + url.pathname, "https://discord.com/oauth2/authorize");
  assert.equal(url.searchParams.get("client_id"), "123");
  assert.equal(url.searchParams.get("scope"), "identify connections role_connections.write");
  assert.equal(url.searchParams.get("state"), "s-1");
  assert.equal(url.searchParams.get("response_type"), "code");
  assert.equal(url.searchParams.get("redirect_uri"), "https://crabrowser.app/api/discord/linked-role/callback");
});

test("the state cookie's path covers the callback", () => {
  assert.ok(linkedRolePaths.callback.startsWith(`${linkedRolePaths.start}/`));
  assert.match(linkedRoleStateCookie, /^[a-z_]+$/);
});

test("only a verified, unrevoked GitHub connection counts", () => {
  assert.equal(githubLogin([{ type: "twitch", name: "x", verified: true }, { type: "github", name: "octo", verified: true }]), "octo");
  assert.equal(githubLogin([{ type: "github", name: "octo", verified: false }]), null);
  assert.equal(githubLogin([{ type: "github", name: "octo", verified: true, revoked: true }]), null);
  assert.equal(githubLogin({ message: "401: Unauthorized" }), null);
  assert.equal(githubLogin([]), null);
});

test("an active monthly sponsor is a sponsor at their largest tier, whatever the login's case", () => {
  const nodes = [node("someone"), node("Octo", { tier: { monthlyPriceInDollars: 15 } }), node("octo", { tier: { monthlyPriceInDollars: 5 } })];
  assert.deepEqual(sponsorMetadata(nodes, "octo", now, 365), { sponsor: 1, monthly: 15 });
});

test("a cancelled monthly sponsor is no longer a sponsor", () => {
  assert.deepEqual(sponsorMetadata([node("octo", { isActive: false })], "octo", now, 365), { sponsor: 0, monthly: 0 });
});

test("a one-time sponsor counts for oneTimeDays, at 0 a month, then stops", () => {
  const recent = node("octo", { isOneTimePayment: true, isActive: false, createdAt: new Date(now - 10 * day).toISOString(), tier: { monthlyPriceInDollars: 25 } });
  const old = node("octo", { isOneTimePayment: true, isActive: false, createdAt: new Date(now - 400 * day).toISOString() });
  assert.deepEqual(sponsorMetadata([recent], "octo", now, 365), { sponsor: 1, monthly: 0 });
  assert.deepEqual(sponsorMetadata([old], "octo", now, 365), { sponsor: 0, monthly: 0 });
});

test("no GitHub login, or someone else's sponsorship, is not a sponsor", () => {
  assert.deepEqual(sponsorMetadata([node("octo")], null, now, 365), { sponsor: 0, monthly: 0 });
  assert.deepEqual(sponsorMetadata([node("someone")], "octo", now, 365), { sponsor: 0, monthly: 0 });
});

test("the records Discord shows are a boolean sponsor and an at-least dollar amount, keyed as the callback writes them", () => {
  assert.deepEqual(
    linkedRoleMetadata.map((m) => [m.key, m.type]),
    [["sponsor", 7], ["monthly", 2]],
  );
  for (const m of linkedRoleMetadata) {
    assert.match(m.key, /^[a-z0-9_]{1,50}$/);
    assert.ok(m.name.length <= 100 && m.description.length <= 200);
  }
});

type Call = { url: string; init?: RequestInit };

function discordAndGitHub(opts: { connections: unknown; sponsorships?: SponsorshipNode[]; pages?: SponsorshipNode[][]; tokenStatus?: number }) {
  const calls: Call[] = [];
  const pages = opts.pages ?? [opts.sponsorships ?? []];
  let page = 0;
  const fetcher: Fetcher = async (url, init) => {
    calls.push({ url, init });
    if (url.endsWith("/oauth2/token")) {
      return opts.tokenStatus ? new Response("no", { status: opts.tokenStatus }) : Response.json({ access_token: "user-token" });
    }
    if (url.endsWith("/users/@me/connections")) return Response.json(opts.connections);
    if (url === "https://api.github.com/graphql") {
      const nodes = pages[page] ?? [];
      const hasNextPage = page < pages.length - 1;
      page++;
      return Response.json({ data: { user: { sponsorshipsAsMaintainer: { pageInfo: { hasNextPage, endCursor: `c${page}` }, nodes } } } });
    }
    if (url.endsWith("/role-connection")) return Response.json({});
    return new Response("not found", { status: 404 });
  };
  return { fetcher, calls };
}

const env = { appId: "123", clientSecret: "secret", githubToken: "gh", redirectUri: "https://crabrowser.app/cb", oneTimeDays: 365, now };
const roleConnection = (calls: Call[]) => {
  const put = calls.find((c) => c.url.endsWith("/role-connection"));
  assert.ok(put, "the role connection was written");
  assert.equal(put.url, "https://discord.com/api/v10/users/@me/applications/123/role-connection");
  assert.equal(put.init?.method, "PUT");
  assert.equal((put.init?.headers as Record<string, string>).Authorization, "Bearer user-token");
  return JSON.parse(String(put.init?.body));
};

test("a sponsor's record says so, under their GitHub login, after the code is exchanged with the secret", async () => {
  const { fetcher, calls } = discordAndGitHub({
    connections: [{ type: "github", name: "octo", verified: true }],
    sponsorships: [node("octo", { tier: { monthlyPriceInDollars: 30 } })],
  });
  const result = await linkRole("the-code", env, fetcher);
  assert.deepEqual(result, { kind: "sponsor", login: "octo", metadata: { sponsor: 1, monthly: 30 } });
  const token = new URLSearchParams(String(calls[0].init?.body));
  assert.equal(token.get("code"), "the-code");
  assert.equal(token.get("client_secret"), "secret");
  assert.equal(token.get("redirect_uri"), "https://crabrowser.app/cb");
  assert.deepEqual(roleConnection(calls), { platform_name: "GitHub Sponsors", platform_username: "octo", metadata: { sponsor: 1, monthly: 30 } });
});

test("a sponsorship on GitHub's second page is found", async () => {
  const { fetcher, calls } = discordAndGitHub({
    connections: [{ type: "github", name: "octo", verified: true }],
    pages: [[node("someone")], [node("octo")]],
  });
  assert.equal((await linkRole("c", env, fetcher)).kind, "sponsor");
  const second = calls.filter((c) => c.url === "https://api.github.com/graphql")[1];
  assert.equal(JSON.parse(String(second.init?.body)).variables.after, "c1");
});

test("someone who doesn't sponsor gets a record that says sponsor 0, so a lapsed sponsor loses the role", async () => {
  const { fetcher, calls } = discordAndGitHub({ connections: [{ type: "github", name: "octo", verified: true }], sponsorships: [node("someone")] });
  assert.deepEqual(await linkRole("c", env, fetcher), { kind: "notSponsor", login: "octo", metadata: { sponsor: 0, monthly: 0 } });
  assert.deepEqual(roleConnection(calls).metadata, { sponsor: 0, monthly: 0 });
});

test("without a GitHub connection GitHub isn't asked, and the record says sponsor 0", async () => {
  const { fetcher, calls } = discordAndGitHub({ connections: [] });
  assert.deepEqual(await linkRole("c", env, fetcher), { kind: "noGitHub", metadata: { sponsor: 0, monthly: 0 } });
  assert.ok(!calls.some((c) => c.url.includes("github.com")));
  const body = roleConnection(calls);
  assert.equal(body.platform_username, undefined);
});

test("a refused code stops before anything is written", async () => {
  const { fetcher, calls } = discordAndGitHub({ connections: [], tokenStatus: 400 });
  assert.deepEqual(await linkRole("c", env, fetcher), { kind: "failed", step: "token", status: 400 });
  assert.equal(calls.length, 1);
});

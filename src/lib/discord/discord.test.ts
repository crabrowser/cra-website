import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { discordColor, discordLinks } from "../../content/discord.ts";
import {
  discordCommands,
  handleInteraction,
  latestRelease,
  parseReleaseNotes,
  searchHelp,
  type Fetcher,
  type InteractionResponse,
  type MessageData,
} from "./commands.ts";
import { verifyDiscordRequest } from "./verify.ts";

const hex = (bytes: ArrayBuffer) => Buffer.from(bytes).toString("hex");

async function signer() {
  const pair = (await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"])) as CryptoKeyPair;
  const publicKey = hex(await crypto.subtle.exportKey("raw", pair.publicKey));
  const sign = async (timestamp: string, body: string) =>
    hex(await crypto.subtle.sign("Ed25519", pair.privateKey, new TextEncoder().encode(timestamp + body)));
  return { publicKey, sign };
}

const noNetwork: Fetcher = () => Promise.reject(new Error("no network in this test"));
const answering =
  (routes: Record<string, unknown>, seen: string[] = []): Fetcher =>
  async (url) => {
    seen.push(url);
    const hit = Object.entries(routes).find(([path]) => url.endsWith(path));
    return hit ? Response.json(hit[1]) : new Response("not found", { status: 404 });
  };

const command = (name: string, options?: { name: string; value: string | number }[]) => ({
  type: 2,
  data: { name, ...(options ? { options } : {}) },
});

function data(answer: InteractionResponse): MessageData {
  assert.equal(answer.type, 4);
  if (answer.type !== 4) throw new Error("not a message");
  assert.deepEqual(answer.data.allowed_mentions, { parse: [] }, "the bot never pings anyone");
  return answer.data;
}

const releaseBody = [
  "## Websites as apps, agents in the sidebar",
  "",
  "Install any website as an app with its own window and Dock icon.",
  "",
  "Thank you, @someone, for sponsoring Cra.",
  "",
  "Release notes: https://crabrowser.app/release-notes/0-1-64-websites-as-apps",
].join("\n");

const releases = [
  { tag_name: "engine-159.0.8154.74-10", body: "", html_url: "x", draft: false, prerelease: false },
  { tag_name: "v0.1.65", body: "## Draft", html_url: "x", draft: true, prerelease: false },
  { tag_name: "v0.1.65-beta", body: "## Beta", html_url: "x", draft: false, prerelease: true },
  {
    tag_name: "v0.1.64",
    body: releaseBody,
    html_url: "https://github.com/VictorKildahl/cra/releases/tag/v0.1.64",
    draft: false,
    prerelease: false,
    published_at: "2026-12-04T20:00:00Z",
  },
];

// MARK: signatures

test("a request signed with the application's key verifies", async () => {
  const { publicKey, sign } = await signer();
  const body = JSON.stringify({ type: 1 });
  assert.equal(await verifyDiscordRequest(body, await sign("1700000000", body), "1700000000", publicKey), true);
});

test("a changed body, timestamp, key or a missing header doesn't verify", async () => {
  const { publicKey, sign } = await signer();
  const other = await signer();
  const body = JSON.stringify({ type: 1 });
  const sig = await sign("1700000000", body);
  assert.equal(await verifyDiscordRequest(body + " ", sig, "1700000000", publicKey), false);
  assert.equal(await verifyDiscordRequest(body, sig, "1700000001", publicKey), false);
  assert.equal(await verifyDiscordRequest(body, sig, "1700000000", other.publicKey), false);
  assert.equal(await verifyDiscordRequest(body, null, "1700000000", publicKey), false);
  assert.equal(await verifyDiscordRequest(body, sig, null, publicKey), false);
  assert.equal(await verifyDiscordRequest(body, sig, "1700000000", undefined), false);
  assert.equal(await verifyDiscordRequest(body, "zz", "1700000000", publicKey), false);
});

// MARK: interactions

test("Discord's PING gets a PONG", async () => {
  assert.deepEqual(await handleInteraction({ type: 1 }, { fetch: noNetwork }), { type: 1 });
});

test("/release names the newest v* release, not a draft, a prerelease or an engine tag", async () => {
  assert.equal(latestRelease(releases)?.tag_name, "v0.1.64");
  const seen: string[] = [];
  const d = data(await handleInteraction(command("release"), { fetch: answering({ "/releases?per_page=20": releases }, seen) }));
  assert.match(seen[0], /^https:\/\/api\.github\.com\/repos\/VictorKildahl\/cra\/releases/);
  const embed = d.embeds![0];
  assert.equal(embed.title, "Cra 0.1.64: Websites as apps, agents in the sidebar");
  assert.equal(embed.description, "Install any website as an app with its own window and Dock icon.");
  assert.equal(embed.url, "https://crabrowser.app/release-notes/0-1-64-websites-as-apps");
  assert.equal(embed.color, discordColor);
  assert.equal(embed.timestamp, "2026-12-04T20:00:00Z");
  assert.deepEqual(
    d.components![0].components.map((b) => b.url),
    ["https://crabrowser.app/release-notes/0-1-64-websites-as-apps", "https://crabrowser.app/download"],
  );
});

test("/release still answers when GitHub doesn't", async () => {
  const d = data(await handleInteraction(command("release"), { fetch: noNetwork }));
  assert.equal(d.embeds![0].url, discordLinks.releaseNotes);
});

test("the release notes' title, paragraph and link are read from GitHub's notes", () => {
  assert.deepEqual(parseReleaseNotes(releaseBody), {
    title: "Websites as apps, agents in the sidebar",
    lede: "Install any website as an app with its own window and Dock icon.",
    notesUrl: "https://crabrowser.app/release-notes/0-1-64-websites-as-apps",
  });
});

test("/issue shows an issue's title, state, author and labels, and a merged PR as merged", async () => {
  const fetch = answering({
    "/issues/1172": {
      number: 1172,
      title: "Download ring like Arc",
      html_url: "https://github.com/VictorKildahl/cra/issues/1172",
      state: "closed",
      labels: [{ name: "bug" }, { name: "arc-parity" }],
      user: { login: "beOne61" },
      comments: 3,
    },
    "/issues/1185": {
      number: 1185,
      title: "Search every SF Symbol",
      html_url: "https://github.com/VictorKildahl/cra/pull/1185",
      state: "closed",
      pull_request: { merged_at: "2026-12-03T10:00:00Z" },
    },
  });
  const issue = data(await handleInteraction(command("issue", [{ name: "number", value: 1172 }]), { fetch })).embeds![0];
  assert.equal(issue.title, "#1172 Download ring like Arc");
  assert.equal(issue.url, "https://github.com/VictorKildahl/cra/issues/1172");
  assert.deepEqual(
    issue.fields!.map((f) => [f.name, f.value]),
    [
      ["Issue", "Closed"],
      ["By", "beOne61"],
      ["Comments", "3"],
      ["Labels", "bug, arc-parity"],
    ],
  );
  const pr = data(await handleInteraction(command("issue", [{ name: "number", value: 1185 }]), { fetch })).embeds![0];
  assert.deepEqual(pr.fields![0], { name: "Pull request", value: "Merged", inline: true });
});

test("/issue for a number GitHub doesn't have answers only the asker", async () => {
  const d = data(await handleInteraction(command("issue", [{ name: "number", value: 999999 }]), { fetch: answering({}) }));
  assert.equal(d.flags, 64);
  assert.match(d.content!, /#999999/);
});

test("/download, /arc, /roadmap and /sponsor answer with their links and no network", async () => {
  const expected: Record<string, string> = {
    download: discordLinks.download,
    arc: discordLinks.moveFromArc,
    roadmap: discordLinks.roadmap,
    sponsor: discordLinks.sponsor,
  };
  for (const [name, url] of Object.entries(expected)) {
    const d = data(await handleInteraction(command(name), { fetch: noNetwork }));
    assert.equal(d.embeds![0].url, url, name);
    assert.ok(d.embeds![0].title, name);
    assert.ok(d.components![0].components.length > 0, name);
  }
  const download = data(await handleInteraction(command("download"), { fetch: noNetwork })).embeds![0];
  assert.ok(download.fields!.some((f) => f.value.includes("brew install --cask cra")));
  const arc = data(await handleInteraction(command("arc"), { fetch: noNetwork })).embeds![0];
  assert.match(arc.description!, /22 December 2026/);
});

test("an unknown command answers only the asker", async () => {
  const d = data(await handleInteraction(command("nope"), { fetch: noNetwork }));
  assert.equal(d.flags, 64);
});

// MARK: /help

test("help search finds the guide or question a query is about, best first", () => {
  assert.match(searchHelp("import from arc")[0].title, /import|arc/i);
  assert.equal(searchHelp("is it free")[0].title, "Is Cra free?");
  assert.match(searchHelp("extensions")[0].title, /extension/i);
  assert.ok(searchHelp("split view").length > 0);
  assert.ok(searchHelp("profiles").every((h) => h.url.startsWith("https://crabrowser.app/help#")));
  assert.ok(searchHelp("anything at all", 2).length <= 2);
});

test("help search finds nothing for words the help pages don't have", () => {
  assert.deepEqual(searchHelp("zxqv plorbt"), []);
  assert.deepEqual(searchHelp("the and of"), []);
});

test("/help answers with up to three results, or points to #help and GitHub", async () => {
  const found = data(await handleInteraction(command("help", [{ name: "query", value: "passwords" }]), { fetch: noNetwork }));
  assert.ok(found.embeds![0].fields!.length >= 1 && found.embeds![0].fields!.length <= 3);
  const none = data(await handleInteraction(command("help", [{ name: "query", value: "zxqv plorbt" }]), { fetch: noNetwork }));
  assert.match(none.content!, /#help/);
  assert.equal(none.components![0].components[0].url, discordLinks.newIssue);
});

// MARK: definitions

test("every command Discord registers has a handler, and names Discord accepts", async () => {
  for (const c of discordCommands) {
    assert.match(c.name, /^[a-z0-9_-]{1,32}$/);
    assert.ok(c.description.length >= 1 && c.description.length <= 100, c.name);
    const options = "options" in c ? c.options.map((o) => ({ name: o.name, value: o.type === 4 ? 1 : "split view" })) : undefined;
    const answer = await handleInteraction(command(c.name, options), { fetch: answering({}) });
    if (answer.type === 4) assert.notEqual(answer.data.content, "I don’t know that command yet.", c.name);
  }
});

test("the bot's links are the site's", () => {
  const site = readFileSync(new URL("../../content/site.ts", import.meta.url), "utf8");
  for (const url of [discordLinks.invite, discordLinks.sponsor, discordLinks.dmg, discordLinks.dmgIntel, discordLinks.appStore]) {
    assert.ok(site.includes(`"${url}"`), url);
  }
});

/**
 * The Cra bot's answers to Discord interactions (src/app/api/discord/interactions/route.ts posts them back).
 * Plain lookups on GitHub and the site's own help, roadmap and links: no AI and nothing that needs a gateway.
 *
 * Imports only relative `.ts` files without `@/`, so `node --test` runs it as it is. GitHub is reached through the
 * `fetch` passed in, so tests answer for it.
 */

import { discordColor, discordCommands, discordCopy as copy, discordLinks as links } from "../../content/discord.ts";
import { faq, faqId, guides, plain, stepText } from "../../content/help.ts";
import { roadmap } from "../../content/roadmap.ts";

export { discordCommands };

export type Fetcher = (url: string, init?: RequestInit & { next?: { revalidate?: number } }) => Promise<Response>;

export type InteractionOption = { name: string; type?: number; value?: string | number | boolean };
export type Interaction = {
  type: number;
  data?: { name: string; options?: readonly InteractionOption[] };
};

export type Embed = {
  title?: string;
  url?: string;
  description?: string;
  color?: number;
  fields?: { name: string; value: string; inline?: boolean }[];
  footer?: { text: string };
  timestamp?: string;
};
export type LinkButton = { type: 2; style: 5; label: string; url: string };
export type MessageData = {
  content?: string;
  embeds?: Embed[];
  components?: { type: 1; components: LinkButton[] }[];
  allowed_mentions: { parse: never[] };
  flags?: number;
};
export type InteractionResponse = { type: 1 } | { type: 4; data: MessageData };

export type Deps = { fetch: Fetcher; githubToken?: string };

/** Discord's interaction types (PING, APPLICATION_COMMAND) and response types (PONG, CHANNEL_MESSAGE_WITH_SOURCE). */
const PING = 1;
const APPLICATION_COMMAND = 2;
const EPHEMERAL = 64;
const REPO = "VictorKildahl/cra";
/** Discord waits 3 s for the answer; GitHub gets most of it. */
const GITHUB_TIMEOUT_MS = 2_200;

const cut = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`);

const message = (data: Omit<MessageData, "allowed_mentions">): InteractionResponse => ({
  type: 4,
  data: { ...data, allowed_mentions: { parse: [] } },
});
const embedReply = (embed: Embed, buttons?: LinkButton[]) =>
  message({
    embeds: [{ color: discordColor, ...embed }],
    ...(buttons?.length ? { components: [{ type: 1 as const, components: buttons }] } : {}),
  });
const quietReply = (content: string) => message({ content, flags: EPHEMERAL });
const button = (label: string, url: string): LinkButton => ({ type: 2, style: 5, label, url });

function github(deps: Deps, path: string, revalidate: number) {
  return deps.fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "Cra-Discord-Bot",
      ...(deps.githubToken ? { Authorization: `Bearer ${deps.githubToken}` } : {}),
    },
    signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
    next: { revalidate },
  });
}

// MARK: /release

type GithubRelease = {
  tag_name: string;
  name?: string | null;
  body?: string | null;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  published_at?: string | null;
};

/** The "## " title, the paragraph under it and the "Release notes:" link of a release's GitHub notes. */
export function parseReleaseNotes(body: string) {
  const lines = body.split(/\r?\n/).map((l) => l.trim());
  const titleAt = lines.findIndex((l) => l.startsWith("## "));
  const title = titleAt >= 0 ? lines[titleAt].slice(3).trim() : undefined;
  const lede = lines.slice(titleAt + 1).find((l) => l && !l.startsWith("#") && !/^release notes:/i.test(l));
  const notesUrl = /release notes:\s*(https:\/\/\S+)/i.exec(body)?.[1];
  return { title, lede, notesUrl };
}

/** The newest published v* release that isn't a prerelease (engine-* tags are the engine's). */
export function latestRelease(releases: readonly GithubRelease[]) {
  return releases.find((r) => !r.draft && !r.prerelease && /^v\d/.test(r.tag_name));
}

async function release(deps: Deps): Promise<InteractionResponse> {
  try {
    const res = await github(deps, `/repos/${REPO}/releases?per_page=20`, 300);
    if (!res.ok) throw new Error(String(res.status));
    const latest = latestRelease((await res.json()) as GithubRelease[]);
    if (!latest) throw new Error("no release");
    const version = latest.tag_name.replace(/^v/, "");
    const { title, lede, notesUrl } = parseReleaseNotes(latest.body ?? "");
    const notes = notesUrl ?? links.releaseNotes;
    return embedReply(
      {
        title: cut(title ? `Cra ${version}: ${title}` : `Cra ${version}`, 256),
        url: notes,
        description: lede ? cut(lede, 600) : undefined,
        footer: { text: copy.release.footer },
        ...(latest.published_at ? { timestamp: latest.published_at } : {}),
      },
      [button(copy.release.notesLabel, notes), button(copy.release.downloadLabel, links.download)],
    );
  } catch {
    return embedReply({ title: "Cra release notes", url: links.releaseNotes, description: copy.release.unavailable });
  }
}

// MARK: /issue

type GithubIssue = {
  number: number;
  title: string;
  html_url: string;
  state: "open" | "closed";
  state_reason?: string | null;
  labels?: ({ name?: string } | string)[];
  user?: { login?: string } | null;
  comments?: number;
  pull_request?: { merged_at?: string | null } | null;
};

const issueColors = { open: discordColor, merged: 0x8957e5, closed: 0x8b8f9a } as const;

async function issue(deps: Deps, n: number): Promise<InteractionResponse> {
  if (!Number.isInteger(n) || n < 1) return quietReply(copy.issue.unavailable(n));
  try {
    const res = await github(deps, `/repos/${REPO}/issues/${n}`, 60);
    if (!res.ok) throw new Error(String(res.status));
    const it = (await res.json()) as GithubIssue;
    const isPR = Boolean(it.pull_request);
    const state = isPR && it.pull_request?.merged_at ? "merged" : it.state;
    const stateLabel = state === "open" ? copy.issue.open : state === "merged" ? copy.issue.merged : copy.issue.closed;
    const labels = (it.labels ?? []).map((l) => (typeof l === "string" ? l : l.name)).filter(Boolean) as string[];
    const fields = [
      { name: isPR ? "Pull request" : "Issue", value: stateLabel, inline: true },
      ...(it.user?.login ? [{ name: "By", value: it.user.login, inline: true }] : []),
      { name: "Comments", value: String(it.comments ?? 0), inline: true },
      ...(labels.length ? [{ name: "Labels", value: cut(labels.join(", "), 1024) }] : []),
    ];
    return embedReply({ title: cut(`#${it.number} ${it.title}`, 256), url: it.html_url, color: issueColors[state], fields }, [
      button("Open on GitHub", it.html_url),
    ]);
  } catch {
    return quietReply(copy.issue.unavailable(n));
  }
}

// MARK: /help

const STOP = new Set(
  "the a an and or to of in on for with how do does can i my is it cra what why when where which my me you your be are this that from not no".split(
    " ",
  ),
);

const words = (text: string) =>
  plain(text)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter(Boolean);

const queryWords = (q: string) => [...new Set(words(q).filter((w) => w.length > 1 && !STOP.has(w)))];

/**
 * The query words a text has: a word of the text equals one, or starts with it when it has 4+ letters
 * ("import" finds "importing", but "arc" doesn't find "archive").
 */
const hits = (qs: readonly string[], text: string) => {
  const ws = [...new Set(words(text))];
  const found = new Set<string>();
  for (const q of qs) {
    const stem = q.length > 3 && q.endsWith("s") ? q.slice(0, -1) : q;
    if (ws.some((w) => w === q || w === stem || (stem.length >= 4 && w.startsWith(stem)))) found.add(q);
  }
  return found;
};

/** Weighted hits per field, times the share of the query's words found anywhere in the entry. */
const score = (qs: readonly string[], fields: readonly [text: string, weight: number][]) => {
  const all = new Set<string>();
  let sum = 0;
  for (const [text, weight] of fields) {
    const found = hits(qs, text);
    sum += found.size * weight;
    for (const q of found) all.add(q);
  }
  return sum * (all.size / qs.length);
};

export type HelpHit = { title: string; text: string; url: string; score: number };

/** Keyword search over /help's guides and questions, best first: titles count most, then summaries, then steps. */
export function searchHelp(query: string, limit = 3): HelpHit[] {
  const qs = queryWords(query);
  if (!qs.length) return [];
  const found: HelpHit[] = [];
  for (const g of guides) {
    const s = score(qs, [
      [g.title, 4],
      [g.summary, 2],
      [g.steps.map(stepText).join(" "), 1],
    ]);
    if (s > 0) found.push({ title: g.title, text: plain(g.summary), url: `${links.help}#${g.slug}`, score: s });
  }
  for (const f of faq) {
    const s = score(qs, [
      [f.q, 4],
      [f.a, 1.5],
    ]);
    if (s > 0) found.push({ title: f.q, text: plain(f.a), url: `${links.help}#${faqId(f.q)}`, score: s });
  }
  found.sort((a, b) => b.score - a.score);
  // Weak hits, alone or far below the best one, are noise (one word of two in a step), so they stay out.
  const floor = Math.max(1, (found[0]?.score ?? 0) * 0.35);
  return found.filter((h) => h.score >= floor).slice(0, limit);
}

function help(query: string): InteractionResponse {
  const q = cut(query.trim(), 100);
  const found = searchHelp(q);
  if (!found.length) {
    return message({
      content: copy.help.nothing(q),
      components: [{ type: 1, components: [button("Open an issue", links.newIssue), button(copy.help.more, links.help)] }],
    });
  }
  return embedReply(
    {
      title: cut(copy.help.title(q), 256),
      url: links.help,
      fields: found.map((h) => ({ name: cut(h.title, 256), value: cut(`${cut(h.text, 300)}\n[Read it](${h.url})`, 1024) })),
    },
    [button(copy.help.more, links.help)],
  );
}

// MARK: the rest

function download(): InteractionResponse {
  return embedReply(
    {
      title: copy.download.title,
      url: links.download,
      description: `${copy.download.body}\n${copy.download.iphone}`,
      fields: copy.download.lines.map((l) => ({ ...l, inline: true })),
    },
    [button(copy.release.downloadLabel, links.download)],
  );
}

function arc(): InteractionResponse {
  return embedReply({ title: copy.arc.title, url: links.moveFromArc, description: copy.arc.body }, [
    button(copy.arc.guide, links.moveFromArc),
    button(copy.release.downloadLabel, links.download),
  ]);
}

function roadmapReply(): InteractionResponse {
  const next = roadmap.filter((r) => r.status === "next").slice(0, 6);
  const shipped = roadmap.filter((r) => r.status === "shipped").length;
  return embedReply(
    {
      title: copy.roadmap.title,
      url: links.roadmap,
      description: `${next.length ? "" : `${copy.roadmap.nothingNext}\n`}${copy.roadmap.shipped(shipped)}`,
      fields: next.map((r) => ({ name: cut(r.title, 256), value: cut(r.body, 300) })),
    },
    [button(copy.roadmap.link, links.roadmap)],
  );
}

function sponsor(): InteractionResponse {
  return embedReply({ title: copy.sponsor.title, url: links.sponsor, description: `${copy.sponsor.body}\n\n${copy.sponsor.role}` }, [
    button(copy.sponsor.link, links.sponsor),
    button(copy.sponsor.more, links.support),
  ]);
}

const option = (i: Interaction, name: string) => i.data?.options?.find((o) => o.name === name)?.value;

export async function handleInteraction(i: Interaction, deps: Deps): Promise<InteractionResponse> {
  if (i.type === PING) return { type: 1 };
  if (i.type !== APPLICATION_COMMAND || !i.data) return quietReply(copy.unknown);
  switch (i.data.name) {
    case "release":
      return release(deps);
    case "issue":
      return issue(deps, Number(option(i, "number")));
    case "download":
      return download();
    case "help":
      return help(String(option(i, "query") ?? ""));
    case "arc":
      return arc();
    case "roadmap":
      return roadmapReply();
    case "sponsor":
      return sponsor();
    default:
      return quietReply(copy.unknown);
  }
}

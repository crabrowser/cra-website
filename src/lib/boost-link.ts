/**
 * Boosts that travel: the gallery's boost.json files (boosts/ in the cra repo), Share Boost… links
 * (crabrowser.app/boost#…) and the Open in Cra button (cra-boost:…).
 *
 * Mirrors CraCore's SharedBoost (Packages/CraCore/Sources/CraCore/SharedBoost.swift in the app
 * repo): the JSON is deflated (raw DEFLATE) and base64url'd after the # or after `cra-boost:`.
 * Browsers never send the part after # to a server, so a shared boost isn't stored or seen here.
 *
 * Look only: there is no JavaScript field, and CSS that would load anything is refused. Cra runs
 * the same checks before it installs, so this copy only decides what the page says.
 *
 * Version 1 is a promise: links already sent keep installing. A change adds a new `v`.
 *
 * No imports, so `node --test` can run its test without Next.
 */

export type SharedBoost = {
  v: number;
  name: string;
  host: string;
  about?: string;
  by?: string;
  preview?: string;
  hue?: number;
  strength?: number;
  invert?: boolean;
  contrast?: number;
  brightness?: number;
  saturation?: number;
  font?: string;
  textScale?: number;
  textCase?: "upper" | "lower" | "capitalize" | "none";
  zapped?: string[];
  css?: string;
};

export const boostLinkVersion = 1;
export const linkPrefix = "https://crabrowser.app/boost#";
export const installScheme = "cra-boost";
export const nameLimit = 60;
export const aboutLimit = 280;
export const cssLimit = 20_000;
export const zappedLimit = 200;
const maxJsonBytes = 262_144;

/** The editor's 20 fonts (Boost.fonts), by name. */
export const fonts = [
  "-apple-system", "ui-rounded", "ui-serif", "ui-monospace", "Helvetica Neue",
  "Avenir Next", "Futura", "Gill Sans", "Optima", "Georgia",
  "Palatino", "Baskerville", "Didot", "American Typewriter", "Menlo",
  "Snell Roundhand", "Copperplate", "Chalkboard SE", "Rockwell", "Marker Felt",
];

const textCases = ["none", "upper", "lower", "capitalize"];
const fetchingFunctions = new Set(["url", "src", "image", "image-set", "cross-fade", "element", "expression", "paint"]);

/** A boost.json or a link's JSON, field by field: anyone can write one by hand. Unknown keys (a `js`) are dropped. */
export function parseBoost(wire: unknown): SharedBoost | null {
  if (!isRecord(wire) || typeof wire.v !== "number" || typeof wire.name !== "string" || typeof wire.host !== "string") return null;
  const out: SharedBoost = { v: wire.v, name: wire.name, host: siteHost(wire.host) };
  for (const key of ["about", "by", "preview", "font", "css"] as const) {
    if (wire[key] === undefined) continue;
    if (typeof wire[key] !== "string") return null;
    out[key] = wire[key] as string;
  }
  for (const key of ["hue", "strength", "contrast", "brightness", "saturation", "textScale"] as const) {
    if (wire[key] === undefined) continue;
    if (typeof wire[key] !== "number" || !Number.isFinite(wire[key])) return null;
    out[key] = wire[key] as number;
  }
  if (wire.invert !== undefined) {
    if (typeof wire.invert !== "boolean") return null;
    out.invert = wire.invert;
  }
  if (wire.textCase !== undefined) {
    if (typeof wire.textCase !== "string") return null;
    out.textCase = wire.textCase as SharedBoost["textCase"];
  }
  if (wire.zapped !== undefined) {
    if (!Array.isArray(wire.zapped) || !wire.zapped.every((s) => typeof s === "string")) return null;
    out.zapped = wire.zapped as string[];
  }
  return out;
}

export function siteHost(host: string) {
  const h = host.toLowerCase();
  return h.startsWith("www.") ? h.slice(4) : h;
}

/** Why the boost won't install, as Cra says it; empty when it will. */
export function problems(b: SharedBoost): string[] {
  const out: string[] = [];
  if (b.v !== boostLinkVersion) out.push(`Made by a newer Cra (format ${b.v}).`);
  const name = b.name.trim();
  if (!name) out.push("It has no name.");
  if ([...name].length > nameLimit) out.push(`Its name is longer than ${nameLimit} characters.`);
  if ([...(b.about ?? "")].length > aboutLimit) out.push(`Its description is longer than ${aboutLimit} characters.`);
  if (!isHost(b.host)) out.push(`“${b.host}” isn’t a site.`);
  if (b.by !== undefined && !/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(b.by)) out.push(`“${b.by}” isn’t a GitHub user name.`);
  if (b.preview !== undefined && !isWebURL(b.preview)) out.push("Its preview page isn’t a web address.");
  const range = (v: number | undefined, lo: number, hi: number, what: string) => {
    if (v !== undefined && (v < lo || v > hi)) out.push(`${what} is out of range.`);
  };
  range(b.hue, 0, 1, "The hue");
  range(b.strength, 0, 1, "The tint");
  range(b.contrast, 0, 100, "Contrast");
  range(b.brightness, 0, 100, "Brightness");
  range(b.saturation, 0, 100, "Saturation");
  range(b.textScale, 0.5, 3, "The text size");
  if (b.font !== undefined && !fonts.includes(b.font)) out.push(`“${b.font}” isn’t one of the editor’s fonts.`);
  if (b.textCase !== undefined && !textCases.includes(b.textCase)) out.push(`“${b.textCase}” isn’t a text case.`);
  if ((b.zapped?.length ?? 0) > zappedLimit) out.push(`It hides more than ${zappedLimit} things.`);
  for (const selector of b.zapped ?? []) {
    if (!selector.trim() || [...selector].length > 500 || /[{};<]/.test(selector) || selector.includes("/*")) out.push(`“${selector.slice(0, 40)}” isn’t a selector.`);
    else {
      const issue = fetchIssue(selector);
      if (issue) out.push(issue);
    }
  }
  if (b.css !== undefined) {
    if ([...b.css].length > cssLimit) out.push(`Its CSS is longer than ${cssLimit} characters.`);
    const issue = fetchIssue(b.css);
    if (issue) out.push(issue);
  }
  if (!out.length && !stylesheet(b)) out.push("It doesn’t change anything.");
  return out;
}

/** CraCore's SharedBoost.fetchIssue: CSS that could load or run something. */
export function fetchIssue(css: string): string | null {
  const lower = css.toLowerCase();
  for (let i = 0; i < lower.length; i++) {
    if (lower[i] !== "\\") continue;
    const next = lower[i + 1];
    if (next === undefined || !/^[!-/:-@[-`{-~]$/.test(next)) return "Its CSS escapes a letter or number (only punctuation may be escaped).";
  }
  for (const banned of ["@import", "javascript:", "-moz-binding", "behavior:", "behavior :"]) {
    if (lower.includes(banned)) return `Its CSS uses ${banned}, which can load or run something.`;
  }
  let name = "";
  for (const c of lower) {
    if (c === "(") {
      const bare = name.replace(/^-[a-z]+-/, "");
      if (fetchingFunctions.has(bare)) return `Its CSS uses ${name}(), which loads from the web.`;
      name = "";
    } else if (/[\p{L}\p{N}_-]/u.test(c)) name += c;
    else name = "";
  }
  return null;
}

/** The stylesheet Cra puts on the page (Boost.stylesheet(engineTints:)). `engineTints`: what Cra itself puts on
 * the page, its engine drawing the tint around images (#602), for "Show the CSS" (#704: the old filter, pasted into
 * a boost, tinted images again). Without it, the tint as a CSS filter, for the gallery's pictures. */
export function stylesheet(b: SharedBoost, { engineTints = false }: { engineTints?: boolean } = {}): string {
  const rules: string[] = [];
  const filters: string[] = [];
  const strength = b.strength ?? 0;
  const contrast = b.contrast ?? 50;
  const brightness = b.brightness ?? 50;
  const saturation = b.saturation ?? 50;
  if (b.invert) filters.push("invert(1) hue-rotate(180deg)");
  if (strength > 0 && !engineTints) {
    filters.push(`sepia(${fmt(strength)})`);
    filters.push(`hue-rotate(${fmt((b.hue ?? 0) * 360 - 38)}deg)`);
    filters.push(`saturate(${fmt(1 + strength * 2)})`);
  }
  // Under a tint the engine draws the sliders too; without one they reach as far as Arc's (cra#1857).
  if (!(strength > 0 && engineTints)) {
    if (contrast !== 50) filters.push(`contrast(${fmt(1 + (contrast / 100 - 0.5) * 2 * 0.27)})`);
    if (brightness !== 50) filters.push(`brightness(${fmt(1 + (brightness / 100 - 0.5) * 2 * 0.2)})`);
    if (saturation !== 50) filters.push(`saturate(${fmt(saturation / 50)})`);
  }
  if (filters.length) {
    rules.push(`html { filter: ${filters.join(" ")} !important; }`);
    if (b.invert) rules.push("img, video, picture, canvas, iframe, svg image { filter: invert(1) hue-rotate(180deg) !important; }");
  }
  if (b.font && fonts.includes(b.font)) rules.push(`body, body * { font-family: "${b.font}", sans-serif !important; }`);
  if ((b.textScale ?? 1) !== 1) rules.push(`html { zoom: ${fmt(b.textScale!)} !important; }`);
  if (b.textCase === "upper") rules.push("body, body * { text-transform: uppercase !important; }");
  if (b.textCase === "lower") rules.push("body, body * { text-transform: lowercase !important; }");
  if (b.textCase === "capitalize") rules.push("body, body * { text-transform: capitalize !important; }");
  if (b.zapped?.length) rules.push(b.zapped.join(", ") + " { display: none !important; }");
  if (b.css) rules.push(b.css);
  return rules.join("\n");
}

/** "Show the CSS": what Cra puts on the page, with a comment where its engine draws the tint instead (#704). */
export function shownStylesheet(b: SharedBoost): string {
  const css = stylesheet(b, { engineTints: true });
  if ((b.strength ?? 0) <= 0) return css;
  const note = "/* Tinted colours: Cra draws these itself, around the page's images, not with CSS. */";
  return css ? `${note}\n${css}` : note;
}

/** Swift's String(format: "%.3g") for the values a boost holds. */
function fmt(v: number) {
  return String(Number(v.toPrecision(3)));
}

/** What the boost does, in a few words, for a card. */
export function summary(b: SharedBoost): string[] {
  const out: string[] = [];
  if (b.zapped?.length) out.push(`Hides ${b.zapped.length} ${b.zapped.length === 1 ? "thing" : "things"}`);
  if (b.invert) out.push("Dark colours");
  else if ((b.strength ?? 0) > 0) out.push("Tinted colours");
  if ((b.contrast ?? 50) !== 50 || (b.brightness ?? 50) !== 50 || (b.saturation ?? 50) !== 50) out.push("Adjusted colours");
  if (b.font) out.push(`Set in ${b.font.replace(/^-apple-system$/, "San Francisco")}`);
  if ((b.textScale ?? 1) !== 1) out.push(`Text at ${Math.round((b.textScale ?? 1) * 100)}%`);
  if (b.textCase && b.textCase !== "none") out.push("Changed letter case");
  if (b.css?.trim()) out.push("Own CSS");
  return out;
}

// MARK: Links

/** The boost in `hash` (location.hash, with or without #), a whole share link or a cra-boost: address; null if none. */
export async function readBoostLink(text: string): Promise<SharedBoost | null> {
  let payload = text;
  if (payload.startsWith(linkPrefix)) payload = payload.slice(linkPrefix.length);
  else if (payload.toLowerCase().startsWith(installScheme + ":")) payload = payload.slice(installScheme.length + 1).replace(/^\/+/, "");
  else if (payload.startsWith("#")) payload = payload.slice(1);
  if (!payload || payload.length > 65_536) return null;
  try {
    return parseBoost(JSON.parse(await inflate(fromBase64Url(payload))));
  } catch {
    return null;
  }
}

/** The packed boost: what follows the # or `cra-boost:`. Keys sorted, defaults left out, as the app writes them. */
export async function boostPayload(b: SharedBoost): Promise<string> {
  const wire: Record<string, unknown> = {};
  for (const key of Object.keys(b).sort()) {
    const value = b[key as keyof SharedBoost];
    if (value !== undefined) wire[key] = value;
  }
  return toBase64Url(await deflate(JSON.stringify(wire)));
}

export const installURL = (payload: string) => `${installScheme}:${payload}`;
export const shareURL = (payload: string) => linkPrefix + payload;

/** GitHub's "new file" page with the boost filled in: for anyone without write access it forks and opens a pull request. */
export function gallerySubmitURL(repo: string, b: SharedBoost): string {
  const slug = gallerySlug(b);
  const file: Record<string, unknown> = { v: 1, name: b.name, host: b.host, about: b.about ?? "", by: b.by ?? "", preview: b.preview ?? `https://${b.host}/` };
  for (const key of ["hue", "strength", "invert", "contrast", "brightness", "saturation", "font", "textScale", "textCase", "zapped", "css"] as const) {
    if (b[key] !== undefined) file[key] = b[key];
  }
  const params = new URLSearchParams({
    filename: `${slug}/boost.json`,
    value: JSON.stringify(file, null, 2) + "\n",
    message: `Boosts: ${b.name} for ${b.host}`,
  });
  return `${repo}/new/main/boosts?${params}`;
}

/** youtube.com + "Hide Shorts" → youtube-hide-shorts. */
export function gallerySlug(b: SharedBoost): string {
  const site = b.host.split(".").filter((p) => !["com", "org", "net", "io", "co", "app", "dev"].includes(p)).join("-") || b.host;
  return `${site}-${b.name}`
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// MARK: Helpers

function isHost(host: string) {
  if (host.length > 253 || !host.includes(".") || host.startsWith(".") || host.endsWith(".") || host.startsWith("www.") || host !== host.toLowerCase()) return false;
  return host.split(".").every((label) => label.length > 0 && label.length <= 63 && !label.startsWith("-") && !label.endsWith("-") && /^[a-z0-9-]+$/.test(label));
}

function isWebURL(text: string) {
  try {
    const url = new URL(text);
    return (url.protocol === "https:" || url.protocol === "http:") && !!url.hostname;
  } catch {
    return false;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function fromBase64Url(text: string): Uint8Array<ArrayBuffer> {
  const base64 = text.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function deflate(text: string): Promise<Uint8Array> {
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function inflate(bytes: Uint8Array<ArrayBuffer>): Promise<string> {
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxJsonBytes) {
      await reader.cancel();
      throw new Error("boost link too large");
    }
    chunks.push(value);
  }
  const all = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    all.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(all);
}

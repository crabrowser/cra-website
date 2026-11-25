/**
 * Reads an easel shared from Cra (Share Easel…).
 *
 * The app puts the whole easel after the # of crabrowser.app/easel#…: JSON with its pictures in it
 * (shrunk JPEG or PNG, base64), deflated (raw DEFLATE), then base64url. Browsers never send the part
 * after # to a server, so this site stores and receives nothing about the easel; this file unpacks
 * it in the reader's browser. Open in Cra is the same payload after `cra-easel:`.
 *
 * Mirrors CraCore's EaselShareLink (Packages/CraCore/Sources/CraCore/EaselShareLink.swift) in the
 * app repo, checks included. Version 1 is a promise: links people already sent must keep opening, so
 * a change adds a new `v` and never changes what version 1 means.
 *
 *     {"v":1,"t":"Trip","i":[{"k":"text","f":[120,160,300,40],"s":"Hi","z":20},
 *                            {"k":"picture","f":[…],"m":0}],"m":["<base64 JPEG>"]}
 *
 * No imports, so `node --test` can run its test without Next.
 */

export type Rect = { x: number; y: number; width: number; height: number };
export type FontStyle = "standard" | "serif" | "wide" | "mono";
export type Palette = "vibrant" | "chill" | "theme";
export type Shade =
  | "black" | "gray" | "white" | "pink" | "red" | "yellow" | "lightGreen" | "darkGreen" | "lightBlue" | "darkBlue" | "purple";

type Common = { frame: Rect; color?: string; shade?: Shade; alt?: string };
export type EaselItem = Common &
  (
    | { kind: "text"; text: string; size: number; style: FontStyle; fixedWidth: boolean }
    | { kind: "rect" }
    | { kind: "ellipse" }
    | { kind: "arrow"; from: [number, number]; to: [number, number] }
    | { kind: "draw"; points: [number, number][] }
    | { kind: "picture"; picture: string }
    | { kind: "link"; url: string; host: string; title?: string; summary?: string; picture?: string; icon?: string }
    | { kind: "capture"; picture: string; url?: string; host?: string; title?: string }
  );

export type SharedEasel = {
  title: string;
  titleStyle: FontStyle;
  titleSize: number;
  palette: Palette;
  items: EaselItem[];
};

export const easelLinkVersion = 1;
export const linkPrefix = "https://crabrowser.app/easel#";
export const installScheme = "cra-easel";
export const maxItems = 2_000;
export const maxPoints = 5_000;
export const maxTextLength = 20_000;
export const titleLimit = 200;
const maxJsonBytes = 8_000_000;
const maxCoordinate = 1_000_000;
const styles: FontStyle[] = ["standard", "serif", "wide", "mono"];
const palettes: Palette[] = ["vibrant", "chill", "theme"];
const shades: Shade[] = ["black", "gray", "white", "pink", "red", "yellow", "lightGreen", "darkGreen", "lightBlue", "darkBlue", "purple"];

/** The easel in `text`: location.hash (with or without #), a whole share link or a cra-easel: address; null if none. */
export async function readEaselLink(text: string): Promise<SharedEasel | null> {
  const payload = payloadOf(text);
  if (!payload) return null;
  try {
    return parseEasel(JSON.parse(await inflate(fromBase64Url(payload))));
  } catch {
    return null;
  }
}

/** What follows the # or `cra-easel:`. */
export function payloadOf(text: string): string {
  if (text.startsWith(linkPrefix)) return text.slice(linkPrefix.length);
  if (text.toLowerCase().startsWith(installScheme + ":")) return text.slice(installScheme.length + 1).replace(/^\/+/, "");
  return text.startsWith("#") ? text.slice(1) : text;
}

export const installURL = (payload: string) => `${installScheme}:${payload}`;

/** Checks every field: anyone can write a link by hand. Only web pages, JPEGs and PNGs come out. */
export function parseEasel(wire: unknown): SharedEasel | null {
  if (!isRecord(wire) || wire.v !== easelLinkVersion || !Array.isArray(wire.i)) return null;
  const blobs = Array.isArray(wire.m) ? wire.m.map((m) => (typeof m === "string" ? pictureURL(m) : null)) : [];
  const picture = (i: unknown) => (typeof i === "number" && Number.isInteger(i) && i >= 0 && i < blobs.length ? blobs[i] ?? undefined : undefined);
  const items = wire.i.slice(0, maxItems).flatMap((w): EaselItem[] => {
    if (!isRecord(w)) return [];
    const frame = rect(w.f);
    if (!frame) return [];
    const common: Common = { frame };
    const color = typeof w.c === "string" ? hexColor(w.c) : null;
    if (color) common.color = color;
    if (typeof w.sh === "string" && shades.includes(w.sh as Shade)) common.shade = w.sh as Shade;
    const alt = clip(w.alt, 1_000);
    if (alt) common.alt = alt;
    switch (w.k) {
      case "text": {
        if (typeof w.s !== "string" || typeof w.z !== "number" || !Number.isFinite(w.z) || w.z < 4 || w.z > 400) return [];
        const style = typeof w.st === "string" && styles.includes(w.st as FontStyle) ? (w.st as FontStyle) : "standard";
        return [{ ...common, kind: "text", text: w.s.slice(0, maxTextLength), size: w.z, style, fixedWidth: w.fw === true }];
      }
      case "rect":
        return [{ ...common, kind: "rect" }];
      case "ellipse":
        return [{ ...common, kind: "ellipse" }];
      case "arrow": {
        const a = w.a;
        if (!Array.isArray(a) || a.length !== 4 || !a.every(isCoordinate)) return [];
        return [{ ...common, kind: "arrow", from: [a[0], a[1]], to: [a[2], a[3]] }];
      }
      case "draw": {
        const p = w.pts;
        if (!Array.isArray(p) || p.length < 2 || p.length % 2 !== 0 || p.length > maxPoints * 2 || !p.every(isCoordinate)) return [];
        const points: [number, number][] = [];
        for (let i = 0; i < p.length; i += 2) points.push([p[i], p[i + 1]]);
        return [{ ...common, kind: "draw", points }];
      }
      case "picture": {
        const pic = picture(w.m);
        return pic ? [{ ...common, kind: "picture", picture: pic }] : [];
      }
      case "link": {
        const url = typeof w.u === "string" ? webURL(w.u) : null;
        if (!url) return [];
        const out: EaselItem = { ...common, kind: "link", url: url.href, host: host(url) };
        const title = clip(w.ti), summary = clip(w.su, 1_000), pic = picture(w.m), icon = picture(w.ic);
        if (title) out.title = title;
        if (summary) out.summary = summary;
        if (pic) out.picture = pic;
        if (icon) out.icon = icon;
        return [out];
      }
      case "capture": {
        const pic = picture(w.m);
        if (!pic) return [];
        const url = typeof w.u === "string" ? webURL(w.u) : null;
        // A capture from a page that isn't on the web is just its picture, as in the app.
        if (!url) return [{ ...common, kind: "picture", picture: pic }];
        const out: EaselItem = { ...common, kind: "capture", picture: pic, url: url.href, host: host(url) };
        const title = clip(w.ti);
        if (title) out.title = title;
        return [out];
      }
      default:
        return [];
    }
  });
  if (!items.length) return null;
  const size = typeof wire.tz === "number" && Number.isFinite(wire.tz) && wire.tz >= 6 && wire.tz <= 400 ? wire.tz : 34;
  return {
    title: clip(wire.t) ?? "Untitled Easel",
    titleStyle: typeof wire.ts === "string" && styles.includes(wire.ts as FontStyle) ? (wire.ts as FontStyle) : "standard",
    titleSize: size,
    palette: typeof wire.p === "string" && palettes.includes(wire.p as Palette) ? (wire.p as Palette) : "vibrant",
    items,
  };
}

// MARK: Colours, as CraCore's Easel.hex (the canvas is dark, so black and white swap)

export function shadeHex(shade: Shade, palette: Palette): string {
  const vibrant = palette !== "chill";
  switch (shade) {
    case "black": return "#FFFFFF";
    case "white": return "#000000";
    case "gray": return "#BBBBBB";
    case "pink": return vibrant ? "#FF994E" : "#F2C2AC";
    case "red": return vibrant ? "#F53714" : "#D74807";
    case "yellow": return vibrant ? "#FFD335" : "#C2A12A";
    case "lightGreen": return vibrant ? "#34E895" : "#D0D87F";
    case "darkGreen": return vibrant ? "#107A00" : "#1D5914";
    case "lightBlue": return vibrant ? "#00C7F3" : "#55A2BD";
    case "darkBlue": return "#3139FB";
    case "purple": return vibrant ? "#C0009F" : "#A6729D";
  }
}

/** The shade a shape takes before one is picked (Arc's DEFAULT_SHAPE_COLORS). */
export function defaultShade(kind: EaselItem["kind"]): Shade | null {
  switch (kind) {
    case "rect": return "lightGreen";
    case "ellipse": return "red";
    case "arrow": return "lightBlue";
    case "draw": return "black";
    default: return null;
  }
}

/** The canvas's ink: white at 92 %, Cra's text colour. */
export const ink = "rgba(255,255,255,0.92)";

/** An item's colour: its shade in the palette, an older easel's #RRGGBB, else the default (as the app's color(of:)). */
export function colorOf(item: EaselItem, palette: Palette): string {
  const shade = item.shade ?? (item.color ? null : defaultShade(item.kind));
  if (shade) return shadeHex(shade, palette);
  return item.color ?? ink;
}

/** The box round everything on the easel. */
export function bounds(items: EaselItem[]): Rect {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const { frame: f } of items) {
    minX = Math.min(minX, f.x);
    minY = Math.min(minY, f.y);
    maxX = Math.max(maxX, f.x + f.width);
    maxY = Math.max(maxY, f.y + f.height);
  }
  return { x: minX, y: minY, width: Math.max(1, maxX - minX), height: Math.max(1, maxY - minY) };
}

// MARK: Helpers

function rect(f: unknown): Rect | null {
  if (!Array.isArray(f) || f.length !== 4 || !f.every(isCoordinate) || f[2] < 0 || f[3] < 0) return null;
  return { x: f[0], y: f[1], width: f[2], height: f[3] };
}

function isCoordinate(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= maxCoordinate;
}

function hexColor(text: string): string | null {
  const t = text.toUpperCase();
  return /^#[0-9A-F]{6}$/.test(t) ? t : null;
}

/** A data: URL for a JPEG or PNG, by its first bytes; anything else is null. */
function pictureURL(base64: string): string | null {
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) return null;
  if (base64.startsWith("/9j/")) return `data:image/jpeg;base64,${base64}`;
  if (base64.startsWith("iVBORw0KGgo")) return `data:image/png;base64,${base64}`;
  return null;
}

function webURL(text: string): URL | null {
  try {
    const url = new URL(text);
    return (url.protocol === "https:" || url.protocol === "http:") && url.hostname ? url : null;
  } catch {
    return null;
  }
}

const host = (url: URL) => url.hostname.replace(/^www\./, "");

function clip(text: unknown, limit = titleLimit): string | null {
  if (typeof text !== "string") return null;
  const trimmed = text.trim();
  if (!trimmed) return null;
  const chars = Array.from(trimmed);
  return chars.length > limit ? chars.slice(0, limit - 1).join("") + "…" : trimmed;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function fromBase64Url(text: string): Uint8Array<ArrayBuffer> {
  const base64 = text.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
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
      throw new Error("easel link too large");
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

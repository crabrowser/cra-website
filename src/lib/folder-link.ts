/**
 * Reads a folder shared from Cra (Share Folder… on a sidebar folder, cra GitHub #357).
 *
 * The app puts the whole folder after the # of crabrowser.app/folder#…: JSON, deflated (raw
 * DEFLATE), then base64url. Browsers never send the part after # to a server, so this site stores
 * and receives nothing about the folder; this file unpacks it in the reader's browser.
 *
 * Mirrors CraCore's FolderShareLink (Packages/CraCore/Sources/CraCore/FolderShareLink.swift) in the
 * app repo. Version 1 is a promise: links people already sent must keep opening, so a change adds
 * a new `v` and never changes what version 1 means.
 *
 *     {"v":1,"t":"Trip","i":[{"t":"Flights","u":"https://…"},{"t":"Hotels","i":[…]}]}
 *
 * No imports, so `node --test` can run its test without Next.
 */

export type FolderNode =
  | { kind: "link"; title: string; url: string; host: string }
  | { kind: "folder"; title: string; items: FolderNode[] };

export type SharedFolder = { title: string; items: FolderNode[] };

export const folderLinkVersion = 1;
/** As in the app: names past this are cut. */
export const titleLimit = 120;
/** A hand-made link can't make the page unpack more than this. */
const maxJsonBytes = 1_000_000;

/** The folder in `hash` (location.hash, with or without the #), or null if there is none. */
export async function readFolderLink(hash: string): Promise<SharedFolder | null> {
  const payload = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!payload) return null;
  try {
    const json = await inflate(fromBase64Url(payload));
    return parseFolder(JSON.parse(json));
  } catch {
    return null;
  }
}

/** Checks every field: anyone can write a link by hand. Only web pages come out. */
export function parseFolder(wire: unknown): SharedFolder | null {
  if (!isRecord(wire) || wire.v !== folderLinkVersion || !Array.isArray(wire.i)) return null;
  const folder = { title: clip(wire.t) ?? "Folder", items: nodes(wire.i) };
  return linkCount(folder.items) > 0 ? folder : null;
}

export function linkCount(items: FolderNode[]): number {
  return items.reduce((n, node) => n + (node.kind === "link" ? 1 : linkCount(node.items)), 0);
}

/** Every link, subfolders included, in the order the folder shows them. */
export function allLinks(items: FolderNode[]): Extract<FolderNode, { kind: "link" }>[] {
  return items.flatMap((node) => (node.kind === "link" ? [node] : allLinks(node.items)));
}

function nodes(list: unknown[]): FolderNode[] {
  return list.flatMap((wire): FolderNode[] => {
    if (!isRecord(wire)) return [];
    if (Array.isArray(wire.i)) {
      const items = nodes(wire.i);
      return items.length ? [{ kind: "folder", title: clip(wire.t) ?? "Folder", items }] : [];
    }
    const url = typeof wire.u === "string" ? webURL(wire.u) : null;
    if (!url) return [];
    const host = url.hostname.replace(/^www\./, "");
    return [{ kind: "link", title: clip(wire.t) ?? host, url: url.href, host }];
  });
}

function webURL(text: string): URL | null {
  try {
    const url = new URL(text);
    return (url.protocol === "https:" || url.protocol === "http:") && url.hostname ? url : null;
  } catch {
    return null;
  }
}

function clip(text: unknown): string | null {
  if (typeof text !== "string") return null;
  const chars = Array.from(text.trim());
  if (!chars.length) return null;
  return chars.length > titleLimit ? chars.slice(0, titleLimit - 1).join("") + "…" : chars.join("");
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
      throw new Error("folder link too large");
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

// What the Cra app may post to /api/stats and /api/crash (Settings ▸ Privacy ▸ Data in the app,
// CraCore's Sharing.swift). Anything else is refused, so a report can't carry more than the
// privacy page says, even from a modified copy of the app.

const UUID = /^[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}$/i;
const BUCKETS = new Set(["0", "1", "2–3", "4–5", "6–10", "11–20", "21–50", "51–100", "101+"]);
const SETTING_KEY = /^[A-Za-z]{1,40}$/;
const SETTING_VALUE = /^[A-Za-z0-9_+-]{1,40}$/;
const VERSION = /^[0-9]+\.[0-9]+\.[0-9]+(-[a-z0-9.]+)?$/;

export type UsageStats = {
  id: string;
  version: string;
  build: string;
  macOS: string;
  arch: "arm64" | "x86_64";
  memoryGB: number;
  spaces: string;
  profiles: string;
  tabs: string;
  extensions: string;
  settings: Record<string, string>;
};

const STATS_KEYS = ["id", "version", "build", "macOS", "arch", "memoryGB", "spaces", "profiles", "tabs", "extensions", "settings"];

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export function parseStats(json: unknown): UsageStats | null {
  if (!isObject(json)) return null;
  const keys = Object.keys(json);
  if (keys.length !== STATS_KEYS.length || !STATS_KEYS.every((k) => keys.includes(k))) return null;
  const s = json as Record<string, unknown>;
  if (typeof s.id !== "string" || !UUID.test(s.id)) return null;
  if (typeof s.version !== "string" || !VERSION.test(s.version)) return null;
  if (typeof s.build !== "string" || !/^[0-9]{1,14}$/.test(s.build)) return null;
  if (typeof s.macOS !== "string" || !/^[0-9]{2}\.[0-9]{1,2}$/.test(s.macOS)) return null;
  if (s.arch !== "arm64" && s.arch !== "x86_64") return null;
  if (typeof s.memoryGB !== "number" || !Number.isInteger(s.memoryGB) || s.memoryGB < 1 || s.memoryGB > 1024) return null;
  for (const k of ["spaces", "profiles", "tabs", "extensions"]) {
    if (typeof s[k] !== "string" || !BUCKETS.has(s[k] as string)) return null;
  }
  if (!isObject(s.settings)) return null;
  const settings = Object.entries(s.settings);
  if (settings.length > 80) return null;
  for (const [k, v] of settings) {
    if (!SETTING_KEY.test(k) || typeof v !== "string" || !SETTING_VALUE.test(v)) return null;
  }
  return s as UsageStats;
}

export type CrashReport = {
  id: string;
  version: string;
  process: string;
  exception: string;
  signal: string;
  text: string;
};

/**
 * The daily check-in every released Cra sends (CraCore's InstallCheckIn): the install id, made once
 * on that Mac, the version and the chip. Exactly those three, so it can't carry more than the
 * privacy page says.
 */
export type CheckIn = { id: string; version: string; arch: "arm64" | "x86_64" };

export function parseCheckIn(json: unknown): CheckIn | null {
  if (!isObject(json)) return null;
  if (Object.keys(json).sort().join(",") !== "arch,id,version") return null;
  const c = json as Record<string, unknown>;
  if (typeof c.id !== "string" || !UUID.test(c.id)) return null;
  if (typeof c.version !== "string" || !VERSION.test(c.version)) return null;
  if (c.arch !== "arm64" && c.arch !== "x86_64") return null;
  return { id: c.id.toUpperCase(), version: c.version, arch: c.arch };
}

/** A check-in as Phantom's dashboard shows it. */
export function readableCheckIn(checkIn: CheckIn): Record<string, unknown> {
  return { Version: checkIn.version, Chip: checkIn.arch === "arm64" ? "Apple silicon" : "Intel" };
}

/** A crash report as CraCore's CrashReports.reduce writes it: id, header and body, and no paths. */
export function parseCrash(text: string): CrashReport | null {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isObject(json)) return null;
  const keys = Object.keys(json).sort().join(",");
  if (keys !== "body,header,id") return null;
  const { id, header, body } = json as { id: unknown; header: unknown; body: unknown };
  if (typeof id !== "string" || !UUID.test(id) || !isObject(header) || !isObject(body)) return null;
  if (typeof header.app_name !== "string" || !/^Cra( Helper.*)?$/.test(header.app_name)) return null;
  // The app drops every path and the home folder; a report that still has one isn't from Cra.
  if (/\/Users\/|"path"|crashReporterKey|sleepWakeUUID|bootSessionUUID/.test(text)) return null;
  const exception = isObject(body.exception) ? body.exception : {};
  return {
    id,
    version: typeof header.app_version === "string" ? header.app_version.slice(0, 40) : "",
    process: header.app_name,
    exception: typeof exception.type === "string" ? exception.type.slice(0, 60) : "",
    signal: typeof exception.signal === "string" ? exception.signal.slice(0, 20) : "",
    text,
  };
}

/**
 * The report as Phantom's dashboard shows it: readable fields in the order its card lists them
 * (Version, Chip, macOS, Memory, then the ranges), and the changed settings last, left out when
 * none changed.
 */
export function readable(stats: UsageStats): Record<string, unknown> {
  return {
    Version: stats.version,
    Chip: stats.arch === "arm64" ? "Apple silicon" : "Intel",
    macOS: `macOS ${stats.macOS}`,
    Memory: `${stats.memoryGB} GB`,
    Tabs: stats.tabs,
    Spaces: stats.spaces,
    Profiles: stats.profiles,
    Extensions: stats.extensions,
    Build: stats.build,
    ...(Object.keys(stats.settings).length ? { "Changed settings": stats.settings } : {}),
  };
}

/**
 * One event in a Phantom site, from this server: no IP and no browser. `id` is the visitor: a new
 * one per usage report (the "Cra app" site, PHANTOM_APP_WEBSITE_ID), the Mac's install id per
 * check-in (the "Cra installs" site, PHANTOM_INSTALLS_WEBSITE_ID), so that site's visitors are users.
 */
export async function phantomEvent(
  id: string,
  name: string,
  data: Record<string, unknown>,
  site: { website: string | undefined; path: string } = { website: process.env.PHANTOM_APP_WEBSITE_ID, path: "stats" },
): Promise<boolean> {
  const host = process.env.NEXT_PUBLIC_PHANTOM_HOST;
  const key = process.env.PHANTOM_INGEST_KEY;
  const website = site.website;
  if (!host || !key || !website) return false;
  const res = await fetch(`${host}/api/collect`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ type: "server-event", payload: { website, id, name: name.slice(0, 50), url: `https://app.crabrowser.app/${site.path}`, data } }),
  });
  return res.ok;
}

/** The body as text, or null when it is longer than `max` bytes. */
export async function readCapped(request: Request, max: number): Promise<string | null> {
  const declared = Number(request.headers.get("content-length") ?? NaN);
  if (Number.isFinite(declared) && declared > max) return null;
  const text = await request.text();
  return new TextEncoder().encode(text).length > max ? null : text;
}

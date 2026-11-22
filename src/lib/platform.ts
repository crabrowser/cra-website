/**
 * Which kind of device a visitor is on, read from the browser's own user agent in the visitor's
 * browser. Nothing is stored or sent: it only picks which download button to show.
 *
 * Only a Mac can install Cra. Anything unrecognised counts as a Mac, so the download button is
 * the fallback, as it was before this existed.
 */
export type Platform = "mac" | "iphone" | "ipad" | "android" | "windows" | "linux";

export function detectPlatform(userAgent: string, maxTouchPoints = 0): Platform {
  if (/iPhone|iPod/.test(userAgent)) return "iphone";
  if (/iPad/.test(userAgent)) return "ipad";
  // Android before Linux: every Android user agent also says Linux.
  if (/Android/.test(userAgent)) return "android";
  // iPadOS Safari asks for desktop sites as a Mac; only the touch screen gives it away.
  if (/Macintosh/.test(userAgent)) return maxTouchPoints > 1 ? "ipad" : "mac";
  if (/Windows/.test(userAgent)) return "windows";
  // ChromeOS can't run Cra either, so it gets the same answer as Linux.
  if (/Linux|X11|CrOS/.test(userAgent)) return "linux";
  return "mac";
}

/** A phone or tablet, where sending the link to a Mac is the useful thing to offer. */
export function isHandheld(platform: Platform) {
  return platform === "iphone" || platform === "ipad" || platform === "android";
}

import { site } from "@/content/site";
import { currentMacChip, macBuild } from "@/lib/mac-build";
import { detectPlatform } from "@/lib/platform";
import { withVariants } from "@/lib/ab-tests";
import { sectionOnScreen } from "@/lib/track";

/** Where every download button lands: the install guide. */
export const thanksPath = "/download/thanks";

const flag = "cra:fromDownload";

/**
 * Starts the DMG download, the Intel one where the browser says the Mac is Intel: click a temporary link to the file
 * (GitHub serves it as an attachment, so the page stays put), remember that a
 * download started, then move to the install guide. Visitors on anything but a
 * Mac (an iPad asking for the desktop site included) go to the download page instead, which
 * says what Cra runs on.
 */
export function startDownload(navigate: (path: string) => void, from: string, place: string) {
  if (detectPlatform(navigator.userAgent, navigator.maxTouchPoints) !== "mac") {
    navigate("/download");
    return;
  }
  trackDownload(from, place);
  const build = macBuild(currentMacChip());
  const link = document.createElement("a");
  link.href = site[build.link];
  link.download = build.file;
  document.body.append(link);
  link.click();
  link.remove();
  try {
    sessionStorage.setItem(flag, String(Date.now()));
  } catch {
    // Storage blocked: the guide shows its manual download link instead.
  }
  setTimeout(() => navigate(thanksPath), 100);
}

/**
 * The download event: `from` as before ("button" or "guide", or "intel-link" for IntelLink), `place` the button that was pressed (DownloadButton's
 * `place`), `at` the home page section on screen then, and each A/B test's side.
 */
export function trackDownload(from: string, place: string) {
  const at = sectionOnScreen();
  window.phantomAnalytics?.track("download_dmg", withVariants(at ? { from, place, at } : { from, place }));
}

export type DownloadState = "started" | "direct";

let snapshot: { raw: string | null; state: DownloadState } | undefined;

/**
 * Whether the guide was reached from a download button in the last minute, for
 * useSyncExternalStore: the flag is a timestamp, so a reload or a shared link a
 * minute later no longer claims a download is running. Cached per flag value so
 * repeated reads within a render agree.
 */
export function downloadState(): DownloadState {
  let raw: string | null = null;
  try {
    raw = sessionStorage.getItem(flag);
  } catch {
    // Storage blocked: treat as a direct visit.
  }
  if (snapshot?.raw !== raw) {
    snapshot = { raw, state: raw && Date.now() - Number(raw) < 60_000 ? "started" : "direct" };
  }
  return snapshot.state;
}

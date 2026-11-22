"use client";

import { useSyncExternalStore } from "react";
import { site, thanks } from "@/content/site";
import { downloadState } from "@/lib/download";
import { withArcVariant } from "@/lib/arc-variant";

const subscribe = () => () => {};

/**
 * The grey pill above the install guide. After a download button it says the
 * download is under way, as Dia's does; on a direct visit it offers the file.
 * Renders nothing until the client knows which, so it never flashes the wrong one.
 */
export function DownloadNotice() {
  const state = useSyncExternalStore(subscribe, downloadState, () => null);

  const link = (label: string) => (
    <a href={site.dmgUrl} onClick={() => window.phantomAnalytics?.track("download_dmg", withArcVariant({ from: "guide" }))} className="text-black transition-opacity hover:opacity-60">
      {label}
    </a>
  );

  return (
    <p aria-live="polite" className="flex min-h-[32px] items-center justify-center">
      {state ? (
        <span className="rounded-full bg-black/[0.06] px-[20px] py-[6px] text-center text-[14px] leading-[20px] text-black/50 md:text-[15px]">
          {state === "started" ? (
            <>
              {thanks.notice.started} {link("here")} to download {site.name} manually.
            </>
          ) : (
            <>
              {thanks.notice.direct} {link("Download Cra.dmg")}
            </>
          )}
        </span>
      ) : null}
    </p>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { IntelLink } from "@/components/site/intel-link";
import { useMacChip } from "@/components/site/platform-cta";
import { site, thanks } from "@/content/site";
import { downloadState, trackDownload } from "@/lib/download";
import { macBuild } from "@/lib/mac-build";

const subscribe = () => () => {};

/**
 * The grey pill above the install guide. After a download button it says the
 * download is under way; on a direct visit it offers the file. The Intel build is linked under it either way.
 * Renders nothing until the client knows which, so it never flashes the wrong one.
 */
export function DownloadNotice() {
  const state = useSyncExternalStore(subscribe, downloadState, () => null);
  const build = macBuild(useMacChip());

  const link = (label: string) => (
    <a href={site[build.link]} onClick={() => trackDownload("guide", "thanks-link")} className="text-black transition-opacity hover:opacity-60">
      {label}
    </a>
  );

  return (
    <p aria-live="polite" className="flex min-h-[64px] flex-col items-center gap-[12px]">
      {state ? (
        <span className="rounded-full bg-black/[0.06] px-[20px] py-[6px] text-center text-[14px] leading-[20px] text-black/50 md:text-[15px]">
          {state === "started" ? (
            <>
              {thanks.notice.started} {link("here")} to download {site.name} manually.
            </>
          ) : (
            <>
              {thanks.notice.direct} {link(`Download ${build.file}`)}
            </>
          )}
        </span>
      ) : null}
      {state ? <IntelLink place="thanks" className="text-[14px] leading-[20px] text-black/50 underline underline-offset-4 hover:text-black/80" /> : null}
    </p>
  );
}

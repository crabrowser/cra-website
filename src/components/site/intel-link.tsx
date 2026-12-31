"use client";

import { download, site } from "@/content/site";
import { trackDownload } from "@/lib/download";

/**
 * "On an Intel Mac? Download Cra for Intel", for the pages whose main link may be the Apple silicon build:
 * Safari and Firefox don't say which chip a Mac has (lib/mac-build.ts).
 */
export function IntelLink({ place, className }: { place: string; className?: string }) {
  return (
    <a href={site.dmgIntelUrl} onClick={() => trackDownload("intel-link", place)} className={className}>
      {download.intel}
    </a>
  );
}

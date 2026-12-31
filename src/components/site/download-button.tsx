"use client";

import { useRouter } from "next/navigation";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero, site } from "@/content/site";
import { startDownload, thanksPath } from "@/lib/download";
import { IntelLink } from "@/components/site/intel-link";
import { OtherDeviceButton, useMacChip, usePlatform } from "@/components/site/platform-cta";
import { formatStars, useStars } from "@/components/site/community-links";
import { cn } from "cn";
import type { CSSProperties } from "react";

type DownloadButtonProps = {
  /** Which button this is, for the download event's `place` field: "dock", "closing", "download-page"… */
  place: string;
  label?: string;
  className?: string;
  /** The down arrow after the label; the download page leaves it off. */
  arrow?: boolean;
  /** Show the "Available for macOS…" line under the button. */
  withNote?: boolean;
  noteClassName?: string;
  noteStyle?: CSSProperties;
  /**
   * "Free and open source · ★ <stars> on GitHub" above the requirements, on the home page's pills (dock, closing).
   * It won the "trust" A/B test (7–14 Dec 2026), so Victor kept it.
   */
  trustLine?: boolean;
  /** The Intel build's link after the requirements: on their line on a wide window, on its own below that. */
  intelLink?: boolean;
};

/**
 * The black pill call to action: 50px tall, full width up to 443px, arrow on
 * the right. Used in the hero dock and the closing band. A click starts the
 * DMG download and opens the install guide; without JavaScript the link still
 * reaches the guide, which has a manual download link. On a device that can't run Cra it
 * becomes OtherDeviceButton after hydration; the server always renders the Mac pill.
 */
export function DownloadButton({
  place,
  label = "Download Cra for free",
  className,
  arrow = true,
  withNote = false,
  noteClassName,
  noteStyle,
  trustLine = false,
  intelLink = false,
}: DownloadButtonProps) {
  const router = useRouter();
  const platform = usePlatform();
  // Asks for the chip as the page loads, so startDownload has the answer by the time of a click.
  useMacChip();
  const stars = useStars();
  if (platform !== "mac") {
    return (
      <OtherDeviceButton
        platform={platform}
        place={place}
        className={className}
        withNote={withNote}
        noteClassName={noteClassName}
        noteStyle={noteStyle}
      />
    );
  }

  const button = (
    <Button
      render={
        <a
          href={thanksPath}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            startDownload(router.push, "button", place);
          }}
        />
      }
      nativeButton={false}
      className={cn(
        "h-[50px] w-full max-w-[443px] gap-3 rounded-full bg-black px-6 text-[18px] font-normal text-white transition-colors hover:bg-[#424242]",
        className,
      )}
    >
      {label}
      {arrow ? <ArrowDown data-icon="inline-end" className="size-[18px]" strokeWidth={2} /> : null}
    </Button>
  );

  if (!withNote) return button;

  return (
    <div className="flex w-full flex-col items-center gap-[18px] px-6">
      {button}
      <p className={cn("text-center text-[14px] leading-[1.2] text-black/50", noteClassName)} style={noteStyle}>
        {trustLine && (
          <span className="-mt-[8px] mb-[3px] block text-black/70">
            {hero.trustLine}
            {stars !== null && <> · ★ {formatStars(stars)} on GitHub</>}
          </span>
        )}
        {site.requirements}
        {intelLink && <> <IntelLink place={place} className="mt-[4px] block underline underline-offset-4 hover:text-black/80 lg:mt-0 lg:ml-[6px] lg:inline" /></>}
      </p>
    </div>
  );
}

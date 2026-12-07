"use client";

import { useRouter } from "next/navigation";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero, site } from "@/content/site";
import { startDownload, thanksPath } from "@/lib/download";
import { OtherDeviceButton, usePlatform } from "@/components/site/platform-cta";
import { AbTest } from "@/components/site/ab-test";
import { formatStars, useStars } from "@/components/site/community-links";
import { cn } from "cn";
import type { CSSProperties } from "react";

type DownloadButtonProps = {
  /** Which button this is, for the download event's `place` field: "dock", "closing", "download-page"… */
  place: string;
  label?: string;
  className?: string;
  /** The down arrow after the label; Dia's download page leaves it off. */
  arrow?: boolean;
  /** Show the "Available for macOS…" line under the button. */
  withNote?: boolean;
  noteClassName?: string;
  noteStyle?: CSSProperties;
  /**
   * The home page's pills (dock, closing) run the "button" and "trust" A/B tests (lib/ab-tests.ts): the label
   * becomes side a or b of "button" and the note side a or b of "trust". Unique per pill on the page.
   */
  abTestId?: string;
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
  abTestId,
}: DownloadButtonProps) {
  const router = useRouter();
  const platform = usePlatform();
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
      {abTestId ? <AbTest test="button" id={`ab-button-${abTestId}`} as="span" a={label} b={hero.ctaTest} /> : label}
      {arrow ? <ArrowDown data-icon="inline-end" className="size-[18px]" strokeWidth={2} /> : null}
    </Button>
  );

  if (!withNote) return button;

  return (
    <div className="flex w-full flex-col items-center gap-[18px] px-6">
      {button}
      <p className={cn("text-center text-[14px] leading-[1.2] text-black/50", noteClassName)} style={noteStyle}>
        {abTestId ? (
          <AbTest
            test="trust"
            id={`ab-trust-${abTestId}`}
            as="span"
            a={site.requirements}
            b={
              <>
                <span className="-mt-[8px] mb-[3px] block text-black/70">
                  {hero.trustLine}
                  {stars !== null && <> · ★ {formatStars(stars)} on GitHub</>}
                </span>
                {site.requirements}
              </>
            }
          />
        ) : (
          site.requirements
        )}
      </p>
    </div>
  );
}

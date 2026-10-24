import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "cn";
import type { CSSProperties } from "react";

type DownloadButtonProps = {
  label?: string;
  className?: string;
  /** Show the "Available for macOS…" line under the button. */
  withNote?: boolean;
  noteClassName?: string;
  noteStyle?: CSSProperties;
};

/**
 * The black pill call to action: 50px tall, full width up to 443px, arrow on
 * the right. Used in the hero dock and the closing band.
 */
export function DownloadButton({
  label = "Download Cra for free",
  className,
  withNote = false,
  noteClassName,
  noteStyle,
}: DownloadButtonProps) {
  const button = (
    <Button
      render={<Link href={site.downloadUrl} />}
      nativeButton={false}
      className={cn(
        "h-[50px] w-full max-w-[443px] gap-3 rounded-full bg-black px-6 text-[18px] font-normal text-white transition-colors hover:bg-[#424242]",
        className,
      )}
    >
      {label}
      <ArrowDown data-icon="inline-end" className="size-[18px]" strokeWidth={2} />
    </Button>
  );

  if (!withNote) return button;

  return (
    <div className="flex w-full flex-col items-center gap-[18px] px-6">
      {button}
      <p className={cn("text-center text-[14px] leading-[1.2] text-black/50", noteClassName)} style={noteStyle}>
        {site.requirements}
      </p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Check, Link2, Share } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePlatform } from "@/components/site/platform-cta";
import { isHandheld } from "@/lib/platform";
import { track } from "@/lib/track";
import { shareArc } from "@/content/site";
import { cn } from "cn";

/**
 * "Know someone who misses Arc? Send them crabrowser.app/move-from-arc" with a button that copies the link, or
 * opens the share sheet on a phone. `place` tells Phantom where it was used (a `share_arc` event).
 */
export function ShareArc({ place, className }: { place: string; className?: string }) {
  const handheld = isHandheld(usePlatform());
  const [copied, setCopied] = useState(false);
  const send = async () => {
    const { url, shareTitle: title, shareText: text } = shareArc;
    if (handheld && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        track("share_arc", { place, how: "share" });
      } catch {
        // Closing the share sheet is a choice, not a failure.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return; // No clipboard: the address is on screen to copy by hand.
    }
    track("share_arc", { place, how: "copy" });
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  const Icon = copied ? Check : handheld ? Share : Link2;
  return (
    <p className={cn("flex flex-wrap items-center gap-x-[8px] gap-y-[8px]", className)}>
      <span>
        {shareArc.lead}{" "}
        <a href={shareArc.url} className="underline decoration-black/30 underline-offset-[3px] hover:decoration-current">
          {shareArc.display}
        </a>
      </span>
      <Button type="button" variant="outline" size="sm" onClick={send} aria-live="polite" className="rounded-full border-black/15 bg-white/70 px-[12px] text-black/75">
        <Icon aria-hidden />
        {copied ? shareArc.copied : handheld ? shareArc.share : shareArc.copy}
      </Button>
    </p>
  );
}

"use client";

import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { detectPlatform, isHandheld, type Platform } from "@/lib/platform";
import { iphone, otherDevices } from "@/content/site";
import { cn } from "cn";

const noSubscription = () => () => {};

/**
 * The visitor's platform, read from the browser after hydration. The server, and the first
 * render in the browser, always say "mac", so the page hydrates with the Download button and
 * swaps it on a phone or a PC right after. Nothing is stored or sent anywhere.
 */
export function usePlatform(): Platform {
  return useSyncExternalStore(
    noSubscription,
    () => detectPlatform(navigator.userAgent, navigator.maxTouchPoints),
    () => "mac",
  );
}

type SendState = "idle" | "copied" | "failed";

/**
 * Hands the download page's address to the system share sheet on a phone (AirDrop, Messages,
 * mail to yourself), or copies it where there is none. `mode="copy"` skips the share sheet, for
 * a Windows or Linux computer where the link has to travel some other way anyway.
 */
export function useSendToMac(mode: "share" | "copy") {
  const [state, setState] = useState<SendState>("idle");
  const send = async () => {
    const { shareUrl: url, shareTitle: title, shareText: text } = otherDevices;
    if (mode === "share" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        // Closing the share sheet is a choice, not a failure.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    let copied = false;
    try {
      await navigator.clipboard.writeText(url);
      copied = true;
    } catch {
      // No clipboard (an old browser, or permission refused): show the address to type instead.
    }
    setState(copied ? "copied" : "failed");
    setTimeout(() => setState("idle"), copied ? 2500 : 10_000);
  };
  return { state, send };
}

function sendLabel(state: SendState, idle: string) {
  return state === "copied" ? otherDevices.copied : state === "failed" ? otherDevices.copyFallback : idle;
}

/** The iPhone app's beta: TestFlight while it takes testers, else the /iphone page that says when. */
export const iphoneHref = iphone.isOpen ? iphone.testflightUrl : "/iphone";

type OtherDeviceButtonProps = {
  platform: Exclude<Platform, "mac">;
  className?: string;
  withNote?: boolean;
  noteClassName?: string;
  noteStyle?: CSSProperties;
};

/**
 * What the black download pill becomes where Cra can't be installed: the iPhone beta on an
 * iPhone or iPad, "Send Cra to my Mac" on any other phone, and a copy link with a plain
 * "Mac-only for now" on Windows and Linux. Same pill, same size, so nothing around it moves.
 */
export function OtherDeviceButton({ platform, className, withNote, noteClassName, noteStyle }: OtherDeviceButtonProps) {
  const handheld = isHandheld(platform);
  const { state, send } = useSendToMac(handheld ? "share" : "copy");
  const ios = platform === "iphone" || platform === "ipad";
  const pillClass = cn(
    "h-[50px] w-full max-w-[443px] gap-3 rounded-full bg-black px-6 text-[18px] font-normal text-white transition-colors hover:bg-[#424242]",
    className,
  );

  const pill = ios ? (
    <Button render={<a href={iphoneHref} />} nativeButton={false} className={pillClass}>
      {platform === "ipad" ? otherDevices.ipadCta : otherDevices.iphoneCta}
      <ArrowUpRight data-icon="inline-end" className="size-[18px]" strokeWidth={2} />
    </Button>
  ) : (
    <Button type="button" onClick={send} className={pillClass} aria-live="polite">
      {sendLabel(state, handheld ? otherDevices.sendToMac : otherDevices.copyLink)}
    </Button>
  );

  if (!withNote) return pill;

  let note: ReactNode;
  if (ios) {
    note = (
      <button type="button" onClick={send} className="underline underline-offset-4 hover:text-black/80" aria-live="polite">
        {sendLabel(state, otherDevices.orSendToMac)}
      </button>
    );
  } else {
    note = handheld ? otherDevices.phoneNote : otherDevices.desktopNote;
  }

  return (
    <div className="flex w-full flex-col items-center gap-[18px] px-6">
      {pill}
      <p className={cn("text-center text-[14px] leading-[1.2] text-black/50", noteClassName)} style={noteStyle}>
        {note}
      </p>
    </div>
  );
}

/** A text-link-styled send button, for the line under the pill on /download. */
export function SendToMacLink({ mode, className, children }: { mode: "share" | "copy"; className?: string; children: string }) {
  const { state, send } = useSendToMac(mode);
  return (
    <button type="button" onClick={send} className={className} aria-live="polite">
      {sendLabel(state, children)}
    </button>
  );
}

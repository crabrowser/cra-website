"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { detectPlatform, isHandheld, otherDeviceActions, type OtherDeviceAction, type Platform } from "@/lib/platform";
import { abTests, assignVariant, withVariants, type Variant } from "@/lib/ab-tests";
import { track, trackOnce } from "@/lib/track";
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
 * A tap that did something on a device that can't install Cra for Mac, for Phantom: `action` is the App Store
 * link, a finished share ("send") or a copied link ("copy"). Carries each A/B test's side, so it is the "phone"
 * test's conversion.
 */
export function trackOtherDevice(action: OtherDeviceAction, platform: Platform, place: string) {
  track("other_device", withVariants({ action, platform, place }));
}

/**
 * Hands the download page's address to the system share sheet on a phone (AirDrop, Messages,
 * mail to yourself), or copies it where there is none. `mode="copy"` skips the share sheet, for
 * a Windows or Linux computer where the link has to travel some other way anyway. `onSent` hears
 * a finished share or copy, not a closed share sheet.
 */
export function useSendToMac(mode: "share" | "copy", onSent?: (how: "send" | "copy") => void) {
  const [state, setState] = useState<SendState>("idle");
  const send = async () => {
    const { shareUrl: url, shareTitle: title, shareText: text } = otherDevices;
    if (mode === "share" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        onSent?.("send");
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
    if (copied) onSent?.("copy");
    setState(copied ? "copied" : "failed");
    setTimeout(() => setState("idle"), copied ? 2500 : 10_000);
  };
  return { state, send };
}

function sendLabel(state: SendState, idle: string) {
  return state === "copied" ? otherDevices.copied : state === "failed" ? otherDevices.copyFallback : idle;
}

/** The iPhone app on the App Store (it runs on iPad too). */
export const iphoneHref = iphone.appStoreUrl;

type OtherDeviceButtonProps = {
  platform: Exclude<Platform, "mac">;
  /** The DownloadButton's place, for the tap event. */
  place: string;
  className?: string;
  withNote?: boolean;
  noteClassName?: string;
  noteStyle?: CSSProperties;
};

/**
 * The visitor's side of the "phone" test on an iPhone or iPad (side a everywhere else), and its view event once
 * per page load. Only rendered after hydration (usePlatform says "mac" until then), so reading storage here
 * can't disagree with the server.
 */
function usePhoneVariant(platform: Exclude<Platform, "mac">): Variant {
  const ios = platform === "iphone" || platform === "ipad";
  const [variant] = useState<Variant>(() => (ios ? assignVariant("phone") : "a"));
  useEffect(() => {
    if (!ios) return;
    const { viewEvent, viewProp } = abTests.phone;
    trackOnce("phone-test", viewEvent, { [viewProp]: variant });
  }, [ios, variant]);
  return variant;
}

/**
 * What the black download pill becomes where Cra for Mac can't be installed (otherDeviceActions in
 * lib/platform.ts): on an iPhone or iPad the App Store and "send Cra to my Mac", one as the pill and one as the
 * line under it, by the "phone" A/B test; "Send Cra to my Mac" on any other phone; a copy link with a plain
 * "Mac-only for now" on Windows and Linux. Same pill, same size, so nothing around it moves.
 */
export function OtherDeviceButton({ platform, place, className, withNote, noteClassName, noteStyle }: OtherDeviceButtonProps) {
  const handheld = isHandheld(platform);
  const { state, send } = useSendToMac(handheld ? "share" : "copy", (how) => trackOtherDevice(how, platform, place));
  const actions = otherDeviceActions(platform, usePhoneVariant(platform));
  const appStoreLabel = platform === "ipad" ? otherDevices.ipadCta : otherDevices.iphoneCta;
  const pillClass = cn(
    "h-[50px] w-full max-w-[443px] gap-3 rounded-full bg-black px-6 text-[18px] font-normal text-white transition-colors hover:bg-[#424242]",
    className,
  );
  const appStoreTap = () => trackOtherDevice("app-store", platform, place);

  const pill =
    actions.pill === "app-store" ? (
      <Button render={<a href={iphoneHref} onClick={appStoreTap} />} nativeButton={false} className={pillClass}>
        {appStoreLabel}
        <ArrowUpRight data-icon="inline-end" className="size-[18px]" strokeWidth={2} />
      </Button>
    ) : (
      <Button type="button" onClick={send} className={pillClass} aria-live="polite">
        {sendLabel(state, actions.pill === "send" ? otherDevices.sendToMac : otherDevices.copyLink)}
      </Button>
    );

  if (!withNote) return pill;

  const lineClass = "underline underline-offset-4 hover:text-black/80";
  let note: ReactNode;
  if (actions.line === "send") {
    note = (
      <button type="button" onClick={send} className={lineClass} aria-live="polite">
        {sendLabel(state, otherDevices.orSendToMac)}
      </button>
    );
  } else if (actions.line === "app-store") {
    note = (
      <a href={iphoneHref} onClick={appStoreTap} className={lineClass}>
        {platform === "ipad" ? otherDevices.orGetIpad : otherDevices.orGetIphone}
      </a>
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
export function SendToMacLink({ mode, place, className, children }: { mode: "share" | "copy"; place: string; className?: string; children: string }) {
  const platform = usePlatform();
  const { state, send } = useSendToMac(mode, (how) => trackOtherDevice(how, platform, place));
  return (
    <button type="button" onClick={send} className={className} aria-live="polite">
      {sendLabel(state, children)}
    </button>
  );
}

"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const websiteId = "6036fc85-f159-4ecb-8fb1-b2d1c527f351";
const campaignTags = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/**
 * Takes utm_* out of the address bar, so a copied link doesn't carry the campaign of whoever
 * shared it (the Cra app tags its links with utm_source=cra-app and the button's name).
 *
 * Runs once Phantom has sent its first page view, which reads the tags from the URL. It calls
 * History.prototype.replaceState rather than history.replaceState: Phantom wraps the latter and
 * would count the cleaned URL as a second page view. Next's wrapper is skipped too, so its
 * router keeps the tagged URL until the next navigation; nothing on the site reads utm_*.
 */
function removeCampaignTags() {
  const url = new URL(window.location.href);
  if (!campaignTags.some((tag) => url.searchParams.has(tag))) return;
  for (const tag of campaignTags) url.searchParams.delete(tag);
  History.prototype.replaceState.call(window.history, window.history.state, "", url.pathname + url.search + url.hash);
}

/**
 * Pages Phantom never loads on. /folder holds a folder shared from Cra after its #, and Phantom
 * reports the full URL (# included) and every outbound click, which there are the folder's links.
 * /boost holds a shared Boost the same way, and /easel a shared Easel. The gallery (/boosts) is tracked as any page.
 */
const untracked = ["/folder", "/boost", "/easel"];

/** Phantom, the site's self-hosted analytics (served from /phantom.js, see next.config.ts). */
export function Analytics({ enabled: wanted }: { enabled: boolean }) {
  const pathname = usePathname();
  const enabled = wanted && !untracked.some((path) => pathname === path || pathname.startsWith(path + "/"));
  useEffect(() => {
    if (!enabled) removeCampaignTags();
  }, [enabled]);
  if (!enabled) return null;
  // onError: a blocked script never counts the visit, so the tags can go straight away.
  return <Script src="/phantom.js" data-website-id={websiteId} onLoad={removeCampaignTags} onError={removeCampaignTags} />;
}

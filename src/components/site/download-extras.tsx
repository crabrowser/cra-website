"use client";

import { IntentLink } from "@/components/site/intent-link";
import { SendToMacLink, usePlatform } from "@/components/site/platform-cta";
import { download, otherDevices, site } from "@/content/site";

const note = "max-w-[55ch] text-center text-[16px] leading-[20px] text-balance text-black/50";
const textLink = "mt-[12px] text-[16px] leading-[20px] text-black/50 underline underline-offset-4 hover:text-black/80";

/**
 * The lines under the button on /download. On a Mac (and on the server) they are the
 * requirements, the Intel build and the iPhone app, as before; on a phone or a PC they say
 * what that device can do instead, matching the swapped button above them.
 */
export function DownloadExtras() {
  const platform = usePlatform();

  if (platform === "iphone" || platform === "ipad") {
    return (
      <>
        <p className={`mt-[24px] md:mt-[40px] ${note}`}>{otherDevices.page.iphone}</p>
        <SendToMacLink mode="share" place="download-extras" className={textLink}>
          {otherDevices.sendToMac}
        </SendToMacLink>
        <IntentLink href="/iphone" className={textLink}>
          {otherDevices.page.iphoneLink}
        </IntentLink>
      </>
    );
  }

  if (platform === "android") {
    return <p className={`mt-[24px] md:mt-[40px] ${note}`}>{otherDevices.page.android}</p>;
  }

  if (platform === "windows" || platform === "linux") {
    return (
      <>
        <p className={`mt-[24px] md:mt-[40px] ${note}`}>{otherDevices.page.desktop}</p>
        <IntentLink href="/iphone" className={textLink}>
          {download.iphone}
        </IntentLink>
      </>
    );
  }

  return (
    <>
      <p className={`mt-[24px] md:mt-[40px] ${note}`}>{download.note}</p>
      <a href={site.dmgIntelUrl} className={textLink}>
        {download.intel}
      </a>
      <IntentLink href="/iphone" className={textLink}>
        {download.iphone}
      </IntentLink>
    </>
  );
}

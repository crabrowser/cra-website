"use client";

import { IntentLink } from "@/components/site/intent-link";
import { useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";
import { LogoMark } from "@/components/site/logo";
import { boostsMinVersion } from "@/content/boosts";
import { installURL, shareURL } from "@/lib/boost-link";

/**
 * Open in Cra: a cra-boost: address with the whole Boost in it. macOS hands it to Cra, which shows
 * what the Boost changes and adds it only on the user's yes. A plain link (no script), so it works
 * the same in every browser, Cra included.
 */
export function OpenInCra({ payload, withCopy = true }: { payload: string; withCopy?: boolean }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <div className="flex flex-col gap-[10px]">
      <div className="flex flex-wrap items-center gap-[10px]">
        <a
          href={installURL(payload)}
          className="flex h-[48px] items-center gap-[10px] rounded-full bg-black pr-[22px] pl-[14px] text-[16px] text-white transition-colors hover:bg-black/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <LogoMark tone="mono" className="size-[22px] text-white" />
          Open in Cra
        </a>
        {withCopy ? (
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(shareURL(payload)).then(() => setCopied(true))}
            className="flex h-[48px] items-center gap-[8px] rounded-full border-[0.5px] border-black/25 bg-white/60 px-[18px] text-[15px] text-black/75 transition-colors hover:bg-black/5"
          >
            {copied ? <Check aria-hidden className="size-[16px]" /> : <Link2 aria-hidden className="size-[16px]" />}
            <span aria-live="polite">{copied ? "Copied" : "Copy Link"}</span>
          </button>
        ) : null}
      </div>
      <p className="text-[13px] text-black/45">
        Needs Cra {boostsMinVersion} or later.{" "}
        <IntentLink href="/download" className="underline decoration-black/25 underline-offset-[3px] hover:decoration-current">
          Get Cra
        </IntentLink>
      </p>
    </div>
  );
}

"use client";

import { createContext, useContext, type ReactNode } from "react";
import { Heart } from "lucide-react";
import { cn } from "cn";
import { site } from "@/content/site";
import { DiscordIcon, GithubIcon } from "./logo";
import { brandColours } from "./brand-marks";
import { IntentLink } from "./intent-link";

/**
 * Cra's GitHub star count, read on the server by the root layout so the
 * header has it on every page, client error pages included. Null hides it.
 */
const StarsContext = createContext<number | null>(null);

export function StarsProvider({ stars, children }: { stars: number | null; children: ReactNode }) {
  return <StarsContext value={stars}>{children}</StarsContext>;
}

/** The star count the root layout read, or null. */
export function useStars(): number | null {
  return useContext(StarsContext);
}

/** 464 → "464", 1234 → "1.2k", 12345 → "12k". */
export function formatStars(n: number): string {
  if (n < 1000) return String(n);
  const k = n / 1000;
  return `${k < 10 ? k.toFixed(1).replace(/\.0$/, "") : Math.round(k)}k`;
}

/** GitHub with its star count, then Discord, like ardia.dev's header. */
export function CommunityLinks({ className }: { className?: string }) {
  const stars = useContext(StarsContext);
  const link = "flex items-center text-black/85 transition-opacity hover:opacity-60";
  return (
    <div className={cn("flex items-center gap-[16px]", className)}>
      <a href={site.githubUrl} target="_blank" rel="noreferrer" className={cn(link, "gap-[7px] text-[15px]")}>
        <GithubIcon className="size-[19px]" />
        <span className="sr-only">Cra on GitHub</span>
        {stars !== null && (
          <span className="tabular-nums">
            <span aria-hidden className="text-black/45">★ </span>
            {formatStars(stars)}
            <span className="sr-only"> stars</span>
          </span>
        )}
      </a>
      <a href={site.discordUrl} target="_blank" rel="noreferrer" className={link}>
        <DiscordIcon className="size-[21px]" />
        <span className="sr-only">Cra on Discord</span>
      </a>
    </div>
  );
}

/**
 * ardia.dev's Donate button in Cra's colours: the support band's blue with its
 * sun-yellow heart, linking to /support, where the tiers are.
 */
export function SponsorLink({ className }: { className?: string }) {
  return (
    <IntentLink
      href="/support"
      className={cn(
        "flex h-[36px] items-center gap-[7px] rounded-full bg-[#2848e0] px-[16px] text-[15px] text-white transition-colors hover:bg-[#1f3bc4]",
        className,
      )}
    >
      <Heart className="size-[15px]" fill={brandColours.l4} stroke={brandColours.l4} aria-hidden />
      Sponsor
    </IntentLink>
  );
}

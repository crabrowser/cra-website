"use client";

import { IntentLink } from "@/components/site/intent-link";
import { useState } from "react";
import { cn } from "cn";
import { boostSites, boostsPage, siteName, type BoostListing } from "@/content/boosts";

/** Site pills over a grid of cards. A card shows the page with the Boost on, and before it on hover. */
export function BoostGallery({ boosts }: { boosts: readonly BoostListing[] }) {
  const [host, setHost] = useState<string | null>(null);
  const shown = host ? boosts.filter((b) => b.host === host) : boosts;

  return (
    <div>
      <div className="sticky top-[78px] z-30 -mx-[16px] px-[16px] py-[12px] md:top-[92px] md:mx-0 md:px-0">
        <div className="shadow-nav mx-auto flex w-full max-w-max items-center gap-[6px] overflow-x-auto rounded-[30px] border border-black/8 bg-white/95 p-[6px] backdrop-blur-xl [scrollbar-width:none]">
          <Pill active={host === null} count={boosts.length} onClick={() => setHost(null)}>
            {boostsPage.all}
          </Pill>
          {boostSites.map((s) => (
            <Pill key={s.host} active={host === s.host} count={s.count} onClick={() => setHost(s.host)}>
              <SiteIcon icon={s.icon} className="size-[16px]" />
              {siteName(s.host)}
            </Pill>
          ))}
        </div>
      </div>
      <ul className="mt-[28px] grid gap-[20px] sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((b, i) => (
          <li key={b.slug} className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500" style={{ animationDelay: `${Math.min(i, 12) * 30}ms` }}>
            <BoostCard boost={b} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Pill({ active, count, children, onClick }: { active: boolean; count: number; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex h-[36px] shrink-0 items-center gap-[8px] rounded-[20px] px-[14px] text-[14px] whitespace-nowrap transition-colors duration-200",
        active ? "bg-black text-white" : "text-black/70 hover:bg-black/5",
      )}
    >
      {children}
      <span className={cn("font-mono text-[11px]", active ? "text-white/55" : "text-black/35")}>{count}</span>
    </button>
  );
}

export function SiteIcon({ icon, className }: { icon: string | null; className?: string }) {
  if (!icon) return null;
  // The site's own icon, kept on this site (scripts/boosts.mjs): showing it contacts nobody else.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={icon} alt="" aria-hidden className={cn("shrink-0 rounded-[4px] object-contain", className)} />;
}

export function CheckBadge({ check }: { check: BoostListing["check"] }) {
  if (!check) return null;
  return check.works ? (
    <span className="flex h-[26px] items-center gap-[6px] rounded-[20px] bg-hero-pale px-[10px] text-[11px] tracking-[0.06em] text-hero uppercase">
      <span aria-hidden className="size-[6px] rounded-full bg-hero" />
      Works
    </span>
  ) : (
    <span className="h-[26px] rounded-[20px] bg-light-grey px-[10px] text-[11px] leading-[26px] tracking-[0.06em] text-black/55 uppercase">Not checked</span>
  );
}

function BoostCard({ boost: b }: { boost: BoostListing }) {
  return (
    <IntentLink
      href={`/boosts/${b.slug}`}
      className="group block overflow-hidden rounded-[14px] border-[0.5px] border-black/25 bg-white/60 transition-[border-color,box-shadow] duration-300 hover:border-black/40 hover:shadow-asset focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b-[0.5px] border-black/15 bg-light-grey">
        {b.pictures ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/boosts/${b.slug}/after.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/boosts/${b.slug}/before.webp`}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-top opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="caption absolute right-[10px] bottom-[10px] rounded-[20px] bg-white/90 px-[10px] py-[4px] text-[10px] text-black/60 shadow-nav">
              <span className="group-hover:hidden">With the Boost</span>
              <span className="hidden group-hover:inline">Without</span>
            </span>
          </>
        ) : (
          <div className="flex size-full items-center justify-center">
            <SiteIcon icon={b.icon} className="size-[48px]" />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-[10px] p-[20px]">
        <div className="flex items-center justify-between gap-[12px]">
          <span className="flex items-center gap-[8px] text-[13px] text-black/55">
            <SiteIcon icon={b.icon} className="size-[16px]" />
            {siteName(b.host)}
          </span>
          <CheckBadge check={b.check} />
        </div>
        <h3 className="h3-serif text-black/85">{b.name}</h3>
        <p className="p2-body line-clamp-2 text-pretty text-black/60">{b.about}</p>
      </div>
    </IntentLink>
  );
}

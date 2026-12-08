"use client";

import { useState } from "react";
import { Marquee } from "./marquee";

type Badge = {
  href: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
  rel?: string;
};

/**
 * Directory badge kit for crabrowser.app, generated from Spook's Directory
 * Boost catalog. A badge-gated directory only grants its dofollow once it finds
 * ITS badge on this site, so every badge stays installed even before the
 * listing exists - that keeps submission a single pass. Keep href/src/alt
 * byte-identical to what each directory hands out.
 */
const BADGES: Badge[] = [
  {
    href: "https://launchpanda.dev/launches",
    src: "https://launchpanda.dev/images/badges/launchpanda-badge.svg",
    alt: "Launched on LaunchPanda",
    width: 260,
    height: 64,
  },
  {
    href: "https://huzzler.so",
    src: "https://huzzler.so/assets/images/embeddable-badges/featured.png",
    alt: "Featured on Huzzler",
    width: 180,
    height: 32,
  },
  {
    href: "https://verifieddr.com/website/crabrowser-app",
    src: "https://verifieddr.com/badge/crabrowser-app.svg?metric=truedr",
    alt: "Verified DR for crabrowser.app",
    width: 220,
    height: 68,
  },
  {
    href: "https://twelve.tools",
    src: "https://twelve.tools/badge0-light.svg",
    alt: "Featured on Twelve Tools",
    height: 54,
  },
  {
    href: "https://saasgrow.app?ref=crabrowser.app",
    src: "https://saasgrow.app/api/badge?type=featured&style=light",
    alt: "Featured on SaaSGrow",
  },
  {
    href: "https://www.outdr.lol/card/crabrowser.app",
    src: "https://www.outdr.lol/badge/crabrowser.app.svg?theme=light",
    alt: "Domain Rating on outdr.lol",
    width: 168,
    height: 40,
  },
  {
    href: "https://startuptrusted.com?ref=crabrowser.app",
    src: "https://startuptrusted.com/api/badge?type=verified&style=light",
    alt: "Verified by StartupTrusted",
    width: 240,
    height: 54,
  },
  {
    href: "https://findly.tools/crabrowser?utm_source=crabrowser",
    src: "https://findly.tools/badges/findly-tools-badge-light.svg",
    alt: "Featured on Findly.tools",
    width: 175,
    height: 55,
  },
  {
    href: "https://wired.business",
    src: "https://wired.business/badge0-white.svg",
    alt: "Featured on Wired Business",
    height: 54,
  },
  {
    href: "https://launch-list.org",
    src: "https://launch-list.org/badges/svg/launch_list_badge_live.svg",
    alt: "Featured on Launch List",
    height: 50,
  },
  {
    href: "https://buildvoyage.com",
    src: "https://buildvoyage.com/images/featured_badge.png",
    alt: "Featured on BuildVoyage",
    height: 110,
  },
  {
    href: "https://sumodir.com",
    src: "https://sumodir.com/badge.png",
    alt: "Featured on SumoDir",
    width: 200,
    height: 54,
  },
  {
    href: "https://neeed.directory",
    src: "https://neeed.directory/badges/neeed-badge-light.svg",
    alt: "Featured on neeed.directory",
    width: 139,
  },
  {
    href: "https://trylaunch.ai",
    src: "https://trylaunch.ai/badges/badge-color.png",
    alt: "Featured on TryLaunch",
    height: 53,
  },
  {
    href: "https://startupfa.me",
    src: "https://startupfa.me/badges/featured-badge.webp",
    alt: "Featured on Startup Fame",
    width: 171,
    height: 54,
  },
  {
    href: "https://dododirectory.com",
    src: "https://dododirectory.com/badge-light.png",
    alt: "Featured on DodoDirectory",
    height: 54,
  },
  {
    href: "https://nicklaunches.com/products/crabrowser/?utm_source=crabrowser.app&utm_medium=badge&utm_campaign=featured",
    src: "https://nicklaunches.com/badges/featured.png",
    alt: "Featured on Nick Launches",
    width: 244,
    height: 56,
  },
  {
    href: "https://easylaunch.dev",
    src: "https://easylaunch.dev/badge/easylaunch-badge-light.svg",
    alt: "Featured on EasyLaunch",
    height: 54,
  },
  {
    href: "https://easydofollow.dev",
    src: "https://easydofollow.dev/badge/easydofollow-badge-light.svg",
    alt: "Featured on EasyDoFollow",
    height: 54,
  },
  {
    href: "https://www.scrolllaunch.com/products/cra?utm_source=badge&utm_medium=embed&utm_campaign=cra&ref=scrolllaunch",
    src: "https://www.scrolllaunch.com/api/badge/cra",
    alt: "Featured on ScrollLaunch",
    width: 220,
    height: 48,
    rel: "noopener noreferrer",
  },
  {
    href: "https://lemonlaunch.dev",
    src: "https://lemonlaunch.dev/badge/lemonlaunch-badge-light.svg",
    alt: "Featured on LemonLaunch",
    height: 54,
  },
  {
    href: "https://uno.directory",
    src: "https://uno.directory/uno-directory.svg",
    alt: "Featured on Uno Directory",
    height: 54,
  },
  {
    href: "https://ufind.best/products/cra",
    src: "https://ufind.best/badges/ufind-best-badge-light.svg",
    alt: "Featured on ufind.best",
    width: 150,
  },
  {
    href: "https://saasbison.com",
    src: "https://saasbison.com/badge.png",
    alt: "Featured on SaaSBison",
    height: 54,
  },
  {
    href: "https://shipboost.io",
    src: "https://shipboost.io/ShipBoost-Badge/ShipBoost-Light-Badge.svg",
    alt: "Featured on ShipBoost",
    height: 54,
  },
  {
    href: "https://fazier.com",
    src: "https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=light",
    alt: "Featured on Fazier",
    width: 250,
  },
  {
    href: "https://dang.ai/",
    src: "https://cdn.prod.website-files.com/63d8afd87da01fb58ea3fbcb/6487e2868c6c8f93b4828827_dang-badge.png",
    alt: "Featured on Dang.ai",
    height: 54,
  },
  {
    href: "https://turbo0.com/item/cra",
    src: "https://img.turbo0.com/badge-listed-light.svg",
    alt: "Listed on Turbo0",
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://dailypings.com/p/cra",
    src: "https://dailypings.com/badge.svg",
    alt: "Featured on DailyPings",
    width: 179,
    height: 32,
  },
  {
    href: "https://launchit.fast",
    src: "https://launchit.fast/img/logo.png",
    alt: "Featured on LaunchIt",
    height: 54,
  },
  {
    href: "https://newtool.site/item/cra",
    src: "https://newtool.site/badges/newtool-light.svg",
    alt: "Featured on NewTool.site",
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://saasfame.com/item/cra",
    src: "https://saasfame.com/badge-light.svg",
    alt: "Featured on saasfame.com",
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://starterbest.com",
    src: "https://starterbest.com/badages-awards.svg",
    alt: "Featured on Starter Best",
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://toolrain.com/item/cra",
    src: "https://toolrain.com/badges/badge-listed-light.svg",
    alt: "Listed on ToolRain",
    height: 54,
    rel: "noopener noreferrer",
  },
  {
    href: "https://www.directree.io",
    src: "https://www.directree.io/badge/directree-badge-lightmode.svg",
    alt: "Verified on directree",
    width: 200,
    height: 37,
  },
  {
    href: "https://curlship.com",
    src: "https://curlship.com/badge.svg",
    alt: "Listed on CurlShip",
    width: 120,
    height: 20,
  },
];

/**
 * A badge whose image doesn't exist yet (a listing that isn't live) hides
 * itself rather than showing a broken image. The <a href> stays in the
 * server-rendered HTML either way, which is what directory verifiers read.
 */
function BadgeLink({ badge, onBroken }: { badge: Badge; onBroken: () => void }) {
  return (
    <a
      href={badge.href}
      target="_blank"
      rel={badge.rel ?? "noopener"}
      className="flex h-[44px] shrink-0 items-center opacity-80 transition-opacity duration-200 hover:opacity-100"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={badge.src}
        alt={badge.alt}
        width={badge.width}
        height={badge.height}
        className="h-[32px] w-auto max-w-none object-contain"
        loading="lazy"
        draggable={false}
        onError={onBroken}
      />
    </a>
  );
}

/**
 * "Featured on" column at the right end of the footer links, on every page.
 * Which badges are broken is kept here, not per badge: the marquee draws every
 * badge twice, and a badge hidden in one copy only (the other copy's lazy
 * image not loaded yet) left the copies different widths, so the loop jumped.
 */
export function FeaturedOn({ className }: { className?: string }) {
  const [broken, setBroken] = useState<ReadonlySet<string>>(() => new Set());
  const hide = (href: string) =>
    setBroken((was) => (was.has(href) ? was : new Set(was).add(href)));
  return (
    <div className={className}>
      <h3 className="caption">Featured on</h3>
      <Marquee
        gap={24}
        seconds={160}
        className="mt-[10px] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] [&:hover_.animate-marquee]:[animation-play-state:paused]"
      >
        {BADGES.filter((badge) => !broken.has(badge.href)).map((badge) => (
          <BadgeLink key={badge.href} badge={badge} onBroken={() => hide(badge.href)} />
        ))}
      </Marquee>
    </div>
  );
}

import { IntentLink } from "./intent-link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo, LogoMark } from "./logo";
import { DownloadButton } from "./download-button";
import { CommunityLinks, SponsorLink } from "./community-links";
import { HomeLink } from "./home-link";
import { nav, site } from "@/content/site";

/**
 * The floating white pill: logo mark, the text links, then GitHub with its
 * star count and Discord, 52px tall,
 * 30px radius. Full width with a menu button on phones, content-width on desktop.
 */
export function SiteHeader() {
  return (
    <header className="fixed inset-x-[10px] top-[14px] z-50 flex flex-col items-center md:top-[28px]">
      {/* Desktop pill */}
      <nav
        aria-label="Primary"
        className="shadow-nav hidden h-[52px] w-max items-center gap-[20px] rounded-[30px] border border-black/8 bg-white/95 px-[16px] backdrop-blur-xl md:flex"
      >
        <HomeLink aria-label={`${site.name} home`} className="flex items-center text-black">
          <LogoMark className="size-8" />
        </HomeLink>
        <ul className="flex items-center gap-[20px]">
          {nav.map((item) => (
            <li key={item.href}>
              <IntentLink
                href={item.href}
                className="text-[16px] text-black/85 transition-opacity hover:opacity-60"
              >
                {item.label}
              </IntentLink>
            </li>
          ))}
        </ul>
        <span aria-hidden className="h-[20px] w-px bg-black/10" />
        <CommunityLinks />
        <SponsorLink className="-mr-[9px]" />
      </nav>

      {/* Phone pill */}
      <div className="shadow-nav flex h-[52px] w-full items-center justify-between rounded-[30px] border border-black/8 bg-white/95 px-[24px] backdrop-blur-xl md:hidden">
        <HomeLink aria-label={`${site.name} home`} className="flex items-center text-black">
          <Logo />
        </HomeLink>
        <Sheet>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" className="-mr-2 rounded-full" />}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="top" className="rounded-b-[30px] bg-background pb-6">
            <SheetHeader>
              <SheetTitle>
                <Logo />
              </SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
              {nav.map((item) => (
                <IntentLink
                  key={item.href}
                  href={item.href}
                  className="font-serif rounded-xl px-2 py-3 text-[40px] leading-[1.1] tracking-[-0.03em] text-black/30 transition-colors hover:text-black"
                >
                  {item.label}
                </IntentLink>
              ))}
            </nav>
            <div className="mt-4 flex items-center justify-between px-6">
              <CommunityLinks />
              <SponsorLink />
            </div>
            <div className="mt-6 px-4">
              <DownloadButton place="menu" className="max-w-none" />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

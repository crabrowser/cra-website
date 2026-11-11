import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { pageMetadata } from "@/lib/seo";
import { SharedBoostView } from "./shared-boost";

/**
 * A Boost shared from Cra (Share Boost… in Library ▸ Boosts or the editor's menu). The Boost is in
 * the link after the #, which never reaches the server, so this page is static and fills itself in
 * the reader's browser. Like /folder it loads no analytics (components/site/analytics.tsx).
 */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Shared Boost",
    description: "A Boost shared from Cra. Open it in Cra to see what it changes and keep it.",
    path: "/boost",
    noIndex: true,
  }),
  referrer: "no-referrer",
};

export default function SharedBoostPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1 pt-[120px] pb-[100px] md:pt-[150px]">
        <SharedBoostView />
      </main>
      <SiteFooter />
    </>
  );
}
